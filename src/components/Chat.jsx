
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { createSocketConnection } from "../utils/socket";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { formatDistanceToNow } from "date-fns";
import { BASE_URL } from "../constants/api";

const Chat = () => {
    const { targetUserId } = useParams();

    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [isOnline, setIsOnline] = useState(false);
    const [targetUserName,setTargetUserName]=useState("")

    const socketRef = useRef(null);

    const user = useSelector((store) => store.user);
    const userId = user?._id;

    // Fetch previous chat messages
    const fetchChatMessages = async () => {
        try {
            const chat = await axios.get(
                BASE_URL + "/chat/" + targetUserId,
                { withCredentials: true }
            );
          console.log(chat)
            const chatMessages = chat?.data?.messages.map((msg) => {
                const { senderId, text, createdAt } = msg;

                return {
                    firstName: senderId?.firstName,
                    lastName: senderId?.lastName,
                    text,
                    userId: senderId?._id,
                    createdAt
                };
            });

            setMessages(chatMessages);
             const targetMessage = chat.data.messages.find(
            (msg) => String(msg.senderId?._id) === String(targetUserId)
        );

        if (targetMessage) {
            setTargetUserName(targetMessage.senderId);
        }
        } catch (err) {
            console.log("Error fetching messages:", err.message);
        }
    };

    // Fetch messages when user or target changes
    useEffect(() => {
        if (!userId || !targetUserId) return;

        fetchChatMessages();
    }, [userId, targetUserId]);

    // Socket connection
    useEffect(() => {
        if (!userId) return;

        const socket = createSocketConnection();
        socketRef.current = socket;

        socket.emit("joinChat", {
            firstName: user.firstName,
            userId,
            targetUserId
        });

        // Receive new messages
        socket.on("messageReceived", (message) => {
            setMessages((prevMessages) => [
                ...prevMessages,
                message
            ]);
            
        });

        // Receive online/offline status
        socket.on("userStatus", ({
            userId: changedUserId,
            isOnline
        }) => {
            if (changedUserId === targetUserId) {
                setIsOnline(isOnline);
            }
        });

        return () => {
            socket.off("messageReceived");
            socket.off("userStatus");
            socket.disconnect();
            socketRef.current = null;
        };
    }, [userId, targetUserId]);

    // Send message
    const sendMessage = () => {
        if (!newMessage.trim()) return;

        socketRef.current?.emit("sendMessage", {
            firstName: user.firstName,
            userId,
            targetUserId,
            text: newMessage.trim()
        });

        setNewMessage("");
    };

    return (
        <div className="w-2/4 mx-auto border border-gray-600 m-5 h-[70vh] flex flex-col">

            {/* Chat Header */}
            <div className="p-5 border-b border-gray-600 flex items-center gap-2">
                <h1 className="font-semibold">{targetUserName?.firstName}</h1>

                <span
                    className={`w-2.5 h-2.5 rounded-full ${
                        isOnline
                            ? "bg-green-500"
                            : "bg-gray-400"
                    }`}
                ></span>

                <span className="text-sm text-gray-400">
                    {isOnline ? "Online" : "Offline"}
                </span>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-base-200">

                {messages.map((msg, index) => (
                    <div
                        key={msg._id || index}
                        className={
                            "chat " +
                            (userId === msg.userId
                                ? "chat-end"
                                : "chat-start")
                        }
                    >
                        <div className="chat-header">

                           <time className="text-xs opacity-50">
    {msg.createdAt
        ? formatDistanceToNow(new Date(msg.createdAt), {
            addSuffix: true
        })
        : "Time unavailable"}
</time>
                        </div>

                        <div className="chat-bubble">
                            {msg.text}
                        </div>

                        <div className="chat-footer opacity-50">
                            seen
                        </div>
                    </div>
                ))}

            </div>

            {/* Message Input */}
            <div className="p-5 border-t border-gray-600 flex items-center gap-2">

                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            sendMessage();
                        }
                    }}
                    placeholder="Type a message..."
                    className="flex-1 border border-gray-500 text-white rounded p-2"
                />

                <button
                    className="btn btn-secondary"
                    onClick={sendMessage}
                    disabled={!newMessage.trim()}
                >
                    Send
                </button>

            </div>
        </div>
    );
};

export default Chat;

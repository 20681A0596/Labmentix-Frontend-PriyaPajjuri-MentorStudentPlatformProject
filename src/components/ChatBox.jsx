import { useEffect, useState } from "react";

import {
    getMessages,
    sendMessage
} from "../services/chatService";

import toast from "react-hot-toast";

function ChatBox({ sessionId, senderId }) {

    const [messages, setMessages] = useState([]);

    const [message, setMessage] = useState("");

    const fetchMessages = async () => {

        try {

            const data = await getMessages(sessionId);

            setMessages(data);

        } catch (error) {

            console.error(error);

        }
    };

    useEffect(() => {

        fetchMessages();

        const interval = setInterval(
            fetchMessages,
            5000
        );

        return () => clearInterval(interval);

    }, [sessionId]);

    const handleSend = async (e) => {

        e.preventDefault();

        if (!message.trim()) return;

        if (!senderId) {
            toast.error("User ID is missing");
            return;
        }

        try {

            await sendMessage({

                sessionId: Number(sessionId),

                senderId: Number(senderId),

                message: message.trim()

            });

            setMessage("");

            await fetchMessages();

        } catch (error) {

            toast.error("Failed to send message");

        }
    };

    return (

        <div className="bg-white shadow-md p-5 rounded-xl">

            <h2 className="text-xl font-bold mb-4">

                Session Chat

            </h2>

            <div className="h-64 overflow-y-auto border rounded p-3">

                {messages.map((msg) => (

                    <div key={msg.id} className="mb-3">

                        <strong className="text-indigo-600">

                            {msg.senderName}:

                        </strong>

                        <span className="ml-2">

              {msg.message}

            </span>

                    </div>

                ))}

            </div>

            <form
                onSubmit={handleSend}
                className="flex mt-4 gap-2"
            >

                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter message"
                    className="border rounded p-3 flex-1"
                />

                <button className="bg-indigo-600 text-white px-4 rounded">

                    Send

                </button>

            </form>

        </div>
    );
}

export default ChatBox;
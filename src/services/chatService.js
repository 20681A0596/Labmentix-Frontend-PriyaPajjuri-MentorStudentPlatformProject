import api from "./api";

export const sendMessage = async (data) => {

    const response = await api.post(
        "/api/chat",
        data
    );

    return response.data;
};

export const getMessages = async (sessionId) => {

    const response = await api.get(
        `/api/chat/${sessionId}`
    );

    return response.data;
};
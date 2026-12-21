import api from "./api";

export const saveCode = async (sessionId, code) => {

    const response = await api.post(
        `/api/editor/${sessionId}`,
        code,
        {
            headers: {
                "Content-Type": "text/plain"
            }
        }
    );

    return response.data;
};

export const getCode = async (sessionId) => {

    const response = await api.get(
        `/api/editor/${sessionId}`,
        {
            responseType: "text"
        }
    );

    return response.data;
};
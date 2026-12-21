import api from "./api";

export const createSession = async (data) => {

    const response = await api.post(
        "/api/sessions",
        data
    );

    return response.data;
};

export const getSessions = async () => {

    const response = await api.get(
        "/api/sessions"
    );

    return response.data;
};

export const deleteSession = async (id) => {

    const response = await api.delete(
        `/api/sessions/${id}`
    );

    return response.data;
};
export const getSessionById = async (sessionId) => {

    if (!sessionId) {
        throw new Error("Session ID is required");
    }

    const response = await api.get(
        `/api/sessions/${sessionId}`
    );

    return response.data;
};
export const startSession = async (sessionId) => {

    const response = await api.post(
        `/api/sessions/${sessionId}/start`
    );

    return response.data;
};

export const endSession = async (sessionId) => {

    const response = await api.post(
        `/api/sessions/${sessionId}/end`
    );

    return response.data;
};

export const getMentorSessions = async (mentorId) => {
    const response = await api.get(
        `/api/sessions/mentor/${mentorId}`
    );

    return response.data;
};
// APPROVE SESSION
export const approveSession = async (id) => {

    const response = await api.patch(
        `/api/sessions/${id}/approve`
);

    return response.data;
};
// REJECT SESSION
export const rejectSession = async (sessionId) => {
    const response = await api.patch(
        `/api/sessions/${sessionId}/reject`
);

    return response.data;
};

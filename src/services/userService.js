import api from "./api";

export const getMentors = async () => {

    const response = await api.get(
        "/api/users/mentors"
    );

    return response.data;
};

export const getStudents = async () => {

    const response = await api.get(
        "/api/users/students"
    );

    return response.data;
};

export const getUser = async (id) => {

    const response = await api.get(
        `/api/users/${id}`
    );

    return response.data;
};
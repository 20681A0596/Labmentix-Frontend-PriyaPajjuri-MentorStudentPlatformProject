import axios from "axios";

const api = axios.create({

    baseURL: "http://localhost:8080",

    headers: {
        "Content-Type": "application/json"
    }

});

let accessToken = null;

export function setAccessToken(token) {
    accessToken = token;
}

api.interceptors.request.use(

    (config) => {

        if (accessToken) {

            config.headers.Authorization =
                `Bearer ${accessToken}`;

        }

        return config;
    }

);

export default api;
export const getStudentBookings = (studentId) =>
    api.get(`/sessions/student/${studentId}`);

export const getMentorBookings = (mentorId) =>
    api.get(`/sessions/mentor/${mentorId}`);

export const cancelBooking = (id) =>
    api.patch(`/sessions/${id}/cancel`);

export const acceptBooking = (id) =>
    api.patch(`/sessions/${id}/approve`);

export const rejectBooking = (id) =>
    api.patch(`/sessions/${id}/reject`);
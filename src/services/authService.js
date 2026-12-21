import axios from "axios";

const BASE_URL = "http://localhost:8080";

// REGISTER USER
export const registerUser = async (data) => {

    try {

        console.log("Register API Called");

        const response = await axios.post(
            `${BASE_URL}/api/auth/register`,
            data,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("Registration Response:", response.data);

        return response.data;

    } catch (error) {

        console.error(
            "Registration Error:",
            error.response?.status,
            error.response?.data,
            error.config?.url
        );

        throw error;
    }
};

// LOGIN USER
export const loginUser = async (data) => {

    try {

        const response = await axios.post(
            `${BASE_URL}/api/auth/login`,
            data,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        return response.data;

    } catch (error) {

        console.error("Login Error:", error);

        throw error;
    }
};
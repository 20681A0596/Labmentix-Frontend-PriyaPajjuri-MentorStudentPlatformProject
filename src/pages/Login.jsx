import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

import toast from "react-hot-toast";

function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [form, setForm] = useState({

        email: "",

        password: ""

    });

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const user = await login(form);

            toast.success("Login Successful");

            if (user.role === "MENTOR") {

                navigate("/mentor/dashboard");

            } else if (user.role === "STUDENT") {

                navigate("/student/dashboard");

            } else {

                toast.error(
                    "Login response must include the user role"
                );

            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Login Failed"
            );

        }
    };

    return (

        <div className="max-w-md mx-auto mt-16">

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-lg p-8 rounded-xl"
            >

                <h2 className="text-3xl font-bold text-center mb-6">

                    Login

                </h2>

                <input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => {

                        setForm({
                            ...form,
                            email: e.target.value
                        });

                    }}
                    required
                    className="w-full border p-3 rounded mb-4"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) => {

                        setForm({
                            ...form,
                            password: e.target.value
                        });

                    }}
                    required
                    className="w-full border p-3 rounded mb-4"
                />

                <button className="w-full bg-indigo-600 text-white py-3 rounded">

                    Login

                </button>

            </form>

        </div>
    );
}

export default Login;
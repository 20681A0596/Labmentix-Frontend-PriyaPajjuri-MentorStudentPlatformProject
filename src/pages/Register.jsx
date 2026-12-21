import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

import toast from "react-hot-toast";

function Register() {

    const navigate = useNavigate();

    const { register } = useAuth();

    const [form, setForm] = useState({

        name: "",

        email: "",

        password: "",

        role: "STUDENT"

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await register(form);

            toast.success("Registration Successful");

            navigate("/login");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Registration Failed"
            );

        }
    };

    return (

        <div className="max-w-md mx-auto mt-12">

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-lg p-8 rounded-xl space-y-4"
            >

                <h2 className="text-3xl font-bold text-center">

                    Register

                </h2>

                <input
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full border p-3 rounded"
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full border p-3 rounded"
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    minLength={8}
                    required
                    className="w-full border p-3 rounded"
                />

                <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                >

                    <option value="STUDENT">
                        Student
                    </option>

                    <option value="MENTOR">
                        Mentor
                    </option>

                </select>

                <button className="w-full bg-indigo-600 text-white py-3 rounded">

                    Register

                </button>

            </form>

        </div>
    );
}

export default Register;
/*import { useState } from "react";

function BookingForm({ mentorId, studentId, onSubmit }) {

    const [form, setForm] = useState({

        title: "",

        description: "",

        scheduledTime: "",

        scheduledEndTime:""

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        onSubmit({

            ...form,

            mentorId: Number(mentorId),

            studentId: Number(studentId)

        });
    };

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white shadow-lg p-6 rounded-xl space-y-4"
        >

            <h2 className="text-2xl font-bold">
                Book Mentorship Session
            </h2>

            <input
                type="text"
                name="title"
                placeholder="Session Title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded"
            />

            <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                className="w-full border p-3 rounded"
            />

            <input
                type="datetime-local"
                name="scheduledTime"
                value={form.scheduledTime}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded"
            />
            <label className="block font-semibold">
                Session End Time
            </label>

            <input
                type="datetime-local"
                name="scheduledEndTime"
                value={form.scheduledEndTime}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded"
            />

            <button className="bg-indigo-600 text-white px-5 py-3 rounded">

                Book Session

            </button>



        </form>
    );
}

export default BookingForm;*/
import { useState } from "react";

function BookingForm({ mentorId, studentId, onSubmit }) {

    const [form, setForm] = useState({
        title: "",
        description: "",
        scheduledTime: "",
        scheduledEndTime: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.scheduledTime || !form.scheduledEndTime) {
            alert("Please select start and end times");
            return;
        }

        if (
            new Date(form.scheduledEndTime) <=
            new Date(form.scheduledTime)
        ) {
            alert("End time must be after start time");
            return;
        }

        setLoading(true);

        try {
            await onSubmit({
                mentorId: Number(mentorId),
                studentId: Number(studentId),
                title: form.title,
                description: form.description,
                scheduledTime: form.scheduledTime,
                scheduledEndTime: form.scheduledEndTime
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white shadow-lg p-6 rounded-xl space-y-4"
        >

            <h2 className="text-2xl font-bold">
                Book Mentorship Session
            </h2>

            <input
                type="text"
                name="title"
                placeholder="Session Title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded"
            />

            <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded"
            />

            <label className="block font-semibold">
                Session Start Time
            </label>

            <input
                type="datetime-local"
                name="scheduledTime"
                value={form.scheduledTime}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded"
            />

            <label className="block font-semibold">
                Session End Time
            </label>

            <input
                type="datetime-local"
                name="scheduledEndTime"
                value={form.scheduledEndTime}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded"
            />

            <button
                type="submit"
                disabled={loading}
                className="bg-indigo-600 text-white px-5 py-3 rounded disabled:opacity-50"
            >
                {loading ? "Booking..." : "Book Session"}
            </button>

        </form>
    );
}

export default BookingForm;
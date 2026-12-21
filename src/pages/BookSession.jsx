import { useNavigate, useParams } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

import BookingForm from "../components/BookingForm";

import { createSession } from "../services/sessionService";

import toast from "react-hot-toast";

function BookSession() {

    const { mentorId } = useParams();

    const { user } = useAuth();

    const navigate = useNavigate();

    const handleBooking = async (data) => {

        try {

            await createSession(data);

            toast.success("Session Booked Successfully");

            navigate("/student/dashboard");

        } catch (error) {

            toast.error("Session Booking Failed");

        }
    };

    return (

        <div className="max-w-2xl mx-auto py-12">

            <BookingForm

                mentorId={mentorId}

                studentId={user.id}

                onSubmit={handleBooking}

            />

        </div>

    );
}

export default BookSession;
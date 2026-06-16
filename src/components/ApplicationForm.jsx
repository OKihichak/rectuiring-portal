import { useState } from "react";
import { useNavigate } from "react-router-dom";



const ApplicationForm = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        expectedSalary: "",
        linkedin: "",
        coverLetter: "",
        cv: null,
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log(formData);

        navigate("/application-success");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl border border-slate-200 p-8 space-y-6"
        >
            <div className="grid md:grid-cols-2 gap-6">
                <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="border rounded-lg p-4 w-full"
                    required
                />

                <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="border rounded-lg p-4 w-full"
                    required
                />
            </div>

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="border rounded-lg p-4 w-full"
                required
            />

            <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="border rounded-lg p-4 w-full"
                required
            />

            <input
                type="number"
                name="expectedSalary"
                placeholder="Expected Salary (€)"
                value={formData.expectedSalary}
                onChange={handleChange}
                className="border rounded-lg p-4 w-full"
            />

            <input
                type="url"
                name="linkedin"
                placeholder="LinkedIn Profile"
                value={formData.linkedin}
                onChange={handleChange}
                className="border rounded-lg p-4 w-full"
            />

            <div>
                <label className="block mb-2 font-medium">
                    Upload CV
                </label>

                <input
                    type="file"
                    name="cv"
                    accept=".pdf,.doc,.docx"
                    onChange={handleChange}
                />
            </div>

            <textarea
                rows={6}
                name="coverLetter"
                placeholder="Cover Letter"
                value={formData.coverLetter}
                onChange={handleChange}
                className="border rounded-lg p-4 w-full resize-none"
            />

            <button
                type="submit"
                className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-8
          py-4
          rounded-lg
          font-semibold
          transition
        "
            >
                Submit Application
            </button>
        </form>
    );
};

export default ApplicationForm;
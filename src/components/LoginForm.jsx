import { useState } from "react";


const LoginForm = ({ setIsLoggedIn }) => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })
    const [error, setError] = useState("");

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setIsSubmitting(true);
            setError("")

            const response = await fetch("http://localhost:4040/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!response.ok) throw new Error(result.message);

            setIsLoggedIn(true);
            console.log(result)
        } catch (error) {
           setError(error.message)
        } finally {
            setIsSubmitting(false)
        }


    }
    return (
        <form onSubmit={handleSubmit} className="p-3 bg-slate-200 rounded-lg flex flex-col gap-5 justify-center items-center">
            <h1 className="text-3xl font-semibold">Login here!</h1>
            <div className="flex flex-col gap-1">
                <label htmlFor="phone">Email</label>
                <input type="text" name="email" onChange={handleOnChange} value={formData?.email} placeholder="example@gmail.com" className="border w-sm px-3 h-10 rounded-sm" />
            </div>
            <div className="flex flex-col gap-1">
                <label htmlFor="password">Password</label>
                <input type="text" name="password" onChange={handleOnChange} value={formData?.password} placeholder="Enter your password" className="border w-sm px-3 h-10 rounded-sm" />
            </div>
            {error && <p>{error}</p>}
            <button disabled={isSubmitting} type="submit" className="px-5 py-2 disabled:bg-gray-400 bg-blue-600 text-white rounded-sm">{isSubmitting ? "Submitting..." : "Login"}</button>
        </form>
    );
};

export default LoginForm;
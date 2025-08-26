import React from "react";

const Input = ({ label, error, ...props }) => {
    return (
        <div className="mb-4">
            <label className="block mb-1 font-medium">{label}</label>
            <input
                className={`w-full p-2 border rounded ${
                    error ? "border-red-500" : "border-gray-300"
                }`}
                {...props}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
};

export default Input;
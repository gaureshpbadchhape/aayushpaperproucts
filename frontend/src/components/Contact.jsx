import React, { useState, useEffect } from "react";
import axios from "axios";
import validator from "validator";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const { email, phone } = formData;

    if (!validator.isEmail(email)) {
      setErrorMessage("Please enter a valid email address.");
      return false;
    }

    // Validate phone: using isMobilePhone (supports many locales)
    // For example, 'any' locale for general validation
    if (!validator.isMobilePhone(phone, "any")) {
      setErrorMessage("Please enter a valid phone number.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    if (!validateForm()) return;

    try {
      const response = await axios.post(`${backendUrl}/contact`, formData);

      console.log("Success:", response.data);

      setSuccessMessage("Form submitted successfully!");
      setErrorMessage("");
      setFormData({
        name: "",
        phone: "",
        email: "",
        address: "",
        message: "",
      });
    } catch (error) {
      console.error(error.message);
      setErrorMessage(error.message);
      setSuccessMessage("");
    }
  };

  useEffect(() => {
    if (successMessage || errorMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage("");
        setErrorMessage("");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [successMessage, errorMessage]);

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4 text-white hover:scale-105 transform transition duration-200">
      <h2 className="text-2xl md:text-2xl font-bold text-center text-[#F4A300]">
        Contact
      </h2>

      {successMessage && (
        <div className="mb-4 w-full max-w-lg text-green-700 bg-green-100 border border-green-400 px-4 py-2 rounded">
          {successMessage}
        </div>
      )}
      {errorMessage && (
        <div className="mb-4 w-full max-w-lg text-red-700 bg-red-100 border border-red-400 px-4 py-2 rounded">
          {errorMessage}
        </div>
      )}

      <form
        className="w-full max-w-lg bg-white rounded-lg p-8 text-black shadow-lg space-y-4"
        onSubmit={handleSubmit}
      >
        {/* Name */}
        <div>
          <label className="block font-medium mb-1 text-base">Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            required
            onChange={handleChange}
            className="w-full text-sm border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            placeholder="Enter your name"
          />
        </div>

        {/* Email and Phone */}
        <div className="flex flex-col sm:flex-row sm:space-x-6 space-y-4 sm:space-y-0">
          <div className="w-full">
            <label className="block font-medium mb-1 text-base">Email:</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full text-sm border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter your email"
            />
          </div>

          <div className="w-full">
            <label className="block font-medium mb-1 text-base">
              Phone Number:
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full text-sm border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter your number"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block font-medium mb-1 text-base">Address:</label>
          <input
            type="text"
            name="address"
            required
            value={formData.address}
            onChange={handleChange}
            className="w-full text-sm border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            placeholder="Enter your address"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block font-medium mb-1 text-base">
            Your Message:
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full text-sm border border-gray-300 rounded px-3 py-2 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-red-400"
            placeholder="Enter your message"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-[#F4A300] text-white font-semibold py-2 px-4 rounded hover:bg-yellow-500 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Contact;

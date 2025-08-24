// pages/contact.js
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // You can add API call here to send form data
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-md border-2 border-purple-200 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-purple-700">Contact Us</h1>
      <p className="text-gray-700">
        📧 Email: <span className="font-medium">support@studentfreelancer.com</span>
      </p>
      <p className="text-gray-700">
        📞 Phone: <span className="font-medium">+91 98765 43210</span>
      </p>
      <p className="mt-4 text-gray-600">We'd love to hear your feedback and help you with your freelancing journey!</p>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="name">
            Name
          </label>
          <input
            className="w-full border border-purple-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-200"
            type="text"
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="email">
            Email
          </label>
          <input
            className="w-full border border-purple-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-200"
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="message">
            Message
          </label>
          <textarea
            className="w-full border border-purple-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-200"
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            required
          />
        </div>
        <button
          type="submit"
          className="bg-purple-600 text-white px-6 py-2 rounded font-semibold hover:bg-purple-700 transition"
        >
          Send
        </button>
        {submitted && (
          <p className="text-green-600 mt-2">Thank you for contacting us!</p>
        )}
      </form>
    </div>
  );
}

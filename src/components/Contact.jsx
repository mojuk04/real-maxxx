import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form logic here (e.g., EmailJS or a backend API)
    console.log("Form Submitted:", formData);
    alert("Message sent successfully!");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-blue-950 py-20 px-6 h-120 flex place-items-center">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Get in touch
          </h1>
          <p className="text-white max-w-2xl mx-auto text-lg">
            Have questions about a property or want to list your home? Our team
            is here to help you navigate the market.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-16 px-6 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information Cards */}
          <div className="space-y-6">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-600 rounded-lg text-white">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#0a1122]">Email Us</h3>
                  <p className="text-gray-600">support@realmaxx.com</p>
                  <p className="text-gray-600">sales@realmaxx.com</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-600 rounded-lg text-white">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#0a1122]">Call Us</h3>
                  <p className="text-gray-600">+234 812 774 3184</p>
                  <p className="text-gray-600">Mon-Fri: 9am - 6pm</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-600 rounded-lg text-white">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#0a1122]">Visit Us</h3>
                  <p className="text-gray-600">1, Akobo Estate, Ibadan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Inquiry about..."
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="How can we help you?"
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-max px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all flex items-center justify-center space-x-2 active:scale-95"
              >
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;

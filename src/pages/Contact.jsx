import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-dark to-dark-gray text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contact <span className="text-primary-yellow">Us</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto text-gray-300">
            Get in touch with us for news tips, advertising, or any inquiries
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="card p-6 text-center">
              <div className="w-12 h-12 bg-primary-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-dark" />
              </div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-gray-600">+977-41-520XXX</p>
              <p className="text-gray-600">+977-41-521XXX</p>
            </div>
            <div className="card p-6 text-center">
              <div className="w-12 h-12 bg-primary-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-dark" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-gray-600">info@hamarmadhesh.com</p>
              <p className="text-gray-600">support@hamarmadhesh.com</p>
            </div>
            <div className="card p-6 text-center">
              <div className="w-12 h-12 bg-primary-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-dark" />
              </div>
              <h3 className="font-semibold mb-2">Office</h3>
              <p className="text-gray-600">Janakpur, Madhesh</p>
              <p className="text-gray-600">Province, Nepal</p>
            </div>
            <div className="card p-6 text-center">
              <div className="w-12 h-12 bg-primary-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-dark" />
              </div>
              <h3 className="font-semibold mb-2">Working Hours</h3>
              <p className="text-gray-600">Sun-Fri: 9AM-6PM</p>
              <p className="text-gray-600">Sat: Closed</p>
            </div>
          </div>

          {/* Contact Form & Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="card p-8">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center"
                >
                  Send Message
                  <Send className="ml-2 w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="card p-4 h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114502.38764277355!2d85.7416843!3d26.7269992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ec1b8b3e3d7e7b%3A0x9d7e5b5f5d3b5f5d!2sJanakpur%2C%20Nepal!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                className="rounded-lg"
                title="HamarMadhesh Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
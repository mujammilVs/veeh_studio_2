import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";
import bgslide from "../assets/slider-1.webp";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const offices = [
    {
      city: "London",
      address: "2334 Peterson Street Kingston UK London",
      phone: "+44 1123-2234-21",
      email: "london@arki.com",
      hours: "Mon - Fri: 9:00 AM - 6:00 PM",
    },
    {
      city: "New York",
      address: "123 Broadway Street, New York, NY 10001",
      phone: "+1 (555) 123-4567",
      email: "newyork@arki.com",
      hours: "Mon - Fri: 9:00 AM - 6:00 PM",
    },
    {
      city: "Dubai",
      address: "456 Sheikh Zayed Road, Dubai, UAE",
      phone: "+971 4 123 4567",
      email: "dubai@arki.com",
      hours: "Sun - Thu: 9:00 AM - 6:00 PM",
    },
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section
        className="py-28 bg-gray-900 text-white text-center"
        style={{
          backgroundImage: `url(${bgslide})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-light tracking-wider mb-4">Contact</h1>
          <p className="text-xl text-gray-300 tracking-wider">
            Get In Touch With Us
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <div className="mb-12">
                <div className="w-16 h-px bg-black mb-8"></div>
                <h2 className="text-4xl font-light tracking-wider mb-6">
                  Let's Start a Conversation
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  We're here to help bring your architectural vision to life.
                  Reach out to discuss your project, ask questions, or schedule
                  a consultation with our team.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-200"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-200 resize-vertical"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center space-x-2 bg-black text-white px-8 py-3 hover:bg-gray-800 transition-colors duration-200 tracking-wider"
                >
                  <span>Send Message</span>
                  <Send size={16} />
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <div className="mb-12">
                <div className="w-16 h-px bg-black mb-8"></div>
                <h2 className="text-4xl font-light tracking-wider mb-6">
                  Our Offices
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Visit us at one of our global locations or reach out through
                  any of our contact channels.
                </p>
              </div>

              <div className="space-y-8">
                {offices.map((office, index) => (
                  <div key={index} className="p-6 bg-gray-50">
                    <h3 className="text-xl font-medium mb-4 tracking-wider">
                      {office.city}
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <MapPin size={18} className="text-gray-500 mt-1" />
                        <span className="text-gray-700">{office.address}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone size={18} className="text-gray-500" />
                        <a
                          href={`tel:${office.phone}`}
                          className="text-gray-700 hover:text-black transition-colors duration-200"
                        >
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail size={18} className="text-gray-500" />
                        <a
                          href={`mailto:${office.email}`}
                          className="text-gray-700 hover:text-black transition-colors duration-200"
                        >
                          {office.email}
                        </a>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Clock size={18} className="text-gray-500" />
                        <span className="text-gray-700">{office.hours}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light tracking-wider mb-6">Find Us</h2>
            <p className="text-xl text-gray-600">Our main office in London</p>
          </div>

          <div className="aspect-video bg-gray-300 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin size={48} className="text-gray-500 mx-auto mb-4" />
              <p className="text-gray-600">Interactive Map Coming Soon</p>
              <p className="text-sm text-gray-500 mt-2">
                2334 Peterson Street, Kingston UK London
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light tracking-wider mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Common questions about our services and process
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  question: "What is your design process?",
                  answer:
                    "Our design process begins with understanding your vision and requirements, followed by concept development, design refinement, and final implementation with ongoing support.",
                },
                {
                  question: "How long does a typical project take?",
                  answer:
                    "Project timelines vary depending on scope and complexity. Residential projects typically take 3-6 months, while commercial projects can range from 6-18 months.",
                },
                {
                  question: "Do you work internationally?",
                  answer:
                    "Yes, we have offices in London, New York, and Dubai, and we work on projects globally. We have experience with international building codes and regulations.",
                },
                {
                  question: "What is included in your consultation?",
                  answer:
                    "Our initial consultation includes site evaluation, discussion of your vision and requirements, preliminary concepts, and a detailed proposal with timeline and budget estimates.",
                },
              ].map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-6">
                  <h4 className="text-lg font-medium mb-3 text-gray-800">
                    {faq.question}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

import React, { useState } from "react";
import img from "../assets/img/about.png";
import Button from "../layouts/Button";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { FaFacebook, FaInstagram, FaTwitter, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const About = () => {
  const [activeTab, setActiveTab] = useState('about');

  const stats = [
    { number: "5+", label: "Years Experience" },
    { number: "1000+", label: "Happy Customers" },
    { number: "50+", label: "Menu Items" },
    { number: "24/7", label: "Delivery Service" }
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row justify-center items-center lg:px-32 px-5 py-10">
          <div className="lg:w-1/2">
            <img src="https://bonmasala.com/wp-content/uploads/2022/06/palak-paneer.jpg" alt="Restaurant" className="rounded-4xl shadow-xl mt-20.5" />
            
          </div>

          <div className="lg:w-1/2 space-y-6 lg:pt-14 lg:pl-10">
            <h1 className="font-bold text-5xl text-center md:text-start text-red-600">
          About Us
        </h1>
        
            <p className="text-gray-600 text-lg">
              Welcome to our culinary haven, where passion meets flavor. We take pride in serving authentic cuisine with a modern twist, creating memorable dining experiences for our valued customers.
            </p>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <h3 className="text-2xl font-bold text-red-600">{stat.number}</h3>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Tabs Section */}
        <div className="lg:px-32 px-5 py-10">
          <div className="flex justify-center space-x-4 mb-8">
            <button
              onClick={() => setActiveTab('about')}
              className={`px-6 py-2 rounded-full ${
                activeTab === 'about' ? 'bg-red-600 text-white' : 'bg-gray-200'
              }`}
            >
              About
            </button>
            <button
              onClick={() => setActiveTab('location')}
              className={`px-6 py-2 rounded-full ${
                activeTab === 'location' ? 'bg-red-600 text-white' : 'bg-gray-200'
              }`}
            >
              Location
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-6 py-2 rounded-full ${
                activeTab === 'contact' ? 'bg-red-600 text-white' : 'bg-gray-200'
              }`}
            >
              Contact
            </button>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            {activeTab === 'about' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-gray-800">Our Story</h2>
                <p className="text-gray-600">
                  Founded by Faizan Iqbal Rather, our restaurant has been serving authentic Kashmiri cuisine since 2018. We believe in using the finest local ingredients to create dishes that tell the story of our rich culinary heritage.
                </p>
                <h3 className="text-xl font-semibold text-gray-800 mt-6">Services Available:</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Home delivery across Jammu and Kashmir</li>
                  <li>Dine-in experience with comfortable seating</li>
                  <li>Special catering services for events</li>
                  <li>Online ordering system</li>
                  <li>Custom menu options for special occasions</li>
                </ul>
              </div>
            )}

            {activeTab === 'location' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-gray-800">Find Us</h2>
                <div className="flex items-center space-x-2 text-gray-600">
                  <FaMapMarkerAlt className="text-red-600" />
                  <p>Near Jamia Masjid Lower Munda, Anantnag, Jammu and Kashmir</p>
                </div>
                <div className="mt-4">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.7152088738!2d75.1547!3d33.7297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDQzJzQ2LjkiTiA3NcKwMDknMTYuOSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    className="rounded-lg"
                  ></iframe>
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-800">Get in Touch</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <FaPhone className="text-red-600" />
                      <p className="text-gray-600">+91 7006822194</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FaEnvelope className="text-red-600" />
                      <p className="text-gray-600">ratherfxyz@gmail.com</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-800">Follow Us</h3>
                    <div className="flex space-x-4">
                      <a href="#" className="text-gray-600 hover:text-red-600">
                        <FaFacebook size={24} />
                      </a>
                      <a href="#" className="text-gray-600 hover:text-red-600">
                        <FaInstagram size={24} />
                      </a>
                      <a href="#" className="text-gray-600 hover:text-red-600">
                        <FaTwitter size={24} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center py-10">
          <button className="bg-red-600 text-white px-8 py-3 rounded-full hover:bg-red-700 transition-colors">
            <a href="https://en.wikipedia.org/wiki/Food">Learn More About Our Cuisine</a>
          </button>
        </div>
      </div>
      <Footer />
      </>
  );
};

export default About;
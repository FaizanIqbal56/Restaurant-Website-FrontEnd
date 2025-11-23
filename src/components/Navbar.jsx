import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { BiRestaurant } from "react-icons/bi";
import { FaUserCircle } from "react-icons/fa";
import { FaSignOutAlt } from "react-icons/fa";
import SignUp from './SignUp';
import { useAppContext } from '../context/AppContext';

export default function Navbar() {
  const [showSignUp, setShowSignUp] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const { userData, signOut } = useAppContext();

  const handleSignOut = () => {
    signOut();
    setShowUserDropdown(false);
    // Show success notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    notification.textContent = 'Signed out successfully!';
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-red-800 shadow-[0_3px_10px_rgb(0,0,0,0.2)] text-white">
      <div className="flex flex-row justify-between p-5 md:px-30 px-5">
        <div className="flex flex-row items-center cursor-pointer">
          <span>
            <BiRestaurant size={32} />
          </span>
          <h1 className="text-xl font-semibold ml-2">GHOST</h1>
        </div>
        <nav className="flex list-none items-center relative">
          <Link to="/"><li className="pr-9 text-lg">Home</li></Link>
          <Link to="/Menu"><li className="pr-9 text-lg">Menu</li></Link>
          <Link to="/About"><li className="pr-9 text-lg">About</li></Link>
          <Link to="/Review"><li className="pr-9 text-lg">Review</li></Link>
          {!userData && (
            <button 
              onClick={() => setShowSignUp(true)}
              className="bg-white text-red-800 px-4 py-2 rounded-md hover:bg-gray-100 transition-colors ml-4"
            >
              Sign Up
            </button>
          )}
          {userData && (
            <div className="relative ml-4">
              <button
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="flex items-center focus:outline-none"
              >
                {userData.img ? (
                  <img src={userData.img} alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                ) : (
                  <FaUserCircle size={32} className="text-white hover:text-gray-200" />
                )}
              </button>
              {showUserDropdown && (
                <div className="absolute right-0 mt-3 w-80 bg-white text-black rounded-2xl shadow-2xl p-6 z-50 min-w-max border border-gray-200 flex flex-col items-center animate-fade-in">
                  <div className="flex flex-col items-center mb-4">
                    {userData.img ? (
                      <img src={userData.img} alt="User" className="w-20 h-20 rounded-full border-4 border-red-800 object-cover mb-2" />
                    ) : (
                      <FaUserCircle size={60} className="text-red-800 mb-2" />
                    )}
                    <div className="font-semibold text-xl text-red-800">{userData.name}</div>
                    <div className="text-sm text-gray-500">{userData.email}</div>
                  </div>
                  <div className="w-full mb-2 flex flex-col gap-1">
                    <div><span className="font-semibold">Phone:</span> {userData.phone}</div>
                    <div><span className="font-semibold">Address:</span> {userData.address}</div>
                  </div>
                  <div className="flex gap-2 w-full">
                    <button
                      onClick={() => setShowUserDropdown(false)}
                      className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 font-semibold"
                    >
                      Close
                    </button>
                    <button
                      onClick={handleSignOut}
                      className="flex-1 bg-red-800 text-white py-2 rounded-lg hover:bg-red-700 font-semibold flex items-center justify-center gap-2"
                    >
                      <FaSignOutAlt /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
      {showSignUp && <SignUp onClose={() => setShowSignUp(false)} />}
    </header>
  );
}

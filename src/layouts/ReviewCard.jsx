import React from "react";
import { FaUserCircle, FaTrash } from "react-icons/fa";
import { useAppContext } from "../context/AppContext";

const ReviewCard = ({ img, name, text, date, reviewId, canDelete }) => {
  const { deleteReview } = useAppContext();

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      deleteReview(reviewId);
      // Show success notification
      const notification = document.createElement('div');
      notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
      notification.textContent = 'Review deleted successfully!';
      document.body.appendChild(notification);
      setTimeout(() => {
        notification.remove();
      }, 3000);
    }
  };

  return (
    <div className="w-full bg-white border border-gray-200 p-6 rounded-xl shadow-md flex flex-col gap-4 hover:shadow-lg transition-all relative">
      {canDelete && (
        <button
          onClick={handleDelete}
          className="absolute top-2 right-2 text-red-600 hover:text-red-800 transition-colors"
          title="Delete review"
        >
          <FaTrash size={16} />
        </button>
      )}
      <div className="flex items-center mb-2">
        {img ? (
          <img className="rounded-full w-14 h-14 object-cover border-2 border-red-600" src={img} alt={name} />
        ) : (
          <FaUserCircle size={56} className="text-red-600 bg-white rounded-full border-2 border-red-600" />
        )}
        <div className="ml-4">
          <h3 className="font-semibold text-lg text-red-800">{name}</h3>
          {date && <p className="text-xs text-gray-500">{date}</p>}
        </div>
      </div>
      <p className="text-gray-700 text-base">{text}</p>
    </div>
  );
};

export default ReviewCard; 
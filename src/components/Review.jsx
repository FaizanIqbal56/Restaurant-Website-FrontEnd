import React, { useState } from "react";
import ReviewCard from "../layouts/ReviewCard";
import { useAppContext } from "../context/AppContext";
import img1 from "../assets/img/pic1.png";
import img2 from "../assets/img/pic2.png";
import img3 from "../assets/img/pic3.png";
import Navbar from "./Navbar";
import Footer from "./Footer";

const defaultReviews = [
  {
    name: "Tabasum",
    img: img1,
    text: "The food was absolutely delicious and the service was top-notch! Highly recommended for authentic Kashmiri cuisine.",
  },
  {
    name: "Arhan",
    img: img2,
    text: "Loved the ambiance and the variety of dishes. The Rogan Josh is a must-try! Will visit again soon.",
  },
  {
    name: "Nadia",
    img: img3,
    text: "Quick delivery and fresh food. The Dum Aloo reminded me of home. Great experience overall!",
  },
];

const Review = () => {
  const { userData, reviews, addReview } = useAppContext();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewText, setReviewText] = useState("");

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!userData) {
      const notification = document.createElement('div');
      notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
      notification.textContent = 'Please sign up first to post a review!';
      document.body.appendChild(notification);
      setTimeout(() => {
        notification.remove();
      }, 3000);
      return;
    }

    const newReview = {
      id: Date.now(),
      text: reviewText,
      user: {
        ...userData,
        img: userData.img || null,
      },
      date: new Date().toLocaleDateString()
    };

    addReview(newReview);
    setReviewText("");
    setShowReviewForm(false);

    // Show success notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    notification.textContent = 'Review posted successfully!';
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col items-center justify-center md:px-32 px-5 bg-gray-50 mt-24">
        <h1 className="text-4xl font-bold text-red-800 text-center lg:pt-16 pt-24 pb-4 drop-shadow-lg">
          Customer Reviews
        </h1>
        <p className="text-lg text-gray-700 text-center mb-10 max-w-2xl">
          See what our customers have to say about their experience with our food and service. We value your feedback!
        </p>

        {/* All Reviews Section */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-5 mb-8">
          {/* Default Testimonials */}
          {defaultReviews.map((review, idx) => (
            <ReviewCard key={idx} img={review.img} name={review.name} text={review.text} />
          ))}
          {/* User Reviews */}
          {reviews.length === 0 && (
            <div className="col-span-full text-center text-gray-500">No user reviews yet. Be the first to write one!</div>
          )}
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              img={review.user.img}
              name={review.user.name}
              text={review.text}
              date={review.date}
              reviewId={review.id}
              canDelete={userData && userData.email === review.user.email}
            />
          ))}
        </div>

        <button
          onClick={() => setShowReviewForm(true)}
          className="mb-16 px-6 py-3 bg-red-800 text-white rounded-full hover:bg-red-700 shadow-lg transition-all"
        >
          Write a Review
        </button>

        {showReviewForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg w-96">
              <h2 className="text-2xl font-bold mb-4 text-red-800">Write Your Review</h2>
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-gray-700">Your Review</label>
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full p-2 border rounded h-32"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-red-800 text-white rounded hover:bg-red-700"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Review;
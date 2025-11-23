
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

const features = [
  {
    title: "Fast Delivery",
    description: "Get your food delivered hot and fresh, right to your doorstep.",
    icon: "🚚"
  },
  {
    title: "Authentic Cuisine",
    description: "Enjoy traditional Kashmiri dishes made with love and local ingredients.",
    icon: "🍲"
  },
  {
    title: "24/7 Support",
    description: "We are here to help you anytime, any day.",
    icon: "📞"
  }
];

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
       <div className=" min-h-screen flex flex-row justify-between items-center lg:px-32 px-5 bg-[url('./assets/img/hero.jpg')] bg-cover bg-no-repeat ">
      <div className=" w-full lg:w-2/3 space-y-5">
        <h1 className=" text-red-700 font-semibold text-6xl">
          Elevate Your Inner Foodie with Every Bite.
        </h1>
        <p className="text-2xl text-white font-bold text-3xl ">
          Delicious Meals. Delivered Fast. Made with Love
        </p>
        
      </div>
    </div>
      
      {/* Welcome and Features Section */}
      <section className="w-full flex flex-col items-center justify-center bg-gray-50 py-16 px-4">
        <h1 className="text-5xl font-bold text-red-800 mb-4 text-center">Welcome to GHOST</h1>
        <p className="text-lg text-gray-700 mb-6 max-w-xl text-center">Experience the best cuisine, delivered with love and care. Order your favorite dishes and enjoy a memorable meal at home!</p>
        <button
          className="bg-red-700 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg hover:bg-red-800 transition-colors mb-12"
          onClick={() => navigate('/Menu')}
        >
          Order Now
        </button>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white rounded-xl p-8 flex flex-col items-center shadow-md hover:shadow-lg transition-all">
              <div className="text-4xl mb-2">{feature.icon}</div>
              <h3 className="text-xl font-bold text-red-800 mb-1">{feature.title}</h3>
              <p className="text-gray-700 text-center">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Home;





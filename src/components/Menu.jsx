import React, { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { FaShoppingCart, FaPlus, FaSearch, FaFilter, FaTrash } from 'react-icons/fa';
import OrderForm from './OrderForm';
import OrderBill from './OrderBill';

// Default dishes data
const defaultDishes = [
  
 
  {
    title: "Dosa",
    price: "110",
    img: "https://img.freepik.com/premium-photo/tasty-chutney-masala-dosa-south-indian-food-masala-dosa-picture-photography_1020697-133204.jpg",
    category: "Veg",
    description: " A thin, crispy crepe made from fermented rice and lentil batter, often served with spiced mashed potatoes and coconut chutney. It is a staple breakfast item in South India."
  },
  {
    title: "Paneer Tikka",
    price: "120",
    img: "https://tse4.mm.bing.net/th/id/OIP.HHxTqk_WBgTI3qrkzYFuPAHaLH?w=800&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "Veg",
    description: "Cubes of marinated paneer (Indian cottage cheese) grilled or baked, often served as an appetizer with mint chutney"
  },
  {
    title: "Idli",
    price: "130",
    img: "https://boldoutline.in/wp-content/uploads/2020/01/web-cover-57.jpg",
    category: "Veg",
    description: "Soft, steamed rice cakes made from fermented batter, typically served with sambar (a lentil stew) and coconut chutney. It is a popular breakfast item in South India."
  },
   {
    title: "Chicken Tikka",
    price: "350",
    img: "https://www.kitchensanctuary.com/wp-content/uploads/2020/07/Chicken-Tikka-Skewers-tall-FS-87.jpg",
    category: "Non-Veg",
    description: "Chicken marinated in spices and grilled"
  },
  {
    title: "Kababji platteer",
    price: "280",
    img: "https://www.kababjiarabia.com/wp-content/uploads/2020/06/Kababji-Platter-Half-1000x600.jpg",
    category: "Non-Veg",
    description: "Spicy and flavorful crushed meat"
  },
  {
    title: "Biryani",
    price: "200",
    img: "https://feeds.abplive.com/onecms/images/uploaded-images/2023/10/11/fa6be68d80b1f9676ece11173a8b6ded1697004727372557_original.jpg",
    category: "Non-Veg",
    description: "chicken biryani is a delicious and aromatic rice dish that is a popular and beloved dish in the Indian subcontinent."
  },
  {
    title: "Rogan Josh",
    price: "300",
    img: "https://cdn.shopify.com/s/files/1/2313/8987/articles/Rogan_Josh_01_copy_1000x1000.jpg?v=1625548245",
    category: "Non-Veg",
    description: "A flavorful lamb curry from Kashmiri cuisine, known for its aromatic spices and rich gravy."
  },
  {
    title: "Palak Paneer",
    price: "190",
    img: "https://bonmasala.com/wp-content/uploads/2022/06/palak-paneer.jpg",
    category: "Veg",
    description: "A vegetarian dish made with paneer in a creamy spinach sauce, often enjoyed with roti or naan."
  },
  {
    title: "Cali Cheese Burger",
    price: "80",
    img: "https://th.bing.com/th/id/OIP.9UMDE7dKI25pVl90hBkc1wHaE8?w=266&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    category: "Veg",
    description: "Filled with cheese and veggies"
  },
  {
    title: "Roasted Chicken",
    price: "310",
    img: "https://th.bing.com/th/id/R.28956b178d07d03ff0cef40c5b28f522?rik=Frb8aJ8Nr6nMtA&riu=http%3a%2f%2fwww.themeatbox.co.nz%2fcdn%2fshop%2farticles%2fBest_meat_we_have_had_in_a_very_long_time._Cuts_are_amazing_fast_and_fresh_._I_won_t_buy_anywhere_else_now_.._thank_you_The_Meat_Box._I_m_telling_everyone_4_1024x1024.png%3fv%3d1605651457&ehk=xgw7xb3%2fEBM5h0grUEc8%2fH3peJLNZ6k7R14CqxLHUhc%3d&risl=&pid=ImgRaw&r=0",
    category: "Non-Veg",
    description: "roadted chicken with smokey, creamy texture and rich flavor"
  },
  {
    title: "Shahi Paneer",
    price: "250",
    img: "https://tse4.mm.bing.net/th/id/OIP.NhrR1s7DOunHxFNQkbYqCgHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "Veg",
    description: "Traditional Indian dish known for its creamy texture and rich flavor"
  },
  {
    title: "Dum Aloo",
    price: "210",
    img: "https://www.theculinarypeace.com/wp-content/uploads/2020/04/UVJK7499-1024x1002.jpg",
    category: "Veg",
    description: "Spiced potato curry"
  },
];



const Menu = () => {
  const { menuItems, addMenuItem, deleteMenuItem, verifyAdminKey } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [adminKey, setAdminKey] = useState("");
  const [itemToDelete, setItemToDelete] = useState(null);
  const [newItem, setNewItem] = useState({
    title: "",
    price: "",
    img: "",
    category: "Veg",
    description: ""
  });
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [showOrderBill, setShowOrderBill] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [allDishes, setAllDishes] = useState([...defaultDishes]);

  useEffect(() => {
    setAllDishes([...defaultDishes, ...menuItems]);
  }, [menuItems]);

  const handleAddItem = (e) => {
    e.preventDefault();
    if (verifyAdminKey(adminKey)) {
      const img = new Image();
      img.onload = () => {
        addMenuItem(newItem);
        setShowAddForm(false);
        setNewItem({ title: "", price: "", img: "", category: "Veg", description: "" });
        setAdminKey("");
      };
      img.onerror = () => {
        alert("Invalid image URL. Please provide a valid image URL.");
      };
      img.src = newItem.img;
    } else {
      alert("Invalid admin key!");
    }
  };

  const handleDeleteItem = (index) => {
    setItemToDelete(index);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (verifyAdminKey(adminKey)) {
      deleteMenuItem(itemToDelete);
      setShowDeleteModal(false);
      setAdminKey("");
      setItemToDelete(null);
      // Show success notification
      const notification = document.createElement('div');
      notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
      notification.textContent = 'Menu item deleted successfully!';
      document.body.appendChild(notification);
      setTimeout(() => {
        notification.remove();
      }, 3000);
    } else {
      alert("Invalid admin key!");
    }
  };

  const addToCart = (item) => {
    setCart([...cart, item]);
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    notification.textContent = 'Item added to cart!';
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const handlePlaceOrder = (orderData) => {
    setCurrentOrder(orderData);
    setShowOrderForm(false);
    setShowOrderBill(true);
    setCart([]); // Clear cart after order is placed
  };

  const filteredDishes = allDishes.filter(dish => {
    const matchesSearch = dish.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || dish.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const cartTotal = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 mt-16" >
        {/* Hero Section */}
        <div className="bg-red-800 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Menu</h1>
            <p className="text-xl">Discover our authentic cuisine</p>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search dishes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 pl-10 rounded-lg border focus:outline-none focus:border-red-500"
                />
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
              </div>
            </div>
            <div className="flex gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 rounded-lg border focus:outline-none focus:border-red-500"
              >
                <option value="All">All Categories</option>
                <option value="Veg">Vegetarian</option>
                <option value="Non-Veg">Non-Vegetarian</option>
              </select>
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-red-800 text-white rounded-lg hover:bg-red-700"
              >
                <FaPlus /> Add Item
              </button>
              <button
                onClick={() => setShowCart(true)}
                className="flex items-center gap-2 px-4 py-2 bg-green-800 text-white rounded-lg hover:bg-green-700"
              >
                <FaShoppingCart /> Cart ({cart.length})
              </button>
            </div>
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDishes.map((item, index) => {
              const isCustomItem = index >= defaultDishes.length;
              return (
                <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform hover:scale-105 relative">
                  {isCustomItem && (
                    <button
                      onClick={() => handleDeleteItem(index - defaultDishes.length)}
                      className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors z-10"
                      title="Delete item"
                    >
                      <FaTrash size={14} />
                    </button>
                  )}
                  <img src={item.img} alt={item.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      <span className="px-2 py-1 text-sm rounded-full bg-red-100 text-red-800">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-red-800">₹{item.price}</span>
                      <button
                        onClick={() => addToCart(item)}
                        className="px-4 py-2 bg-red-800 text-white rounded-lg hover:bg-red-700"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cart Modal */}
        {showCart && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg w-full max-w-md mx-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Your Cart</h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              {cart.length === 0 ? (
                <p>Your cart is empty</p>
              ) : (
                <>
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {cart.map((item, index) => (
                      <div key={index} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                        <div>
                          <h3 className="font-semibold">{item.title}</h3>
                          <p className="text-sm text-gray-600">{item.category}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-semibold">₹{item.price}</span>
                          <button
                            onClick={() => removeFromCart(index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 mt-4">
                    <div className="flex justify-between font-bold text-lg mb-4">
                      <span>Total:</span>
                      <span>₹{cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-end space-x-4">
                      <button
                        onClick={() => setShowCart(false)}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800"
                      >
                        Continue Shopping
                      </button>
                      <button
                        onClick={() => {
                          setShowCart(false);
                          setShowOrderForm(true);
                        }}
                        className="px-6 py-2 bg-red-800 text-white rounded-lg hover:bg-red-700"
                      >
                        Place Order
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Add Item Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg w-96">
              <h2 className="text-2xl font-bold mb-4">Add New Menu Item</h2>
              <form onSubmit={handleAddItem} className="space-y-4">
                <div>
                  <label className="block text-gray-700">Admin Key</label>
                  <input
                    type="password"
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700">Title</label>
                  <input
                    type="text"
                    value={newItem.title}
                    onChange={(e) =>
                      setNewItem({ ...newItem, title: e.target.value })
                    }
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700">Price (₹)</label>
                  <input
                    type="number"
                    value={newItem.price}
                    onChange={(e) =>
                      setNewItem({ ...newItem, price: e.target.value })
                    }
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700">Category</label>
                  <select
                    value={newItem.category}
                    onChange={(e) =>
                      setNewItem({ ...newItem, category: e.target.value })
                    }
                    className="w-full p-2 border rounded"
                    required
                  >
                    <option value="Veg">Vegetarian</option>
                    <option value="Non-Veg">Non-Vegetarian</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700">Description</label>
                  <textarea
                    value={newItem.description}
                    onChange={(e) =>
                      setNewItem({ ...newItem, description: e.target.value })
                    }
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700">Image URL</label>
                  <input
                    type="text"
                    value={newItem.img}
                    onChange={(e) =>
                      setNewItem({ ...newItem, img: e.target.value })
                    }
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-red-800 text-white rounded hover:bg-red-700"
                  >
                    Add Item
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg w-96">
              <h2 className="text-2xl font-bold mb-4 text-red-800">Delete Menu Item</h2>
              <p className="text-gray-700 mb-6">Are you sure you want to delete this menu item? This action cannot be undone.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700">Admin Key</label>
                  <input
                    type="password"
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                    className="w-full p-2 border rounded"
                    placeholder="Enter admin key to confirm deletion"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => {
                      setShowDeleteModal(false);
                      setAdminKey("");
                      setItemToDelete(null);
                    }}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmDelete}
                    className="px-4 py-2 bg-red-800 text-white rounded hover:bg-red-700"
                  >
                    Delete Item
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Order Form */}
        {showOrderForm && (
          <OrderForm
            cart={cart}
            total={cartTotal}
            onClose={() => setShowOrderForm(false)}
            onPlaceOrder={handlePlaceOrder}
          />
        )}

        {/* Order Bill */}
        {showOrderBill && currentOrder && (
          <OrderBill
            order={currentOrder}
            onClose={() => setShowOrderBill(false)}
          />
        )}
      </div>
      <Footer />
    </>
  );
};

export default Menu;


import { useState } from "react";
import "./App.css";

function App() {
  // Dark mode state
  const [darkMode, setDarkMode] = useState(false);

  // Category filter state
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Cart state
  const [cart, setCart] = useState([]);

  // Shopping items
  const items = [
    { id: 1, name: "Milk", category: "Dairy" },
    { id: 2, name: "Cheese", category: "Dairy" },
    { id: 3, name: "Apple", category: "Fruit" },
    { id: 4, name: "Banana", category: "Fruit" },
    { id: 5, name: "Bread", category: "Bakery" },
  ];

  // Toggle dark mode
  function handleToggle() {
    setDarkMode(!darkMode);
  }

  // Add item to cart
  function handleAddToCart(item) {
    setCart([...cart, item]);
  }

  // Filter items
  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className={darkMode ? "dark" : "light"}>
      <h1>Shopping App</h1>

      {/* Dark mode button */}
      <button onClick={handleToggle}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <br />
      <br />

      {/* Category filter */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Dairy">Dairy</option>
        <option value="Fruit">Fruit</option>
        <option value="Bakery">Bakery</option>
      </select>

      <h2>Products</h2>

      {/* Product list */}
      {filteredItems.map((item) => (
        <div key={item.id}>
          <p>
            {item.name} - {item.category}
          </p>

          <button onClick={() => handleAddToCart(item)}>
            Add to Cart
          </button>
        </div>
      ))}

      <h2>Cart</h2>

      {/* Cart items */}
      {cart.map((item, index) => (
        <p key={index}>{item.name} is in your cart.</p>
      ))}
    </div>
  );
}

export default App;
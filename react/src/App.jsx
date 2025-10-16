import React, { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: "$25",
    shortDesc: "Ergonomic wireless mouse",
    image: "https://via.placeholder.com/300x200",
    longDesc: "A high-quality ergonomic wireless mouse with long battery life."
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: "$75",
    shortDesc: "RGB mechanical keyboard",
    image: "https://via.placeholder.com/300x200",
    longDesc: "Durable mechanical keyboard with customizable RGB lighting."
  },
  {
    id: 3,
    name: "Gaming Headset",
    price: "$45",
    shortDesc: "Noise-cancelling headset",
    image: "https://via.placeholder.com/300x200",
    longDesc: "Comfortable gaming headset with noise cancellation and mic."
  }
];

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const openPopup = (product) => {
    setSelectedProduct(product);
  };

  const closePopup = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="App">
      {/* Header with Logo */}
      <header className="header">
        <img
          src="https://upload.wikimedia.org/wikipedia/en/d/d0/KL_University_logo.png"
          alt="KL University Logo"
          className="logo"
        />
        <h1>KL University Online Store</h1>
      </header>

      {/* Product Grid */}
      <div className="product-list">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => openPopup(product)}
          >
            <img src={product.image} alt={product.name} className="product-img" />
            <h2>{product.name}</h2>
            <p className="price">{product.price}</p>
            <p>{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {/* Pop-up Modal */}
      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup">
            <button className="close-btn" onClick={closePopup}>
              ✖
            </button>
            <img src={selectedProduct.image} alt={selectedProduct.name} className="popup-img" />
            <h2>{selectedProduct.name}</h2>
            <p className="popup-desc">{selectedProduct.longDesc}</p>
            <p className="popup-price"><strong>{selectedProduct.price}</strong></p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

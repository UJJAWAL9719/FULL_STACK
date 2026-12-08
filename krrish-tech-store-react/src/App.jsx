
import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Premium Laptop",
    category: "Laptops",
    price: 59999,
    oldPrice: 69999,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
  },
  {
    id: 2,
    name: "Smartphone Pro",
    category: "Phones",
    price: 29999,
    oldPrice: 34999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "Accessories",
    price: 2499,
    oldPrice: 3999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Accessories",
    price: 3999,
    oldPrice: 5999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 5,
    name: "Gaming Laptop",
    category: "Laptops",
    price: 79999,
    oldPrice: 89999,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600"
  },
  {
    id: 6,
    name: "Tablet",
    category: "Phones",
    price: 18999,
    oldPrice: 22999,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600"
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    category: "Accessories",
    price: 1999,
    oldPrice: 2999,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
  },
  {
    id: 8,
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 2999,
    oldPrice: 3999,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const addToCart = (product) => {
    setCart((previous) => {
      const found = previous.find((item) => item.id === product.id);

      if (found) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });

    setMessage(`${product.name} added to cart!`);
    setTimeout(() => setMessage(""), 2000);
  };

  const changeQuantity = (id, amount) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="logo">
          KRRISH <span>TECH</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>

        <a href="#cart" className="cart-button">
          🛒 Cart <span>{totalItems}</span>
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="tagline">WELCOME TO KRRISH TECH</p>

            <h1>
              Technology That
              <span> Moves You Forward.</span>
            </h1>

            <p>
              Discover the latest gadgets, smart devices and
              accessories at amazing prices.
            </p>

            <a href="#products" className="shop-button">
              Explore Products →
            </a>
          </div>

          <div className="hero-art">
            <img
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800"
              alt="Laptop"
            />
          </div>
        </section>

        <section className="features">
          <div>
            🚚 <strong>Free Delivery</strong>
            <small>On selected orders</small>
          </div>

          <div>
            🔒 <strong>Secure Payment</strong>
            <small>Safe checkout experience</small>
          </div>

          <div>
            ⭐ <strong>Quality Products</strong>
            <small>Great tech for everyone</small>
          </div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <p className="tagline">OUR COLLECTION</p>
              <h2>Explore Our Products</h2>
            </div>

            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="filters">
            {["All", "Laptops", "Phones", "Accessories"].map((item) => (
              <button
                key={item}
                className={
                  category === item ? "filter active" : "filter"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <span className="discount">SALE</span>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-photo"
                    loading="lazy"
                  />
                </div>

                <div className="product-info">
                  <small>{product.category}</small>

                  <h3>{product.name}</h3>

                  <div className="rating">
                    ★★★★★ <span>(4.8)</span>
                  </div>

                  <div className="price">
                    ₹{product.price.toLocaleString("en-IN")}
                    <del>
                      ₹{product.oldPrice.toLocaleString("en-IN")}
                    </del>
                  </div>

                  <button
                    className="add-button"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart +
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="empty">No products found.</p>
          )}
        </section>

        <section className="promo">
          <p>LIMITED TIME OFFER</p>
          <h2>Upgrade Your Tech. Upgrade Your Life.</h2>
          <span>
            Use code <strong>KRRISH10</strong> for a 10% demo discount.
          </span>
        </section>

        <section className="cart-section" id="cart">
          <p className="tagline">YOUR SHOPPING</p>
          <h2>Shopping Cart</h2>

          {cart.length === 0 ? (
            <p className="empty">
              Your cart is empty. Add some products!
            </p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <span>
                    {item.name}
                  </span>

                  <div className="quantity">
                    <button
                      onClick={() => changeQuantity(item.id, -1)}
                    >
                      −
                    </button>

                    <strong>{item.quantity}</strong>

                    <button
                      onClick={() => changeQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>

                  <strong>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}

              <h3 className="total">
                Total: ₹{totalPrice.toLocaleString("en-IN")}
              </h3>

              <button
                className="shop-button"
                onClick={() =>
                  alert(
                    "Thank you for shopping with Krrish Tech! This is a demo checkout."
                  )
                }
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </section>

        <section className="about" id="about">
          <p className="tagline">ABOUT US</p>
          <h2>Welcome to Krrish Tech</h2>

          <p>
            Your destination for modern technology, electronics
            and accessories. We make discovering your next
            favourite gadget simple.
          </p>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">
          KRRISH <span>TECH</span>
        </a>

        <p>© 2026 Krrish Tech. All rights reserved.</p>
      </footer>

      {message && <div className="toast">{message}</div>}
    </div>
  );
}

export default App;

import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

const productsList: Product[] = [
  { id: 1, name: "Apple", price: 50, quantity: 1 },
  { id: 2, name: "Banana", price: 20, quantity: 1 },
  { id: 3, name: "Mango", price: 100, quantity: 1 },
];

const ShoppingCart = () => {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    const exists = cart.find((p) => p.id === product.id);
    if (exists) {
      setCart(
        cart.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        )
      );
    } else {
      setCart([...cart, product]);
    }
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((p) => p.id !== id));
  };

  const changeQuantity = (id: number, delta: number) => {
    setCart(
      cart.map((p) =>
        p.id === id
          ? { ...p, quantity: Math.max(1, p.quantity + delta) }
          : p
      )
    );
  };

  const totalPrice = cart.reduce(
    (total, p) => total + p.price * p.quantity,
    0
  );

  return (
    <div style={{ margin: "20px" }}>
      <h2>Shopping Cart</h2>

      <h3>Products</h3>
      <ul>
        {productsList.map((p) => (
          <li key={p.id}>
            {p.name} - ₹{p.price}{" "}
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </li>
        ))}
      </ul>

      <h3>Cart</h3>
      {cart.length === 0 && <p>Cart is empty</p>}
      <ul>
        {cart.map((p) => (
          <li key={p.id}>
            {p.name} - ₹{p.price} x {p.quantity} = ₹{p.price * p.quantity}{" "}
            <button onClick={() => changeQuantity(p.id, -1)}>-</button>
            <button onClick={() => changeQuantity(p.id, +1)}>+</button>
            <button onClick={() => removeFromCart(p.id)}>Remove</button>
          </li>
        ))}
      </ul>

      <h3>Total: ₹{totalPrice}</h3>
    </div>
  );
};

export default ShoppingCart;
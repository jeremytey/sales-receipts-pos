import { useState } from 'react';
import Inventory from '../data/inventory.js';
import { saveReceipt} from '../utils/db.js';

const [cart, setCart] = useState([]);
cosnt [customerName, setCustomerName] = useState('');
const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0); //derived state

function addToCart(item) {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
        setCart(cart.map(cartItem => // Update quantity if item exists
            cartItem.id === item.id
                ? { ...cartItem, quantity: cartItem.quantity + 1 }
                : cartItem
        ));
    } else {
        setCart([...cart, { ...item, quantity: 1 }]); // Add new item to cart
}
}

function increaseQuantity(itemId) {
    setCart(cart.map(cartItem =>
        cartItem.id === itemId
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
    ));
}
  
function decreaseQuantity(itemId) {
    setCart(cart.map(cartItem =>
        cartItem.id === itemId && cartItem.quantity > 1
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
    ));
}

function removeItem(itemId) {
    setCart(cart.filter(cartItem => cartItem.id !== itemId));
}

function clearCart() {
    setCart([]);
    setCustomerName('');
}

async function checkout() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const receipt = {
        id: Date.now(),
        items: cart,
        total: totalPrice,
        timestamp: new Date().toISOString(),
        customerName: customerName
    };
    await saveReceipt(receipt);
    clearCart();
    alert('Checkout successful!');
  }

return (

    <div className="pos-container"> 
        <div className = "inventory-section">
            <h2>Select Items</h2>
            <div className="inventory-grid">
                {Inventory.map(item => (
                    <button key={item.id} onClick={() => addToCart(item)}>
                        {item.id}: {item.name}: {item.description} - ${item.price.toFixed(2)} : 
                    </button>
                ))}
            </div>
        </div>

        <div className="cart-sidebar">
            <h2>Current Order Receipt</h2>
            {cart.length === 0 ? (

                <p className='cart-empty'>Cart is empty</p>
            ) : (
                <div>
                    {cart.map(item => (
                        <div key={item.id} className="cart-item">
                            <span>{item.name} - ${item.price.toFixed(2)}</span>
                            <span> Quantity: {item.quantity} </span>
                            <button onClick={() => increaseQuantity(item.id)}>+</button>
                            <button onClick={() => decreaseQuantity(item.id)}>-</button>
                            <button onClick={() => removeItem(item.id)}>X</button>
                        </div>
                    ))}
                    <h3>Total: ${total.toFixed(2)}</h3>
                    <div>
                        <input
                            type="text"
                            placeholder="Customer Name"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                        />
                    </div>
                    <button onClick={checkout}>Checkout</button>
                    <button onClick={clearCart}>Clear Cart</button>
                </div>
            )}
        </div>
    </div>
);

export default POS;
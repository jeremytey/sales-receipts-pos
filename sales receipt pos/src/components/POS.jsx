import { useState } from 'react';
import {INVENTORY} from '../data/inventory.js';
import { saveReceipt} from '../utils/db.js';
import { Link } from 'react-router-dom';


function POS() {
    const [cart, setCart] = useState([]);
    const [customerName, setCustomerName] = useState('');

    const total = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0); //derived state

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
            customerName: customerName || 'Guest'
        };
        try{
            await saveReceipt(receipt);
            clearCart();
            alert('Checkout successful!');
        } catch (error) {
            console.error('Error saving receipt:', error);
            alert('Failed to save receipt. Please try again.');
        }
    }

    return (

        <div className="pos-container"> 
            <div className = "inventory-section">
                <h2>Select Items</h2>
                <div className="inventory-grid">
                    {INVENTORY.map(item => (
                        <button 
                            key={item.id} 
                            className="item-button"  
                            onClick={() => addToCart(item)}
                        >
                            <span className="item-number">{item.itemNumber}</span>
                            <span className="item-description">{item.description}</span>
                            <span className="item-price">${item.unitPrice.toFixed(2)}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="cart-sidebar">
                <h2>Current Order Receipt</h2>
                {cart.length === 0 ? (

                    <p className='cart-empty'>Cart is empty</p>
                ) : (
                <>
                    <div className="cart-items">
                    {cart.map(item => (
                        <div key={item.id} className="cart-item">
                        <div className="cart-item-info">
                            <div className="cart-item-name">{item.description}</div>
                            <div className="cart-item-price">
                            ${item.unitPrice.toFixed(2)} each
                            </div>
                        </div>
                        
                        <div className="cart-item-controls">
                            <button 
                            className="quantity-btn"
                            onClick={() => decreaseQuantity(item.id)}
                            >
                            -
                            </button>
                            
                            <span className="quantity-display">{item.quantity}</span>
                            
                            <button 
                            className="quantity-btn"
                            onClick={() => increaseQuantity(item.id)}
                            >
                            +
                            </button>
                            
                            <button 
                            className="remove-btn"
                            onClick={() => removeItem(item.id)}
                            >
                            ×
                            </button>
                        </div>
                        </div>
                    ))}
                    </div>
                    
                    <div className="cart-total">
                    <div className="cart-total-amount">
                        <span>Total:</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    
                    <input
                        type="text"
                        placeholder="Customer name (optional)"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="customer-name-input"
                    />
                    
                    <div className="cart-actions">
                        <button className="checkout-btn" onClick={checkout}>
                        Checkout
                        </button>
                        <button className="clear-cart-btn" onClick={clearCart}>
                        Clear Cart
                        </button>

                        <Link to ="/receipts">
                            <button className="view-receipts-btn">
                                View Receipts
                            </button>
                        </Link>
                    </div>
                    </div>
                </>
                )}
            </div>
            </div>
        );
        }

export default POS;
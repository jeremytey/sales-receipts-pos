import { useState, useEffect} from 'react';
import { getAllReceipts, clearAllReceipts } from '../utils/db.js';
import { Link } from 'react-router-dom';

function Receipts() {
  const [receipts, setReceipts] = useState([]);

  useEffect(() => {
    async function loadReceipts() {
      try{
      const allReceipts = await getAllReceipts(); // Fetch all receipts from IndexedDB
      setReceipts(allReceipts); // Update state with fetched receipts
      } catch (error) {
        console.error('Failed to load receipts:', error);
      }
    } 
    loadReceipts();
    }, []);

     
    async function clearReceipts() {
      const confirmClear = window.confirm('Are you sure you want to clear all receipts? This action cannot be undone.');
      if (!confirmClear) return;

      try {
        await clearAllReceipts(); // Clear all receipts from IndexedDB
        setReceipts([]); // Update state to reflect cleared receipts
      } catch (error) {
        console.error('Failed to clear receipts:', error);
      }

      }

    return(
    <div className = "receipts-container">
      <div className="receipts-header">
      <h1>Sales Receipts</h1>
      <button className= "clear-all-btn" onClick={clearReceipts}>Clear All Receipts</button>
      </div>

      {receipts.length === 0 ? (
        <div className="receipts-empty">
          <p>No receipts found. Start by making a purchase!</p>
          <Link to="/pos">
            <button>Go to POS</button>
          </Link>
        </div>
      ) : (
        <div className="receipts-list">
          {receipts.map((receipt) => (
            <Link 
              to={`/receipts/${receipt.id}`} 
              key={receipt.id} 
              className="receipt-card"
            >
              <div className="receipt-card-header">
                <span className="receipt-id">Receipt #{receipt.id}</span>
                <span className="receipt-total">
                  ${receipt.total.toFixed(2)}
                </span>
              </div>

              <div className="receipt-meta">
                <span>
                  {new Date(receipt.timestamp).toLocaleString()}
                </span>
                <span>Customer: {receipt.customerName}</span>
              </div>

              <div className="receipt-items-preview">
                {receipt.items.length} item(s) purchased
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
export default Receipts;
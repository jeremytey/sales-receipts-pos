import { useState,  useEffect} from 'react';
import { getReceiptById } from '../utils/db.js';
import { useNavigate, useParams } from 'react-router-dom';

function ReceiptDetail() {

const { id } = useParams();
const [receipt, setReceipt] = useState(null);
const navigate = useNavigate();

useEffect(() => {
  async function fetchReceipt() {
    try {
      const fetchedReceipt = await getReceiptById(Number(id));
      if (fetchedReceipt) {
        setReceipt(fetchedReceipt);
      } else {
        alert('Receipt not found');
        navigate('/receipts');
      }
    } catch (error) {
      console.error('Failed to fetch receipt:', error);
      alert('An error occurred while fetching the receipt.');
      navigate('/receipts');
    }
  }
  fetchReceipt();
}, [id, navigate]);


function navigateBack() {
  navigate('/receipts');
}

function printReceipt() {
  window.print();
  window.alert('Print function mock.');
}

if (!receipt) {
  return <div>Loading receipt...</div>;
}

return (
   <div className="receipt-detail-container">
      {/* Header */}
      <div className="receipt-detail-header">
        <h1>Receipt #{receipt.id}</h1>
        <p className="receipt-timestamp">
          {new Date(receipt.timestamp).toLocaleString()}
        </p>
      </div>

      {/* Customer Info */}
      <div className="receipt-customer">
        <p>Customer: <strong>{receipt.customerName}</strong></p>
      </div>

      {/* Items Table */}
      <table className="receipt-items-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {receipt.items.map((item) => (
            <tr key={item.id}>
              <td>{item.description}</td>
              <td>${item.unitPrice.toFixed(2)}</td>
              <td>{item.quantity}</td>
              <td className="item-subtotal">
                ${(item.unitPrice * item.quantity).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Total */}
      <div className="receipt-total-row">
        <span className="receipt-total-label">Total:</span>
        <span className="receipt-total-value">
          ${receipt.total.toFixed(2)}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="receipt-actions">
        <button className="back-btn" onClick={navigateBack}>
          Back to Receipts
        </button>
        <button className="print-btn" onClick={printReceipt}>
          Print Receipt
        </button>
      </div>
    </div>
  );
}

export default ReceiptDetail;

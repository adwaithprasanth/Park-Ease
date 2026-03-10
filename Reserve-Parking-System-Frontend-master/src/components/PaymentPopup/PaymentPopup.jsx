import React from "react";
import "./PaymentPopup.css";
import { X } from "lucide-react";

const PaymentPopup = ({ price, onClose, onPaymentSuccess }) => {
  const handlePayment = () => {
    const options = {
      key: "rzp_test_RXh98S0CjXtcB6",
      amount: price * 100,
      currency: "INR",
      name: "Park Ease",
      description: "Payment Transaction",
      handler: function (response) {
        onPaymentSuccess(response);
      },
      prefill: {
        name: "",
        email: "",
        contact: "",
      },
      theme: {
        color: "#000000", // Black theme
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="payment-popup-overlay">
      <div className="payment-popup-container">
        {/* Close Icon */}
        <button onClick={onClose} className="payment-popup-close">
          <X size={24} />
        </button>

        {/* Payment Details */}
        <h2 className="payment-popup-title">Complete Payment</h2>

        <div>
          <p className="payment-popup-amount-label">Total Amount</p>
          <p className="payment-popup-amount">₹{price}</p>
        </div>

        {/* Pay Button */}
        <button onClick={handlePayment} className="payment-popup-pay-button">
          Pay Now
        </button>
      </div>
    </div>
  );
};

export default PaymentPopup;

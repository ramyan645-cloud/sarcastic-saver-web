import { useState } from "react";

const sarcasticMessage = (type, amount) => {
  if (type === "send") {
    if (amount > 5000) return "Wow 💸 big spender! Hope that was worth it.";
    if (amount > 1000) return "Nice. Your balance just felt that punch.";
    return "That was small… but money is money 😏";
  } else {
    if (amount > 5000) return "Money raining today huh? Enjoy it while it lasts 💰";
    if (amount > 1000) return "Not bad! Your wallet is smiling.";
    return "Every rupee counts… even this one 😌";
  }
};

export default function Simulator() {
  const [balance, setBalance] = useState(10000);
  const [method, setMethod] = useState("Credit");
  const [action, setAction] = useState("send");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const handleTransaction = () => {
    const value = Number(amount);
    if (value <= 0) {
      setMessage("Enter a valid amount 🙄");
      return;
    }

    if (action === "send") {
      if (value > balance) {
        setMessage("Trying to send money you don’t have? Bold move 😬");
        return;
      }
      setBalance(balance - value);
    } else {
      setBalance(balance + value);
    }

    setMessage(
      `${method} ${action.toUpperCase()} ₹${value}: ` +
        sarcasticMessage(action, value)
    );

    setAmount("");
  };

  return (
    <div className="card">
      <h2>💳 Payment Simulator</h2>

      <p><strong>Balance:</strong> ₹{balance}</p>

      <select value={method} onChange={(e) => setMethod(e.target.value)}>
        <option>Credit</option>
        <option>Debit</option>
        <option>Transfer Fund</option>
      </select>

      <select value={action} onChange={(e) => setAction(e.target.value)}>
        <option value="send">Send Money</option>
        <option value="receive">Receive Money</option>
      </select>

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={handleTransaction}>Proceed</button>

      {message && <p className="message">{message}</p>}
    </div>
  );
}
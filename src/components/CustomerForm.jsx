import { useState } from "react";

export default function CustomerForm({ addNewCustomer }) {
  const [customerName, setCustomerName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!customerName.trim()) {
      alert("Please enter a name!");
      return;
    }

    const newCustomer = {
      id: Date.now(),
      avatarId: Math.floor(Math.random() * 70) + 1,
      customerName,
    };
    addNewCustomer(newCustomer);
    setCustomerName("");
  };

  return (
    <form className="d-flex" onSubmit={handleSubmit}>
      <input
        className="form-control me-2"
        type="text"
        placeholder="Enter your name and surname"
        aria-label="Search"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />
      <button className="btn btn-success" type="submit">
        <i className="bi bi-plus"></i>
      </button>
    </form>
  );
}

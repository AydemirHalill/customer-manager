import { useState } from "react";
import Buttons from "./Buttons";

export default function CardItem({
  customerInfo,
  updateCustomer,
  deleteCustomer,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(customerInfo.customerName);

  const handleUpdate = () => {
    if (!newName.trim()) return;
    updateCustomer(customerInfo.id, newName);
    setIsEditing(false);
  };

  return (
    <li className="d-flex align-items-center justify-content-between border p-2 mb-2 rounded flex-wrap">
      <div className="d-flex align-items-center flex-grow-1 me-2">
        <img
          src={`https://i.pravatar.cc/50?img=${customerInfo.avatarId}`}
          alt={customerInfo.customerName}
          className="rounded-circle me-3"
          width="50"
          height="50"
        />
        {isEditing ? (
          <input
            className="form-control"
            style={{ maxWidth: "180px" }}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            autoFocus
          />
        ) : (
          <span
            className="fw-bold text-truncate"
            style={{ maxWidth: "140px", display: "inline-block" }}
          >
            {customerInfo.customerName}
          </span>
        )}
      </div>
      <Buttons
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        handleUpdate={handleUpdate}
        handleDelete={() => {
          deleteCustomer(customerInfo.id);
        }}
      />
    </li>
  );
}

export default function Buttons({
  isEditing,
  setIsEditing,
  handleUpdate,
  handleDelete,
}) {
  return (
    <div>
      {isEditing ? (
        <button
          className="btn btn-sm btn-outline-primary me-2"
          onClick={handleUpdate}
        >
          <i className="bi bi-check-lg"></i>
        </button>
      ) : (
        <button
          className="btn btn-sm btn-outline-primary me-2"
          onClick={() => {
            setIsEditing(true);
          }}
        >
          <i className="bi bi-pencil-square"></i>
        </button>
      )}
      <button className="btn btn-sm btn-outline-danger" onClick={handleDelete}>
        <i className="bi bi-trash"></i>
      </button>
    </div>
  );
}

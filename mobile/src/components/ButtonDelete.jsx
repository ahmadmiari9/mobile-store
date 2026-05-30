const DeleteButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: "red",
        color: "white",
        border: "none",
        padding: "8px 18px",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      Delete
    </button>
  );
};

export default DeleteButton
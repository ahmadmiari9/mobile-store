 const CardProduct = ({ src, title, text, addToCart }) => {
  return (
    <div className="card">
      <img src={src} className="card-img-top" alt="Error" />
      <br />
      <div className="card-body">
        <h5>{title}</h5>
          <p>{text}</p>   

<button style={{
        backgroundColor: "red",
        color: "white",
        border: "none",
        padding: "8px 18px",
        borderRadius: "5px",
        cursor: "pointer",
      }}
  onClick={() =>
    addToCart({
      title: title,
      price: text,
    })
  }
>
  Buy
</button>
      </div>
    </div>
  );
};
export default CardProduct;
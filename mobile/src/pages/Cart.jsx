import "../pages/Cart.css";
import DeleteButton from "../components/ButtonDelete";
const Cart = ({ cart, setCart }) => {
  const removeItem = (index) => {
    const newCart = cart.filter((item, i) => i !== index);

    setCart(newCart);
  };

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      <table className="cart-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {cart.map((item, index) => (
            <tr key={index}>
              <td>{item.title}</td>
              <td>${item.price}</td>
              <td>
               <DeleteButton onClick={() => removeItem(index)}  />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Cart;

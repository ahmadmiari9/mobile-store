import Card from "../components/CardProduct";
import "../pages/Phone.css";
import xiaomimi11 from "../assets/xiaomi11.jpeg";
const Xiaomi = ({ cart, setCart }) => {
  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  return (
    <div>
      <div>
        <p>Xiaomi Smartohones </p>
        <p>Explore the lastes Xiaomi smartphone </p>
      </div>
      <div className="Phone">
        <div>
          <Card
            src={xiaomimi11}
            title={"mi11ultra"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <Card
            src={xiaomimi11}
            title={"mi11ultra"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <Card
            src={xiaomimi11}
            title={"mi11ultra"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <Card
            src={xiaomimi11}
            title={"mi11ultra"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <Card
            src={xiaomimi11}
            title={"mi11ultra"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
      </div>
    </div>
  );
};
export default Xiaomi;

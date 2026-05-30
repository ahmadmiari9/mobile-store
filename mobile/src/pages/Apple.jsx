import Card from "../components/CardProduct";
import "../pages/Phone.css";
import apple1 from "../assets/iphone13pro.jpeg";
import apple2 from "../assets/iphone16promax.jpeg";
import apple3 from "../assets/iphone17promax.jpeg";
const Apple = ({ cart, setCart }) => {
  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  return (
    <div>
      <div>
        <p>Apple Smartohones </p>
        <p>Explore the lastes Apple smartphone </p>
      </div>
      <div className="Phone">
        <div>
          <Card
            src={apple1}
            title={"Iphone 13 Pro"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <Card
            src={apple2}
            title={"Iphone 16 ProMax"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <Card
            src={apple3}
            title={"Iphone 17 ProMax"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <Card
            src={apple3}
            title={"Iphone 17 ProMax"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <Card
            src={apple3}
            title={"Iphone 17 ProMax"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <Card
            src={apple3}
            title={"Iphone 17 ProMax"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <Card
            src={apple3}
            title={"Iphone 17 ProMax"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
      </div>
    </div>
  );
};
export default Apple;

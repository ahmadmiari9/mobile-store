import CardProduct from "../components/CardProduct";
import "../pages/Phone.css";
import Sumsung1 from "../assets/S26ultra.jpeg";
import Sumsung2 from "../assets/S23ultra.jpeg";
import Sumsung3 from "../assets/A56.jpeg";
const Sumsung = ({ cart, setCart }) => {
  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  return (
    <div>
      <div>
        <p>Sumsung Smartohones </p>
        <p>Explore the lastes sumsung Galaxy smartphone </p>
      </div>
      <div className="Phone">
        <div>
          <CardProduct
            src={Sumsung1}
            title={"S26 Ultra"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <CardProduct
            src={Sumsung2}
            title={"S23 Ultra"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <CardProduct
            src={Sumsung3}
            title={"A23ultra"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <CardProduct
            src={Sumsung1}
            title={"A56"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
        <div>
          <CardProduct
            src={Sumsung3}
            title={"A56"}
            text={"price:500$"}
            addToCart={addToCart}
          />
        </div>
      </div>
    </div>
  );
};
export default Sumsung;

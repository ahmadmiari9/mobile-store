import { Form, Link } from "react-router-dom";
import Card from "../components/Card";
import CardProduct from "../components/CardProduct";
import "../pages/Home.css";
import apple from "../assets/apple.jpeg";
import sumsung from "../assets/sumsung.jpeg";
import xiaomi from "../assets/xiaomi.jpeg";
import cover from "../assets/cover.jpeg";
import airphone from "../assets/airphone.jpeg";
import charg from "../assets/charg.jpeg";
import charge from "../assets/charge.jpeg";
import airphone1 from "../assets/airphone1.jpeg";
const Home = ({ cart, setCart }) => {
  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  return (
    <div>
      <p>Shop by Brand</p>
      <div className="home">
        <div>
          <Link to={"/Apple"}>
            <Card src={apple} title={"Apple"} />
          </Link>
        </div>
        <div>
          <Link to={"/Sumsung"}>
            <Card src={sumsung} title={"Sumsung"} />
          </Link>
        </div>
        <div>
          <Link to={"/Xiaomi"}>
            <Card src={xiaomi} title={"Xiaomi"} />
          </Link>
        </div>
      </div>
      <h1>product</h1>
      <hr></hr>
      <div className="product">
        <CardProduct
          src={cover}
          text={"price:20$"}
          title={"phonecover"}
          addToCart={addToCart}
        />
        <CardProduct
          src={airphone}
          text={"price:50$"}
          title={"airphone"}
          addToCart={addToCart}
        />
        <CardProduct
          src={charg}
          text={"price:15$"}
          title={"charg"}
          addToCart={addToCart}
        />
        <CardProduct
          src={charge}
          text={"price:15$"}
          title={"charg"}
          addToCart={addToCart}
        />
        <CardProduct
          src={airphone1}
          text={"price:50$"}
          title={"airphone"}
          addToCart={addToCart}
        />
        <CardProduct
          src={airphone}
          text={"price:50$"}
          title={"air"}
          addToCart={addToCart}
        />
      </div>
    </div>
  );
};
export default Home;

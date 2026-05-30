 
 import "../components/Card.css";
 const Card = ({ src, title, text }) => {
  return (
    <div className="card">
      <img src={src} className="card-img-top" alt="Error" />
      <br />
      <div className="card-body">
        <h5>{title}</h5>
          <p>{text}</p>       
      </div>
    </div>
  );
};
export default Card;

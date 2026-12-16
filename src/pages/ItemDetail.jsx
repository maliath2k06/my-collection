import { useParams, Link } from "react-router-dom";
import { items } from "../data/items.js";

function ItemDetail() {
  const { id } = useParams();
  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <>
        <h1>Place not found</h1>
        <Link to="/items" className="button">Back to list</Link>
      </>
    );
  }

  return (
    <>
      <h1>{item.name}</h1>
      <p>ID: {item.id}</p>
      <p>Category: {item.category}</p>
      <p>Area: {item.area}</p>
      <p>Best time: {item.bestTime}</p>
      <Link to="/items" className="button">Back to list</Link>
    </>
  );
}

export default ItemDetail;
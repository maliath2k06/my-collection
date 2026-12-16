import { items } from "../data/items.js";

function Home() {
  return (
    <>
      <h1>Explore beautiful places in Chattogram</h1>
      <p>I have {items.length} places in my list.</p>
    </>
  );
}

export default Home;
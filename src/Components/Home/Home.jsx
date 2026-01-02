
import BestSeller from "../BestSeller/BestSeller";
import AllCat from "../Category/AllCat";
import Bags from "../Category/Bags";
import Reviews from "../Reviews/Reviews";
import Swipper from "../Swipper/Swipper";


export default function Home() {
  return (
    <>
      <Swipper/>
      <AllCat />
      <Bags />
      <BestSeller />
      <Reviews />
    </>
  );
}

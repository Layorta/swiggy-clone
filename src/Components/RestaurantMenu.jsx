import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";

const RestaurntMenu = () => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    fetchMenu();
  }, []);
  const fetchMenu = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9352403&lng=77.624532&restaurantId=25620&catalog_qa=undefined&submitAction=ENTER"
    );
    const json = await data.json();
    console.log(json);
    setResInfo(json);
  };

  const { name, cuisines, costForTwoMessages } =
    resInfo?.data?.cards[2]?.card?.card?.info;

  return resInfo === null ? (
    <Shimmer />
  ) : (
    <div>
      <div>
        <h1>{name}</h1>
        <h2>
          {cuisines.join(",")}- {costForTwoMessages}
        </h2>
        <h3></h3>
        <ul>
          <li>Coke</li>
          <li>Fanta</li>
          <li>Biscuit</li>
        </ul>
      </div>
    </div>
  );
};

export default RestaurntMenu;

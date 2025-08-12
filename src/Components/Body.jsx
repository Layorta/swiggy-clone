import React, { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";

import Shimmer from "./Shimmer";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurant, setFilteredRestaurant] = useState([]);

  const [searchText, setSearchText] = useState("");

  const handleChange = (e) => {
    setSearchText(e.target.value);
  };
  // const handleSearch = () => {
  //   const filteredRestaurant = listOfRestaurants.filter((filler) =>
  //     filler.info.name.toLowerCase().includes(searchText.toLowerCase());
  //   );
  //   setListOfRestaurants(filteredRestaurant);
  // };
  const handleSearch = () => {
    const filteredRestaurant = listOfRestaurants.filter((filler) =>
      filler.info.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredRestaurant(filteredRestaurant);
  };
  const showCase = () =>
    setListOfRestaurants(
      listOfRestaurants.filter((filler) => filler.info.avgRating > 4)
    );
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    const json = await data.json();
    console.log(json);
    setListOfRestaurants(
      json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants
    );
    setFilteredRestaurant(
      json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants
    );
  };

  // conditional rendering

  return listOfRestaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="max-w-[1200px] my-0 mx-auto">
      <div
        className="flex items-center
      "
      >
        {/* <button
          onClick={() => {
            const filteredList = listOfRestaurants.filter(
              (filler) => filler.data.avgRating < 4
            );
            setListOfRestaurants(filteredList);
          }}
          className="py-2 px-2 bg-green-800 m-10"
        >
          Top Rated Restaurant
        </button> */}
        <div>
          <input
            type="text"
            value={searchText}
            onChange={handleChange}
            placeholder="Search for restaurants "
            className=" border-2 padding-py-[20px] padding-px-[40px]"
          />
          <button onClick={handleSearch}>Search</button>
        </div>
        <button onClick={showCase} className="py-2 px-2 bg-green-800 m-10">
          Top Rated Restaurant
        </button>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {filteredRestaurant.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
        {/* <RestaurantCard
          resName="RETRYING"
          img="./Images/rounded@2x-1.png"
          cuisines="Burger"
          star="4.5 stars"
          time="2.5 Minutes"
        /> */}
      </div>
    </div>
  );
};

export default Body;

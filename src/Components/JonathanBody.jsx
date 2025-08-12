import React, { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);

  const showCase = () =>
    setListOfRestaurants(
      listOfRestaurants.filter((filler) => filler.data.avgRating > 4)
    );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
        );
        const data = await response.json();
        console.log("Fetched Data:", data?.data?.cards); // Log the fetched data

        // Check if the structure is correct before setting state
        if (data?.data?.cards?.length > 0) {
          setListOfRestaurants(data?.data?.cards); // Set state with fetched data
        } else {
          console.log("No restaurants data available");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData(); // Fetch data when the component mounts
  }, []); // Empty dependency array ensures this runs only once

  console.log("Updated listOfRestaurants:", listOfRestaurants); // This will log the previous value (before update)

  // const fetchData = async () => {
  //   const data = await fetch(
  //     "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
  //   );

  //   const json = await data.json();
  //   console.log(json);
  //   setListOfRestaurants(json?.data?.cards[4]?.card?.card);
  // };

  // conditional rendering

  return (
    <div className="max-w-[1200px] my-0 mx-auto">
      <div>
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
        <button onClick={showCase} className="py-2 px-2 bg-green-800 m-10">
          Top Rated Restaurant
        </button>
      </div>
      <button onClick={showCase} className="py-2 px-2 bg-green-800 m-10">
        Top Rated
      </button>

      <div className="grid grid-cols-4 gap-3">
        {listOfRestaurants[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants?.map(
          (item) => {
            console.log(item);
            console.log("js"); // Check the structure
            return (
              <RestaurantCard key={item.info.id} restaurant={item} />

              // <div key={item.info.id}>
              //   <span>{item?.info?.name || "Name not available"}</span>
              // </div>
            );
          }
        )}
      </div>
    </div>
  );
};

export default Body;

import React from "react";

const RestaurantCard = (props) => {
  const { restaurant } = props;

  return (
    <div>
      <div className="border-2 hover:cursor-pointer">
        <img
          className="w-[280px] h-[186px] object-cover rounded-md"
          src={restaurant?.info?.cloudinaryImageId}
          alt="food
        "
        />
        <div className="">
          <p className="mb-2">{restaurant?.info?.name}</p>
          {/* <p className="mb-2">{cuisines.join(" , ")}</p>
          <p>${costForTwo / 100} FOR TWO</p>
          <ul className="flex flex-col gap-2">
            <li>{avgRating}</li>
            <li>${slaString}minutes</li>
          </ul> */}
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;

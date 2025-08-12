import React from "react";

const RestaurantCard = (props) => {
  const { resData } = props;
  const {
    name,
    cuisines,
    costForTwo,
    avgRating,
    slaString,
    cloudinaryImageId,
  } = resData?.info;
  const imgUrl = `https://media-assets.swiggy.com/swiggy/image/upload/${cloudinaryImageId}`;

  return (
    <div>
      <div className="border-2 hover:cursor-pointer">
        <img
          className="w-[280px] h-[186px] object-cover rounded-md"
          src={imgUrl}
          alt="{name}
        "
        />
        <div className="">
          <p className="mb-2">{name}</p>
          <p className="mb-2">{cuisines.join(" , ")}</p>
          <p>${costForTwo / 100} FOR TWO</p>
          <ul className="flex flex-col gap-2">
            <li>{avgRating}</li>
            <li>${slaString}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;

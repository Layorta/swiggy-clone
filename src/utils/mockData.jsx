import React from "react";

const resList = [
  {
    type: "restaurant",
    data: {
      id: "12345",
      name: "Domino's Pizza",
      cloudinaryImageId:
        "https://res.cloudinary.com/dkseg73yf/image/upload/v1751471205/dominos_pizza_mkfhjm.avif",
      cuisines: ["Pizzas", "Italian", "Fast Food"],
      avgRating: "3.1",
      costForTwo: 40000,
      deliveryTime: 30,

      costForTwoString: "$400 FOR TWO",
      slaString: "30 mins",
      lastMileTravel: 4.5,
      address: "Plot No. 5, Sector 14, Lagos Mainland",
      locality: "Ikeja",
    },
  },
  {
    type: "restaurant",
    data: {
      id: "67890",
      name: "KFC",
      cloudinaryImageId:
        "https://res.cloudinary.com/dkseg73yf/image/upload/v1751471205/kfc_wlvrgo.avif",
      cuisines: ["Chicken", "Fast Food", "Burgers"],
      avgRating: "4.3",
      costForTwo: 40000,
      deliveryTime: 25,
      slaString: "25 mins",
      lastMileTravel: 3.8,
      address: "Allen Avenue, Ikeja",
      locality: "Ikeja",
    },
  },
  // {
  //   type: "restaurant",
  //   data: {
  //     id: "11223",
  //     resName: "Shawarma & Co",
  //     cloudinaryImageId:
  //       "https://res.cloudinary.com/dkseg73yf/image/upload/v1751472203/shawama_mp5cdp.avif",
  //     cuisines: ["Shawarma", "Middle Eastern", "Grill"],
  //     avgRating: "3.5",
  //     costForTwo: 25000,
  //     deliveryTime: 20,
  //     slaString: "20 mins",
  //     lastMileTravel: 2.5,
  //     address: "Yaba Tech Road, Lagos",
  //     locality: "Yaba",
  //   },
  // },
  // {
  //   type: "restaurant",
  //   data: {
  //     id: "10582",
  //     resName: "Pizza Hut",
  //     cloudinaryImageId:
  //       "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/9/fcc5780a-876e-4605-a3fa-f5e77aaf4588_10582.JPG",
  //     locality: "Maruti Nagar",
  //     area: "Koramangala",
  //     costForTwo: "₹300 for two",
  //     cuisines: ["Pizzas"],
  //     avgRating: "4.2",
  //     deliveryTime: "20-25 mins",
  //   },
  // },
  // {
  //   type: "restaurant",
  //   data: {
  //     id: "496613",
  //     resName: "Wow! Momo",
  //     cloudinaryImageId:
  //       "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/30/2678216b-aee6-4448-a95d-a370075b1ba7_496613.jpg",
  //     locality: "The Nexus Mall",
  //     area: "Koramangala",
  //     costForTwo: "₹300 for two",
  //     cuisines: ["Momos", "Chinese", "fastfood", "Asian", "Beverages"],
  //     avgRating: "4.4",
  //     deliveryTime: "20-25 mins",
  //   },
  // },
  // {
  //   type: "restaurant",
  //   data: {
  //     id: "671928",
  //     resName: "Chicken Republic",
  //     cloudinaryImageId:
  //       "RX_THUMBNAIL/IMAGES/VENDOR/2024/12/9/377e9327-3ca7-48ac-b36c-96f5bf6e186a_671928.JPG",
  //     locality: "7th Block",
  //     area: "Koramangla",
  //     costForTwo: "₹400 for two",
  //     cuisines: ["Burgers", "Fast Food", "Rolls & Wraps"],
  //     avgRating: "4.3",
  //     deliveryTime: "15-20 mins",
  //   },
  // },
  // {
  //   type: "restaurant",
  //   data: {
  //     id: "5934",
  //     resName: "Burger King",
  //     cloudinaryImageId:
  //       "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/18/ac30c19f-5572-448a-9c6a-44be9d986625_5934.jpg",
  //     locality: "Koramangala",
  //     area: "Koramangala",
  //     costForTwo: "₹350 for two",
  //     cuisines: ["Burgers", "American"],
  //     avgRating: "4.2",
  //     deliveryTime: "15-20 mins",
  //   },
  // },
  // {
  //   type: "restaurant",
  //   data: {
  //     id: "108424",
  //     resName: "Item 7",
  //     cloudinaryImageId:
  //       "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/14/ec2a3634-3f9e-4162-8712-a7230a175765_108424.JPG",
  //     locality: "Kormangala Bangalore",
  //     area: "K.H.B Colony 5TH Block",
  //     costForTwo: "₹400 for two",
  //     cuisines: ["Pizzas", "Italian", "Pastas", "Desserts"],
  //     avgRating: "4.5",
  //     deliveryTime: "15-20 mins",
  //   },
  // },
  // {
  //   type: "restaurant",
  //   data: {
  //     id: "393840",
  //     resName: "Chinese Wok",
  //     cloudinaryImageId: "e0839ff574213e6f35b3899ebf1fc597",
  //     locality: "Chikka Lakshmaiah Layout",
  //     area: "Adugodi",
  //     costForTwo: "₹250 for two",
  //     cuisines: ["Chinese", "Asian", "Tibetan", "Desserts"],
  //     avgRating: "4.3",
  //     deliveryTime: "20-25 mins",
  //   },
  // },
  // {
  //   type: "restaurant",
  //   data: {
  //     id: "590119",
  //     resName: "Bakingo",
  //     cloudinaryImageId:
  //       "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/17/ad70af95-55a4-44a6-beb8-64511fc10af4_590119.JPG",
  //     locality: "1st  Stage",
  //     area: "BTM Layout",
  //     costForTwo: "₹299 for two",
  //     cuisines: ["Bakery", "Desserts", "Beverages", "Snacks"],
  //     avgRating: "4.6",
  //     deliveryTime: "15-20 mins",
  //   },
  // },
];

export default resList;

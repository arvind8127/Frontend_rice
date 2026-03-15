import React from "react";
import "../styles/Cards.css";

const cardData = [
  {
    id: 1,
    title: "Basmati Rice",
    // description: "We build modern and responsive websites.",
    // image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiEjBilP-PBEbL7NAsVh5jU2PEYPgaGhh8-g&s",
     image: "https://img.freepik.com/free-photo/top-view-raw-rice-inside-plate-dark-desk_179666-27235.jpg?semt=ais_user_personalization&w=740&q=80",
  

  },
  {
    id: 2,
    title: "Sona Masoori Rice",
    // description: "Android and iOS app development services.",
    // image: "https://img.freepik.com/free-vector/app-development-banner_33099-1720.jpg?semt=ais_user_personalization&w=740&q=80",
    // image: "https://i.pinimg.com/736x/64/3e/64/643e64cfb53a0f907d64a7f7f7c9e879.jpg"
    image:"https://5.imimg.com/data5/KM/BJ/MY-13701092/sona-masoori-rice.jpg"
  },
  {
    id: 3,
    title: "Gobindobhog Rice",
    // description: "Clean and user-friendly designs.",
    // image: "https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg"
    image:"https://www.goodfoodbar.com/cdn/shop/files/Pachai-Arisi-1-KG.jpg?v=1694577637"
  },


   {
    id: 4,
    title: "Ponni Rice",
    // description: "Clean and user-friendly designs.",
    // image: "https://img.freepik.com/free-photo/business-data-analysis_53876-95296.jpg"
    image:"https://www.greendna.in/cdn/shop/files/ponni-rice_1_1170x.jpg?v=1720025027"
  },

  {
    id: 5,
    title: "Kala Namak Rice",
    // description: "Android and iOS app development services.",
    // image: "https://www.smeclabs.net/wp-content/uploads/2023/05/JAVA-Full-Stack-Developer.png"
    image:"https://5.imimg.com/data5/ANDROID/Default/2021/11/UV/MT/DK/133950287/kalanamak-rice-1579513451-5257841-jpeg.jpeg"
  },

   {
    id: 6,
    title: "Sonam Rice",
    // description: "We build modern and responsive websites.",
    // image: "https://media.istockphoto.com/id/1452604857/photo/businessman-touching-the-brain-working-of-artificial-intelligence-automation-predictive.jpg?s=612x612&w=0&k=20&c=GkAOxzduJbUKpS2-LX_l6jSKtyhdKlnPMo2ito4xpR4="
    image:"https://5.imimg.com/data5/RS/BG/MY-39926513/sonam-rice.jpg"
  },
];

const Cards = () => {
  return (
    <div className="card-container">
      {cardData.map((card) => (
        <div className="card" key={card.id}>
          <img src={card.image} alt={card.title} />
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Cards;


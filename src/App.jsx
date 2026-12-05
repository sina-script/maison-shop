
import React from "react";
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import "./App.css";

export default function App() {
  return (
    <>
    <Header></Header>
    <main className="main">

      <div className="collectionHeading">

        <div>
          <span className="eyebrow">
            THE NEW COLLECTION — 2027
          </span>

          <h1>
            Simply <i>beautiful.</i>
          </h1>
        </div>


      </div>

      <div className="searchWrapper">

        <div className="searchInput">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search something beautiful..."
          />
        </div>

        <button type="button" className="clearButton">
          CLEAR
        </button>

        <button type="button" className="searchButton">
          SEARCH ↗
        </button>

      </div>

      <div className="filters">
        <span className="active">ALL PRODUCTS</span>
        <span>FASHION</span>
        <span>ACCESSORIES</span>
        <span>LIFESTYLE</span>
        <span>NEW ARRIVALS</span>
      </div>

      {/* PRODUCT COMPONENT GOES HERE */}

    </main>
    <Footer></Footer>
    </>
  );
}

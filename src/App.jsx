import React, { useEffect, useState } from "react";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Card from "./components/Card/Card";
import Empty from "./components/Empty/Empty";
import products from "./../data/products";
import "./App.css";

function App() {
  const [productsList, setProductsList] = useState([]);
  const [showProductsList, setShowProductsList] = useState([...products]);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const foundProducts = products.filter((product) => {
      return product.title
        .toLocaleLowerCase()
        .includes(searchValue.toLocaleLowerCase());
    });

    setProductsList(foundProducts);
  }, [searchValue]);

  const clearSearch = () => {
    setSearchValue("");
    setShowProductsList([...products]);
  };

  return (
    <div className="app">
      <Header />

      <main className="main">
        <section className="collection">
          <div className="collectionHeading">
            <div>
              <span className="eyebrow">THE NEW COLLECTION — 2026</span>

              <h1>
                Simply <i>special.</i>
              </h1>
            </div>
          </div>

          <div className="searchWrapper">
            <div className="searchInput">
              <span>⌕</span>

              <input
                type="text"
                placeholder="Search something special..."
                value={searchValue}
                onChange={(event) => {
                  setSearchValue(event.target.value);
                }}
                onKeyUp={(event) => {
                  if (event.key == "Enter") {
                    setShowProductsList(productsList);
                  }
                }}
              />
            </div>

            <button type="button" className="clearButton" onClick={clearSearch}>
              CLEAR
            </button>

            <button
              type="button"
              className="searchButton"
              onClick={() => {
                setShowProductsList(productsList);
              }}
            >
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

          <section className="productGrid">
            {showProductsList.length ? (
              showProductsList.map((product) => {
                return <Card key={product.id} {...product}></Card>;
              })
            ) : (
              <Empty></Empty>
            )}
          </section>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

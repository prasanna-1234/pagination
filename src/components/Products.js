import React, { useState, useEffect } from "react";
const Product = () => {
  const [products, setProducts] = useState([]);
  const [pageNumber, setPageNumber] = useState(0);
  const pageSize = 10;
  const paginate = pageNumber * pageSize;
  const end = paginate + pageSize;
  const totalProducts = products.length;
  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/products?limit=200");
    const products = await data.json();
    setProducts(products.products);
  };
  useEffect(() => {
    fetchData();
  }, []);

  const pageClick = (number) => {
    setPageNumber(number);
  };
  console.log("paginate", paginate, end);
  const goNext = () => {
    setPageNumber((prev) => prev + 1);
  };
  const goPrevious = () => {
    setPageNumber((prev) => prev - 1);
  };
  return (
    <div className="background-container">
      {products?.slice(paginate, end)?.map((product) => {
        return (
          <div className="card-container" key={product.id}>
            <div>{product?.title}</div>
            <div>{product?.category}</div>
            <img src={product?.thumbnail} alt="image" className="image" />
            <div>{product?.price}</div>
          </div>
        );
      })}
      <div className="pagination-container">
        <button
          onClick={goNext}
          disabled={pageNumber === Math.ceil(totalProducts / pageSize) - 1}
        >
          ➡️
        </button>
        {[...Array(Math.ceil(totalProducts / pageSize))].map(
          (index, number) => {
            return (
              <span
                className={
                  number === pageNumber
                    ? "pagination-box selected-box"
                    : "pagination-box"
                }
                onClick={() => pageClick(number)}
                key={index}
              >
                {number}
              </span>
            );
          }
        )}
        <button onClick={goPrevious} disabled={pageNumber === 0}>
          ⬅️
        </button>
      </div>
    </div>
  );
};

export default Product;

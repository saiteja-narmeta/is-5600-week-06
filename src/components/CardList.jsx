// CardList.jsx
import React, { useState, useEffect } from "react";
import Card from "./Card";
import Button from "./Button";
import Search from "./Search";

const CardList = ({ data }) => {
  const limit = 10;

  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState(data.slice(0, limit));
  const [filteredData, setFilteredData] = useState(data);

  // ONE combined handler for pagination
  const handlePaginate = (direction) => {
    if (direction === "next" && offset + limit < filteredData.length) {
      setOffset(offset + limit);
    }
    if (direction === "prev" && offset > 0) {
      setOffset(offset - limit);
    }
  };

  // 🔍 Filter by tags
  const filterTags = (searchTerm) => {
    if (searchTerm.trim() === "") {
      setFilteredData(data);
      setOffset(0);
      return;
    }

    const lower = searchTerm.toLowerCase();

    const filtered = data.filter((product) =>
      product.tags.some((tag) => tag.toLowerCase().includes(lower))
    );

    setFilteredData(filtered);
    setOffset(0);
  };

  // update visible products when offset OR filteredData changes
  useEffect(() => {
    setProducts(filteredData.slice(offset, offset + limit));
  }, [offset, filteredData]);

  return (
    <div className="cf pa2">
      {/* SEARCH BAR */}
      <Search handleSearch={filterTags} />

      <div className="mt2 mb2">
        {products.length === 0 ? (
          <p>No matching products found.</p>
        ) : (
          products.map((product) => (
            <Card key={product.id} {...product} />
          ))
        )}
      </div>

      {/* PAGINATION BUTTONS */}
      <div className="flex items-center justify-center pa4">
        <Button text="Previous" handleClick={() => handlePaginate("prev")} />

        <Button
          text="Next"
          handleClick={() => handlePaginate("next")}
          disabled={offset + limit >= filteredData.length}
        />
      </div>
    </div>
  );
};

export default CardList;

import { useState } from "react";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import { useNavigate, useSearchParams } from "react-router";

const filterValues = {
  type: ["T-shirts", "Hoodie", "Jeans", "Shirts", "Shorts"],
  dressStyle: ["Casual", "Party", "Formal", "Gym"],
  sort: ["most-popular", "recently-added", "starts"],
};

const Filter = () => {
  const [price, setPrice] = useState([0, 100]);
  const [filter, setFilter] = useState({});
  let [searchParams] = useSearchParams();
  const navigate = useNavigate();
  function priceChangeHandler(e) {
    setPrice(e);
  }
  function checkedHandler(e, name) {
    const filterCopy = { ...filter };
    if (e.target.checked) {
      filterCopy[name] = e.target.id;
      setFilter(filterCopy);
    } else {
      filterCopy[name] = null;
      setFilter(filterCopy);
    }
  }

  function filterBtnClickHandler() {
    navigate(
      `?search=${
        searchParams.get("search") ? searchParams.get("search") : ""
      }&priceFrom=${price[0]}&priceTo=${price[1]}${
        filter.type ? `&type=${filter.type}` : ""
      }${filter.dressStyle ? `&dressStyle=${filter.dressStyle}` : ""}${
        filter.sort ? `&sort=${filter.sort}` : ""
      }`
    );
  }

  return (
    <div className="bg-[#F4F7FB] p-5 rounded-xl flex flex-col gap-6 items-start w-full md:min-w-[255px]">
      <div className="flex gap-5 flex-col w-full">
        <p className="font-semibold">Цена</p>
        <RangeSlider
          min={0}
          max={300}
          step={10}
          value={price}
          onInput={priceChangeHandler}
        />
        <div className="flex gap-5 items-center">
          <p className="bg-white px-3 py-2 rounded-sm">
            {price[0].toLocaleString()}
          </p>
          <span className="h-0.5 w-4 block bg-black"></span>
          <p className="bg-white px-3 py-2 rounded-sm">
            {price[1].toLocaleString()}
          </p>
        </div>
      </div>
      <div className="flex gap-5 flex-col w-full">
        <p className="font-semibold">Type</p>
        {filterValues.type.map((type) => {
          return (
            <div key={type} className="flex gap-3">
              <input
                className="checked:bg-white"
                type="checkbox"
                id={type}
                name={type}
                onChange={(e) => checkedHandler(e, "type")}
                checked={filter.type === type}
              />
              <label htmlFor={type}>
                {type.replace(type.at(0), type.at(0).toUpperCase())}
              </label>
            </div>
          );
        })}
      </div>
      <div className="flex gap-5 flex-col w-full">
        <p className="font-semibold">Dress Style</p>
        {filterValues.dressStyle.map((val) => {
          return (
            <div key={val} className="flex gap-3">
              <input
                className="checked:bg-white"
                type="checkbox"
                id={val}
                name={val}
                onChange={(e) => checkedHandler(e, "dressStyle")}
                checked={filter.dressStyle === val}
              />
              <label htmlFor={val}>
                {val.replace(val.at(0), val.at(0).toUpperCase())}
              </label>
            </div>
          );
        })}
      </div>
      <div className="flex gap-5 flex-col w-full">
        <p className="font-semibold">Sort</p>
        {filterValues.sort.map((val) => {
          return (
            <div key={val} className="flex gap-3">
              <input
                className="checked:bg-white"
                type="checkbox"
                id={val}
                name={val}
                onChange={(e) => checkedHandler(e, "sort")}
                checked={filter.sort === val}
              />
              <label htmlFor={val}>
                {val.replace(val.at(0), val.at(0).toUpperCase())}
              </label>
            </div>
          );
        })}
      </div>
      <div className="flex gap-4">
        <button
          onClick={filterBtnClickHandler}
          className="bg-white rounded-sm px-6 py-3.5"
        >
          Filter
        </button>
        <button
          onClick={() => navigate("/")}
          className="bg-[#6F73EE] text-white rounded-sm px-6 py-3.5"
        >
          Clear Filter
        </button>
      </div>
    </div>
  );
};

export default Filter;

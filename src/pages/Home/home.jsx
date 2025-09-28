import dron from "../../assets/dron.png";
import Filter from "../../components/filter";
import ProductCard from "../../components/product-card";
import { useEffect, useState } from "react";
import { axiosInstance } from "../../utils/axiosInstance";
import { useSearchParams } from "react-router";
const Home = () => {
  const [product, setProducts] = useState([]);
  let [searchParams] = useSearchParams();
  async function getProducts() {
    const res = await axiosInstance(
      `/products?search=${
        searchParams.get("search") ? searchParams.get("search") : ""
      }${
        searchParams.get("priceFrom")
          ? `&price-from=${searchParams.get("priceFrom")}`
          : ""
      }${
        searchParams.get("priceTo")
          ? `&price-to=${searchParams.get("priceTo")}`
          : ""
      }${searchParams.get("type") ? `&type=${searchParams.get("type")}` : ""}${
        searchParams.get("dressStyle")
          ? `&dress-style=${searchParams.get("dressStyle")}`
          : ""
      }${searchParams.get("sort") ? `&sort=${searchParams.get("sort")}` : ""}`
    );
    setProducts(res.data.products);
  }

  useEffect(() => {
    getProducts();
  }, [searchParams]);
  return (
    <>
      <div className="container bg-linear-to-r from-0% from-[#595959] to-[#3B3E46] max-h-[421px] rounded-xl mx-7 flex items-center justify-between mb-10">
        <img
          className="hidden xl:inline"
          height={100}
          src={dron}
          alt="Dron image"
        />
        <div className="flex flex-col items-start gap-7 w-2/3">
          <span className="bg-[#EE685F] rounded-sm px-2.5 py-1 text-white">
            Акция
          </span>
          <p className="font-semibold text-white text-4xl max-w-[478px]">
            ДО 01.09 БЕСПЛАТНАЯ ДОСТАВКА САМОКАТОВ ПО ВСЕЙ РОССИИ
          </p>
          <button className="bg-white rounded-sm px-6 py-3.5">Подробнее</button>
        </div>
      </div>
      <div className="container flex flex-col md:flex-row gap-8 items-start">
        <Filter />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {product?.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;

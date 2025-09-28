import { useParams } from "react-router";
import { axiosInstance } from "../../utils/axiosInstance";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../context/cartContext";
import { ToastContainer, toast } from "react-toastify";
const ProductInner = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedColor, setColor] = useState(null);
  const { add } = useContext(CartContext);
  async function getProduct() {
    const res = await axiosInstance(`/products/${id}`);
    setProduct(res.data);
  }
  useEffect(() => {
    getProduct();
  }, []);
  function getContrastYIQ(hexcolor) {
    const r = parseInt(hexcolor.substring(1, 3), 16);
    const g = parseInt(hexcolor.substring(3, 5), 16);
    const b = parseInt(hexcolor.substring(5, 7), 16);
    var yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 128 ? "black" : "white";
  }
  return (
    product && (
      <div className="container flex-col flex md:flex-row justify-between gap-4 my-10!">
        <img
          className="w-full md:w-1/2"
          src={product.pictures[0]}
          alt="Product image"
        />
        <div className="px-10">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold">{product.name}</h1>
            <div className="flex items-center gap-5 py-4">
              <p className="">Rank: {product.rank}</p>
              <p>Type: {product.type}</p>
              <p>Dress Style: {product.dressStyle}</p>
            </div>
            <p className="text-gray-600 md:text-2xl py-4">
              {product.description}
            </p>
            <p className="line-through text-gray-600 md:text-2xl">
              ${product.discount + product.price}
            </p>
            <p className="font-semibold text-3xl">${product.price}</p>
          </div>
          <div className="flex-wrap flex items-center gap-4 my-4">
            {product.colors.map((color) => (
              <button
                key={color}
                disabled={selectedColor === color}
                className={`px-5 py-3 rounded-xl text-${getContrastYIQ(
                  color
                )} disabled:bg-gray-500/30! disabled:border-3 disabled:border-red-500`}
                style={{
                  background: `#${color}`,
                  display: "block",
                }}
                onClick={() => setColor(color)}
              >
                {color}
              </button>
            ))}
          </div>
          <button
            disabled={!selectedColor}
            onClick={() => {
              add({ ...product, color: selectedColor });
              toast("Added!");
            }}
            className="bg-[#6F73EE] text-white px-4 py-2.5 rounded-sm mt-2.5 disabled:bg-gray-500/30!"
          >
            Add to cart
          </button>
          {!selectedColor && (
            <p className="text-red-500">
              You can not add until you choose product color!
            </p>
          )}
          <ToastContainer />
        </div>
      </div>
    )
  );
};

export default ProductInner;

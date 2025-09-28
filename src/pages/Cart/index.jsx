import { Link } from "react-router";
import EmptyCartIcon from "../../assets/empty-cart.png";
import { useContext, useRef, useState } from "react";
import { CartContext } from "./../../context/cartContext";
import { axiosInstance } from "./../../utils/axiosInstance";
const Cart = () => {
  const { cart, remove, add, clear } = useContext(CartContext);
  const nameRef = useRef();
  const phoneNumberRef = useRef();
  const [error, setError] = useState(null);
  async function createOrder() {
    if (
      !nameRef.current.value.trim().length > 0 &&
      !phoneNumberRef.current.value.trim().length > 0
    )
      return;
    try {
      const res = await axiosInstance.post("/orders", {
        items: cart.products.map((pr) => {
          return { productId: pr._id, quantity: pr.count };
        }),
        firstName: nameRef.current.value,
        lastName: nameRef.current.value,
        phoneNumber: phoneNumberRef.current.value,
        country: "string",
        city: "string",
        apartment: "string",
        state: "string",
        zip: "string",
        email: "nimadr@gmail.com",
        notes: "string",
      });
      console.log(res);
      clear();
    } catch (error) {
      setError(error);
    }
  }
  return (
    <div className="container">
      <h1 className="text-3xl font-semibold mb-10">Моя корзина</h1>
      {cart.products.length === 0 ? (
        <div className="bg-[#F4F7FB] rounded-xl flex flex-col items-center justify-center py-11 mb-5">
          <img src={EmptyCartIcon} alt="Empty cart image" />
          <p className="text-2xl font-semibold">Ваша корзина пуста</p>
          <p className="mb-5">Добавьте в нее товары из каталога</p>
          <Link to={"/"} className="px-4 py-2 bg-[#6F73EE] text-white">
            Go to products page.
          </Link>
        </div>
      ) : (
        <div className="flex-col md:flex gap-6">
          <div className="w-full">
            {cart.products.map((product) => (
              <div
                key={product._id + product.color}
                className="flex items-center justify-between mb-3 border-b border-gray-600"
              >
                <p className="md:text-2xl font-medium">
                  {product.name} ({product.color})
                </p>
                <div className="flex items-center bg-[#F4F7FB]">
                  <button
                    className="text-gray-600 p-4"
                    onClick={() =>
                      remove({ _id: product._id, color: product.color })
                    }
                  >
                    -
                  </button>
                  <span className="text-gray-600 p-4">{product.count}</span>
                  <button
                    className="text-gray-600 p-4"
                    onClick={() => add(product)}
                  >
                    +
                  </button>
                </div>
                <p>${product.price * product.count}</p>
              </div>
            ))}
            <button
              onClick={clear}
              className="py-3 px-5 bg-[#6F73EE] rounded-sm text-white"
            >
              Clear all!
            </button>
          </div>
          <div className="md:w-1/3 bg-[#F4F7FB] px-6 py-5 rounded-xl flex flex-col gap-4">
            <p className="text-2xl font-medium">Total: ${cart.totalPrice}</p>
            <input
              className="px-2 py-1.5 bg-gray-200"
              type="text"
              placeholder="Name"
              ref={nameRef}
            />
            <input
              type="text"
              className="px-2 py-1.5 bg-gray-200"
              placeholder="Phone number (9987778899)"
              ref={phoneNumberRef}
            />
            <button
              onClick={createOrder}
              className="bg-[#6F73EE] py-3 px-5 text-white rounded-sm"
            >
              Create order!
            </button>
            {error && <p className="text-red-500">Smth went wrong!</p>}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

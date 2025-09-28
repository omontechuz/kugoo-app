import { useReducer } from "react";
import { CartContext } from "./cartContext";

function reducerFn(state, { type, data }) {
  switch (type) {
    case "ADD": {
      const existedProduct = state?.products?.find(
        (p) => p._id === data._id && p.color === data.color
      );
      if (existedProduct) {
        existedProduct.count += 1;
        localStorage.setItem(
          "cart",
          JSON.stringify({
            products: state.products,
            totalPrice: state.totalPrice + data.price,
            count: state.count + 1,
          })
        );
        return {
          products: [...state.products],
          totalPrice: state.totalPrice + data.price,
          count: state.count + 1,
        };
      }
      console.log(state);

      localStorage.setItem(
        "cart",
        JSON.stringify({
          products: [...state.products, { ...data, count: 1 }],
          totalPrice: state.totalPrice + data.price,
          count: state.count + 1,
        })
      );
      return {
        products: [...state.products, { ...data, count: 1 }],
        totalPrice: state.totalPrice + data.price,
        count: state.count + 1,
      };
    }
    case "REMOVE": {
      const existedProduct = state.products.find(
        (p) => p._id === data._id && p.color === data.color
      );
      if (existedProduct?.count >= 2) {
        existedProduct.count -= 1;
        localStorage.setItem(
          "cart",
          JSON.stringify({
            products: [...state.products],
            totalPrice: state.totalPrice - existedProduct.price,
            count: state.count - 1,
          })
        );
        return {
          products: [...state.products],
          totalPrice: state.totalPrice - existedProduct.price,
          count: state.count - 1,
        };
      }
      console.log(data._id, data.color);
      const rest = state.products.filter((p) => p._id !== data._id);
      const filteredByIdProducts = state.products.filter(
        (p) => p._id === data._id
      );
      localStorage.setItem(
        "cart",
        JSON.stringify({
          products: [
            ...rest,
            ...filteredByIdProducts.filter(
              (product) => product.color !== data.color
            ),
          ],
          totalPrice: state.totalPrice - existedProduct.price,
          count: state.count - 1,
        })
      );
      console.log(data._id, data.color);

      return {
        products: [
          ...rest,
          ...filteredByIdProducts.filter(
            (product) => product.color !== data.color
          ),
        ],
        totalPrice: state.totalPrice - existedProduct.price,
        count: state.count - 1,
      };
    }
    case "CLEAR":
      localStorage.setItem(
        "cart",
        JSON.stringify({
          products: [],
          totalPrice: 0,
          count: 0,
        })
      );
      return {
        products: [],
        totalPrice: 0,
        count: 0,
      };
    default:
      return state;
  }
}

const CartContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    reducerFn,
    JSON.parse(localStorage.getItem("cart")) || {
      products: [],
      totalPrice: 0,
      count: 0,
    }
  );

  function addProductToCart(product) {
    dispatch({ type: "ADD", data: product });
  }
  function removeProductFromCart({ _id, color }) {
    dispatch({ type: "REMOVE", data: { _id, color } });
  }
  function emptyCart() {
    dispatch({ type: "CLEAR" });
  }

  const contextValue = {
    cart: state,
    add: addProductToCart,
    remove: removeProductFromCart,
    clear: emptyCart,
  };

  return (
    <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>
  );
};

export default CartContextProvider;

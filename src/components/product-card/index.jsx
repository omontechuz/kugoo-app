import { Link } from "react-router";

const ProductCard = ({ product }) => {
  return (
    <Link to={`/${product._id}`}>
      <div className="rounded-xl border-2 border-gray-600 overflow-hidden">
        <img
          className="bg-gray-600 w-[100%]"
          src={product.pictures[0]}
          alt="Product image"
        />
        <div className="rounded-b-xl px-4 py-3 flex flex-col">
          <p className="font-semibold">{product.name}</p>
          <p className="text-gray-600 text-sm">{product.description}</p>
          <p className="line-through text-gray-600 text-xl">
            ${product.discount + product.price}
          </p>
          <p className="font-semibold text-2xl">${product.price}</p>
          <button className="bg-[#6F73EE] text-white py-2.5 rounded-sm mt-2.5">
            Add to cart
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

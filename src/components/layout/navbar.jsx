import { Link, useNavigate, useSearchParams } from "react-router";
import searchSvg from "../../assets/Search.svg";
import ShoppingCartIcon from "../../assets/shoppingCart";
import { useRef } from "react";
const Navbar = () => {
  const navigate = useNavigate();
  let [searchParams] = useSearchParams();
  const inputRef = useRef();
  function searchBtnHandler() {
    navigate(
      `?search=${inputRef.current.value}${
        searchParams.get("priceFrom")
          ? `&priceFrom=${searchParams.get("priceFrom")}`
          : ""
      }${
        searchParams.get("priceTo")
          ? `&priceTo=${searchParams.get("priceTo")}`
          : ""
      }${searchParams.get("type") ? `&type=${searchParams.get("type")}` : ""}${
        searchParams.get("dressStyle")
          ? `&dressStyle=${searchParams.get("dressStyle")}`
          : ""
      }${searchParams.get("sort") ? `&sort=${searchParams.get("sort")}` : ""}`
    );
    inputRef.current.value = "";
  }
  return (
    <>
      <div className="flex justify-between items-center border-b-1 border-[#ECF3FF] container">
        <ul className="hidden md:flex gap-7">
          <li>
            <Link to={"/"} className="text-gray-600 hover:opacity-70">
              Сервис
            </Link>
          </li>
          <li>
            <Link to={"/"} className="text-gray-600 hover:opacity-70">
              Сотрудничество
            </Link>
          </li>
          <li>
            <Link to={"/"} className="text-gray-600 hover:opacity-70">
              Заказать звонок
            </Link>
          </li>
          <li className="flex gap-2">
            <a href="">
              <svg
                width="14"
                height="14"
                viewBox="0 0 12 13"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="inline"
              >
                <g clipPath="url(#clip0_21919_22588)">
                  <path
                    d="M6.40692 7.27927C6.26968 7.41659 6.04712 7.41659 5.90979 7.27927L4.31219 5.68167C4.24627 5.61575 4.20919 5.52631 4.20919 5.43311C4.20919 5.33981 4.24627 5.25046 4.31219 5.18445L4.59619 4.90054L3.76205 4.06641L3.0787 4.74976C2.84872 4.97974 2.84881 5.35391 3.0787 5.58389L6.00756 8.51294C6.11825 8.62363 6.26638 8.68451 6.42468 8.68451C6.58297 8.68451 6.73111 8.62353 6.84179 8.51285L7.52514 7.82959L6.69101 6.99536L6.40692 7.27927Z"
                    fill="#5D6C7B"
                  />
                  <path
                    d="M11.4957 4.73541C11.4957 3.60831 11.0541 2.54593 10.2519 1.74384C9.4498 0.941742 8.38742 0.5 7.26041 0.5H4.75085C4.75085 0.5 4.75085 0.5 4.75076 0.5C3.62384 0.5 2.56146 0.941742 1.75946 1.74374C0.957367 2.54584 0.515625 3.60831 0.515625 4.73532V6.70792C0.515625 7.58069 0.78186 8.42032 1.28558 9.13599C1.72998 9.76733 2.32764 10.2604 3.02444 10.5732V11.7062C3.02444 12.2921 3.35248 12.4999 3.63336 12.5C3.83405 12.5 4.03482 12.4009 4.23019 12.2057L5.49243 10.9432H7.2605C8.38751 10.9432 9.44989 10.5015 10.252 9.6994C11.0541 8.89731 11.4958 7.83493 11.4958 6.70792L11.4957 4.73541ZM8.27197 8.07864L7.33997 9.01056C7.09644 9.25409 6.77179 9.38803 6.42572 9.38803C6.07965 9.38803 5.755 9.254 5.51147 9.01056L2.58252 6.08151C2.07852 5.57733 2.07852 4.75711 2.58252 4.25302L3.51453 3.32111C3.58044 3.2551 3.6698 3.21811 3.76309 3.21811C3.85629 3.21811 3.94574 3.2551 4.01166 3.32111L5.34302 4.65247C5.40894 4.71838 5.44592 4.80783 5.44592 4.90103C5.44592 4.99423 5.40894 5.08368 5.34293 5.1496L5.05902 5.4335L6.15948 6.53397L6.44348 6.24997C6.58081 6.11273 6.80338 6.11273 6.94061 6.25006L8.27197 7.58142C8.33798 7.64734 8.37497 7.73679 8.37497 7.82999C8.37497 7.92328 8.33798 8.01273 8.27197 8.07864ZM5.73944 3.91299C5.73944 3.7189 5.89682 3.56143 6.091 3.56143C7.30911 3.56143 8.30017 4.5524 8.30017 5.77042C8.30017 5.9646 8.14279 6.12198 7.94861 6.12198C7.75452 6.12198 7.59705 5.9646 7.59705 5.77042C7.59705 4.94012 6.92148 4.26456 6.091 4.26456C5.89682 4.26456 5.73944 4.10718 5.73944 3.91299ZM9.45474 6.12216C9.26056 6.12216 9.10318 5.96469 9.10318 5.7706C9.10327 4.96594 8.78989 4.20953 8.22098 3.64053C7.65198 3.07162 6.89557 2.75824 6.09091 2.75824C5.89682 2.75824 5.73935 2.60086 5.73935 2.40668C5.73935 2.21259 5.89682 2.05511 6.09091 2.05511C7.08334 2.05511 8.01636 2.44165 8.71811 3.1434C9.41995 3.84515 9.8064 4.77817 9.8063 5.7706C9.8063 5.96469 9.64893 6.12216 9.45474 6.12216Z"
                    fill="#5D6C7B"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_21919_22588">
                    <rect
                      width="14"
                      height="14"
                      fill="white"
                      transform="translate(0 0.5)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </a>
            <a href="">
              <svg
                width="14"
                height="14"
                viewBox="0 0 13 13"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="inline"
              >
                <g clipPath="url(#clip0_21919_22591)">
                  <path
                    d="M6.49679 0.503909C3.18503 0.504612 0.500895 3.1899 0.501597 6.50165C0.501832 7.6484 0.83091 8.77103 1.44976 9.73645L0.516823 12.157C0.467141 12.2858 0.531228 12.4304 0.659965 12.4801C0.688752 12.4912 0.71932 12.4969 0.750169 12.4968C0.778793 12.497 0.807206 12.4921 0.834119 12.4823L3.33265 11.5904C6.14377 13.3412 9.84194 12.4816 11.5927 9.67045C13.3435 6.85931 12.4839 3.16116 9.6728 1.41038C8.71988 0.816872 7.61946 0.502808 6.49679 0.503909Z"
                    fill="#5D6C7B"
                  />
                  <path
                    d="M9.35709 7.52408C9.35709 7.52408 8.74496 7.22426 8.36168 7.02438C7.92795 6.80102 7.41825 7.21927 7.17839 7.45714C6.80509 7.31374 6.46413 7.0973 6.17548 6.8205C5.89864 6.5319 5.6822 6.19095 5.53885 5.8176C5.77672 5.57725 6.19396 5.06804 5.9716 4.63431C5.77421 4.25053 5.47191 3.6384 5.47191 3.6384C5.42949 3.55422 5.34331 3.50107 5.24903 3.50098H4.74933C4.02161 3.62667 3.49249 4.26164 3.50008 5.00009C3.50008 5.78462 4.43902 7.29174 5.07216 7.92535C5.7053 8.55896 7.2124 9.49743 7.99742 9.49743C8.73587 9.50502 9.37084 8.97588 9.49653 8.24817V7.74848C9.4966 7.65319 9.44254 7.56617 9.35709 7.52408Z"
                    fill="#F7F7F7"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_21919_22591">
                    <rect
                      width="14"
                      height="14"
                      fill="white"
                      transform="translate(0.5 0.5)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </a>
            <a href="">
              <svg
                width="14"
                height="14"
                viewBox="0 0 12 13"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="inline"
              >
                <path
                  d="M4.70859 8.0907L4.51009 10.8827C4.79409 10.8827 4.91709 10.7607 5.06459 10.6142L6.39609 9.3417L9.15509 11.3622C9.66109 11.6442 10.0176 11.4957 10.1541 10.8967L11.9651 2.4107L11.9656 2.4102C12.1261 1.6622 11.6951 1.3697 11.2021 1.5532L0.557089 5.6287C-0.169411 5.9107 -0.158411 6.3157 0.433589 6.4992L3.15509 7.3457L9.47659 3.3902C9.77409 3.1932 10.0446 3.3022 9.82209 3.4992L4.70859 8.0907Z"
                  fill="#5D6C7B"
                />
              </svg>
            </a>
          </li>
        </ul>
        <p>
          <a
            href="tel:+7 (800) 505-54-61"
            className="text-[#282739] font-semibold hover:opacity-70"
          >
            +7 (800) 505-54-61
          </a>
        </p>
      </div>
      <div className="flex-col md:flex-row flex justify-between items-center container">
        <h1 className="font-bold text-3xl mb-2">
          <Link to={"/"}>KUGOO</Link>
        </h1>
        <div className="border-2 rounded-sm border-[#6F73EE] flex w-full mb-2 md:w-1/3">
          <input
            className="px-4 py-2 w-[100%] outline-0"
            type="text"
            placeholder="Search product"
            ref={inputRef}
          />
          <button onClick={searchBtnHandler} className="bg-[#6F73EE] p-3">
            <img src={searchSvg} alt="Search svg" />
          </button>
        </div>
        <Link to={"/cart"} className="flex gap-2.5 items-center">
          <ShoppingCartIcon />
          <p className="font-semibold">Корзина</p>
        </Link>
      </div>
    </>
  );
};

export default Navbar;

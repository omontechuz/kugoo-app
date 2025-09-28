import { useRef, useState } from "react";
import { axiosInstance } from "./../../utils/axiosInstance";

const Login = () => {
  const loginRef = useRef();
  const passRef = useRef();
  const [error, setError] = useState(null);
  async function submitHandler(e) {
    e.preventDefault();
    try {
      const res = await axiosInstance.post("/auth/login", {
        username: loginRef.current.value,
        password: passRef.current.value,
      });
      console.log(res);
    } catch (error) {
      setError(error);
    }
  }
  return (
    <form
      className="container flex flex-col justify-center items-center gap-4"
      onSubmit={submitHandler}
    >
      <input
        className="px-3 py-2 bg-amber-100 rounded-sm"
        type="text"
        placeholder="Login"
        ref={loginRef}
      />
      <input
        type="password"
        className="px-3 py-2 bg-amber-100 rounded-sm"
        placeholder="Password"
        ref={passRef}
      />
      <button className="px-3 py-2 bg-[#6F73EE] rounded-sm text-white">
        Login
      </button>
      {error && <p className="text-red-500">Smth went wrong!</p>}
    </form>
  );
};

export default Login;

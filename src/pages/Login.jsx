import { useForm } from "react-hook-form";
import { useState } from "react";
import { Player } from "@lottiefiles/react-lottie-player";
import { Link } from "react-router";
import useContextHook from "../hooks/useContextHook";

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [showPassword, setShowPassword] = useState(false);

  //hook use useContextHook
  const { login } = useContextHook()

  const onSubmit = (data) => {
    const { email, password } = data

    login(email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user)
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode, errorMessage)
      });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="bg-white shadow-xl rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center max-w-3xl w-full">

        {/* Left side – Lottie Animation */}
        <div className="w-full md:w-1/2 flex justify-center">
          <Player
            autoplay
            loop
            src="/login.json"
            style={{ height: "250px", width: "250px" }}
          />
        </div>

        {/* Right side – Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="w-full md:w-1/2">

          <h2 className="text-3xl font-bold mb-6 text-center">Login</h2>

          {/* Email */}
          <div className="mb-4">
            <label className="font-medium">Email</label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              className="w-full p-3 rounded-xl border mt-1"
              placeholder="Enter your email"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          {/* Password + Eye Toggle */}
          <div className="mb-4 relative">
            <label className="font-medium">Password</label>

            <input
              type={showPassword ? "text" : "password"}
              {...register("password", { required: "Password is required" })}
              className="w-full p-3 rounded-xl border mt-1 pr-12"
              placeholder="Enter your password"
            />

            {/* Eye Icon */}
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-11 cursor-pointer text-gray-600"
            >
              {showPassword ? "👁️" : "🙈"}
            </span>

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition"
          >
            Login
          </button>
          <p className="text-center text-sm mt-4">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;

import { useForm } from "react-hook-form";
import { useState } from "react";
import { Player } from "@lottiefiles/react-lottie-player";
import useContextHook from "../hooks/useContextHook";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const Signup = () => {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  //create useNavigation for after the create a use it going to home page 
  const navigate = useNavigate()

   //hook use useContextHook
  const { signup } = useContextHook()

  const onSubmit = (data) => {
    console.log("Signup Data:", data);
    const { email, password } = data

    signup(email, password)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        console.log(user)
        Swal.fire({
          title: "Account Created!",
          text: "Your signup was successful.",
          icon: "success",
          confirmButtonText: "OK",
          confirmButtonColor: "#16a34a", // green color
        });
        navigate('/')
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

        {/* Left – Lottie animation */}
        <div className="w-full md:w-1/2 flex justify-center">
          <Player
            autoplay
            loop
            src="/signup.json"   // use your Lottie file from public
            style={{ height: "250px", width: "250px" }}
          />
        </div>

        {/* Right – Signup Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="w-full md:w-1/2">

          <h2 className="text-3xl font-bold mb-6 text-center">Sign Up</h2>

          {/* Full Name */}
          <div className="mb-4">
            <label className="font-medium">Full Name</label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              className="w-full p-3 rounded-xl border mt-1"
              placeholder="Enter your name"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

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

          {/* Password */}
          <div className="mb-4 relative">
            <label className="font-medium">Password</label>

            <input
              type={showPassword ? "text" : "password"}
              {...register("password", { required: "Password is required" })}
              className="w-full p-3 rounded-xl border mt-1 pr-12"
              placeholder="Enter password"
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-11 cursor-pointer text-gray-600"
            >
              {showPassword ? "👁️" : "🙈"}
            </span>

            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div className="mb-4 relative">
            <label className="font-medium">Confirm Password</label>

            <input
              type={showConfirmPassword ? "text" : "password"}
              {...register("confirmPassword", {
                required: "Confirm password is required",
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
              className="w-full p-3 rounded-xl border mt-1 pr-12"
              placeholder="Confirm password"
            />

            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-11 cursor-pointer text-gray-600"
            >
              {showConfirmPassword ? "👁️" : "🙈"}
            </span>

            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white p-3 rounded-xl hover:bg-green-700 transition"
          >
            Create Account
          </button>

          {/* Login Link */}
          <p className="text-center text-sm mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-green-600 font-semibold hover:underline">
              Login
            </a>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Signup;

import React, { useState } from 'react';
import { logo1, lockIcon } from '../../assets';
import { MdOutlineEmail } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusedField, setFocusedField] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    }
    if (!password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    // Stop if errors exist
    if (Object.keys(newErrors).length > 0) return;

    navigate("/dashboard");
  };

  return (
    <div className="w-[47%] font-[Poppins] p-8 flex flex-col items-center h-auto gap-4">
      {/* Logo & Heading */}
      <div className="flex flex-col justify-center items-center gap-2 my-6">
        <img src={logo1} alt="Logo" />
        <p className="text-lg text-[#0C0C0C99] font-normal mt-6  text-center">
          Managing made delightful. Login now to experience it.
        </p>
      </div>

      {/* Form */}
      <form className="space-y-6 w-[80%] mx-auto mt-12" onSubmit={handleLogin}>
        {/* Email Input */}
        <div className="relative">
          {!email && focusedField !== "email" && (
            <MdOutlineEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B6163A] text-2xl pointer-events-none" />
          )}
          <input
            type="email"
            id="email"
            value={email}
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField("")}
            onChange={(e) => setEmail(e.target.value)}
            placeholder=" "
            className={`peer w-full border rounded-lg pl-10 pr-3 pt-5 pb-2 text-[#00000099] text-base focus:outline-none 
              ${errors.email ? "border-red-500" : "border-[#D1D1D1] focus:border-[#B6163A]"}`}
          />
          <label
            htmlFor="email"
            className="absolute left-10 top-1/2 -translate-y-1/2 text-[#D1D1D1] text-base transition-all 
                       peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-[#D1D1D1]
                       peer-focus:top-1 peer-focus:text-sm peer-focus:text-[#B6163A]
                       peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-[#B6163A] 
                       bg-white px-1"
          >
            Enter Email Address
          </label>
        </div>
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        {/* Password Input */}
        <div className="relative">
          {!password && focusedField !== "password" && (
            <img
              src={lockIcon}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-[#D1D1D1] pointer-events-none"
              alt="lock"
            />
          )}
          <input
            type="password"
            id="password"
            value={password}
            onFocus={() => setFocusedField("password")}
            onBlur={() => setFocusedField("")}
            onChange={(e) => setPassword(e.target.value)}
            placeholder=" "
            className={`peer w-full border rounded-lg pl-10 text-[#00000099] pr-3 pt-5 pb-2 text-base focus:outline-none 
              ${errors.password ? "border-red-500" : "border-[#D1D1D1] focus:border-[#B6163A]"}`}
          />
          <label
            htmlFor="password"
            className="absolute left-10 top-1/2 -translate-y-1/2 text-[#D1D1D1] text-base transition-all 
                       peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-[#D1D1D1]
                       peer-focus:top-1 peer-focus:text-sm peer-focus:text-[#B6163A]
                       peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-[#B6163A] 
                       bg-white px-1"
          >
            Password
          </label>
        </div>
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        {/* Remember me */}
        <div className="px-1 flex items-center gap-2 text-[#000000E5] font-medium mb-16">
          <input
            type="checkbox"
            className="w-[20px] h-[20px] accent-[#B6163A] rounded-[5px]"
          />
          Remember me
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-[#B6163A] text-xl hover:bg-[#B6163Ae0] text-white cursor-pointer font-semibold py-4 rounded-2xl transition"
        >
          Login
        </button>
      </form>

      {/* Footer */}
      <div className="flex w-full items-end justify-center mt-auto pt-8">
        <p className="text-center text-[#000000CC] font-medium text-lg">
          © 2025 Viva Nail Spa | All Rights Reserved
        </p>
      </div>
    </div>
  );
}

export default LoginForm;

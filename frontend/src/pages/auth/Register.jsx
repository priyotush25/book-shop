
import React, { useState } from "react";
import Container from "../../component/Container";
import { toast } from "react-toastify";
import { Link } from "react-router";
import useAuth from "../../hooks/useAuth";

const Register = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { createUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Password validation
    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const result = await createUser(name, email, password);

      console.log(result);

      toast.success("Registration successful!");

      setEmail("");
      setName("");
      setPassword("");
      setConfirmPassword("");

    } catch (error) {
      console.log(error.message);
      toast.error(error.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center py-12 px-4">

      <Container className="flex justify-center items-center">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">

          {/* Header */}
          <div className="bg-blue-950 px-8 py-8 text-center">

            <h1 className="text-3xl font-black text-white tracking-wide">
              BookShop
            </h1>

            <p className="text-blue-200 mt-2 text-sm">
              Create your account and start reading
            </p>

          </div>

          {/* Registration Form */}
          <div className="p-8">

            <div className="mb-7 text-center">

              <h2 className="text-2xl font-bold text-gray-800">
                Create Account
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Fill in your information to register
              </p>

            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* Name */}
              <div className="flex flex-col gap-2">

                <label
                  htmlFor="name"
                  className="text-sm font-semibold text-gray-700"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full border border-gray-300 bg-gray-50 px-4 py-3 rounded-lg outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">

                <label
                  htmlFor="email"
                  className="text-sm font-semibold text-gray-700"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full border border-gray-300 bg-gray-50 px-4 py-3 rounded-lg outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">

                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-gray-700"
                >
                  Password
                </label>

                <div className="relative">

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full border border-gray-300 bg-gray-50 px-4 py-3 pr-16 rounded-lg outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              {/* Confirm Password */}
              <div className="flex flex-col gap-2">

                <label
                  htmlFor="confirmPassword"
                  className="text-sm font-semibold text-gray-700"
                >
                  Confirm Password
                </label>

                <div className="relative">

                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full border border-gray-300 bg-gray-50 px-4 py-3 pr-16 rounded-lg outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

            </form>

            {/* Login Link */}
            <div className="mt-7 text-center border-t border-gray-200 pt-6">

              <p className="text-sm text-gray-600">
                Already have an account?

                <Link
                  to="/login"
                  className="ml-1 text-blue-600 font-bold hover:text-blue-800"
                >
                  Login
                </Link>

              </p>

            </div>

          </div>

        </div>

      </Container>

    </div>
  );
};

export default Register;

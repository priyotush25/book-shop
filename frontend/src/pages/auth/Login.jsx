
import { useState } from "react";
import Container from "../../component/Container";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import { toast } from "react-toastify";
import { Link } from "react-router";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(email, password);

    signInWithEmailAndPassword(auth, email, password)
      .then((res) => {
        console.log(res);
        toast.success("Login successful");
      })
      .catch((error) => {
        console.log(error.message);
        toast.error(error.message);
      });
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
              Welcome back! Login to your account
            </p>

          </div>

          {/* Login Form */}
          <div className="p-8">

            <div className="mb-7 text-center">
              <h2 className="text-2xl font-bold text-gray-800">
                Sign In
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Enter your credentials to continue
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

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
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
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

              {/* Forgot Password */}
              <div className="flex justify-end">

                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-blue-600 hover:text-blue-800"
                >
                  Forgot Password?
                </Link>

              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
              >
                Login
              </button>

            </form>

            {/* Register Link */}
            <div className="mt-7 text-center border-t border-gray-200 pt-6">

              <p className="text-sm text-gray-600">
                Don't have an account?

                <Link
                  to="/register"
                  className="ml-1 text-blue-600 font-bold hover:text-blue-800"
                >
                  Create Account
                </Link>

              </p>

            </div>

          </div>

        </div>

      </Container>

    </div>
  );
};

export default Login;

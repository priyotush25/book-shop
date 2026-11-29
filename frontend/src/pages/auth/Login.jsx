import { useState } from "react";
import Container from "../../component/Container";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import { toast } from "react-toastify";
import { Link } from "react-router";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) =>{
    e.preventDefault();

    console.log(email, password);

    // sign with email and password
    signInWithEmailAndPassword(auth, email, password)
    .then(res =>{
      console.log(res);
      toast.success("Login successful")
    })
    .catch(error => {
      console.log(error.message)
      toast.error(error.message)
    })


  }





  return (
       <div>
      <Container className="flex justify-center items-center min-h-screen">
        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4 bg-gray-50 w-full max-w-md rounded-lg shadow-md">

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="border border-gray-300 p-2 rounded-md outline-none focus:border-blue-500"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="border border-gray-300 p-2 rounded-md outline-none focus:border-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
          >
            Submit
          </button>
    <span className="text-blue-500">
      <Link to={"/register"}>create account</Link>
    </span>
        </form>
      </Container>
    </div>
  );
};

export default Login;
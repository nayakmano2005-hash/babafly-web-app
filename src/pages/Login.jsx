import { useState } from "react";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    alert(
      "Email: " +
      email +
      "\nPassword: " +
      password
    );
  };

  return (
    <div className="mt-10">

      <h1 className="text-4xl font-bold mb-5">
        Login
      </h1>

      <div className="max-w-md">

        <input
          type="email"
          placeholder="Enter Email"
          className="border p-2 w-full mb-3"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="border p-2 w-full mb-3"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "../layouts/MobileLayout";
import InputField from "../components/InputField";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isValid = email.trim() && password.trim();
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    if (!isValid) return;
    setError("");

    try {
      const users = JSON.parse(localStorage.getItem("popx_users") || "[]");
      const foundUser = users.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );

      if (!foundUser) {
        setError("Account not found. Please register first.");
        return;
      }

      if (foundUser.password !== password) {
        setError("Invalid password. Please try again.");
        return;
      }

      localStorage.setItem("popx_current_user", JSON.stringify(foundUser));
      navigate("/account");
    } catch (err) {
      setError("An error occurred during login.");
    }
  };

  return (
    <MobileLayout>
      <div className="p-6 pt-10 flex flex-col justify-between flex-1">
        <div>
          <h1 className="text-4xl font-bold leading-tight">
            Signin to your
            <br />
            PopX account
          </h1>

          <p className="text-gray-500 mt-4 leading-7">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>

          {error && (
            <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-md text-sm font-medium border border-red-100">
              {error}
            </div>
          )}

          <div className="space-y-6 mt-8">
            <InputField
              label="Email Address"
              placeholder="Enter email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <InputField
              label="Password"
              placeholder="Enter password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-8 pb-4">
          <button
            disabled={!isValid}
            onClick={handleLogin}
            className={`w-full py-4 rounded-md font-semibold transition ${
              isValid ? "bg-[#6C25FF] text-white" : "bg-gray-300 text-white"
            }`}
          >
            Login
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}


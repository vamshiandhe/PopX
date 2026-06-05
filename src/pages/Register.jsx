import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "../layouts/MobileLayout";
import InputField from "../components/InputField";
import RadioGroup from "../components/RadioGroup";
import PrimaryButton from "../components/PrimaryButton";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
  });

  const [agency, setAgency] = useState("yes");

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const isValid = form.fullName && form.phone && form.email && form.password;
  const [error, setError] = useState("");

  const handleRegister = () => {
    if (!isValid) return;
    setError("");

    try {
      const users = JSON.parse(localStorage.getItem("popx_users") || "[]");
      
      if (users.some((u) => u.email.toLowerCase() === form.email.toLowerCase())) {
        setError("This email address is already registered.");
        return;
      }

      const newUser = {
        fullName: form.fullName,
        phone: form.phone,
        email: form.email,
        password: form.password,
        company: form.company || "Not Specified",
        agency: agency,
      };

      users.push(newUser);
      localStorage.setItem("popx_users", JSON.stringify(users));
      localStorage.setItem("popx_current_user", JSON.stringify(newUser));

      navigate("/account");
    } catch (e) {
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <MobileLayout>
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h1 className="text-4xl font-bold leading-tight mb-6">
            Create your
            <br />
            PopX account
          </h1>

          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-md text-sm font-medium border border-red-100">
              {error}
            </div>
          )}

          <div className="space-y-6">
            <InputField
              label="Full Name"
              required
              placeholder="Marry Doe"
              value={form.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
            />

            <InputField
              label="Phone Number"
              required
              placeholder="9876543210"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
            />

            <InputField
              label="Email Address"
              required
              placeholder="example@mail.com"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />

            <InputField
              label="Password"
              required
              type="password"
              placeholder="********"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
            />

            <InputField
              label="Company Name"
              placeholder="Company"
              value={form.company}
              onChange={(e) => handleChange("company", e.target.value)}
            />

            <RadioGroup value={agency} setValue={setAgency} />
          </div>
        </div>

        <div className="mt-8 pb-4">
          <PrimaryButton
            disabled={!isValid}
            onClick={handleRegister}
          >
            Create Account
          </PrimaryButton>
        </div>
      </div>
    </MobileLayout>
  );
}


import { useNavigate } from "react-router-dom";
import MobileLayout from "../layouts/MobileLayout";
import PrimaryButton from "../components/PrimaryButton";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <div className="flex flex-col justify-end flex-1 p-6 pb-10">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to PopX</h1>

        <p className="text-gray-500 mt-3 leading-7">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div className="mt-8">
          <PrimaryButton onClick={() => navigate("/register")}>
            Create Account
          </PrimaryButton>

          <button
            onClick={() => navigate("/login")}
            className="w-full mt-3 py-4 rounded-md bg-[#CEBAFB] font-semibold"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}

export default function PrimaryButton({ children, onClick, disabled = false }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`w-full py-4 rounded-md font-semibold transition
      ${
        disabled
          ? "bg-gray-300 text-white cursor-not-allowed"
          : "bg-[#6C25FF] text-white"
      }`}
    >
      {children}
    </button>
  );
}

export default function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}) {
  return (
    <div className="relative">
      <label className="absolute -top-3 left-3 px-1 bg-[#F7F8F9] text-sm text-[#6C25FF]">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#6C25FF]"
      />
    </div>
  );
}

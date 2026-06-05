export default function RadioGroup({ value, setValue }) {
  return (
    <div>
      <p className="mb-3 text-sm">
        Are you an Agency?<span className="text-red-500">*</span>
      </p>

      <div className="flex gap-8">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={value === "yes"}
            onChange={() => setValue("yes")}
            className="accent-[#6C25FF] w-5 h-5"
          />
          Yes
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={value === "no"}
            onChange={() => setValue("no")}
            className="accent-[#6C25FF] w-5 h-5"
          />
          No
        </label>
      </div>
    </div>
  );
}

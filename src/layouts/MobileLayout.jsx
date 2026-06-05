export default function MobileLayout({ children }) {
  return (
    <div className="min-h-screen w-full bg-slate-100 flex justify-center items-center p-0 md:p-4">
      <div className="w-full max-w-md md:max-w-sm bg-[#F7F8F9] min-h-screen md:min-h-[85vh] md:max-h-[90vh] rounded-none md:rounded-2xl border-0 md:border md:border-gray-300/80 overflow-y-auto flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}



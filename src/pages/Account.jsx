import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, LogOut, Phone, Mail, Building2, ShieldCheck } from "lucide-react";
import MobileLayout from "../layouts/MobileLayout";

const avatar =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' rx='40' fill='%23E5E7EB'/%3E%3Ccircle cx='40' cy='30' r='16' fill='%239CA3AF'/%3E%3Cpath d='M16 66c4-12 16-18 24-18s20 6 24 18' fill='%239CA3AF'/%3E%3C/svg%3E";

export default function Account() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = localStorage.getItem("popx_current_user");
    if (!currentUser) {
      navigate("/login");
      return;
    }
    try {
      setUser(JSON.parse(currentUser));
    } catch (e) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("popx_current_user");
    navigate("/");
  };

  if (!user) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-gray-500 font-medium">Loading details...</p>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
      <div className="min-h-screen flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="bg-white px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <h1 className="text-xl font-semibold text-gray-800">Account Settings</h1>
            <button 
              onClick={handleLogout}
              className="text-red-500 hover:text-red-600 transition p-1 rounded-full hover:bg-red-50"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>

          {/* Profile Section */}
          <div className="p-6">
            <div className="flex gap-4 items-center mb-6">
              <div className="relative">
                <img
                  src={avatar}
                  alt="avatar"
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#6C25FF]/20"
                />
                <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#6C25FF] flex items-center justify-center shadow-md cursor-pointer hover:bg-[#5b1ee0] transition">
                  <Camera size={12} color="white" />
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xl text-gray-950 leading-tight">
                  {user.fullName}
                </h3>
                <p className="text-gray-500 text-sm">{user.email}</p>
              </div>
            </div>

            <p className="text-gray-500 text-sm leading-relaxed mb-6 italic">
              "Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
              Nonumy Eirmod Tempor Invidunt Ut Labore."
            </p>

            <div className="border-b border-dashed border-gray-200 mb-6"></div>

            {/* Profile Info Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="p-2 bg-purple-50 text-[#6C25FF] rounded-md">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Email Address</p>
                  <p className="text-sm font-semibold text-gray-700">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="p-2 bg-purple-50 text-[#6C25FF] rounded-md">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Phone Number</p>
                  <p className="text-sm font-semibold text-gray-700">{user.phone}</p>
                </div>
              </div>

              {user.company && (
                <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm border border-gray-100">
                  <div className="p-2 bg-purple-50 text-[#6C25FF] rounded-md">
                    <Building2 size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">Company Name</p>
                    <p className="text-sm font-semibold text-gray-700">{user.company}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="p-2 bg-purple-50 text-[#6C25FF] rounded-md">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Agency Account</p>
                  <p className="text-sm font-semibold text-gray-700">
                    {user.agency === "yes" ? "Yes, registered agency account" : "No, standard account"}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Action Button */}
        <div className="p-6 pb-8">
          <button
            onClick={handleLogout}
            className="w-full py-3 border border-red-200 text-red-500 hover:bg-red-50 font-semibold rounded-md transition flex items-center justify-center gap-2"
          >
            <LogOut size={16} />
            Log Out Account
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}


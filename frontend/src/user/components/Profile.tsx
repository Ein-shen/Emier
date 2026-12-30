
import { User, Mail, Camera, Edit2 } from "lucide-react";
import api from "../../Api";
import { useEffect, useState } from "react";



export const Profile = () => {
  // Stores the logged-in user's information.
const [profile, setProfile] = useState<any>(null);

  // Tracks whether the profile information is still loading.
  const [loading, setLoading] = useState(true);

  // Get the logged-in user's information from the backend.
  const fetchMe = async () => {
    try {
      const response = await api.get("/me");

      // Save the API response into the profile state.
      setProfile(response);
    } catch (error) {
      console.error("Failed to get profile:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch the profile once when the component loads.
  useEffect(() => {
    fetchMe();
  }, []);

  // Show a loading message while fetching the user.
  if (loading) {
    return <div className="py-10 text-center theme-muted">Loading profile...</div>;
  }

  // Show a message if no user information was returned.
  if (!profile) {
    return <div className="py-10 text-center theme-muted">Unable to load profile.</div>;
  }

  return (
    <div className="space-y-8">

      {/* PAGE HEADER */}
      <div>
        <h1 className="font-bold text-xl theme-text">Profile</h1>
        <p className="text-sm theme-muted mt-1">
          Manage your personal information.
        </p>
      </div>

      {/* PROFILE OVERVIEW */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row items-center gap-5">

          {/* PROFILE IMAGE */}
          <div className="relative">
            <div className="h-24 w-24 rounded-full bg-purple-100 flex items-center justify-center border-4 border-white shadow-sm">
              <User size={42} className="text-violet-600" />
            </div>

            <button className="absolute bottom-0 right-0 p-2 rounded-full theme-primary border-2 border-white">
              <Camera size={14} />
            </button>
          </div>

          {/* USER INFORMATION */}
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-xl font-bold theme-text">
              {profile.username}
            </h2>

            <p className="text-sm theme-muted mt-1">
              {profile.email}
            </p>

            <span className="inline-block mt-3 text-xs font-semibold text-violet-700 bg-purple-100 px-3 py-1 rounded-full">
              Account Member
            </span>
          </div>

          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm font-semibold theme-text hover:bg-purple-50 transition">
            <Edit2 size={15} />
            Edit Profile
          </button>

        </div>
      </div>

      {/* PERSONAL INFORMATION */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">

        <div>
          <h2 className="font-bold theme-text">
            Personal Information
          </h2>
          <p className="text-sm theme-muted mt-1">
            Your account details and personal information.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          {/* FULL NAME */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50">
            <div className="p-3 rounded-lg bg-purple-100 text-violet-600">
              <User size={20} />
            </div>

            <div>
              <p className="text-xs theme-muted">Full Name</p>
              <p className="font-semibold text-sm theme-text">
                {profile.username}
              </p>
            </div>
          </div>

          {/* EMAIL ADDRESS */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50">
            <div className="p-3 rounded-lg bg-purple-100 text-violet-600">
              <Mail size={20} />
            </div>

            <div>
              <p className="text-xs theme-muted">Email Address</p>
              <p className="font-semibold text-sm theme-text">
                {profile.email}
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

import { Outlet } from "react-router-dom";
import Sidebar from "../../pages/Profile/Sidebar";
import { useAppSelector } from "../../store";

const ProfileSettingsLayout = () => {
  const { user } = useAppSelector((state) => state.auth);

  return (
    <section className="mt-12 mb-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <img
            src={user?.avatar || "/default-avatar.png"}
            alt="User avatar"
            className="w-14 h-14 rounded-full object-cover"
          />

          <div>
            <h1 className="text-xl font-semibold text-gray-900">
              {user?.name}
              <span className="mx-2 text-gray-300">/</span>
              Settings
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage your profile and account settings
            </p>
          </div>
        </div>

        {/* Sidebar + Content */}
        <div className="grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-8 lg:gap-12">
          <aside className="w-full">
            <Sidebar />
          </aside>

          <main className="min-w-0 w-full">
            <Outlet />
          </main>
        </div>
      </div>
    </section>
  );
};

export default ProfileSettingsLayout;

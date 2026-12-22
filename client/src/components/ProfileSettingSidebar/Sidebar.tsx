import { ROUTES } from "../../utils/route";
import SidebarDesktop from "./SidebarDesktop";
import SidebarDropdown from "./SidebarMobile";

const Sidebar = () => {
  const list = [
    { id: 1, name: "Edit Profile", route: ROUTES.PROFILE_SETTINGS },
    { id: 2, name: "Change Password", route: ROUTES.PROFILE_SETTING_PASSWORD },
    { id: 3, name: "Company", route: ROUTES.PROFILE_SETTING_ADD_COMPANIES },
    { id: 4, name: "Social Profiles", route: "" },
  ];

  //написать thunk для password
  // написать добавление company в client/server
  //
  // вынести list и использовать в profileSettingLayouts
  // добавить work history
  // education

  return (
    <>
      <div className="hidden lg:block">
        <SidebarDesktop list={list} />
      </div>

      <div className="block lg:hidden">
        <SidebarDropdown list={list} />
      </div>
    </>
  );
};

export default Sidebar;

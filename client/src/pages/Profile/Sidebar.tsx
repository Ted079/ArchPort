import { ROUTES } from "../../utils/route";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const list = [
    { id: 1, name: "Edit Profile", route: ROUTES.PROFILE_SETTINGS },
    { id: 2, name: "Change Password", route: ROUTES.PROFILE_SETTING_PASSWORD },
    { id: 3, name: "Company", route: "" },
    { id: 4, name: "Social Profiles", route: "" },
  ];

  //написать thunk для password 
  // написать добавление company в client/server
//   
  // dropdown для sidebar 
  // вынести list и использовать в profileSettingLayouts  
  // добавить work history 
  // education 


  return (
    <aside className="w-full">
      <nav>
        <ul className="flex flex-col gap-2 text-sm">
          {list.map(({ id, name, route }) => (
            <li key={id}>
              <NavLink
                to={route}
                end
                className={({ isActive }) =>
                  `block transition-colors ${
                    isActive
                      ? "text-gray-900 font-semibold"
                      : "text-gray-500 hover:text-gray-900"
                  }`
                }
              >
                {name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;

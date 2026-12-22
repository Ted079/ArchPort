import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

interface SidebarProps {
  list: {
    id: number;
    name: string;
    route: string;
  }[];
}

const SidebarDropdown = ({ list }: SidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  const activeItem = list.find((item) => item.route === pathname);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between border border-gray-200  rounded-lg px-4 py-3"
      >
        <span>{activeItem?.name || "Settings"}</span>

        <svg
          className={`w-5 h-5 ml-2 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <nav className=" top-full  w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-md ">
          <ul className="flex flex-col gap-3 py-2">
            {list.map(({ id, name, route }) =>
              route ? (
                <li key={id}>
                  <NavLink
                    to={route}
                    end
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2 text-sm ${
                        isActive
                          ? "bg-gray-100 font-semibold text-gray-900"
                          : "text-gray-500 hover:bg-gray-50"
                      }`
                    }
                  >
                    {name}
                  </NavLink>
                </li>
              ) : null,
            )}
          </ul>
        </nav>
      )}
    </div>
  );
};

export default SidebarDropdown;

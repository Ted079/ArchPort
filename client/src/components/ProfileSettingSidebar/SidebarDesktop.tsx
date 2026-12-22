import { NavLink } from "react-router-dom";

interface SidebarProps {
  list: {
    id: number;
    name: string;
    route: string;
  }[];
}

const SidebarDesktop = ({ list }: SidebarProps) => {
  return (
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
  );
};

export default SidebarDesktop;

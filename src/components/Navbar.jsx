import { useState } from "react";

const Navbar = () => {
  const [active, setActive] = useState("ABOUT");

  const menus = [
    "ABOUT",
    "EXPERIENCE",
    "SKILLS",
    "PROJECTS",
    "ACHIEVEMENTS",
    "CONTACT",
  ];

    const handleClick = (item) => {
    setActive(item);

    const section = document.getElementById(
      item.toLowerCase()
    );

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>


      {/* Main Menu */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex items-center justify-center h-24">

            {/* Menu */}
            <ul className="flex items-center gap-14">
              {menus.map((item) => (
                <li
                  key={item}
                  onClick={() => handleClick(item)}
                  className="relative cursor-pointer"
                >
                  <span
                    className={`font-semibold text-lg transition ${
                      active === item
                        ? "text-blue-500"
                        : "text-gray-700 hover:text-blue-500"
                    }`}
                  >
                    {item}
                  </span>

                  {active === item && (
                    <span className="absolute left-0 -bottom-8 h-1 w-full bg-blue-500 rounded-full"></span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
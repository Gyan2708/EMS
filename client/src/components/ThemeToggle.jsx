import { Moon, Sun } from "lucide-react";

import {
  useTheme,
} from "../context/ThemeContext";

function ThemeToggle() {

  const {
    darkMode,
    setDarkMode,
  } = useTheme();

  return (

    <button

      onClick={() =>
        setDarkMode(!darkMode)
      }

      className="
      w-11
      h-11
      rounded-xl
      bg-white
      shadow-md
      flex
      items-center
      justify-center
      "

    >

      {
        darkMode ? (

          <Sun
            size={20}
            color="orange"
          />

        ) : (

          <Moon
            size={20}
            color="black"
          />

        )
      }

    </button>
  );
}

export default ThemeToggle;
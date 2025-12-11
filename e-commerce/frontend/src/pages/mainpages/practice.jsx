import { useContext, createContext, useState } from "react";

const ThemeContext = createContext("light");


 const Practice = ({ children }) => {
  const [theme, setTheme] = useState("light");

  return (
    <div>
      {" "}
      <ThemeContext.Provider value={{ theme, setTheme }}>
        {children}
      </ThemeContext.Provider>
    </div>
  );
};

export default Practice;

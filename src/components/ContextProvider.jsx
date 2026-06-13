import { createContext, useContext, useEffect, useState } from "react";
import data from "../../db.json";

const AppContext = createContext(null);

export function ContextProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light",
  );
  const [extensionsList, setExtensionsList] = useState(data.extensions);

  const [render, setRender] = useState("All");

  useEffect(() => {
    document.body.classList.toggle("dark-mode", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        extensionsList,
        setExtensionsList,
        render,
        setRender,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within ContextProvider");
  }

  return context;
}

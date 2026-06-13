import { useAppContext } from "./ContextProvider";

export function Header() {
  const { theme, setTheme } = useAppContext();

  return (
    <div className="header">
      <img src="/assets/images/logo.svg" />

      <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        {theme === "light" ? (
          <img src="/assets/images/icon-moon.svg" />
        ) : (
          <img src="/assets/images/icon-sun.svg" />
        )}
      </button>
    </div>
  );
}

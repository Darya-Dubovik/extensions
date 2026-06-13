import { useEffect } from "react";
import { Header } from "./components/Header";
import { MainContent } from "./components/MainContent";
import { useAppContext } from "./components/ContextProvider";

function App() {
  const { setExtensionsList } = useAppContext();

  useEffect(() => {
    if (localStorage.getItem("extensions")) {
      setExtensionsList(JSON.parse(localStorage.getItem("extensions")));
    }
  }, [setExtensionsList]);

  return (
    <div className="wrapper">
      <Header />
      <MainContent />
    </div>
  );
}

export default App;

// выннести массив карточек в отдельный файл db.json и поместить в стейт в провайдер

//import { useEffect } from "react";
import { useAppContext } from "./ContextProvider";

export function Card({ id, image, title, description, toggle }) {
  const { extensionsList, setExtensionsList } = useAppContext();
  //const { extensionList, setExtensionList } = useContext(AppContext);

  function handleChangeToggle(event) {
    const checked = event.target.checked; // сохранене текущего состояния

    const cards = [...extensionsList];
    const item = cards.find((el) => el.id === id);

    if (item) {
      item.toggle = checked;
    }

    localStorage.setItem("extensions", JSON.stringify(cards));
    setExtensionsList(cards);
  }

  function handleClickRemove() {
    const cards = extensionsList.map((item) =>
      item.id === id ? { ...item, isRemoved: true } : item,
    );
    localStorage.setItem("extensions", JSON.stringify(cards));
    setExtensionsList(cards);
  }

  return (
    <div className="card">
      <div className="card-body">
        <img src={image} alt={title} loading="lazy" />
        <div className="card-content">
          <h4>{title}</h4>
          <p>{description}</p>
        </div>
      </div>
      <div className="card-footer">
        <button onClick={handleClickRemove} className="footer-button">
          Remove
        </button>
        <label className="toggle-switch toggle">
          <input
            onChange={handleChangeToggle}
            type="checkbox"
            checked={toggle}
          />

          <span className="slider"></span>
        </label>
      </div>
    </div>
  );
}

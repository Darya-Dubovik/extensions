import { useAppContext } from "./ContextProvider";

export function Caption() {
  const { render, setRender } = useAppContext();

  function handleClickAll() {
    setRender("All");
  }

  function handleClickActive() {
    setRender("Active");
  }

  function handleClickInactive() {
    setRender("Inactive");
  }

  return (
    <div className="caption">
      <h3>Extensions List</h3>
      <ul className="options">
        <li className={`option ${render === "All" ? "selected" : ""}`}>
          <button onClick={handleClickAll}>All</button>
        </li>
        <li className={`option ${render === "Active" ? "selected" : ""}`}>
          <button onClick={handleClickActive}>Active</button>
        </li>
        <li className={`option ${render === "Inactive" ? "selected" : ""}`}>
          <button onClick={handleClickInactive}>Inactive</button>
        </li>
      </ul>
    </div>
  );
}

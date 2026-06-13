import { Card } from "./Card";
import { useAppContext } from "./ContextProvider";

export function ExtensionsList() {
  const { extensionsList, render } = useAppContext();

  const filteredExtensionList = extensionsList.filter((item) => {
    if (item.isRemoved) {
      return false;
    }

    if (render === "Active") {
      return item.toggle === true;
    }
    if (render === "Inactive") {
      return item.toggle === false;
    }

    return true;
  });

  return (
    <div className="extensions-list">
      {filteredExtensionList.map((item) => (
        <Card
          id={item.id}
          key={item.id}
          image={item.image}
          title={item.title}
          description={item.description}
          toggle={item.toggle}
        />
      ))}
    </div>
  );
}

// <div className="extensions-list">
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-devlens.svg"
//         alt="DevLens logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>DevLens</h4>
//         <p>
//           Quickly inspect page layouts and visualize element boundaries.
//         </p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-style-spy.svg"
//         alt="StyleSpy logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>StyleSpy</h4>
//         <p>Instantly analyze and copy CSS from any webpage element.</p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-speed-boost.svg"
//         alt="SpeedBoost logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>SpeedBoost</h4>
//         <p>Optimizes browser resource usage to accelerate page loading.</p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-json-wizard.svg"
//         alt="JSONWizard logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>JSONWizard</h4>
//         <p>Formats, validates, and prettifies JSON responses in-browser.</p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-tab-master-pro.svg"
//         alt="TabMaster Pro logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>TabMaster Pro</h4>
//         <p>Organizes browser tabs into groups and sessions.</p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-viewport-buddy.svg"
//         alt="ViewportBuddy logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>ViewportBuddy</h4>
//         <p>
//           Simulates various screen resolutions directly within the browser.
//         </p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-markup-notes.svg"
//         alt="Markup Notes logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>Markup Notes</h4>
//         <p>
//           Enables annotation and notes directly onto webpages for
//           collaborative debugging.
//         </p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-grid-guides.svg"
//         alt="GridGuides logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>GridGuides</h4>
//         <p>
//           Overlay customizable grids and alignment guides on any webpage.
//         </p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-palette-picker.svg"
//         alt="Palette Picker logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>Palette Picker</h4>
//         <p>Instantly extracts color palettes from any webpage.</p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-link-checker.svg"
//         alt="LinkChecker logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>LinkChecker</h4>
//         <p>Scans and highlights broken links on any page.</p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-dom-snapshot.svg"
//         alt="DOM Snapshot logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>DOM Snapshot</h4>
//         <p>Capture and export DOM structures quickly.</p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
//   <div className="card">
//     <div className="card-body">
//       <img
//         src="./assets/images/logo-console-plus.svg"
//         alt="ConsolePlus logo"
//         loading="lazy"
//       />
//       <div className="card-content">
//         <h4>ConsolePlus</h4>
//         <p>
//           Enhanced developer console with advanced filtering and logging.
//         </p>
//       </div>
//     </div>
//     <div className="card-footer">
//       <button className="footer-button">Remove</button>
//       <label className="toggle-switch">
//         <input type="checkbox" />
//         <span className="slider"></span>
//       </label>
//     </div>
//   </div>
// </div>

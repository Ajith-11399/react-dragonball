import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import DragonBallStore from "./command/PostStore.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={DragonBallStore}>
      <App />
    </Provider>
  </BrowserRouter>
);

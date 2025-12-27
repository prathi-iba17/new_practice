import { useState } from "react";
import Home from "./components/Home";
import TextDemo from "./components/TextDemo";
import Counter from "./components/Counter";
import LiveInput from "./components/LiveInput";
import Login from "./components/Login";
import ToggleTheme from "./components/ToggleTheme";
import Timer from "./components/Timer";
import FetchUsers from "./components/FetchUsers";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "text": return <TextDemo />;
      case "counter": return <Counter />;
      case "input": return <LiveInput />;
      case "login": return <Login />;
      case "toggle": return <ToggleTheme />;
      case "timer": return <Timer />;
      case "fetch": return <FetchUsers />;
      default: return <Home setPage={setPage} />;
    }
  };

  return (
    <div className="app">
      {page !== "home" && (
        <button className="back-btn" onClick={() => setPage("home")}>
          ← Back
        </button>
      )}
      <div className="content">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;

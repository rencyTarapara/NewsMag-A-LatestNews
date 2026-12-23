
import { useState } from "react";
import Navbar from "./Components/Navbar";
import NewsBoard from "./Components/NewsBoard";
import "./App.css";

const App = () => {
  const [category, setCategory] = useState("general");

  return (
    <div className="app">
      <Navbar
        setCategory={setCategory}
        category={category}
      />

      <NewsBoard category={category} />

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} NewsMag.
          Your daily source of information.
        </p>
      </footer>
    </div>
  );
};

export default App;

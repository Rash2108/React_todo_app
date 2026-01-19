import { useState } from "react";
import Navbar from "./components/Navbar";

// import "./App.css";

function App() {
    return (
      <>
      <Navbar/>
    <div className="container mx-auto bg-violet-100 p-4 rounded-md mt-2">
      <div className="add"></div>
      <h1>Your tasks</h1>

      <div className="todos">
        <div className="todo">

        </div>

      </div>
    </div>
    
    </>
  );
}

export default App;

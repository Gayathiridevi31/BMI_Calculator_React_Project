/*import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Bytes from "./Bytes";
import Truck from "./Truck";
import Navbar from "./Navbar";  
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bytes" element={<Bytes />} />
        <Route path="/truck" element={<Truck />} />
      </Routes>
    </Router>
  );
}
export default App;*/
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Bmi from "./Bmi";
import Result from "./Result";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Bmi />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </Router>
  );
}

export default App;



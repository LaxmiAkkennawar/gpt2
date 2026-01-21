import React from "react";
import Home from "./pages/Home";
import MainHeader from "./components/MainHeader/MainHeader";
import MainFooter from "./components/MainFooter/MainFooter";
import Register from "./pages/Register";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const App = () => {
  // const $ = _c(4);
  return (
    <div className="App">
      <div className="blur_circle" />

      <main>
        <BrowserRouter>
          <Routes>
            <Route index element={<Home />} />
            <Route
              path="/register"
              element={<Register />}
            />
          </Routes>
        </BrowserRouter>
      </main>
      <MainFooter />
    </div>
  );
};

export default App;
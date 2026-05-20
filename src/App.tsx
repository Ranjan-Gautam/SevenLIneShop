import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import RootLayout from "./Layout/RootLayout";
import { Home } from "./Pages/Home";
import AuthLayout from "./Layout/AuthLayout";
import Register from "./auth/Register";
import Login from "./auth/Login";
import Shop from "./Pages/SHop";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="/:category" element={<Shop />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/Login" element={<Login />} />
          <Route path="/register" element={<Register />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;

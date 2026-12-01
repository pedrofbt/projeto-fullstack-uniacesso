import { Routes, Route, Navigate } from "react-router";
import { RotaProtegida } from "./components/RotaProtegida";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Usuarios from "./pages/Usuarios";
import NaoEncontrada from "./pages/NaoEncontrada";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/usuarios" element={<RotaProtegida><Usuarios /></RotaProtegida>} />
      <Route path="*" element={<NaoEncontrada />} />
    </Routes>
  );
}
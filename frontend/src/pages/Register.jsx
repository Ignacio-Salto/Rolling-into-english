import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", {
        name,
        email,
        password,
      });

      alert("Cuenta creada correctamente");

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Error al registrarse");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow w-80">
        <h1 className="text-2xl font-bold mb-6 text-center">Crear cuenta</h1>

        <div className="flex flex-col gap-3">
          <input
            className="border p-2 rounded"
            placeholder="Nombre"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="border p-2 rounded"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="border p-2 rounded"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleRegister}
            className="bg-green-600 text-white p-2 rounded hover:bg-green-700"
          >
            Registrarse
          </button>

          <p className="text-center text-sm">
            ¿Ya tienes cuenta?{" "}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => navigate("/")}
            >
              Iniciar sesión
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

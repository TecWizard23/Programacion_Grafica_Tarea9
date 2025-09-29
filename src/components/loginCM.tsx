import React, { useState } from "react";

const LoginCM: React.FC = () => {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Aquí puedes agregar la lógica de login
    alert(`Usuario: ${usuario}\nContraseña: ${password}`);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        gap: "10px",
        backgroundColor: "#f0f0f0",
        padding: "20px",
      }}
    >
      {/* Usuario */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <label htmlFor="usuario">Usuario</label>
        <input
          id="usuario"
          type="text"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          placeholder="Ingresa tu usuario"
          style={{ padding: "8px", width: "150px" }}
        />
      </div>

      {/* Contraseña */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Ingresa tu contraseña"
          style={{ padding: "8px", width: "150px" }}
        />
      </div>

      {/* Botón iniciar sesión */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
        <button
          onClick={handleLogin}
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CC3D9",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "18px",
          }}
        >
          Iniciar sesión
        </button>
      </div>
    </div>
  );
};

export default LoginCM;

import React from "react";
import "aframe";

function App() {
  return (
    <a-scene>

      <a-sky src="/img_bg_1.jpg"></a-sky>

      <a-text
        value="Usuario"
        color="#FFD700"
        position="-2 1.7 -3"
        align="center"
        width="4"
      ></a-text>


      <a-text
        value="Contrasena"
        color="#00BFFF"
        position="0 1.7 -3"
        align="center"
        width="4"
      ></a-text>


      <a-text
        value="Iniciar Sesion"
        color="#32CD32"
        position="2 1.7 -3"
        align="center"
        width="4"
      ></a-text>
    </a-scene>
  );
}

export default App;

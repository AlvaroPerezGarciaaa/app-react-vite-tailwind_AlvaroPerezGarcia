import { useState } from "react";
import MiBoton from "./ui/Boton";
import Alerta from "./ui/Alerta";

function App() {
  const [mostrarAlerta, setMostrarAlerta] = useState(false);

  const lanzarAlerta = () => {
  setMostrarAlerta(true);
  setTimeout(() => setMostrarAlerta(false), 3000);
  };

  return (
      <div className="App">
        <h1 className="font-bold text-nl m-20">Mi Aplicación</h1>
        <div className="flex flex-col gap-4 m-4">
        <MiBoton onClick={() => {lanzarAlerta()}} variant="success" size="xl">Success</MiBoton>

        {mostrarAlerta && <Alerta variant="success">Alerta realizada con exito</Alerta>}
      </div> 
      </div>
  )
}

export default App

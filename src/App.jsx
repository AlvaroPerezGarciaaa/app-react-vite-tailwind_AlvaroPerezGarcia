import MiBoton from "./ui/MiBoton";

function App() {
  return (
      <div className="App">
        <h1 className="font-bold text-gray-800">Mi Aplicación</h1>
        <MiBoton variant="error" size="xl"></MiBoton>
        <MiBoton variant="warning" size="m"></MiBoton>
      </div>
  )
}

export default App

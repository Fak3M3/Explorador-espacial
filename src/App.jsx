import React, { useState, useEffect, useMemo, useRef } from 'react';
import Planeta from './componentes/Planeta.jsx';
import BotonDeInicio from './componentes/BotonDeInicio.jsx';
import './App.css';
function App() {
  // ... (estado)
  const [distancia, setDistancia] = useState(0);
  const [combustible, setCombustible] = useState(400);
  const [planetasVisitados, setPlanetasVisitados] = useState([])
 const [estadoNave, setEstadoNave] = useState('Listo para despegar');  
  const [descripcion, setDescripcion] = useState(JSON.parse(localStorage.getItem('Planeta')) || [])
  const [imagen, setImagen] = useState('')
  const inputImagen = useRef(null);

  // Intervalo para simular el movimiento de la naveuse
  const intervaloRef = useRef(null);
  // Iniciar la nave
  const iniciarNave = () => {
    if (intervaloRef.current) return; // Evitar múltiples intervalos
  intervaloRef.current = setInterval(() => {
    setCombustible(prev =>{
      if (prev > 0) {
        setDistancia(dist => dist + 10);
        setEstadoNave('En vuelo');
        return prev - 5;
      } else {
        detenerNave();
        setEstadoNave('Combustible agotado');
        return 0;
      }
    })
  }, 1000); 
}
  // DETENER NAVE

  const detenerNave = ()=>{
    clearInterval(intervaloRef.current);
    intervaloRef.current = null;
    setEstadoNave('La nave se ha detenido');
  };

  // ACTUALIZAR PANEL
    const manejarDespegue = (accion) => {
      if (accion === 'despegar') {
        
        alert('🚀 ¡Nave despegando!');
        iniciarNave();
      } else {
        alert('🛬 ¡Nave aterrizando!');
        detenerNave();
    
      }
    }

  // limpiar el intervalo al desmontar el componente
  useEffect(() => {
    return () => {
      detenerNave();
      console.log('Sistema apagado');
    };
  }, []);

  // planetas visitados
  useEffect(() => {
    if (distancia >= 20 && !planetasVisitados.includes('Tierra')) {
      setPlanetasVisitados((prev) => [...prev, 'Tierra']);
    }
    if (distancia >= 100 && !planetasVisitados.includes('Marte')) {
      setPlanetasVisitados((prev) => [...prev, 'Marte']);
    }
    if (distancia >= 200 && !planetasVisitados.includes('Júpiter')) {
      setPlanetasVisitados((prev) => [...prev, 'Júpiter']);
    }
  }, [distancia, planetasVisitados]);

  useEffect(() => {
    console.log("¡Combustible actualizado!"); // Actualización
  }, [combustible]);

  const mensajeEstado = useMemo(() => {
    return `Estado: ${estadoNave}`;
  }, [estadoNave]);

  // Funcion para manejar la descripción
  useEffect(() =>{
    localStorage.setItem('Planeta', JSON.stringify(descripcion))}, [descripcion]);
  
  const [nombre, setNombre] = useState('');
  const [planetas, setPlanetas] = useState([]);
  const inputImagenRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const nuevaDescripcionObj = {
      nombre,
      descripcion,
      imagen: imagen ? URL.createObjectURL(imagen) : null,
    };

    setPlanetas([...planetas, nuevaDescripcionObj]);
    setNombre('');
    setDescripcion('');
    setImagen('');
    if (inputImagenRef.current) {
      inputImagenRef.current.value = '';
    }
  };

  const handleDelete = (id) => {
    const nuevosPlanetas = [...planetas];
    nuevosPlanetas.splice(id, 1);
    setPlanetas(nuevosPlanetas);
  };

  // controles de la nave
    
  

  return (
    <div>
      {/* ... (información del panel) */}
      
      <h1>MISIÓN: AD ASTRA</h1>
      <h2>Planetas visitados:</h2>
      <div className='container'>
        {planetasVisitados.map((planeta, index) => (
        
        <Planeta key={index} nombre={planeta} />
      ))}
      </div>
      <p>Distancia recorrida: {distancia} km</p>
      <div className='controles'>
        <div className="controlNave">
          <h2>Controles de comando</h2>
          <BotonDeInicio accion='despegar' onAccion={manejarDespegue} />
          <BotonDeInicio accion='aterrizar' onAccion={manejarDespegue} />
          <p>Estado de la nave: {estadoNave}</p>
        </div>
        <div className='bitacora'>
            {/* Bitacora de exploracion */}
            <h2>Bitácora de exploración</h2>
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Nombre del planeta"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
                <textarea
                  placeholder="Descripción"
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  required
                />
                <label htmlFor="descarga" className='input-imagen'>
                  {imagen ? imagen.name : 'Selecciona una imagen'}
                </label>
                <input
                id='descarga'
                  type="file"
                  onChange={(e) => setImagen(e.target.files[0])}
                  ref={inputImagenRef}
                  className="hidden-input"
                />
                 <button type="submit">Guardar</button>
        
              </form>
        </div>
        </div>  
            <div className='planetas-registrados'>
              <h2>Planetas Registrados</h2>
                <ul>
                  {planetas.map((planeta, index) => (
                    <li key={index}>
                      <h3>{planeta.nombre}</h3>
                      <p>{planeta.descripcion}</p>
                      {planeta.imagen && <img src={planeta.imagen} alt={planeta.nombre} />}
                      <button className='delate' onClick={() => handleDelete(index)}>Eliminar</button>
                    </li>
                  ))}
                </ul>
            </div>
    </div>
  )
}


export default App

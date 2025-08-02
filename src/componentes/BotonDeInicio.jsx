import React from 'react'


export default function BotonDeInicio({accion, onAccion}) {
  
  return (
    <button className='btn-accion' onClick={()=> onAccion(accion)}>
        {accion === 'despegar' ? '🚀 Despegar' : '🛬 Aterrizar'}
    </button>
  )
}

import './titulo-formulario.estilo.css'

// props é um OBJETO
export function TituloFormulario(props) {
  return(
    <h2 className='titulo-form'>
      {props.children}
    </h2>
  )
}
import './campo-de-entrada.estilo.css'

export function CampoDeEntrada ( props ) {
  return <input {...props} className="campo-entrada-form" /> // Como é só um elemento sendo adicionado, não precisa de () no return
}
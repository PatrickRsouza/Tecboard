import { CampoDeEntrada } from "../CampoDeEntrada";
import { CampoDeFormulario } from "../CampoDeFormulario";
import { Label } from "../Label";
import { TituloFormulario } from '../TituloFormulario';
import './formulario-de-evento.estilo.css'


export function FormularioDeEvento() {
  return(
    <form className='form-evento'>
      <TituloFormulario>
        Preencha para criar um evento:
      </TituloFormulario>
      <div className='campo'>
        <CampoDeFormulario>
          <Label htmlFor='nomeEvento'>Qual o nome do evento?</Label>
          <CampoDeEntrada
            type='text' 
            id='nomeEvento' 
            placeholder='Summer dev hits'
            name='nomeEvento' 
          />
        </CampoDeFormulario> 
        <CampoDeFormulario> 
          <Label htmlFor='dataEvento'>Data do evento</Label>
          <CampoDeEntrada
            type='text' 
            id='dataEvento' 
            placeholder='XX/XX/XXXX'
            name='dataEvento' 
          />
        </CampoDeFormulario>
      </div>
    </form>
  )
}
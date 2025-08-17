import { ContactanosRedes } from '../../componentes/p-contacto/contactanos-redes/contactanos-redes'
import { Contactanos } from '../../componentes/p-contacto/contactanos/contactanos'
import './contacto.css'

export function ContactoPage () {

    return(
        <div className='contacto-container'>
            <Contactanos />
            <ContactanosRedes />
        </div>
    )
}
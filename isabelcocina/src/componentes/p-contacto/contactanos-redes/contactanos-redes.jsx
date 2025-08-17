import { Link } from 'react-router-dom'
import './contactanos-redes.css'

export function ContactanosRedes() {

    return (
        <div className='contacto-redes-container'>
            <h3>Reserva tu menú en la sucursal más cercana!</h3>
            <picture className='img-redes'>
                <Link to='https://www.facebook.com/Isabelcocinarosario/' target='_blank' ><img src='/svg/facebook.svg' alt='Logo Facebook' /></Link>
                <Link to='https://www.instagram.com/isabelcocina/' target='_blank' ><img src='/svg/instagram.svg' alt='Logo Instagram' /></Link>
                <Link to=''  target='_blank' ><img src='/svg/whatsapp.svg' alt='Logo WhatsApp' /></Link>
            </picture>

        </div>
    )
}
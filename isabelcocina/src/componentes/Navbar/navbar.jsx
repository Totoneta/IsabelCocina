import './navbar.css'
import { Link } from 'react-router-dom'

export function Navbar (){

    return(
        <nav className='navbar'>
            <picture>
                <img src='img/Logo/isabelcocina-mantel.png' alt='Logo Isabel Cocina' />
            </picture>
            <ul className='navbar-list'>
                <li className='navbar-item'><Link to='/' >INICIO</Link></li>
                <li className='navbar-item'><Link to='menus' >MENÚS</Link></li>
                <li className='navbar-item'><Link to='contacto' >CONTACTO</Link></li>
                <li className='navbar-item'><Link to='sucursalesyhorarios' >SUCURSALES Y HORARIOS</Link></li>
            </ul>
        </nav>
    )
}
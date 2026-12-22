import './navbar.css'
import { Link } from 'react-router-dom'

export function Navbar() {

    return (
        <nav className='navbar'>
            <picture>
                <img src='img/Logo/isabelcocina-mantel.png' alt='Logo Isabel Cocina' />
            </picture>
            <ul className='navbar-list'>
                <li className='navbar-item'>
                    <Link to='/' >
                        <svg
                            xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path fill="currentColor" d="M3 14h2v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7h2a1 1 0 0 0 .913-.593a1 1 0 0 0-.17-1.076l-9-10c-.379-.422-1.107-.422-1.486 0l-9 10A1 1 0 0 0 3 14m5.653-2.359a2.224 2.224 0 0 1 3.125 0l.224.22l.223-.22a2.225 2.225 0 0 1 3.126 0a2.13 2.13 0 0 1 0 3.07L12.002 18l-3.349-3.289a2.13 2.13 0 0 1 0-3.07" />
                        </svg>
                        INICIO
                    </Link></li>
                <li className='navbar-item'>
                    <Link to='menus' >
                        <svg
                            xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path fill="currentColor" d="M3 2h2v20H3zm16 0H6v20h13c1.103 0 2-.897 2-2V4c0-1.103-.897-2-2-2m-1 10H9v-2h9zm0-4H9V6h9z" />
                        </svg>
                        MENÚS
                    </Link></li>
                <li className='navbar-item'>
                    <Link to='contacto' >
                        <svg
                            xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path fill="currentColor" d="M4 18h2v4.081L11.101 18H16c1.103 0 2-.897 2-2V8c0-1.103-.897-2-2-2H4c-1.103 0-2 .897-2 2v8c0 1.103.897 2 2 2" />
                            <path fill="currentColor" d="M20 2H8c-1.103 0-2 .897-2 2h12c1.103 0 2 .897 2 2v8c1.103 0 2-.897 2-2V4c0-1.103-.897-2-2-2" />
                        </svg>
                        CONTACTO
                    </Link></li>
                <li className='navbar-item'>
                    <Link to='sucursalesyhorarios' >
                        <svg
                            xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path fill="currentColor" d="M12 22s8.029-5.56 8-12c0-4.411-3.589-8-8-8S4 5.589 4 9.995C3.971 16.44 11.696 21.784 12 22M8 9h3V6h2v3h3v2h-3v3h-2v-3H8z" />
                        </svg>
                        SUCURSALES
                    </Link></li>
            </ul>
        </nav>
    )
}
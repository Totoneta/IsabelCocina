import { Link } from 'react-router-dom'
import './principio-index.css'

export function PrincipioIndex() {

    return (
        <header className='principio-index-container'>
            <div className='principio-index-text'>
                <img src='img/Logo/isabelcocina-mantel.png' alt='Logo IsabelCocina' />
                <p>Porque comer <strong>RICO Y SALUDABLE</strong>, no es aburrido como vos crees.</p>
                <Link to='menus' ><button>VER MAS...</button></Link>
            </div>
        </header>
    )
}
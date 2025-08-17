import './productos.css'
import { productosdata } from './../../../data/menus-data'

export function Productos() {

    return (
        <ul className='productos-container'>
            {
                productosdata.map((e) => {
                    return (
                        <li key={e.id} className='producto-item'>
                            <img src='/img/Logo/isabelcocina-mantel.png' alt='Logo' />
                            <div className='producto-item-text'>
                                <h2>{e.nombre}</h2>
                                <p>Contiene: {e.ingredientes}</p>
                            </div>
                        </li>
                    )
                })
            }
        </ul>
    )
}
import './filtros-menu.css'
import { categoriasdata } from './../../../data/categorias-data'

export function FiltrosMenu() {

    return (
        <header className='filtros-container'>
            <ul className='filtros-list'>
                {
                    categoriasdata.map((e) => {
                        return (
                            <li key={e.id} className='filtros-item'>
                                <img src={e.img} alt='Logo' />
                                <div className='filtros-item-text'>
                                    <h3>{e.nombre}</h3>
                                </div>
                            </li>
                        )
                    })
                }
            </ul>
        </header>
    )
}
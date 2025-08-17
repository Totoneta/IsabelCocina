import { FiltrosMenu } from '../../componentes/p-menus/filtros-menu/filtros-menu'
import { Productos } from '../../componentes/p-menus/productos/productos'
import './menus.css'

export function MenusPage () {


    return(
        <section className='menus-page-container'>
            <FiltrosMenu />
            <Productos />
        </section>
    )
}
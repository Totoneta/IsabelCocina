import { TarjetaSucursal } from '../tarjeta-sucursal/tarjeta-sucursal'
import './tarjetas-sucursales.css'
import { sucursales } from '../../../data/sucursales-data'

export function TarjetasSucursales() {

    return (

        <section className='tarjetas-sucursales-container'>
            {
                sucursales.map(({ id, maps, title, direccion, horario, dias, telefono }) => {
                    return <TarjetaSucursal key={id} maps={maps} title={title} direccion={direccion} horario={horario} dias={dias} telefono={telefono} />
                })
            }
        </section>

    )
}
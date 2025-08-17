import './tarjeta-sucursal.css'

export function TarjetaSucursal({ id, maps, title, direccion, horario, dias, telefono }) {

    return (
        <div className='tarjeta-sucursal-container'>
            <div className='mapas'>
                <iframe
                    src={maps}
                    style={{ width: '100%' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
            <div className='tarjeta-sucursal-texto'>
                <h3>{title}</h3>
                <span>{direccion}</span>
                <p>Horario: {horario}</p>
                <p>Días: {dias}</p>
                <p>{telefono !== 0 ? `Teléfono: ${telefono}` : 'Teléfono no disponible'}</p>
            </div>
        </div>
    )
}
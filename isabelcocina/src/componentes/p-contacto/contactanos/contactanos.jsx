import { useState } from 'react'
import './contactanos.css'
import Swal from 'sweetalert2'
import emailjs from 'emailjs-com';


export function Contactanos() {

    const sendEmail = () => {    
        emailjs.send(
          'terminator71516', 
          'template_ukqxmy1', 
          formulario, 
          'pHnzOv0Mxskhvhoyp'
        ).then((response) => {
          console.log('SUCCESS!', response.status, response.text);
        }).catch((err) => {
          console.log('FAILED...', err);
        });
      };

    const FormContacto = (e) => {
        e.preventDefault();
        sendEmail(formulario);
        setTimeout(() => {
            Swal.fire({
                title: "ENVIADO",
                text: "Formulario enviado. ¡Gracias, pronto estaremos en contacto!",
                icon: "success",
                background: '#eee8c6'
              });
        }, 1000)
    }

    const [formulario, setFormulario] = useState({
        email: '',
        nombreyapellido: '',
        descripcion: ''
    })
    const handleChange = (e) => {
        setFormulario({
          ...formulario,
          [e.target.name]: e.target.value
        });
      };

    return (
        <form 
        onSubmit={FormContacto} 
        className='contactanos-container'
        >
            <fieldset className='form-contacto' >
                <legend>COMUNICATE CON NOSOTROS VÍA EMAIL</legend>
                <p>
                    <label htmlFor="nombreyapellido">Nombre y Apellido</label>
                    <input 
                    type='text' 
                    placeholder='Nombre y Apellido' 
                    value={formulario.nombreyapellido} 
                    onChange={handleChange} 
                    name="nombreyapellido" 
                    required
                    />
                </p>
                <p>
                    <label htmlFor="email">Email</label>
                    <input 
                    type='email' 
                    placeholder='Email' 
                    value={formulario.email} 
                    onChange={handleChange} 
                    name="email" 
                    required
                    />
                </p>
                <p>
                    <label htmlFor="descripcion">Descripción</label>
                    <input 
                    type='text' 
                    placeholder='Mensaje' 
                    value={formulario.descripcion} 
                    onChange={handleChange} 
                    name="descripcion" 
                    required
                    />
                </p>
                <button type='submit' >Enviar Formulario</button>
            </fieldset>
        </form>
    )
}
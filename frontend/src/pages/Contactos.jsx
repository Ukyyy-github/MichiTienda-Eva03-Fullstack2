import { ContactForm } from '../components/molecules/ContactForm/ContactForm';

export function Contactos() {
  return (
    <main className="contacto">
      <div className="body-contacto">
        <h2 className="titulo-contacto">Contacto</h2>

        <div className="grid-contacto">
          <div className="texto-contacto">
            <p>
              Si necesitas contactarnos por un pedido realizado a través de la tienda online, escríbenos vía WhatsApp al <strong>+56 9 4261xxxx</strong> de lunes a domingo, entre 08:00 y 19:30 hrs.
            </p>
            <br />
            <p>
              Para otras consultas llámanos a nuestro Call Center <strong>+56 2 2871 xxxx</strong>.
            </p>
            <br />
            <p>
              Si necesitas contactarnos por cualquier otro tema, te responderemos por correo en días hábiles de 07:30 a 20:00 hrs.
            </p>
          </div>

          <ContactForm />
        </div>
      </div>
    </main>
  );
}
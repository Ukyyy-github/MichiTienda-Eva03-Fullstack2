import { Link } from 'react-router-dom';

export function Terminos() {
  return (
    <div className="cuerpo-legal">
      <main className="contenedor-legal">
        <article className="contenido-legal">
          <section className="seccion-legal">
            <h2>1. Aspectos Generales</h2>
            <p>
              Bienvenido a <strong>Michi Panadería</strong>. Al acceder y utilizar nuestro sitio web y servicios de compra online, el usuario acepta de manera expresa y sin reservas los Términos y Condiciones que se detallan a continuación.
            </p>
            <p>
              Nos reservamos el derecho de actualizar o modificar estos términos en cualquier momento sin previo aviso. Recomendamos revisar esta sección periódicamente.
            </p>
          </section>

          <section className="seccion-legal">
            <h2>2. Registro de Usuarios y Cuenta</h2>
            <p>
              Para realizar compras a través de nuestra tienda online, el usuario puede registrarse creando una cuenta personal. La información proporcionada debe ser verídica, exacta y actualizada.
            </p>
            <ul>
              <li>El usuario es responsable de mantener la confidencialidad de su contraseña.</li>
              <li>Michi Panadería no se hace responsable por el uso indebido de cuentas por parte de terceros.</li>
            </ul>
          </section>

          <section className="seccion-legal">
            <h2>3. Proceso de Compra y Pedidos</h2>
            <p>
              Todos los pedidos realizados en el sitio están sujetos a la disponibilidad de stock de nuestros productos horneados. Debido a la naturaleza artesanal y fresca de nuestra panadería y repostería:
            </p>
            <ol>
              <li>Los tiempos de despacho y preparación pueden variar según la demanda diaria.</li>
              <li>En caso de no contar con un producto seleccionado, nos contactaremos directamente al número proporcionado para ofrecer un reemplazo o la devolución del dinero.</li>
            </ol>
          </section>

          <section className="seccion-legal">
            <h2>4. Precios y Medios de Pago</h2>
            <p>
              Los precios publicados en la tienda online están expresados en pesos chilenos ($) e incluyen IVA. Los medios de pago aceptados corresponden a tarjetas de débito y crédito a través de las plataformas integradas en el sitio.
            </p>
          </section>

          <section className="seccion-legal">
            <h2>5. Política de Despacho y Retiro en Tienda</h2>
            <p>Ofrecemos dos modalidades de entrega:</p>
            <ul>
              <li><strong>Retiro en Local:</strong> El cliente debe retirar el pedido dentro del horario de atención fijado en su confirmación de compra.</li>
              <li><strong>Despacho a Domicilio:</strong> Las entregas se realizan dentro de las zonas de cobertura habilitadas. Es responsabilidad del cliente asegurar que habrá alguien disponible para recibir el pedido.</li>
            </ul>
          </section>

          <section className="seccion-legal">
            <h2>6. Devoluciones y Cambios</h2>
            <p>
              Al tratarse de alimentos de consumo inmediato y perecibles, no se aceptan devoluciones por apreciaciones personales tras la recepción conforme. Si el producto presenta fallas de elaboración comprobables o llega en mal estado, el cliente debe notificarnos dentro de las primeras 12 horas adjuntando fotografías del pedido.
            </p>
          </section>

          <section className="seccion-legal">
            <h2>7. Contacto Legal</h2>
            <p>
              Si tienes dudas o consultas sobre estos Términos y Condiciones, puedes escribirnos a nuestro correo oficial de atención o contactarnos mediante nuestro{' '}
              <Link to="/contactos" className="enlace-contacto">Formulario de Contacto</Link>.
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
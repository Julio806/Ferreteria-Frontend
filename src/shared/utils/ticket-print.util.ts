
export interface TicketProducto {
  nombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface TicketDatos {
  folio: string;
  fecha: string;
  vendedor: string;
  estado: string;
  productos: TicketProducto[];
  subtotal: number;
  impuesto: number;
  total: number;
  metodoPago: string;
}

export function imprimirComprobante(venta: TicketDatos): void {

  const ventana = window.open(
    '',
    '_blank',
    'width=420,height=700'
  );

  if (!ventana) {
    alert('Permite las ventanas emergentes para imprimir el ticket.');
    return;
  }

  const escapar = (valor: unknown): string =>
    String(valor ?? '').replace(/[&<>"']/g, caracter => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[caracter] ?? caracter);

  const dinero = (valor: number): string =>
    new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(Number(valor) || 0);

  const productos = venta.productos.map(producto => `
    <div class="producto">
      <strong class="producto-nombre">
        ${escapar(producto.nombre)}
      </strong>

      <div class="producto-detalle">
        <span>
          ${producto.cantidad} × ${dinero(producto.precioUnitario)}
        </span>

        <strong>${dinero(producto.subtotal)}</strong>
      </div>
    </div>
  `).join('');

  ventana.document.open();

  ventana.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Ticket ${escapar(venta.folio)}</title>

      <style>
        @page {
          size: 80mm auto;
          margin: 0;
        }

        * {
          box-sizing: border-box;
        }

        html,
        body {
          width: 80mm;
          min-width: 80mm;
          margin: 0;
          padding: 0;
          background: #ffffff;
        }

        body {
          color: #000000;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 11px;
          line-height: 1.35;
        }

        .ticket {
          width: 72mm;
          max-width: 72mm;
          margin: 0 auto;
          padding: 4mm 3mm;
          background: #ffffff;
          color: #000000;
          overflow-wrap: anywhere;
        }

        /* ENCABEZADO */

        .encabezado {
          text-align: center;
          margin-bottom: 4mm;
        }

        .logo {
          display: block;
          width: 42mm;
          max-width: 100%;
          height: auto;
          margin: 0 auto 3mm;
          object-fit: contain;
        }

        .subtitulo {
          margin: 0;
          font-size: 10px;
          letter-spacing: 1px;
        }

        /* SEPARADORES */

        hr {
          border: 0;
          border-top: 1px dashed #000000;
          margin: 3mm 0;
        }

        /* DATOS */

        .dato {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 5px;
          margin: 2mm 0;
          font-size: 10px;
        }

        .dato span {
          flex-shrink: 0;
        }

        .dato strong {
          max-width: 65%;
          text-align: right;
          overflow-wrap: anywhere;
        }

        /* PRODUCTOS */

        .columnas {
          display: flex;
          justify-content: space-between;
          gap: 5px;
          margin-bottom: 3mm;
          font-size: 10px;
        }

        .producto {
          margin: 3mm 0;
          page-break-inside: avoid;
          break-inside: avoid;
        }

        .producto-nombre {
          display: block;
          margin-bottom: 1mm;
          font-size: 11px;
          overflow-wrap: anywhere;
        }

        .producto-detalle {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 5px;
          font-size: 10px;
        }

        .producto-detalle span {
          overflow-wrap: anywhere;
        }

        .producto-detalle strong {
          white-space: nowrap;
        }

        /* TOTALES */

        .total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 5px;
          margin: 2mm 0;
          font-size: 10px;
        }

        .total strong {
          white-space: nowrap;
        }

        .total-final {
          margin-top: 3mm;
          font-size: 16px;
          font-weight: 900;
        }

        .total-final strong {
          font-size: 17px;
        }

        /* PAGO Y PIE */

        .metodo-pago {
          margin-top: 4mm;
          text-align: center;
          font-size: 10px;
        }

        .pie {
          margin-top: 5mm;
          text-align: center;
        }

        .pie strong {
          font-size: 11px;
        }

        .pie p {
          margin: 2mm 0 0;
          font-size: 10px;
        }

        @media print {
          html,
          body {
            width: 80mm;
            margin: 0;
            padding: 0;
          }

          .ticket {
            width: 72mm;
            max-width: 72mm;
            margin: 0 auto;
          }
        }
      </style>
    </head>

    <body>
      <main class="ticket">

        <header class="encabezado">
          <img
            class="logo"
            src="${window.location.origin}/logo-gum.png"
            alt="Ferretería GUM"
          >

          <p class="subtitulo">COMPROBANTE DE VENTA</p>
        </header>

        <hr>

        <div class="dato">
          <span>Folio:</span>
          <strong>${escapar(venta.folio)}</strong>
        </div>

        <div class="dato">
          <span>Fecha:</span>
          <strong>${escapar(venta.fecha)}</strong>
        </div>

        <div class="dato">
          <span>Vendedor:</span>
          <strong>${escapar(venta.vendedor)}</strong>
        </div>

        <div class="dato">
          <span>Estado:</span>
          <strong>${escapar(venta.estado)}</strong>
        </div>

        <hr>

        <div class="columnas">
          <strong>PRODUCTOS</strong>
          <strong>IMPORTE</strong>
        </div>

        ${productos || '<p>Sin productos registrados.</p>'}

        <hr>

        <div class="total">
          <span>Subtotal</span>
          <strong>${dinero(venta.subtotal)}</strong>
        </div>

        <div class="total">
          <span>IVA</span>
          <strong>${dinero(venta.impuesto)}</strong>
        </div>

        <div class="total total-final">
          <span>TOTAL</span>
          <strong>${dinero(venta.total)}</strong>
        </div>

        <hr>

        <div class="metodo-pago">
          Método de pago:
          <strong>${escapar(venta.metodoPago)}</strong>
        </div>

        <footer class="pie">
          <strong>¡Gracias por su compra!</strong>
          <p>Conserve este comprobante.</p>
        </footer>

      </main>

      <script>
        window.onload = async () => {
          const imagenes = Array.from(document.images);

          await Promise.all(
            imagenes.map(img => {
              if (img.complete) {
                return Promise.resolve();
              }

              return new Promise(resolve => {
                img.onload = resolve;
                img.onerror = resolve;
              });
            })
          );

          window.focus();
          window.print();
        };

        window.onafterprint = () => {
          window.close();
        };
      </script>
    </body>
    </html>
  `);

  ventana.document.close();
}

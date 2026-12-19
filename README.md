# Sistema VB · Demo de gestión de clubes de camping

Demo funcional e interactiva de un sistema integral para clubes de camping: predio, reservas y estadías, gastronomía, pileta y canchas, cargos cruzados, subalquileres y contabilidad. Todo corre en el navegador desde un único archivo `index.html`, sin backend ni instalación. **Todos los datos son ficticios.**

**Demo en línea:** https://raveholding.github.io/SVB-Demo.Clubcamping/

## V27.46 · cobros, legales de la web y venta fraccionada (30/11/2026)
- **Aviso de transferencias:** cuando una venta o cobro entra por transferencia o QR, el sistema confirma **por voz** y con **notificación** que la plata ya impactó (botón «💸 Cobros» con el historial, voz y notificaciones activables y «Simular transferencia»). En la demo la acreditación es simulada; en el sistema del cliente se conecta con su cuenta de Mercado Pago u otra billetera.
- **Pie de la web:** razón social, CUIT, condición frente al IVA, domicilio y contacto, con el **QR de Data Fiscal (F. 960/D de ARCA)** y el **botón de arrepentimiento** (Res. 424/2020): sin registrarse, entrega un código de identificación al instante y el pedido aparece en «💸 Cobros → Arrepentimientos». Los datos fiscales son de ejemplo.
- Módulo común en `tools/vb_comercio.js` con la configuración `tools/vb_comercio_cfg.js`; se aplica con `python3 tools/vb_comercio.py index.html` (incluido en el armado).

## V27.45 · estética Vincular Business (29/11/2026)
- **Barra lateral en secciones** con íconos de color, igual que el resto de las demos de Vincular Business.
- **«¿Qué querés hacer?»** arriba del Dashboard con botones grandes para las tareas de todos los días.
- Capa de presentación en `tools/vb_capa.js` + `tools/vb_cfg.js` (se inyecta con `python3 tools/vb_capa.py index.html`). No cambia datos ni cálculos.

## Cómo usarla

1. Descargá `index.html` (o cloná el repo).
2. Abrilo con doble clic en Chrome, Edge, Firefox o Safari actualizados.
3. La demo arranca con datos precargados y fechas relativas al día de hoy.
4. Para volver al estado inicial: **Configuración y pruebas → Datos de la demo → Restablecer datos de demostración**.

Los cambios se guardan en `localStorage`. Si el navegador lo bloquea (por ejemplo, en modo privado), la app sigue funcionando en memoria y lo avisa con un banner.

## Recorrido sugerido

1. **Mapa del predio** → tocá **P04** (libre) → *Check-in rápido* → elegí un socio, fechas, personas y vehículos. El precio se calcula en vivo (base, adicionales, temporada alta, descuento de socio).
2. **Mapa gastronómico** → tocá una mesa libre → *Abrir cuenta* asociada a P04 → agregá 2 cervezas y 1 hamburguesa → *Imputar consumo a parcela*.
3. **Mapa del predio** → P04 → **Ejecutar Check-Out y Cierre de Estancia** → revisá cargos, pagos, saldo y asiento previsto → confirmá → comprobante.
4. Mirá cómo cambian el **Dashboard**, **Caja y contabilidad** (libro diario y controles de integridad) y **Reportes**.
5. **Pileta y canchas** → tocá la pileta para vender una entrada (individual o imputada a una parcela) o alquilarla por turno; en el mapa elegí fútbol 5, fútbol 11 o pádel, reservá un horario con seña y cobralo (el anticipo se aplica solo). Mirá la agenda del día y los controles en Caja.
6. Probá P02: su check-out queda bloqueado porque tiene un ticket abierto en BAR-M02.
7. **Sitio público** → mirá la página para nuevos socios (membresías, tarifas, carta), enviá una solicitud con el formulario y aprobala en **Socios y clientes → Solicitudes**. Probá el botón **Claro / Oscuro**.
8. **Configuración y pruebas → Pruebas funcionales** ejecuta las 27 pruebas (15 del sistema base + 8 de pileta y canchas + 2 de socios + 2 de subalquiler) sobre una copia aislada de los datos.

## Módulos

Dashboard · Socios y clientes · Mapa del predio (SVG) · Reservas y estadías · Mapa gastronómico (14 unidades) · Pileta, canchas y salón de eventos (entrada, alquiler por turno, fútbol 5, fútbol 11, pádel y salón, con señas, aforo, recargo nocturno y descuento de socio) · Consumos y cuentas (tickets, cargos cruzados, pagos directos, inventario) · Sitio público para nuevos socios (membresías, tarifas, carta y solicitud de alta) · tema claro/oscuro · Subalquileres y propietarios (opcional y reversible: camping completo, o cualquier parcela, cabaña, pileta, cancha o salón por separado; liquidación 70/30 configurable) · Caja y contabilidad (libro diario, sumas y saldos, tesorería, política contable) · Reportes · Configuración (tarifas, temporada alta, datos, pruebas).

## Reglas destacadas

- Importes en centavos enteros y una única función de cálculo (`calcularAlojamiento`).
- Descuento de socio solo con condición de socio activo **y** cuotas al día; se aplica una vez.
- Temporada alta por noche, solo sobre la tarifa base (configurable).
- Sin superposición de reservas ni check-in en unidades en mantenimiento.
- El stock se descuenta una sola vez al cerrar el ticket; el precio queda fijado en cada línea.
- Operaciones atómicas e idempotentes: check-out, imputaciones y liquidaciones no se duplican.
- Asientos validados (Debe = Haber) antes de guardarse. Política de reconocimiento bruto con reclasificación de la parte del propietario.

## Limitaciones conocidas

Es un prototipo para validar flujos. Los datos viven solo en el navegador; no hay usuarios, permisos, auditoría persistente, integración con medios de pago ni facturación electrónica. La contabilidad es una simulación: no es un sistema contable certificado ni garantiza el cumplimiento de normas fiscales argentinas. Una versión productiva requiere backend, base de datos, autenticación y validación contable/fiscal.

## V27.47 · Escanear con el celular y sin control de edad
- **📷 Escanear** (botón flotante en el panel, en celular y tablet): lee códigos de barras (EAN, Code 128, etc.) y QR con la cámara y escribe el código en el campo que estabas usando (Vender, stock, ticket, patente, DNI, socio, cliente…) y lo confirma con Enter. Si no hay campo elegido usa el buscador de la pantalla. Linterna si el equipo la tiene y carga manual de respaldo. En Chrome/Android usa el lector del navegador; en iPhone carga un lector alternativo.
- **Sin verificación de edad ni horario de venta de alcohol** en la tienda online de las demos (queda solo en AlmacenRAVE). Se aplica en el armado (`vb_comercio.py`); para conservarla: `VB_EDAD=1`. La leyenda legal «Prohibida su venta a menores de 18 años» se mantiene donde hay bebidas alcohólicas (Ley 24.788).

## V27.49 · Botones flotantes ordenados
- Escanear 📷, Cobros 💸, «Cómo probar la demo» 💡 y el Asistente van en **una sola columna** abajo a la derecha, por encima de la barra inferior del celular y de la barra «Ver ticket y cobrar».
- En el celular son botones redondos de 44 px; se esconden mientras se desplaza la pantalla y mientras hay un diálogo abierto, y la página deja espacio abajo para que nada quede tapado. En compu el escáner aparece sólo en equipos táctiles.

## V27.49 · Vender más limpio
- **Renglón compacto:** nombre, cantidad con − y +, precio e importe en una línea; la categoría del renglón se oculta.
- **Fraccionar** aparece sólo en el renglón que estás editando, detrás del botón ✂️ (abierto si el renglón ya está fraccionado).
- **Compu:** el ticket es una columna fija; si hay muchos renglones se desplazan ellos y el **Total y «Cobrar» quedan siempre a la vista**.
- **Más acciones** (presupuesto, envío, ingreso y egreso de efectivo, pantalla del cliente, tickets en espera) plegadas debajo de «Cobrar».
- **Celular:** teclas F1–F12 y rubros en una fila deslizable, sin el texto de ayuda ni los avisos de impresora y lector, y barra «Ver ticket y cobrar» con el total.

## V27.49 · Mismo orden en todas las demos
- Al entrar al panel se abre **Resumen con «¿Qué querés hacer?»** (también en Centro de Salud y Gimnasio, que abrían en su tablero; el tablero sigue primero en su sección).
- El menú usa los mismos nombres: la web pública se llama **Tienda online**, **Carta online** (gastronomía), **Turnero online** (spa y salud) o **Web del gimnasio**; «Launch pad» pasa a **Primeros pasos**; la sección de clientes es **Clientes y fidelidad**; en Salud, **Gestión de caja** va primero en «Ventas y caja».

## V27.49 · Caja del día con movimiento y listas cómodas en el celular
- En la demo, la **caja abierta arranca a la mañana** y las ventas de ejemplo de hoy quedan dentro del turno, con un ingreso y un egreso de ejemplo: «Gestión de caja» muestra ventas, ticket promedio y efectivo esperado en lugar de ceros. Se hace una sola vez por juego de datos de ejemplo y nunca toca ventas reales.
- En el celular, las pestañas de categorías (Stock, Precios…) van en una fila deslizable en lugar de ocupar media pantalla.

## V27.49 · Productos sin foto con ícono
- En Vender, los productos que no tienen foto muestran un **ícono del producto sobre un color suave** (🧉 yerba, 🍷 vino, ⌚ reloj, 🧢 gorra…) en lugar del carrito gris. Si no hay ícono para ese producto, va la inicial. Es sólo visual: no cambia los datos.

## V27.64 · estética final de Vincular Business (06/12/2026)
- Negro #0B0B0D y naranja #FF841A como el resto de las demos (sólo colores y letra: no cambia ninguna función ni dato). Plan VB Pro.
- Se aplica con `python3 <AlmacenRAVE>/tools/demos/vb_skin.py camping index.html` (idempotente).

## V27.74 · listas nuevas, Vender con cantidad y acceso por el logo (19/12/2026)
- **Listas** con el diseño nuevo de Vincular Business: «Filtrar», «Columnas» y «Fecha» al lado del buscador, paginado abajo (filas por página), columnas que se ocultan y se recuerdan, iniciales del nombre y botón de WhatsApp.
- **Vender:** se elige el artículo, el cursor pasa a la cantidad y con Enter vuelve a «Buscar». Con el lector de código suma 1 y sigue.
- **Periféricos y ticket:** «¿Qué querés configurar?» baja hasta la sección elegida e interruptores con su forma (balanza).
- **Para entrar al sistema:** doble clic en el logo de la web o «Acceso del equipo»; lo indica una franja chica abajo en la web (se puede cerrar). Sin claves: se elige el usuario.
- **Sin Centro Inteligente** en la demo (es del plan Pro y Total). «Menú y web» con Menú público y Legal.
- Se aplica sobre el `index.html` publicado con `python3 tools/vb_v2.py index.html` (kit en `tools/vb2_kit.js`, armado desde la fuente de AlmacenRAVE).

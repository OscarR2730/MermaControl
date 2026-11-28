# Verificación local

- Node.js 22: `npm test` ejecutó 17 pruebas, todas aprobadas, incluyendo conservación de inventario en 12 semillas, exportación CSV, FEFO, vencimientos, alertas, estadísticas y repetibilidad. `npm run build` generó la versión estática sin errores.
- Chromium: se comprobó la interfaz autónoma mediante carga directa del HTML en un contexto de prueba, con almacenamiento de prueba en memoria porque la navegación HTTP/HTTPS del entorno estaba restringida. Se comprobó carga de demostración, navegación por los módulos, confirmación de despacho, ejecución de simulación y descarga de CSV (largo y ancho) y PNG; no se detectaron excepciones JavaScript. No se comprobó persistencia real tras cerrar/reabrir el navegador ni publicación en GitHub Pages.
- Corrida predeterminada (semilla 2026): 30 pares, 56 días; 3190 unidades iniciales en ambos escenarios; FIFO 1390 vencidas, FEFO 1383; pérdida FIFO S/ 8106,10; FEFO S/ 8046,60. No se ajustó la salida para aumentar la diferencia.
- La sintaxis de SPSS se entrega como archivo exportable, no fue ejecutada en IBM SPSS.

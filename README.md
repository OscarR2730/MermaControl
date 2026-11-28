# MermaControl

**Sistema inteligente de gestión de lotes y reducción de mermas por vencimiento en una distribuidora mayorista de alimentos, Lima, 2026.**

Prototipo académico de Ingeniería de Sistemas de la Universidad César Vallejo, alineado con el ODS 12.3. Permite administrar lotes perecibles, aplicar FEFO, estimar riesgo de caducidad, registrar descartes y comparar políticas mediante simulación. Los datos son locales y las simulaciones sintéticas: no representan registros empresariales ni evidencia empírica de eficacia.

## Ejecutar

Requisitos para desarrollo: Node.js 20 o superior; no hay dependencias de terceros.

```sh
npm ci
npm run dev
```

Abrir `http://localhost:5173`. Para verificar y generar producción:

```sh
npm test
npm run build
```

`dist/` contiene la aplicación estática. Para producir una versión autónoma que pueda abrirse como archivo local: `node standalone.mjs MermaControl.html`. En archivos `file://`, el almacenamiento persistente depende del navegador; para una persistencia estable, usar localhost o GitHub Pages. Exportar respaldos regularmente.

## Publicar en GitHub Pages

1. Extraer el ZIP. Crear un repositorio público, por ejemplo `mermacontrol`.
2. Subir **el contenido** de la carpeta `mermacontrol` a la raíz del repositorio, incluidos `.github/workflows/pages.yml` y `.gitignore`. No subir `node_modules` ni necesitar `dist`.
3. En Settings > Pages > Build and deployment, elegir **GitHub Actions** como Source.
4. Confirmar que la rama principal se llama `main`. Si no, ajustar el archivo del workflow. En Actions, ejecutar `Publicar MermaControl` manualmente si aún no se inició.
5. El flujo ejecuta pruebas, construye `dist` y publica la aplicación. La URL será normalmente `https://TU-USUARIO.github.io/mermacontrol/`.

Alternativa: subir los archivos `index.html` y `src/` a la raíz del repositorio y elegir **Deploy from a branch**, `main` / `(root)`. No usar ambos mecanismos a la vez. Todas las rutas de recursos son relativas y la navegación usa hash.

## Uso durante la exposición

1. En Panel principal, **Cargar demostración** añade 10 productos y 30 lotes sintéticos. La carga no reemplaza el inventario existente.
2. En Gestión de lotes, revisar vencimientos y abrir el detalle.
3. En Despachos FEFO, elegir producto y cantidad; ver el plan automático, confirmar y verificar el movimiento. La alternativa manual permite comprobar el cumplimiento.
4. En Alertas inteligentes, revisar prioridades; sin historial suficiente se usan umbrales.
5. En Registro de mermas, retirar lotes vencidos, revisar costo económico.
6. En Simulación experimental, mantener la semilla 2026 y 56 días, ejecutar y exportar los 60 registros y el CSV emparejado.
7. En Configuración, respaldar el inventario en JSON, modificar umbrales, integrantes y asesor.

## Arquitectura y persistencia

Se eligió HTML/CSS y JavaScript ES modules sin dependencias (alternativa a React/TypeScript/Vite preferidos), SVG para gráficos y `localStorage` para persistencia. Reduce complejidad de instalación y despliegue, pero no ofrece sincronización multiusuario ni almacenamiento ilimitado.

| Archivo | Responsabilidad |
| --- | --- |
| `index.html` | Estructura semántica de aplicación |
| `src/app.js` | Navegación, formularios, módulos, eventos y persistencia |
| `src/core.js` | Validaciones, lotes, productos, inventario, FEFO, alertas, mermas |
| `src/simulation.js` | Generación determinista de eventos, políticas, resultados |
| `src/io.js` | CSV, respaldo, diccionario y sintaxis de SPSS |
| `src/charts.js` | Barras, líneas, dona, histograma, caja y exportación PNG |
| `src/style.css` | Diseño adaptable, foco visible, modo claro/oscuro |
| `tests/core.test.js` | Pruebas unitarias y de invariantes |
| `build.mjs`, `dev.mjs`, `standalone.mjs` | Producción, servidor local y versión autónoma |

El almacenamiento usa una estructura JSON versionada: productos (SKU, categoría, proveedor, costo), lotes (producto, fechas, cantidades físicas y registradas, costo), despachos (asignaciones por lote), mermas, movimientos, configuraciones, alertas atendidas e historial de simulaciones. Las simulaciones guardan configuración, semilla y resumen; el historial detallado se reconstruye determinísticamente cuando se vuelve a ejecutar y puede descargarse en CSV. No se escriben datos reales en GitHub. No existe autenticación, servidor, sincronización o control de concurrencia entre pestañas.

## Algoritmos e indicadores

FEFO ordena por vencimiento ascendente, luego fecha de ingreso y código identificador. Excluye vencidos (a partir del día posterior al vencimiento), bloqueados, no ingresados y agotados; distribuye cantidades por lote. El despacho manual no puede utilizar productos vencidos. Este criterio de fechas es una simplificación académica y no reemplaza protocolos sanitarios.

El motor de alertas calcula un promedio de salidas en los días históricos anteriores y asigna la demanda a la cola FEFO de manera acumulativa. No duplica el pronóstico en cada lote. Los umbrales de proximidad y proporción estimada en riesgo determinan las prioridades. Si no hay historial suficiente, se informa y se usan únicamente umbrales de caducidad. No usa aprendizaje automático; las recomendaciones no ejecutan promociones ni alteran demanda.

- Exactitud (%) = (1 − |físico − registrado| / físico) × 100. Si ambos son cero se asigna 100; si físico = 0 y registro positivo, 0. La fórmula original admite resultados negativos cuando la diferencia supera el stock físico. Reportar la convención al interpretar.
- Merma por lote (%) = unidades vencidas / cantidad inicial × 100.
- Tasa global = suma de vencidos / suma de cantidades iniciales × 100.
- Pérdida económica = cantidad vencida × costo unitario de adquisición.
- Reducción relativa = (FIFO − FEFO) / FIFO × 100, no aplicable con denominador cero.
- Exactitud: media de los porcentajes por lote; diferencia expresada en puntos porcentuales.
- FEFO: proporción de despachos que coinciden con la asignación recomendada; en simulación se consideran despachos atendidos, incluso parcialmente.

## Simulación

Ver `docs/METODOLOGIA.md`. La ejecución por defecto crea 30 lotes de referencia que se replican en dos escenarios, no 60 lotes independientes. El modelo utiliza demanda uniforme entera entre 0 y el doble del promedio configurado en los días de despacho; fechas de ingreso escalonadas y vidas útiles variables. El escenario FIFO y FEFO comparten el calendario de órdenes y los números aleatorios de errores. Las probabilidades de error y las frecuencias de conciliación son supuestos configurables. Al cierre se registra la exactitud antes de una posible conciliación final. El resultado puede favorecer, igualar o desfavorecer una política.

## Exportar a SPSS

1. Ejecutar simulación y descargar CSV largo, CSV emparejado, diccionario y sintaxis SPS.
2. En IBM SPSS Statistics, abrir `resultados_pares.csv` como datos de texto: delimitador coma, primera fila con nombres, decimal punto, UTF-8. Las columnas `id_emparejamiento` son nominales y los indicadores son de escala.
3. Abrir la sintaxis SPS, revisar nombres y ejecutar. Contiene descriptivos, Shapiro-Wilk de diferencias, t relacionada y Wilcoxon.
4. La inferencia por lote es exploratoria: lotes que comparten demanda pueden ser dependientes. Para inferencia sobre el modelo, repetir con semillas definidas de antemano y comparar resultados por corrida independiente, no tratar cada lote de la misma corrida como independiente. No interpretar valores p como validación de una empresa real.

## Alcance y limitaciones

El prototipo implementa los 12 módulos de navegación y los procesos centrales, con respaldo JSON y CSV. No incorpora autenticación, sincronización, base de datos remota, IA de aprendizaje automático, exportación XLSX, proveedores/categorías como catálogos relacionales independientes ni automatización comercial. Las entradas de simulación usan rangos y un catálogo configurable de productos; no se incluye editor manual de todos los eventos futuros. El análisis de sensibilidad se realiza cambiando la semilla y ejecutando de nuevo; las corridas pueden recuperarse desde el historial. No se ejecutó IBM SPSS ni se publicó en una cuenta real de GitHub. No es software empresarial certificado.

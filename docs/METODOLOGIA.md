# Evaluación reproducible mediante simulación

## Diseño

Comparación de dos políticas en escenarios simulados emparejados, no intervención en empresa real. Cada corrida utiliza un conjunto de lotes de referencia (30 de forma predeterminada) y una réplica exacta para cada política; se producen 60 registros al finalizar 56 días. Se mantiene el mismo calendario de demanda, ingresos, fechas de vencimiento, costos y números pseudoaleatorios. FIFO prioriza fecha de ingreso; FEFO prioriza fecha de caducidad. Se permiten frecuencias de conciliación y probabilidades de error distintas como supuestos del modelo. El stock físico gobierna los despachos en ambos casos, de modo que errores de registro no afectan automáticamente la demanda ni la asignación física. Las alertas son informativas. Por tanto, las mermas reflejan la política de rotación en este modelo; la exactitud refleja los supuestos de error y conciliación. No puede atribuirse una reducción de merma a las alertas aisladas.

## Orden diario

1. Ingreso de lotes programados.
2. Retiro por vencimiento de saldos cuyo plazo terminó el día anterior.
3. Atención de pedidos compartidos mediante FIFO/FEFO; registro de demanda no atendida.
4. Aplicación de posibles errores de registro para lotes movidos, utilizando probabilidades configuradas.
5. Conciliación en días programados, excepto cierre final para medir el saldo previo a conciliación de cierre.
6. Generación de alertas FEFO para el día siguiente y almacenamiento del historial e indicadores diarios.

La vida útil se genera uniformemente en el rango configurado. La demanda entera por producto en días de despacho se distribuye uniformemente entre cero y dos veces la demanda media indicada. No se generan pedidos para los días sin despacho. Los lotes pueden permanecer disponibles al final del horizonte; no se contabilizan como mermas mientras no hayan vencido. No se ajustan los parámetros para obtener un resultado favorable.

## Análisis

Registrar siempre semilla, parámetros y resultados por escenario. Exportar el CSV largo, el archivo de pares, configuración JSON y eventos CSV. Los indicadores principales son exactitud del inventario, porcentaje medio de merma por lote y pérdida económica por lote. Los resultados se limitan al escenario hipotético. La comparación de pares no implica independencia entre lotes de un mismo producto. Para evaluar robustez, definir un conjunto de semillas antes del análisis, ejecutar repetidamente y comparar las diferencias a nivel de corrida. Usar SPSS para análisis exploratorio de los pares, o para análisis de las diferencias entre corridas independientes, según el objetivo. La incertidumbre de los supuestos debe reconocerse.

## Evidencias sugeridas

Capturas de registro de lote, despacho FEFO, alertas, ejecución de simulación, resultados y exportación; archivo de datos sintéticos y archivo de configuración. Informar que no se utilizaron datos empresariales. Reemplazar cualquier resultado preliminar creado manualmente por los datos exportados del simulador.

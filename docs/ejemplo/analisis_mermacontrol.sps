* MermaControl: análisis exploratorio de simulación, no datos empresariales.
* Abrir primero resultados_pares.csv en SPSS (primera fila: nombres).
EXAMINE VARIABLES=d_exactitud d_merma d_perdida
 /PLOT BOXPLOT NPPLOT
 /STATISTICS DESCRIPTIVES
 /CINTERVAL 95.
T-TEST PAIRS=exactitud_pre merma_pre perdida_pre WITH
 exactitud_post merma_post perdida_post (PAIRED)
 /CRITERIA=CI(.95).
NPAR TESTS
 /WILCOXON=exactitud_pre merma_pre perdida_pre WITH
 exactitud_post merma_post perdida_post (PAIRED)
 /MISSING ANALYSIS.
* No asumir independencia de pares de lotes que comparten demanda.

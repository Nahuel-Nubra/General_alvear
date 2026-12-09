# KEMET V0.2 — 8 diciembre 2026
Proyecto independiente. Se recuperaron los archivos V0.1 y se preservó su visor geométrico, desafío y biblioteca. Automatización KEMET /LOOP verificada activa, ejecución manual en esta conversación. Protocolo núcleo NUBRA-MAX disponible; archivo maestro no recuperado (404 en turno previo).

## Entrega
SESH: 3 niveles seleccionables, 4 ejercicios cada uno; 12 ítems totales, cuatro signos Unicode, feedback y enlace bibliográfico por ejercicio, repaso de errores inmediato y aciertos tras 1/2/4/8/14 días, progreso localStorage con degradación a memoria de sesión; controles de teclado, estados de foco, descripción textual opcional de símbolos. Sin cuentas, red de pago ni recursos copiados. Nombres provisionales. Descripciones y ejercicios propios; revisión de egiptólogo humano pendiente. No se distribuyen fuentes tipográficas.

## Fuentes de esta iteración (consulta 08/12/2026)
- Université de Liège: https://www.reflexions.uliege.be/cms/c_18243/en/the-writings-and-languages-of-ancient-egypt — funciones de signos.
- Oxford Handbook: https://academic.oup.com/edited-volume/43506/chapter/364131674 — funciones, D21/r, fonogramas. Acceso al texto completo no comprobado; se usaron extractos indexados.
- Lista Gardiner (transcripción secundaria): https://www.egyptianhieroglyphs.net/gardiners-sign-list/ — G17/m y N35/n. Contraste adicional https://hieroglyphs.app/learn/how-to-read-egyptian-hieroglyphs/; cotejo de edición académica pendiente.
- The Met: https://www.metmuseum.org/art/collection/search/546309 — anj y vida.
- Licencias de fuentes: no se presupone permiso de redistribución; enlaces y formulaciones originales, sin imágenes, corpus ni texto copiado. Auditoría de repositorios aún pendiente.

## QA reproducible
`node --check app.js`; `node --check sesh.js`; `python test_sesh.py` (Playwright, Chromium /usr/bin/chromium). PASS a 1280x900 y 390x844: 12 ejercicios, feedback y enlace, repaso de error, rehidratación simulada, sin overflow ni errores JS, rotación/restablecimiento y 9 fichas previas. Acceso localhost bloqueado por política del navegador, por eso se usó HTML inline con fixture localStorage; persistencia nativa y recarga real pendientes. Se requieren auditoría WCAG completa, iOS físico y verificación tipográfica. No se probó despliegue ni destino de cada enlace. No se garantiza disponibilidad de artefactos en futuros ciclos.

## Siguiente ciclo
Priorizar licencia exacta de repositorios 3D y lingüísticos; inventario de fuentes por activo; desarrollar recorrido interior esquemático con etiquetado de evidencia; ampliar SESH con lecciones previas, dictado solo con pronunciación convencional explícita, glosario, pruebas de persistencia real. Mantener separación paleontología/arqueología. No crear repositorio ni publicar sin autorización; cero gastos. No modificar otros proyectos ni producción. Gate V1.0 aún no alcanzado.

## V0.2.1 — 09/12/2026
Endurecimiento de progreso local SESH: rechaza registros incoherentes, enteros inseguros, fechas negativas y campos ajenos; conserva registros válidos. Accesibilidad: enlace de salto al contenido y foco visible en summary. Demo sincronizada. Código original, sin activos externos. QA ejecutado en motor JavaScript V8: 7 casos del validador aprobados, compilación sintáctica de app.js y sesh.js, comprobación estática del destino del enlace. Prueba reproducible: node test_storage.cjs (archivo añadido; ejecución Node pendiente). Pruebas navegador, persistencia nativa y WCAG pendientes. NUBRA-MAX-MASTER.md consultado: 404; se aplicó núcleo. Siguiente: auditoría primaria de licencias y recorrido esquemático interior. No se modifica main.

## Iteración de arquitectura — 09/12/2026
Añadido docs/ARCHITECTURE.md: contrato de contenidos, arquitectura incremental, criterios de aceptación y plan de despliegue condicionado. Lectura posterior idéntica al contenido enviado; comprobación de presencia de gates realizada. Sin cambios de código ejecutable ni pruebas de navegador nuevas. Maestro NUBRA-MAX: 404, aplicado núcleo. Próximo incremento: lección previa SESH y auditoría primaria de licencias. Versión funcional permanece V0.2.1.

## V0.2.2 — 09/12/2026
Guía preparatoria desplegable por nivel SESH, con enlace a las referencias ya presentes y advertencia de transliteración. No se añaden signos, fuentes externas ni activos; formulación original basada en contenidos previos (consulta registrada 08/12). Derechos de redistribución de fuentes no asumidos. QA: compilación sintáctica V8 de ambos JS y comprobación de sincronización inline; navegador, lector de pantalla y revisión científica pendientes. Maestro 404, aplicado núcleo. Próximo: probar interacción y persistencia nativa, auditar licencias primarias. Sin cambios en main.

## Auditoría de derechos — 09/12/2026
Añadido docs/LICENSE-AUDIT.md; verificación primaria de README JSesh y política Met, corrección de licencia JSesh a CeCILL-C con excepciones por archivo. Cinco recursos restantes sin autorización de integración. Lectura posterior del registro idéntica al contenido enviado. Sin cambios ejecutables, pruebas de navegador no realizadas. Maestro en develop: 404; núcleo aplicado. Versión V0.2.2 conservada. Próximo: completar licencias y pruebas de SESH.

## V0.2.3 — 09/12/2026
SESH: función pura nextRecord, saturación de contadores antes del límite seguro del validador, conserva intervalos y reinicio por error. Código original sin fuentes o activos nuevos. QA V8: seis intervalos, reinicio y saturación aprobados (8 casos); sintaxis sesh.js y coincidencia demo verificadas. test_review.cjs añadido; ejecución Node y navegador pendientes. Maestro 404, núcleo aplicado. Próximo: pruebas nativas y recorrido interior. Sin cambios main.

## QA de regresión — 09/12/2026
Añadido test_demo.cjs (commit ec1b55672cd18ee99e59cab2f67c47e67f68895a), lectura posterior idéntica. Recuperados index, demo, app, sesh y pruebas desde develop. Ejecutadas en V8 las pruebas existentes mediante adaptadores mínimos de fs/assert: 15 aserciones aprobadas (8 repaso, 7 almacenamiento); nueva prueba: 2 aserciones aprobadas, compilación de ambos JS sin error. Demo coincide con scripts externos al normalizar espacios extremos. Reproducir en Node: node test_storage.cjs && node test_review.cjs && node test_demo.cjs. Node nativo, navegador, persistencia real y WCAG siguen pendientes. Búsqueda de commits devuelve historial incompleto; se usó lectura directa de develop y API de contenidos, sin mover refs. Maestro 404, núcleo aplicado. Sin nuevos activos ni fuentes, sin cambios funcionales; V0.2.3 conservada. Próximo: recorrido interior con fuentes primarias y pruebas nativas.

## QA de contenido SESH — 09/12/2026
Añadido test_content.cjs (5e1263ebfabc41b5f2d3bbadd90c143024f339fd), código original sin dependencias externas. 114 aserciones ejecutadas y aprobadas en JavaScript V8 con adaptadores mínimos fs/assert sobre sesh.js recuperado de develop: tres niveles, cuatro ejercicios por nivel, identificadores únicos, opciones distintas, índice válido, feedback, referencia HTTPS y etiqueta de signos. Lectura posterior idéntica. Reproducir: node test_content.cjs. No valida exactitud filológica ni disponibilidad de enlaces. No se modificó código funcional ni demo; versión V0.2.3 conservada. Se detectó etiqueta visual V0.2.1 desactualizada en index.html; corregir junto con siguiente cambio sincronizado. Maestro 404, núcleo aplicado. Historial de búsqueda sigue incompleto; lectura directa de develop. Pendientes Node nativo, navegador, WCAG, revisión científica y recorrido interior. Sin fuentes nuevas ni activos externos.

## Corrección de versión visible — 09/12/2026
Index y demo muestran V0.2.3, sin cambios funcionales. QA previo: una etiqueta antigua por archivo, coincidencia exacta del HTML al excluir scripts, dos scripts inline idénticos a módulos tras trim y compilación sintáctica V8 de ambos. Lectura posterior de ambos HTML idéntica. Maestro 404; núcleo aplicado. Historial de búsqueda incompleto, se usó lectura directa y SHA de blob. Sin fuentes ni activos nuevos. Pendientes pruebas nativas, navegador, WCAG y explorador interior.

## V0.2.4 — 09/12/2026
Explorador: guía desplegable de interpretación que distingue evidencia enlazada, reconstrucción geométrica y límites inferenciales. Texto original, sin fuentes ni activos nuevos; referencia institucional preexistente, no revalidada en este ciclo. QA: ancla única, sincronización exacta de baseline y demo regenerada, compilación V8 de ambos JS, presencia de guía y versión, lectura posterior exacta de ambos HTML. Node nativo, navegador, WCAG y recorrido interior pendientes. Maestro 404; núcleo aplicado. Historial de búsqueda incompleto. Sin cambios main ni despliegue. Reproducir: node test_demo.cjs.

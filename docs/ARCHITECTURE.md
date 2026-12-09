# Arquitectura y criterios de aceptación — KEMET
Fecha: 2026-12-09. Diseño original, sin dependencias nuevas ni activos externos.

## Contrato de contenidos
Cada ficha debe tener identificador estable, disciplina, título, tres explicaciones (Explorador, Estudiante, Investigador), tipo de afirmación (evidencia, reconstrucción o hipótesis), referencias específicas con fecha de consulta y estado de derechos. Una referencia no equivale a aval institucional. Si falta evidencia o licencia, marcar pendiente y no distribuir el activo. Separar paleontología de arqueología. No presentar pronunciación reconstruida como audio histórico.

## Arquitectura incremental
Mantener HTML estático y JS local para el MVP. Separar datos educativos de presentación cuando se amplíe SESH; conservar identificadores existentes y clave de almacenamiento para no perder progreso. Explorador interior: primero esquema navegable con alternativa textual, luego geometría 3D contrastada; no confundir esquema con levantamiento métrico. Tutor: inicialmente búsqueda de fichas y referencias, sin inventar respuestas ni enviar datos de menores a terceros. Sin backend hasta justificar necesidad.

## Matriz de aceptación
- SESH: tres niveles, 12 ejercicios existentes, feedback, repaso, persistencia real tras recarga y recuperación de almacenamiento inválido.
- Accesibilidad: teclado, foco visible, nombres accesibles, contraste WCAG AA, zoom 200%, reflujo 320 CSS px, lector de pantalla y alternativa textual a gráficos; no declarar conformidad hasta auditoría.
- Ciencia: cada afirmación contrastada con fuente específica; hipótesis etiquetadas; revisión humana pendiente.
- Licencias: inventario individual de código, fuentes, imágenes, modelos y corpus; sin importación hasta verificar licencia primaria.
- Despliegue: servir estáticos en entorno autorizado, HTTPS, sin credenciales ni datos personales, comprobar rutas y cabeceras, rollback a commit anterior. No ejecutar despliegue sin permiso.
- Regresión: node --check app.js y sesh.js; node test_storage.cjs; python test_sesh.py; pruebas manuales de navegador y almacenamiento nativo.

## Próximo incremento
Añadir lección previa a ejercicios SESH, sin modificar IDs ni algoritmo de repaso. Auditar fuentes y licencias primarias. Mantener demo.html sincronizado. El diseño anterior es una decisión reversible; no acredita ejecución de pruebas ni conformidad.

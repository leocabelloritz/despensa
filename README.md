# despensa.
Aplicación estática de compras mensuales. Datos iniciales de Congelados.xlsx (28 cotizaciones, 7 productos, 4 comercios). Precios faltantes no participan en cálculos. Las cantidades mensuales empiezan en cero. 

Publicación: subir estos archivos a la raíz de un repositorio y habilitar GitHub Pages desde Settings → Pages → Deploy from a branch → main / root. Para probar localmente: `python -m http.server 8000` desde esta carpeta. En iPhone abrir la URL HTTPS en Safari y agregar a pantalla de inicio.

V1: almacenamiento local, copias JSON, historial de cambios, selección del menor desembolso entre formatos individuales o un comercio, lista mensual y PDF mediante impresión. No hay sincronización en la nube, autenticación ni optimización de mezclas de formatos. Los datos iniciales son cotizaciones sin fecha, no precios actuales verificados.
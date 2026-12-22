# Northstar — Terminal de mercado

Prototipo de plataforma de análisis de mercados en español, construido desde cero con Vite y TradingView Lightweight Charts (Apache 2.0).

## Requisitos

- Node.js 20 o superior
- npm
- Conexión a internet para descargar dependencias, tipografía y datos públicos de Binance

## Ejecutar en desarrollo

```powershell
cd work/market-terminal
npm install
npm run dev
```

Vite mostrará una URL local (por ejemplo `http://localhost:5173`). Para abrirlo en la red local usa `npm run dev -- --host 0.0.0.0`. Para publicar, `npm run build` genera `dist/`, que puede servirse como sitio estático.

## Incluido en la primera entrega

- Velas OHLC con zoom, pan y crosshair; intervalos 1m, 5m, 15m, 1h, 4h, 1d y 1W.
- Histórico público de Binance Spot y actualizaciones en vivo por WebSocket, sin API key. Si Codespaces cierra el WebSocket, usa REST cada 5 segundos mientras intenta reconectar. Se conecta solo a datos de mercado, no a órdenes.
- Catálogo dinámico de todos los pares Binance Spot activos con cotización USDT; consulta de precios agrupada y gráfico en vivo solo para el símbolo seleccionado.
- Indicadores iniciales: volumen, SMA 20, EMA 20 y RSI 14. Buscador de símbolos y atajos Ctrl/Cmd+K y Ctrl/Cmd+I.
- Herramientas de dibujo en la barra lateral: cursor, tendencia, horizontal, canal paralelo, horquilla de Andrews, Fibonacci, flecha, rectángulo, texto, emoji, medición, zoom, imán, modo de dibujo continuo, bloqueo, mostrar/ocultar, borrador, deshacer y eliminar todos. Los objetos se guardan en el navegador por símbolo e intervalo.
- Mapa de liquidaciones estimado para pares cripto que también existan como perpetuos Binance USDⓈ-M. Usa el historial público de interés abierto y velas de 5 minutos, con bandas hipotéticas de apalancamiento 5x–100x. El cálculo no conoce las posiciones ni los precios reales de liquidación de otros operadores; los niveles son una estimación del modelo y no un feed de liquidaciones confirmadas. No requiere API key.
- Vista de acciones: catálogo dinámico de contratos BingX activos clasificados como `nonCryptoStock`, con velas públicas y actualización REST cada 5 segundos para el símbolo seleccionado. Son perpetuos de BingX, no acciones al contado ni una lista completa de todas las acciones de NYSE/Nasdaq.
- En Codespaces, `vite.config.js` usa un proxy local para BingX. En Vercel, `api/bingx/[...path].js` y `vercel.json` enrutan las consultas públicas de solo lectura.

## Siguiente etapa

Para un feed de acciones al contado de NYSE/Nasdaq, conecta un proveedor autorizado. Alpaca ofrece feeds IEX y SIP; disponibilidad y latencia dependen del plan y cuenta. SIP consolida el mercado estadounidense; IEX representa una sola bolsa. BingX solo cubre contratos perpetuos propios, no reemplaza ese feed. Antes de redistribuir cotizaciones en un host público hay que revisar licencias y permisos de las bolsas y del proveedor.

Los indicadores públicos se integrarán mediante una API de plugins propia y compatible con licencia; los scripts Pine de TradingView no se ejecutan automáticamente aquí.

## Limitaciones actuales

Este es un prototipo, no un clon completo de TradingView. El catálogo muestra todos los instrumentos que las APIs públicas reporten activos al cargar; el gráfico se suscribe solo al instrumento seleccionado y los precios de lista se actualizan por consultas agrupadas. Alertas persistentes, indicadores cargados por el usuario, layouts guardados, múltiples paneles, noticias reales, comparación de símbolos, autenticación y un feed bursátil licenciado están pendientes. La interfaz requiere conexión a internet; si falla un feed, muestra datos de demostración identificados como tales.

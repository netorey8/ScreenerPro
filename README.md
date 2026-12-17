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
- Histórico público de Binance Spot y actualizaciones en vivo por WebSocket, sin API key. Se conecta solo a datos de mercado, no a órdenes.
- Seguimiento de activos y precios de 24 horas desde Binance.
- Indicadores iniciales: volumen, SMA 20, EMA 20 y RSI 14. Buscador de símbolos y atajos Ctrl/Cmd+K y Ctrl/Cmd+I.
- Vista de acciones con datos de muestra claramente identificados; no presenta acciones como datos en vivo.

## Siguiente etapa

Las acciones necesitan un proveedor de datos autorizado. Alpaca ofrece feeds IEX y SIP; disponibilidad y latencia dependen del plan y cuenta. SIP consolida el mercado estadounidense; IEX representa una sola bolsa. Antes de redistribuir cotizaciones en un host público hay que revisar licencias y permisos de NYSE/Nasdaq y del proveedor. La interfaz separa la capa de datos para poder conectar un adaptador posterior sin rehacer el gráfico.

Los indicadores públicos se integrarán mediante una API de plugins propia y compatible con licencia; los scripts Pine de TradingView no se ejecutan automáticamente aquí.

## Limitaciones actuales

Este es el primer prototipo, no un clon completo de TradingView. Alertas persistentes, indicadores cargados por el usuario, layouts guardados, múltiples paneles, noticias reales, comparación de símbolos, autenticación y un feed bursátil licenciado están pendientes. La interfaz requiere conexión a internet para obtener datos Binance; si falla, muestra datos sintéticos de demostración identificados como tales.

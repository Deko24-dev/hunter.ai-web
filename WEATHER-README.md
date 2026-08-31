# 🌤️ Weather Dashboard

Un dashboard de clima interactivo que fetcha datos en tiempo real desde OpenWeatherMap API.

## 🌟 Características

✅ **Información Actual del Clima**
- Temperatura actual
- Descripción del clima
- Icono representativo del clima
- Últimas horas actualizado

✅ **Detalles Completos**
- Humedad
- Velocidad del viento
- Sensación térmica
- Presión
- Visibilidad
- Nubosidad

✅ **Pronóstico de 5 Días**
- Predicción diaria
- Temperatura máxima/mínima
- Descripción del clima

✅ **Ciudades Favoritas**
- Guarda tus ciudades favoritas
- Acceso rápido a ciudades frecuentes
- Temperatura actual de cada favorita
- Almacenamiento local (localStorage)

✅ **Búsqueda de Ciudades**
- Busca cualquier ciudad del mundo
- Autocompletado
- Validación de errores

✅ **Diseño Responsivo**
- Funciona en móvil, tablet y desktop
- Interfaz moderna y oscura
- Animaciones suaves

## 📁 Estructura

```
├── weather.html          # Página principal
├── weather-styles.css    # Estilos CSS
├── weather-script.js     # Lógica JavaScript
└── WEATHER-README.md     # Esta documentación
```

## 🚀 Cómo Usar

1. **Abre el archivo `weather.html` en tu navegador**
   - No necesita servidor, funciona localmente
   - Carga automáticamente el clima de Madrid

2. **Busca una ciudad**
   - Escribe el nombre de la ciudad en la barra de búsqueda
   - Presiona Enter o haz clic en "Buscar"

3. **Visualiza el clima actual**
   - Temperatura principal
   - Descripción y emoji del clima
   - Todos los detalles climáticos

4. **Consulta el pronóstico**
   - Ve los próximos 5 días
   - Temperatura y clima predichos

5. **Gestiona favoritos**
   - Las ciudades se guardan automáticamente
   - Haz clic en una ciudad favorita para verla
   - Elimina ciudades con el botón ✕

## 🔑 API Key

El proyecto usa OpenWeatherMap API (gratuita):

```javascript
const API_KEY = 'b6fd43b51e910c9b487dd4caa3be9f11';
```

### Para usar tu propia API Key:

1. Ve a https://openweathermap.org/api
2. Regístrate (es gratis)
3. Obtén tu API Key
4. Reemplaza el valor en `weather-script.js`

## 📊 Datos Mostrados

### Información Actual
- **Temperatura**: En Celsius
- **Humedad**: Porcentaje
- **Viento**: En km/h
- **Sensación térmica**: Temperatura percibida
- **Presión**: En milibares (mb)
- **Visibilidad**: En kilómetros
- **Nubosidad**: Porcentaje

### Pronóstico
- **5 días**: Una predicción por día
- **Temperatura**: Máxima estimada
- **Clima**: Descripción y emoji

## 🎨 Colores

- **Primario**: Azul indigo (`#6366f1`)
- **Secundario**: Rosa (`#ec4899`)
- **Fondo**: Azul oscuro (`#0f172a`)
- **Texto**: Gris claro (`#f8fafc`)

## 💾 Almacenamiento Local

Las ciudades favoritas se guardan automáticamente en `localStorage`:

```javascript
localStorage.getItem('favoriteCities')
```

Esto significa que tus favoritos persisten entre sesiones.

## ⚙️ Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (para la API)
- No necesita Node.js ni servidor

## 🐛 Troubleshooting

### No carga el clima
- Verifica tu conexión a internet
- Comprueba la API Key
- Intenta recargar la página (F5)

### Ciudad no encontrada
- Verifica el nombre de la ciudad
- Prueba con nombres en inglés
- Añade el país (ej: "London, UK")

### Datos no se actualizan
- Espera 10-15 segundos
- Los datos se cachean por la API
- Intenta otra ciudad

## 🌍 Ciudades de Ejemplo

Algunas ciudades para probar:
- Madrid
- Barcelona
- Nueva York
- Tokio
- París
- Sídney
- Dubai
- Bangkok

## 📱 Responsiveness

- **Móvil**: 100% funcional (< 768px)
- **Tablet**: Optimizado (768px - 1024px)
- **Desktop**: Experiencia completa (> 1024px)

## 🔐 Privacidad

- Los datos se guardan solo localmente
- No recopilamos información personal
- La API de OpenWeatherMap tiene sus términos de servicio

## 📝 Notas

- Las temperaturas se muestran en Celsius
- Las velocidades del viento en km/h
- El pronóstico se actualiza cada 3 horas
- Los datos son en tiempo real

## 🚀 Futuras Mejoras

- [ ] Geolocalización automática
- [ ] Gráficos de temperatura histórica
- [ ] Alertas climáticas
- [ ] Más detalles (UV, calidad del aire)
- [ ] Modo claro/oscuro
- [ ] Exportar datos
- [ ] Histórico de búsquedas

## 📧 Soporte

Si encuentras algún problema, crea un issue en el repositorio.

---

**Hecho con ❤️ por Deko24-dev**

🌍 OpenWeatherMap API - https://openweathermap.org/
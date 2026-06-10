# frontend-logistica

Aplicación frontend del sistema **LogiTrans Express** — Control de Rutas y Transporte de Carga.

## Tecnologías

- HTML5
- CSS3
- JavaScript Vanilla (sin frameworks)
- `fetch` API para consumir microservicios REST

## Estructura

```
frontend-logistica/
├── index.html                  ← Login
├── css/
│   └── styles.css              ← Estilos globales
├── js/
│   ├── config.js               ← URLs de los microservicios
│   ├── auth.js                 ← Manejo de sesión y token
│   ├── ui.js                   ← Toast, Modal, badges, utilidades
│   └── sidebar.js              ← Sidebar dinámico
└── pages/
    ├── dashboard.html          ← Panel principal
    ├── conductores.html        ← CRUD Conductores
    ├── vehiculos.html          ← CRUD Vehículos
    ├── rutas.html              ← CRUD Rutas
    ├── programaciones.html     ← Programación de viajes
    └── viajes.html             ← Seguimiento de viajes
```

## Configuración

Editar `js/config.js` con los puertos donde corre cada microservicio:

```js
const API = {
  AUTH:        'http://localhost:8001',
  CONDUCTORES: 'http://localhost:8002',
  VEHICULOS:   'http://localhost:8003',
  RUTAS:       'http://localhost:8004',
  VIAJES:      'http://localhost:8005',
};
```

## Ejecución

Abrir `index.html` directamente en el navegador, o servir con cualquier servidor estático:

```bash
# Con Python
python3 -m http.server 3000

# Con PHP
php -S localhost:3000

# Con Node.js (npx)
npx serve .
```

Luego ingresar a `http://localhost:3000`.

## Credenciales de prueba

| Usuario     | Contraseña    | Rol            |
|-------------|---------------|----------------|
| admin       | admin123      | administrador  |
| logistica   | logistica123  | logistica      |

## Módulos

| Página             | Funcionalidades                                                             |
|--------------------|-----------------------------------------------------------------------------|
| Dashboard          | Estadísticas generales, conductores disponibles, viajes recientes           |
| Conductores        | Crear, editar, filtrar por documento/licencia/estado, cambiar estado        |
| Vehículos          | Crear, editar, filtrar por placa/tipo/estado, cambiar estado                |
| Rutas              | Crear, editar, filtrar por ciudad                                           |
| Programaciones     | Programar viajes, reprogramar, filtrar por estado/fecha                     |
| Seguimiento        | Ver timeline de viaje, iniciar/finalizar/cancelar, registrar novedades      |

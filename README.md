# Gestor de Facturas

Aplicación Angular para la gestión y consulta de facturas.

## Instalación

1. Clona el repositorio e ingresa a la carpeta del proyecto.
2. Instala las dependencias:

```bash
npm install
```

## Ejecución de la API simulada y la aplicación

Para que la aplicación funcione correctamente, es necesario ejecutar tanto la API simulada (`json-server`) como el servidor de desarrollo de Angular en terminales separadas.

### 1. Iniciar la API simulada (`json-server`)

Ejecuta el siguiente comando en la raíz del proyecto para levantar la API en `http://localhost:3000`:

```bash
npx json-server --watch db.json --port 3000
```

Los datos iniciales se encuentran en `db.json` (endpoint principal: `http://localhost:3000/facturas`).

### 2. Iniciar la aplicación Angular

En otra terminal, ejecuta:

```bash
npm start
```

Una vez compilada, abre tu navegador en `http://localhost:4200/facturas`.

## Cómo ejecutar las pruebas

Para ejecutar las pruebas unitarias con Vitest en modo interactivo:

```bash
npm test
```

Para ejecutar las pruebas una sola vez sin modo watch:

```bash
npx ng test --watch=false
```

## Cómo simular el rol de editor (`localStorage`)

El acceso a la ruta `/facturas/nueva` está protegido por el guard `rolGuard`, el cual verifica que exista la clave `rol` con el valor `editor` en `localStorage`. Si no existe o tiene otro valor, redirige automáticamente a `/facturas`.

### Opción 1: Desde la consola del navegador (DevTools)

1. Abre las herramientas de desarrollo del navegador (`F12`).
2. Ve a la pestaña **Console** (Consola).
3. Para activar el rol de editor, ejecuta:

```js
localStorage.setItem('rol', 'editor');
```

4. Para quitar el rol y volver a restringir el acceso, ejecuta:

```js
localStorage.removeItem('rol');
```

### Opción 2: Desde la pestaña Application / Almacenamiento

1. Abre DevTools (`F12`) y entra en **Application** (Chrome/Edge) o **Storage** (Firefox).
2. Expande **Local Storage** y selecciona `http://localhost:4200`.
3. Agrega una entrada con clave `rol` y valor `editor`.

## Las decisiones técnicas más importantes (por qué Signals o RxJS,estructura de carpetas, manejo de errores)

### Signals o RxJS

En /facturas opté por utilizar RxJS debido a los eventos de búsqueda y filtrado que existen en la página. RxJS ofrece funcionalidades como debounce, deduplicación y cancelación de peticiones obsoletas mediante switchMap, además de ayudar a evitar condiciones de carrera y a reducir la gestión manual de suscripciones.

Para /facturas/:id utilicé una combinación de signals y RxJS (toSignal), aprovechando la simplicidad de los signals para gestionar actualizaciones mediante set y aprovechar una reactividad más precisa en la interfaz.

### Estructura de carpetas

Utilicé una arquitectura organizada por funcionalidades, separando los elementos reutilizables sin lógica de negocio (shared/) de los módulos de dominio (features/). Esto permite mejorar la cohesión al agrupar componentes, servicios y modelos de cada funcionalidad en un mismo lugar, favoreciendo la mantenibilidad y una separación clara de responsabilidades.

### Manejo de errores

El manejo de errores se implementó mediante una estrategia por capas, separando el registro centralizado de errores HTTP de su tratamiento y presentación en la interfaz. A nivel global, un interceptor genera un identificador único por petición (X-Request-Id) y registra los errores en consola sin interrumpir su propagación, permitiendo que cada consumidor decida cómo gestionarlos. Los servicios mantienen las llamadas HTTP sin capturar los errores, delegando su tratamiento a los resolvers, validadores y componentes según el contexto.

## Qué haría falta mejorar si tuvieras más tiempo

- Mensajes de error centralizados `obtenerMensaje` cubre algunos códigos HTTP. Se podría mover a un servicio o a un interceptor, y añadir traducciones si la aplicación crece.
- El manejo de errores no es consistente entre los componentes
- Agregar pruebas unitarias faltantes
- Mejorar la presentación de la interfaz

# Como meter tus fotos

La web ya esta preparada para mostrar una foto principal en cada dia.

## 1. Crea la carpeta

Dentro del proyecto, crea esta ruta:

```text
assets/photos/
```

## 2. Mete ahi las imagenes

Ejemplo de nombres utiles:

```text
assets/photos/dia-1-oviedo.jpg
assets/photos/dia-2-oviedo-centro.jpg
assets/photos/dia-3-gijon.jpg
assets/photos/dia-4-redes.jpg
assets/photos/dia-5-llanes.jpg
assets/photos/dia-6-vuelta.jpg
```

## 3. Cambia las rutas en app.js

Busca cada objeto del array `days` y rellena el campo `image`.

Ejemplo:

```js
image: "./assets/photos/dia-1-oviedo.jpg",
```

## 4. Abre index.html

Al guardar, abre `index.html` y la foto ya aparecera en la tarjeta de ese dia.

## Consejo

Si una foto sale recortada, prueba otra imagen mas horizontal. La web usa
`object-fit: cover` para que todo quede vistoso en movil y escritorio.

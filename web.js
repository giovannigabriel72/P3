import { createIcons, Phone, Clock, MapPin } from 'lucide';

// Dibuja los iconos en el HTML
createIcons({
  icons: {
    Phone,
    Clock,
    MapPin
  }
});


// Seleccionamos todas las imágenes dentro de la galería
const imagenesGaleria = document.querySelectorAll('.galeria img');

imagenesGaleria.forEach((imagen) => {
  imagen.addEventListener('click', () => {
    // Creamos el fondo oscuro que cubre la pantalla
    const visor = document.createElement('div');
    visor.classList.add('visor-imagen');

    // Creamos la imagen ampliada con la misma ruta que la pulsada
    const imgGrande = document.createElement('img');
    imgGrande.src = imagen.src;
    imgGrande.alt = imagen.alt;

    // Metemos la imagen dentro del visor y el visor en la página
    visor.appendChild(imgGrande);
    document.body.appendChild(visor);

    // Al hacer clic en cualquier parte del visor, se cierra
    visor.addEventListener('click', () => {
      visor.remove();
    });
  });
});

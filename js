// Obtiene el elemento canvas del HTML
const mainCanvas = document.getElementById("main-canvas");

// Obtiene el contexto 2D para poder dibujar
const context = mainCanvas.getContext("2d");

// Variables para guardar la posición inicial del cursor
// Dónde empezó el dibujo
// Desde qué punto se trazan las líneas
let initialX; 
let initialY;

// Función para dibujar líneas
const dibujar = (cursorX, cursorY) => {
  context.beginPath(); // Inicia un nuevo trazo

  // Mueve el "lápiz" a la posición inicial
  context.moveTo(initialX, initialY);

  // Configuración del trazo
  context.lineWidth = 290;       // Grosor de línea
  context.strokeStyle = "#000"; // Color negro
  context.lineCap = "round";    // Bordes redondeados
  context.lineJoin = "round";   // Unión de líneas suave

  // Dibuja la línea hasta la nueva posición del cursor
  context.lineTo(cursorX, cursorY);
  context.stroke(); // Aplica el dibujo

  // Actualiza la posición inicial para continuar el trazo
  initialX = cursorX;
  initialY = cursorY;
};

// Evento cuando se presiona el mouse
const mouseDown = (evt) => {
  // Guarda la posición inicial del cursor dentro del canvas
  initialX = evt.offsetX;
  initialY = evt.offsetY;

  // Dibuja un punto inicial
  dibujar(initialX, initialY); 

  // Activa el evento de movimiento del mouse
  mainCanvas.addEventListener("mousemove", mouseMoving);
};

// Evento cuando el mouse se mueve
const mouseMoving = (evt) => {
  // Dibuja mientras el mouse se mueve
  dibujar(evt.offsetX, evt.offsetY);
};

// Evento cuando se suelta el mouse
const mouseUp = () => {
  // Detiene el dibujo eliminando el evento de movimiento
  mainCanvas.removeEventListener("mousemove", mouseMoving);
};

// Escucha cuando se presiona el mouse sobre el canvas
mainCanvas.addEventListener("mousedown", mouseDown);

// Escucha cuando se suelta el mouse
mainCanvas.addEventListener("mouseup", mouseUp);

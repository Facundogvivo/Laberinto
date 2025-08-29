// Inicializa la escena, la cámara y el renderizador
const scene = new THREE.Scene();

// Cambia el color de fondo a un tono navideño (verde oscuro)
scene.background = new THREE.Color(0xffffff);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
let controlsEnabled = true;

// Añade una luz
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // Color blanco, intensidad moderada
scene.add(ambientLight);

// Crea un plano (suelo) con colores navideños (rojo y blanco)
const planeGeometry = new THREE.PlaneGeometry(100, 100);
const planeMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 }); // Rojo navideño
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2; // Gira el plano para que esté en el suelo
scene.add(plane);

// Función para crear un muro con colores navideños (blanco y verde)
function crearMuro(x1, z1, x2, z2, espesor, altura) {
  // Calcula la longitud del muro
  const distancia = Math.sqrt((x2 - x1) ** 2 + (z2 - z1) ** 2);

  // Crea la geometría del muro
  const muroGeometry = new THREE.BoxGeometry(distancia, altura, espesor);
  const muroMaterial = new THREE.MeshStandardMaterial({ color: 0x00c000 }); // Verde navideño
  const muro = new THREE.Mesh(muroGeometry, muroMaterial);

  // Posiciona el muro en el punto medio entre los dos puntos
  muro.position.set((x1 + x2) / 2, altura / 2, (z1 + z2) / 2);

  // Calcula el ángulo de rotación en el eje Y
  const angulo = Math.atan2(z2 - z1, x2 - x1);
  muro.rotation.y = -angulo;

  // Añadir aristas negras
  const edgesGeometry = new THREE.EdgesGeometry(muroGeometry);
  const edgesMaterial = new THREE.LineBasicMaterial({ color: 0x000000 }); // Negro
  const edges = new THREE.LineSegments(edgesGeometry, edgesMaterial);

  // Asegurarse de que las aristas se posicionen y roten igual que el muro
  edges.position.copy(muro.position);
  edges.rotation.copy(muro.rotation);

  // Añadir el muro y las aristas a la escena
  scene.add(muro);
  scene.add(edges);
}

// Crea un muro de (x1, z1) a (x2, z2) con espesor 1 y altura 3
//Muros verticales de izquierda a derecha
crearMuro(-50, 50, -50, -50, 1, 3);
crearMuro(-40, 40, -40, 40, 1, 3);
crearMuro(-40, 10, -40, -10, 1, 3);
crearMuro(-40, -20, -40, -40, 1, 3);
crearMuro(-30, -10, -30, -20, 1, 3);
crearMuro(-30, -30, -30, -40, 1, 3);
crearMuro(-20, 30, -20, 20, 1, 3);
crearMuro(-20, 10, -20, 0, 1, 3);
crearMuro(-20, -20, -20, -30, 1, 3);
crearMuro(-20, -40, -20, -50, 1, 3);
crearMuro(-10, 40, -10, 20, 1, 3);
crearMuro(-10, 10, -10, -10, 1, 3);
crearMuro(-10, -30, -10, -40, 1, 3);
crearMuro(0, 30, 0, 20, 1, 3);
crearMuro(0, -10, 0, -30, 1, 3);
crearMuro(0, -40, 0, -50, 1, 3);
crearMuro(10, 50, 10, 40, 1, 3);
crearMuro(10, 30, 10, 20, 1, 3);
crearMuro(10, 0, 10, -20, 1, 3);
crearMuro(10, -30, 10, -40, 1, 3);
crearMuro(20, 30, 20, 40, 1, 3);
crearMuro(20, 10, 20, -10, 1, 3);
crearMuro(20, -20, 20, -30, 1, 3);
crearMuro(20, -40, 20, -50, 1, 3);
crearMuro(30, 40, 30, 30, 1, 3);
crearMuro(30, 20, 30, 0, 1, 3);
crearMuro(30, -10, 30, -20, 1, 3);
crearMuro(40, 50, 40, 40, 1, 3);
crearMuro(40, 20, 40, 0, 1, 3);
crearMuro(40, -20, 40, -30, 1, 3);
crearMuro(50, 50, 50, -40, 1, 3);

//Muros horizontales de abajo a arriba
crearMuro(-50, 50, 50, 50, 1, 3);
crearMuro(-40, 40, -20, 40, 1, 3);
crearMuro(0, 40, 10, 40, 1, 3);
crearMuro(20, 40, 30, 40, 1, 3);
crearMuro(-40, 30, -30, 30, 1, 3);
crearMuro(30, 30, 50, 30, 1, 3);
crearMuro(-50, 20, -30, 20, 1, 3);
crearMuro(-10, 20, 0, 20, 1, 3);
crearMuro(10, 20, 30, 20, 1, 3);
crearMuro(-40, 10, -30, 10, 1, 3);
crearMuro(-10, 10, 0, 10, 1, 3);
crearMuro(10, 10, 20, 10, 1, 3);
crearMuro(-30, 0, -10, 0, 1, 3);
crearMuro(0, 0, 10, 0, 1, 3);
crearMuro(40, 0, 50, 0, 1, 3);
crearMuro(-40, -10, -20, -10, 1, 3);
crearMuro(-10, -10, 0, -10, 1, 3);
crearMuro(30, -10, 40, -10, 1, 3);
crearMuro(-40, -20, -30, -20, 1, 3);
crearMuro(-20, -20, 0, -20, 1, 3);
crearMuro(10, -20, 40, -20, 1, 3);
crearMuro(-30, -30, -20, -30, 1, 3);
crearMuro(0, -30, 30, -30, 1, 3);
crearMuro(40, -30, 50, -30, 1, 3);
crearMuro(-50, -40, -40, -40, 1, 3);
crearMuro(-20, -40, -10, -40, 1, 3);
crearMuro(20, -40, 40, -40, 1, 3);
crearMuro(-50, -50, 50, -50, 1, 3),
  // Configura la cámara
  camera.position.set(-45, 1.7, 45);
camera.lookAt(45, 1.7, 45);

const wallGeometryMeta = new THREE.PlaneGeometry(2, 2);

// Crear las texturas
const loader = new THREE.TextureLoader();
const textureMeta = loader.load("Finish.jpg");
// Crear materiales con diferentes texturas
const materialMeta = new THREE.MeshBasicMaterial({ map: textureMeta });
// Crear muros (meshes) con diferentes materiales
const wallMeta = new THREE.Mesh(wallGeometryMeta, materialMeta);
// Posicionar los muros en distintas coordenadas
wallMeta.position.set(52, 1.7, -45);
// Coordenadas (x, y, z) para el muro 1
// Rotar el muro 90 grados en el eje Y (π/2 radianes)
wallMeta.rotation.y = (3 * Math.PI) / 2;
// Añadir los muros a la escena
scene.add(wallMeta);

// Crear la geometría de la punta de la flecha (cono)
const arrowHeadGeometry = new THREE.ConeGeometry(3, 5, 16); // Grosor base, altura, subdivisiones
const arrowHeadMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 }); // Rojo para la punta
const arrowHead = new THREE.Mesh(arrowHeadGeometry, arrowHeadMaterial);

// Rotar ambas geometrías para que apunten al eje X
arrowHead.rotation.z = Math.PI / 2; // Apunta horizontalmente en el plano XZ
arrowHead.rotation.y = Math.PI / 2;

// Agrupar ambas geometrías en un objeto
const arrowMarker = new THREE.Group();
arrowMarker.add(arrowHead);

// Posicionar la punta de la flecha en la parte superior del cuerpo
arrowHead.position.y = 2.5; // Mitad de la longitud del cuerpo + altura del cono

// Añadir el marcador a la escena
scene.add(arrowMarker);

// Función para actualizar dinámicamente el tamaño de la punta según la rotación
function updateArrowHeadSize() {
  const rotation = arrowHead.rotation.z; // Usa el ángulo z como base
  const scaleX = 1 + Math.abs(Math.sin(rotation)) * 2; // Cambia entre 1 y 3
  const scaleY = 1 + Math.abs(Math.cos(rotation)) * 2; // Cambia entre 1 y 3
  const scaleZ = 1; // Mantener constante en el eje Z

  // Actualiza la escala de la punta de flecha
  arrowHead.scale.set(scaleX, scaleY, scaleZ);
}

// Actualizar la posición y orientación de la flecha en cada cuadro
function updateOverheadCamera() {
  overheadCamera.position.x = camera.position.x;
  overheadCamera.position.z = camera.position.z;
  overheadCamera.lookAt(camera.position.x, 0, camera.position.z);

  // Actualiza la posición de la flecha para que coincida con la cámara principal
  arrowMarker.position.set(
    camera.position.x,
    camera.position.y,
    camera.position.z
  );

  // Calcula y actualiza la orientación de la flecha
  const arrowDirection = new THREE.Vector3();
  camera.getWorldDirection(arrowDirection);
  arrowMarker.lookAt(camera.position.clone().add(arrowDirection));

  // Actualiza el tamaño dinámicamente
  updateArrowHeadSize();
}

// Asumimos que tienes una cámara `camera` y una escena `scene` en Three.js ya configurada
// Ejemplo: const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);

const raycaster = new THREE.Raycaster();
const collisionDistance = 5; // Distancia mínima para detectar una colisión, ajusta según necesites

function moveForward() {
  if (!controlsEnabled) return;
  if (document.getElementById("startForm").style.display !== "none") return;
  // Obtén la dirección hacia adelante de la cámara
  const direction = new THREE.Vector3();
  camera.getWorldDirection(direction);

  // Configura el raycaster desde la posición de la cámara hacia adelante
  raycaster.set(camera.position, direction);

  // Detecta intersecciones con los muros
  const intersects = raycaster.intersectObjects(scene.children, true); // 'true' para buscar en todos los hijos

  // Define la posición de la meta
  const goalPosition = new THREE.Vector3(50, 1.7, -45);

  // Calcula la distancia a la meta
  const distanceToGoal = camera.position.distanceTo(goalPosition);

  // Verifica si la cámara ha llegado a la meta

  // Cuando se llega a la meta
  if (distanceToGoal < 5) {
    clearInterval(timerInterval);
    showGoalForm();
  }
  // Si hay colisión con un muro y está a menos de la distancia permitida
  // Cuando ocurre una colisión
  else if (
    intersects.length > 0 &&
    intersects[0].distance < collisionDistance
  ) {
    showCollisionForm();
  }
  // Si no hay colisión y no ha llegado a la meta, permite el movimiento
  else {
    camera.position.add(direction.multiplyScalar(5)); // Ajusta la velocidad si es necesario
  }
}

function rotateLeft() {
  if (!controlsEnabled) return;
  if (document.getElementById("startForm").style.display !== "none") return;
  camera.rotation.y += Math.PI / 2; // Ajusta el valor para controlar la velocidad de rotación
}

function rotateRight() {
  if (!controlsEnabled) return;
  if (document.getElementById("startForm").style.display !== "none") return;
  camera.rotation.y -= Math.PI / 2;
}

// Eventos de botones
document.getElementById("forwardButton").addEventListener("click", moveForward);
document.getElementById("leftButton").addEventListener("click", rotateLeft);
document.getElementById("rightButton").addEventListener("click", rotateRight);

const overheadCamera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
overheadCamera.position.set(0, 50, 0); // Coloca la cámara por encima del laberinto
overheadCamera.lookAt(0, 0, 0); // Mira hacia el centro del laberinto

const miniRenderer = new THREE.WebGLRenderer();
miniRenderer.setSize(100, 100); // Tamaño del recuadro
miniRenderer.domElement.style.position = "absolute";
miniRenderer.domElement.style.top = "10px";
miniRenderer.domElement.style.left = "10px";

// Agregamos borde y sombra
miniRenderer.domElement.style.border = "2px solid #000"; // Borde de 2px negro
miniRenderer.domElement.style.boxShadow = "0px 4px 8px rgba(0, 0, 0, 0.5)"; // Sombra

// Añadimos el elemento al documento
document.body.appendChild(miniRenderer.domElement);

// Variables globales
let timerInterval;
let timeLeft = 60; // 1 minuto en segundos

// Función para iniciar el juego
function startGame() {
  // Oculta el formulario de inicio
  document.getElementById("startForm").style.display = "none";

  // Inicia el temporizador
  startTimer();

  // Otras lógicas de inicio del juego
  // Aquí podrías añadir lógica para configurar o reiniciar el laberinto
}

function startTimer() {
  const timerDisplay = document.getElementById("timer");

  timerInterval = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      showTimeUpForm(); // Esta función debe estar definida también
    } else {
      let minutes = Math.floor(timeLeft / 60);
      let seconds = timeLeft % 60;
      timerDisplay.textContent = `${minutes}:${
        seconds < 10 ? "0" : ""
      }${seconds}`;
      timeLeft--;
    }
  }, 1000);
  controlsEnabled = true;
}

// Función para reiniciar el laberinto y el temporizador
function resetMaze() {
  controlsEnabled = true;
  hideGoalForm();
  hideCollisionForm();
  hideTimeUpForm();
  clearInterval(timerInterval); // Detiene el temporizador actual
  timeLeft = 60; // Reinicia el tiempo a 1 minuto
  document.getElementById("timer").textContent = "1:00"; // Reinicia la visualización del temporizador

  document.getElementById("startForm").style.display = "block"; // Muestra el formulario de inicio

  overheadCamera.position.set(0, 50, 0);
  camera.position.set(-45, 1.7, 45);
  camera.lookAt(45, 1.7, 45);
}

// Eventos para el botón de inicio y de reinicio
document.getElementById("startButton").addEventListener("click", startGame);
document.getElementById("resetButton").addEventListener("click", resetMaze);
document.getElementById("finishButton").addEventListener("click", () => {
  // Oculta el formulario de finalización y muestra el formulario inicial
  document.getElementById("goalForm").style.display = "none";
  document.getElementById("startForm").style.display = "block";
  document.getElementById("timer").style.display = "block";
  overheadCamera.position.set(0, 50, 0);
  camera.position.set(-45, 1.7, 45);
  camera.lookAt(45, 1.7, 45);

  // Reinicia el temporizador y el tiempo
  clearInterval(timerInterval);
  timeLeft = 60; // Resetea a 1 minuto
  document.getElementById("timer").textContent = "1:00";
});

document.getElementById("timeButton").addEventListener("click", resetMaze);
document.getElementById("acceptButton").addEventListener("click", () => {
  // Oculta el formulario de finalización y muestra el formulario inicial
  document.getElementById("endForm").style.display = "none";
  document.getElementById("startForm").style.display = "block";
  document.getElementById("timer").style.display = "block";
  overheadCamera.position.set(0, 70, 0);
  camera.position.set(-45, 1.7, 45);
  camera.lookAt(45, 1.7, 45);

  // Reinicia el temporizador y el tiempo
  clearInterval(timerInterval);
  timeLeft = 60; // Resetea a 1 minuto
  document.getElementById("timer").textContent = "1:00";
});

function showGoalForm() {
  clearInterval(timer);
  document.getElementById("goalForm").style.display = "block";
  controlsEnabled = false;

  document.getElementById("tiempo").value =
    document.getElementById("timer").textContent;
}

function hideGoalForm() {
  document.getElementById("goalForm").style.display = "none";
  controlsEnabled = true;
}

function showCollisionForm() {
  document.getElementById("collisionForm").style.display = "block";
  controlsEnabled = false;
}

function hideCollisionForm() {
  document.getElementById("collisionForm").style.display = "none";
  controlsEnabled = true;
}

function showTimeUpForm() {
  document.getElementById("timeUpForm").style.display = "block";
  controlsEnabled = false;
}

function hideTimeUpForm() {
  document.getElementById("timeUpForm").style.display = "none";
  controlsEnabled = true;
}
document.addEventListener("keydown", (event) => {
  if (!controlsEnabled) return;

  switch (event.code) {
    case "ArrowUp":
      moveForward();
      break;
    case "ArrowLeft":
      rotateLeft();
      break;
    case "ArrowRight":
      rotateRight();
      break;
  }
});

// Función de animación
function animate() {
  requestAnimationFrame(animate);

  // Renderizar la escena principal
  renderer.render(scene, camera);

  // Renderizar la vista superior
  updateOverheadCamera();
  miniRenderer.render(scene, overheadCamera);
}
animate();

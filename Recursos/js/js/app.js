const renderer = new THREE.WebGLRenderer({ antialias: true }); // <--- Define 'renderer' globalmente
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById("container").appendChild(renderer.domElement); // <--- ERROR: "container" no existe

window.addEventListener("resize", () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight; // <--- ERROR: 'camera' no existe globalmente
    camera.updateProjectionMatrix();
});
// Variables globales
let sceneSolidos, cameraSolidos, rendererSolidos, controls;
let solidoMesh = null;
let rotationAxis = "y";
let isAutoRotate = true;

// -------------------------
// Evaluar expresiones matemáticas
// -------------------------
function evaluarExpresion(expr) {
    try {
        return Function("return " + expr)();
    } catch {
        mostrarError("Error en la expresión: " + expr);
        return null;
    }
}

// -------------------------
// INICIALIZAR ESCENA
// -------------------------
function initSolidosScene() {
    const container = document.getElementById("solidos-container");
    const width = container.clientWidth;
    const height = container.clientHeight;

    sceneSolidos = new THREE.Scene();
    sceneSolidos.background = new THREE.Color(0xf0f0f0);

    cameraSolidos = new THREE.PerspectiveCamera(50, width/height, 0.1, 2000);
    cameraSolidos.position.set(12, 12, 12);

    rendererSolidos = new THREE.WebGLRenderer({ antialias:true });
    rendererSolidos.setSize(width, height);
    container.appendChild(rendererSolidos.domElement);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(20, 20, 20);
    sceneSolidos.add(light);

    sceneSolidos.add(new THREE.AxesHelper(5));
    sceneSolidos.add(new THREE.GridHelper(20, 20));

    controls = new THREE.OrbitControls(cameraSolidos, rendererSolidos.domElement);
    controls.enableDamping = true;

    window.addEventListener("resize", onWindowResize);

    animateSolidos();
}

// -------------------------
// GENERAR SÓLIDO
// -------------------------
function generarSolido() {
    ocultarError();

    const funcStr = document.getElementById("funcion-input").value;

    let minX = evaluarExpresion(document.getElementById("min-x").value);
    let maxX = evaluarExpresion(document.getElementById("max-x").value);

    if (minX === null || maxX === null) return;

    if (minX >= maxX) {
        mostrarError("minX debe ser menor que maxX");
        return;
    }

    const segments = parseInt(document.getElementById("segments").value);

    if (solidoMesh) {
        sceneSolidos.remove(solidoMesh);
        solidoMesh.geometry.dispose();
        solidoMesh.material.dispose();
    }

    const points = [];
    const step = (maxX - minX) / segments;

    for (let i = 0; i <= segments; i++) {
        const x = minX + i * step;
        let y = evaluarFuncion(funcStr, x);

        y
    };
}
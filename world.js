import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

// ─────────────────────────
// CREATE OUR WORLD
// ─────────────────────────

const container = document.getElementById("world");

const scene = new THREE.Scene();

const camera = new THREE.OrthographicCamera(
    -15, 15, 10, -10, 0.1, 100
);

camera.position.set(0, 9, 20);
camera.lookAt(0, 4, 0);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.setSize(
    container.clientWidth,
    container.clientHeight
);

renderer.shadowMap.enabled = true;

renderer.shadowMap.type = THREE.PCFSoftShadowMap;

container.appendChild(renderer.domElement);

// ─────────────────────────
// SOFT SUNLIGHT
// ─────────────────────────

const ambientLight = new THREE.HemisphereLight(
    0xfff9e8,
    0xbad59a,
    2
);

scene.add(ambientLight);

const sunlight = new THREE.DirectionalLight(
    0xffedd0,
    2.2
);

sunlight.position.set(-8, 15, 8);
sunlight.castShadow = true;

sunlight.shadow.mapSize.set(2048, 2048);

sunlight.shadow.camera.left = -25;
sunlight.shadow.camera.right = 25;
sunlight.shadow.camera.top = 25;
sunlight.shadow.camera.bottom = -25;

sunlight.shadow.bias = -0.0005;

scene.add(sunlight);

// ─────────────────────────
// HELPER FUNCTIONS
// ─────────────────────────

function material(color) {
    return new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.9
    });
}

function sphere(parent, x, y, z, radius, color) {

    const object = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 24, 18),
        material(color)
    );

    object.position.set(x, y, z);
    object.castShadow = true;
    object.receiveShadow = true;

    parent.add(object);

    return object;
}

function box(parent, x, y, z, w, h, d, color) {

    const object = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        material(color)
    );

    object.position.set(x, y, z);
    object.castShadow = true;
    object.receiveShadow = true;

    parent.add(object);

    return object;
}

// ─────────────────────────
// GREEN GRASS
// ─────────────────────────

const ground = new THREE.Mesh(
    new THREE.BoxGeometry(100, 1, 34),
    material(0xa9d885)
);

ground.position.set(0, -0.5, 6);
ground.receiveShadow = true;

scene.add(ground);

// ─────────────────────────
// ROLLING HILLS
// ─────────────────────────

function createHill(x, z, size, color) {

    const hill = sphere(
        scene, x, -1.5, z, size, color
    );

    hill.scale.set(1.6, 0.42, 1);

    return hill;
}

createHill(-13, -10, 10, 0x96cb84);
createHill(12, -11, 11, 0x8dc77b);
createHill(-3, -14, 9, 0xb7de92);
createHill(23, -10, 10, 0x98ce83);



// ─────────────────────────
// FLUFFY TREES
// ─────────────────────────

const trees = [];

function createTree(x, z, size = 1) {

    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.19, 0.28, 1.5, 12
        ),
        material(0x966342)
    );

    trunk.position.y = 0.75;
    trunk.castShadow = true;

    tree.add(trunk);

    sphere(tree, 0, 2, 0, 1, 0x65b974);

    sphere(
        tree, -0.55, 1.7, 0.1,
        0.75, 0x78c87c
    );

    sphere(
        tree, 0.55, 1.7, 0.1,
        0.75, 0x62b56c
    );

    sphere(
        tree, 0, 2.55, 0,
        0.68, 0x8bd383
    );

    tree.position.set(x, 0, z);

    tree.scale.setScalar(size);

    tree.userData.phase = Math.random() * 6;

    scene.add(tree);

    trees.push(tree);
}

createTree(-13, 1, 1.3);
createTree(-10, -2, 0.9);
createTree(-7, -3, 0.75);

createTree(13, 1, 1.4);
createTree(10, -2, 0.9);
createTree(7, -3, 0.8);

createTree(-16, 3, 1.5);
createTree(16, 3, 1.5);


// ─────────────────────────
// MINIATURE HOUSES
// ─────────────────────────

function createHouse(x, z, size, roofColor) {

    const house = new THREE.Group();

    // Sandstone walls

    box(
        house, 0, 0.8, 0,
        2.4, 1.6, 1.9,
        0xffdfae
    );

    // Terracotta roof

    box(
        house, 0, 1.67, 0,
        2.65, 0.22, 2.1,
        roofColor
    );

    // Wooden door

    box(
        house, 0, 0.52, 0.96,
        0.55, 1.04, 0.08,
        0x965c3d
    );

    // Windows

    box(
        house, -0.75, 0.92, 0.96,
        0.4, 0.45, 0.08,
        0x79b4c8
    );

    box(
        house, 0.75, 0.92, 0.96,
        0.4, 0.45, 0.08,
        0x79b4c8
    );

    // Door handle

    sphere(
        house, 0.15, 0.5, 1.03,
        0.055, 0xffcc68
    );

    // Small upper room

    box(
        house, -0.4, 2.1, -0.2,
        1.3, 0.8, 1.2,
        0xffe8bf
    );

    box(
        house, -0.4, 2.55, -0.2,
        1.5, 0.15, 1.4,
        roofColor
    );

    house.position.set(x, 0, z);

    house.scale.setScalar(size);

    house.rotation.y = x < 0 ? 0.25 : -0.25;

    scene.add(house);
}

createHouse(-9, -1, 1, 0xd98b64);
createHouse(-5.8, -2.5, 0.8, 0xe8a276);

createHouse(8, -1, 1.1, 0xd98b64);
createHouse(11, -3, 0.8, 0xe8a276);


// ─────────────────────────
// LITTLE FLOWERS
// ─────────────────────────

const flowerColors = [
    0xffa9b9,
    0xfff6e2,
    0xffdc68,
    0xc9a7ec
];

function createFlower(x, z) {

    const flower = new THREE.Group();

    const color = flowerColors[
        Math.floor(Math.random() * flowerColors.length)
    ];

    box(
        flower, 0, 0.12, 0,
        0.025, 0.24, 0.025,
        0x579452
    );

    for (let i = 0; i < 5; i++) {

        const angle = i * Math.PI * 2 / 5;

        sphere(
            flower,
            Math.cos(angle) * 0.065,
            0.26 + Math.sin(angle) * 0.065,
            0,
            0.055,
            color
        );
    }

    sphere(
        flower, 0, 0.26, 0.04,
        0.055, 0xffbd43
    );

    flower.position.set(x, 0, z);

    const size = 0.7 + Math.random() * 0.7;

    flower.scale.setScalar(size);

    scene.add(flower);
}

for (let i = 0; i < 45; i++) {

    const x = Math.random() * 34 - 17;

    const z = Math.random() * 7;

    createFlower(x, z);
}


// ─────────────────────────
// FLUFFY LITTLE SHEEP
// ─────────────────────────

const sheepList = [];

function createSheep(x, z, size) {

    const sheep = new THREE.Group();

    // Wool

    const body = sphere(
        sheep, 0, 0.55, 0,
        0.48, 0xfff9ed
    );

    body.scale.set(1.35, 1, 1);

    sphere(
        sheep, -0.3, 0.72, 0,
        0.32, 0xffffff
    );

    sphere(
        sheep, 0.12, 0.78, 0,
        0.33, 0xfffdf6
    );

    // Head

    sphere(
        sheep, 0.53, 0.65, 0.17,
        0.3, 0x78594e
    );

    // Wool on head

    sphere(
        sheep, 0.49, 0.88, 0.17,
        0.22, 0xfff9ed
    );

    // Eyes

    sphere(
        sheep, 0.45, 0.68, 0.45,
        0.035, 0x30251f
    );

    sphere(
        sheep, 0.65, 0.68, 0.43,
        0.035, 0x30251f
    );

    // Ears

    sphere(
        sheep, 0.3, 0.75, 0.27,
        0.105, 0x78594e
    );

    sphere(
        sheep, 0.77, 0.75, 0.16,
        0.105, 0x78594e
    );

    // Legs

    for (const legX of [-0.3, 0.3]) {

        for (const legZ of [-0.2, 0.2]) {

            box(
                sheep,
                legX, 0.18, legZ,
                0.12, 0.36, 0.12,
                0x78594e
            );
        }
    }

    // Tail

    sphere(
        sheep, -0.63, 0.6, 0,
        0.16, 0xffffff
    );

    sheep.position.set(x, 0, z);

    sheep.scale.setScalar(size);

    sheep.userData = {
        startX: x,
        phase: Math.random() * 6,
        jumpTime: -10,
        size: size
    };

    scene.add(sheep);

    sheepList.push(sheep);
}

createSheep(-8, 3, 1.15);
createSheep(-5, 4.5, 0.8);
createSheep(7, 3.5, 1);
createSheep(10, 5, 0.8);


// ─────────────────────────
// CLICKABLE SHEEP
// ─────────────────────────

const raycaster = new THREE.Raycaster();

const mouse = new THREE.Vector2();

const clock = new THREE.Clock();

function findSheep(event) {

    const rect = renderer.domElement
        .getBoundingClientRect();

    mouse.x =
        ((event.clientX - rect.left) / rect.width)
        * 2 - 1;

    mouse.y =
        -((event.clientY - rect.top) / rect.height)
        * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    const hits = raycaster.intersectObjects(
        sheepList, true
    );

    if (hits.length > 0) {

        let object = hits[0].object;

        while (object && !sheepList.includes(object)) {
            object = object.parent;
        }

        return object;
    }

    return null;
}

renderer.domElement.addEventListener(
    "pointermove",
    (event) => {

        const sheep = findSheep(event);

        renderer.domElement.style.cursor =
            sheep ? "pointer" : "default";
    }
);

renderer.domElement.addEventListener(
    "click",
    (event) => {

        const sheep = findSheep(event);

        if (sheep) {

            sheep.userData.jumpTime =
                clock.getElapsedTime();
        }
    }
);


// ─────────────────────────
// ANIMATE THE WORLD
// ─────────────────────────

function animate() {

    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    // Trees gently sway

    trees.forEach((tree) => {

        tree.rotation.z = Math.sin(
            time * 1.2 + tree.userData.phase
        ) * 0.025;

    });

    // Sheep wander around

    sheepList.forEach((sheep) => {

        const data = sheep.userData;

        sheep.position.x =
            data.startX +
            Math.sin(time * 0.35 + data.phase) * 0.9;

        const direction = Math.cos(
            time * 0.35 + data.phase
        );

        sheep.scale.x =
            direction > 0 ? data.size : -data.size;

        // Little walking bounce

        sheep.position.y =
            Math.abs(
                Math.sin(time * 3 + data.phase)
            ) * 0.04;

        // Jump when clicked

        const jump = time - data.jumpTime;

        if (jump >= 0 && jump < 0.6) {

            sheep.position.y +=
                Math.sin(jump / 0.6 * Math.PI) * 0.8;
        }
    });

    renderer.render(scene, camera);
}


// ─────────────────────────
// RESPONSIVE CAMERA
// ─────────────────────────

function resize() {

    const width = container.clientWidth;
    const height = container.clientHeight;

    const aspect = width / height;

    const viewHeight = 17;

    camera.left = -viewHeight * aspect / 2;
    camera.right = viewHeight * aspect / 2;

    camera.top = viewHeight / 2;
    camera.bottom = -viewHeight / 2;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
}

window.addEventListener("resize", resize);

resize();

animate();
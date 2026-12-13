import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

// ─────────────────────────
// CHARACTER BUILDING TOOLS
// ─────────────────────────

function ball(parent, x, y, z, sx, sy, sz, color) {

    const geometry = new THREE.SphereGeometry(
        1, 28, 20
    );

    const material = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.85
    });

    const mesh = new THREE.Mesh(
        geometry,
        material
    );

    mesh.position.set(x, y, z);

    mesh.scale.set(sx, sy, sz);

    mesh.castShadow = true;
    mesh.receiveShadow = true;

    parent.add(mesh);

    return mesh;
}


// ─────────────────────────
// CREATE JESUS
// ─────────────────────────

export function createJesus() {

    const character = new THREE.Group();

    const body = new THREE.Group();

    character.add(body);

    const head = new THREE.Group();

    head.position.y = 1.92;

    body.add(head);


    // ─────────────────────────
    // COLOR PALETTE
    // ─────────────────────────

    const skin = 0xc98e61;
    const hair = 0x40291f;
    const hairLight = 0x513426;
    const robe = 0xfff1d5;
    const sash = 0xb65343;
    const sandals = 0x805334;
    const blush = 0xd9826e;
    const eyeColor = 0x30221d;


    // ─────────────────────────
    // SANDALS
    // ─────────────────────────

    for (const side of [-1, 1]) {

        ball(
            body,
            side * 0.19,
            0.105,
            0.09,
            0.18, 0.105, 0.27,
            sandals
        );

        ball(
            body,
            side * 0.19,
            0.16,
            0.1,
            0.15, 0.09, 0.21,
            skin
        );

        ball(
            body,
            side * 0.19,
            0.21,
            0.15,
            0.155, 0.045, 0.09,
            sandals
        );
    }


    // ─────────────────────────
    // CREAM ROBE
    // ─────────────────────────

    const robeGeometry = new THREE.CylinderGeometry(
        0.32,
        0.48,
        1.04,
        32
    );

    const robeMaterial = new THREE.MeshStandardMaterial({
        color: robe,
        roughness: 0.9
    });

    const robeMesh = new THREE.Mesh(
        robeGeometry,
        robeMaterial
    );

    robeMesh.position.y = 0.72;

    robeMesh.castShadow = true;
    robeMesh.receiveShadow = true;

    body.add(robeMesh);

    // Rounded shoulders

    ball(
        body,
        0, 1.18, 0,
        0.43, 0.24, 0.34,
        robe
    );

    // Bottom hem

    ball(
        body,
        0, 0.23, 0,
        0.48, 0.075, 0.48,
        0xf2dfba
    );


    // ─────────────────────────
    // ARMS AND HANDS
    // ─────────────────────────

    for (const side of [-1, 1]) {

        const sleeve = ball(
            body,
            side * 0.41,
            0.99,
            0,
            0.18, 0.33, 0.19,
            robe
        );

        sleeve.rotation.z = side * 0.32;

        ball(
            body,
            side * 0.51,
            0.7,
            0.045,
            0.125, 0.145, 0.125,
            skin
        );
    }


    // ─────────────────────────
    // RED SASH
    // ─────────────────────────

    const sashShape = new THREE.CatmullRomCurve3([

        new THREE.Vector3(-0.31, 1.31, 0.19),
        new THREE.Vector3(-0.18, 1.13, 0.33),
        new THREE.Vector3(0.02, 0.94, 0.4),
        new THREE.Vector3(0.20, 0.75, 0.37),
        new THREE.Vector3(0.31, 0.55, 0.32),
        new THREE.Vector3(0.34, 0.30, 0.34)

    ]);

    const sashGeometry = new THREE.TubeGeometry(
        sashShape,
        32,
        0.09,
        12,
        false
    );

    const sashMesh = new THREE.Mesh(
        sashGeometry,
        new THREE.MeshStandardMaterial({
            color: sash,
            roughness: 0.9
        })
    );

    sashMesh.castShadow = true;

    body.add(sashMesh);


    // ─────────────────────────
    // NECK
    // ─────────────────────────

    ball(
        body,
        0, 1.35, 0,
        0.19, 0.2, 0.19,
        skin
    );


    // ─────────────────────────
    // BACK OF HAIR
    // ─────────────────────────

    ball(
        head,
        0, 0.03, -0.17,
        0.78, 0.82, 0.66,
        hair
    );

    for (const side of [-1, 1]) {

        ball(
            head,
            side * 0.57,
            -0.26,
            -0.12,
            0.23, 0.49, 0.33,
            hair
        );
    }


    // ─────────────────────────
    // FACE
    // ─────────────────────────

    ball(
        head,
        0, 0, 0.05,
        0.69, 0.72, 0.63,
        skin
    );


    // ─────────────────────────
    // EARS
    // ─────────────────────────

    for (const side of [-1, 1]) {

        ball(
            head,
            side * 0.65,
            -0.06,
            0.08,
            0.13, 0.17, 0.13,
            skin
        );

        ball(
            head,
            side * 0.68,
            -0.06,
            0.16,
            0.067, 0.095, 0.055,
            blush
        );
    }


    // ─────────────────────────
    // CURLY HAIR
    // ─────────────────────────

    const curls = [

        [-0.58, 0.30, 0.22, 0.23],
        [-0.48, 0.49, 0.25, 0.24],
        [-0.28, 0.61, 0.28, 0.23],
        [-0.05, 0.66, 0.27, 0.23],
        [0.18, 0.62, 0.28, 0.25],
        [0.40, 0.52, 0.25, 0.25],
        [0.58, 0.32, 0.22, 0.23],

        [-0.66, 0.10, 0.08, 0.18],
        [0.66, 0.10, 0.08, 0.18],

        [-0.57, -0.45, -0.04, 0.23],
        [0.57, -0.45, -0.04, 0.23],

        [-0.47, -0.61, -0.08, 0.19],
        [0.47, -0.61, -0.08, 0.19]

    ];

    curls.forEach((curl, index) => {

        const [x, y, z, size] = curl;

        ball(
            head,
            x, y, z,
            size, size, size,
            index % 3 === 0 ? hairLight : hair
        );
    });


    // ─────────────────────────
    // EYES
    // ─────────────────────────

    const eyes = [];

    for (const side of [-1, 1]) {

        const eyeGroup = new THREE.Group();

        eyeGroup.position.set(
            side * 0.245,
            0.025,
            0.638
        );

        head.add(eyeGroup);

        // Black oval eyes

        ball(
            eyeGroup,
            0, 0, 0,
            0.064, 0.105, 0.035,
            eyeColor
        );

        // White eye highlights

        ball(
            eyeGroup,
            -0.014,
            0.034,
            0.031,
            0.019, 0.023, 0.012,
            0xffffff
        );

        eyes.push(eyeGroup);


        // Eyebrows

        const eyebrow = ball(
            head,
            side * 0.245,
            0.195,
            0.615,
            0.105, 0.027, 0.025,
            hair
        );

        eyebrow.rotation.z = side * -0.08;


        // Blushing cheeks

        ball(
            head,
            side * 0.36,
            -0.105,
            0.576,
            0.095, 0.043, 0.021,
            blush
        );
    }


    // ─────────────────────────
    // LITTLE NOSE
    // ─────────────────────────

    ball(
        head,
        0, -0.08, 0.675,
        0.055, 0.045, 0.05,
        0xbb7952
    );


    // ─────────────────────────
    // ROUNDED BEARD
    // ─────────────────────────

    ball(
        head,
        0, -0.42, 0.36,
        0.46, 0.285, 0.245,
        hair
    );

    for (const side of [-1, 1]) {

        const sideBeard = ball(
            head,
            side * 0.42,
            -0.295,
            0.39,
            0.145, 0.255, 0.115,
            hair
        );

        sideBeard.rotation.z = side * -0.4;
    }

    // Skin around smile

    ball(
        head,
        0, -0.235, 0.613,
        0.21, 0.117, 0.054,
        skin
    );


    // ─────────────────────────
    // GENTLE SMILE
    // ─────────────────────────

    const smileCurve = new THREE.QuadraticBezierCurve3(

        new THREE.Vector3(-0.095, -0.21, 0.667),

        new THREE.Vector3(0, -0.30, 0.68),

        new THREE.Vector3(0.095, -0.21, 0.667)

    );

    const smile = new THREE.Mesh(

        new THREE.TubeGeometry(
            smileCurve,
            20,
            0.013,
            8,
            false
        ),

        new THREE.MeshStandardMaterial({
            color: 0x633a2b
        })
    );

    head.add(smile);


    // ─────────────────────────
    // CHARACTER ANIMATIONS
    // ─────────────────────────

    character.userData.update = function(time) {

        // Gentle breathing

        body.scale.y =
            1 + Math.sin(time * 2) * 0.009;

        // Small head movement

        head.rotation.z =
            Math.sin(time * 1.1) * 0.025;

        head.rotation.y =
            Math.sin(time * 0.8) * 0.065;

        // Blink every few seconds

        const blink = time % 3.7;

        let eyeHeight = 1;

        if (blink < 0.16) {

            eyeHeight = Math.max(
                0.06,
                Math.abs(blink - 0.08) / 0.08
            );
        }

        eyes.forEach((eye) => {

            eye.scale.y = eyeHeight;

        });
    };

    return character;
}
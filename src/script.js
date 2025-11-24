import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
import { FontLoader } from 'three/examples/jsm/Addons.js'
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { depth } from 'three/tsl';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'
import { Line2 } from 'three/examples/jsm/lines/Line2.js'
import { GLTFLoader } from 'three/examples/jsm/Addons.js';




/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')


// Scene
const scene = new THREE.Scene()

// Textures
const textureLoader = new THREE.TextureLoader()

// WordsTexture
const matcapTexture = textureLoader.load('./matcaps/3.png')
matcapTexture.colorSpace = THREE.SRGBColorSpace

// Rotor Textures

const rotorColorTexture = textureLoader.load('./textures/rotor/Aluminum_Hexagon_baseColor.png')
const rotorDiffuseTexture = textureLoader.load('./textures/rotor/Aluminum_Hexagon_diffuse.png')
const rotorMetallicTexture = textureLoader.load('./textures/rotor/Aluminum_Hexagon_metallic.png')
const rotorNormalTexture = textureLoader.load('./textures/rotor/Aluminum_Hexagon_normal.png')
const rotorRoughnessTexture = textureLoader.load('./textures/rotor/Aluminum_Hexagon_roughness.png')

rotorDiffuseTexture.repeat.set(6,6)
rotorDiffuseTexture.wrapS = THREE.RepeatWrapping
rotorDiffuseTexture.wrapT = THREE.RepeatWrapping

rotorColorTexture.repeat.set(6,6)
rotorColorTexture.wrapS = THREE.RepeatWrapping
rotorColorTexture.wrapT = THREE.RepeatWrapping

rotorMetallicTexture.repeat.set(6,6)
rotorMetallicTexture.wrapS = THREE.RepeatWrapping
rotorMetallicTexture.wrapT = THREE.RepeatWrapping

rotorRoughnessTexture.repeat.set(6,6)
rotorRoughnessTexture.wrapS = THREE.RepeatWrapping
rotorRoughnessTexture.wrapT = THREE.RepeatWrapping

rotorNormalTexture.repeat.set(6,6)
rotorNormalTexture.wrapS = THREE.RepeatWrapping
rotorNormalTexture.wrapT = THREE.RepeatWrapping

// Cannon Textures

const cannonTextureColor = textureLoader.load('./textures/cannon/blue_metal_plate_diff_1k.jpg')
const cannonTextureARM = textureLoader.load('./textures/cannon/blue_metal_plate_arm_1k.jpg')
const cannonTextureNorm = textureLoader.load('./textures/cannon/blue_metal_plate_nor_gl_1k.jpg')


rotorColorTexture.colorSpace = THREE.SRGBColorSpace
cannonTextureColor.colorSpace = THREE.SRGBColorSpace

// Board Textures

const boardColorTexture = textureLoader.load('./textures/board/wood_table_diff_1k.jpg')
const boardARMTexture = textureLoader.load('./textures/board/wood_table_arm_1k.jpg')
const boardNormTexture = textureLoader.load('./textures/board/wood_table_nor_gl_1k.jpg')
const boardDispTexture = textureLoader.load('./textures/board/wood_table_disp_1k.jpg')

boardColorTexture.colorSpace = THREE.SRGBColorSpace

// Tubes Textures
const tubeColorTexture = textureLoader.load('./textures/tubes/Metal_Hammered_005_basecolor.png')
const tubeAoTexture = textureLoader.load('./textures/tubes/Metal_Hammered_005_ambientOcclusion.png')
const tubeNormTexture = textureLoader.load('./textures/tubes/Metal_Hammered_005_normal.png')
const tubeMetallicTexture = textureLoader.load('./textures/tubes/Metal_Hammered_005_metallic.png')
const tubeRoughnessTexture = textureLoader.load('./textures/tubes/Metal_Hammered_005_roughness.png')
const tubeHeightTexture = textureLoader.load('./textures/tubes/Metal_Hammered_005_height.png')

tubeColorTexture.repeat.set(10,10)
tubeColorTexture.wrapS = THREE.RepeatWrapping
tubeColorTexture.wrapT = THREE.RepeatWrapping

rotorColorTexture.repeat.set(6,6)
rotorColorTexture.wrapS = THREE.RepeatWrapping
rotorColorTexture.wrapT = THREE.RepeatWrapping

rotorMetallicTexture.repeat.set(6,6)
rotorMetallicTexture.wrapS = THREE.RepeatWrapping
rotorMetallicTexture.wrapT = THREE.RepeatWrapping

rotorRoughnessTexture.repeat.set(6,6)
rotorRoughnessTexture.wrapS = THREE.RepeatWrapping
rotorRoughnessTexture.wrapT = THREE.RepeatWrapping

rotorNormalTexture.repeat.set(6,6)
rotorNormalTexture.wrapS = THREE.RepeatWrapping
rotorNormalTexture.wrapT = THREE.RepeatWrapping


tubeColorTexture.colorSpace = THREE.SRGBColorSpace

/**
 * Test cube
 */
const cannon = new THREE.Group()

// Rotor

const rotorGeometry = new THREE.TorusGeometry(1.5, 0.5, 100, 100)
const rotorMaterial = new THREE.MeshStandardMaterial({
    // color: '#6a8ca8',
    map: rotorColorTexture,
    aoMap: rotorDiffuseTexture,
    metalnessMap: rotorMetallicTexture,
    roughnessMap: rotorRoughnessTexture,
    normalMap: rotorNormalTexture,
    metalness: 0.5,
    roughness: 0.5,
})
const rotor = new THREE.Mesh(rotorGeometry, rotorMaterial)



// Weapon

const points = [];
for ( let i = 0; i < 10; i ++ ) {
	points.push( new THREE.Vector2( Math.sin( i * 0.2 ) * 10 + 5, ( i - 5 ) * 2 ) );
}
const weaponGeometry = new THREE.LatheGeometry( points );
const weaponMaterial = new THREE.MeshStandardMaterial({
    color: '#6a8ca8',
    map: cannonTextureColor,
    aoMap: cannonTextureARM,
    metalnessMap: cannonTextureARM,
    roughnessMap: cannonTextureARM,
    normalMap: cannonTextureNorm,

});
const weapon = new THREE.Mesh( weaponGeometry, weaponMaterial );




weapon.scale.set(0.04, 0.06, 0.03)



// rotate weapon
weapon.rotateX(-1.55)
weapon.position.y = 1.5
weapon.position.z = 0.6


// Assembling rotator
cannon.add( weapon );
cannon.add(rotor)
scene.add(cannon)

// Positioning cannon
cannon.position.y = 2
cannon.rotateX(1.6)
cannon.position.z = -6

// Stranger Board
const strangerBoard = new THREE.Group()




// Board

const boardGeometry = new THREE.PlaneGeometry(6.5,3.9 ,100,100)
const boardMaterial = new THREE.MeshStandardMaterial({
    map: boardColorTexture,
    aoMap: boardARMTexture,
    roughnessMap: boardARMTexture,
    metalnessMap: boardARMTexture,
    normalMap: boardNormTexture,
    displacementMap: boardDispTexture,
    displacementScale: 0.1,
    metalness: 1
})
const board = new THREE.Mesh(boardGeometry, boardMaterial)

// Text


const fontLoader = new FontLoader()
fontLoader.load('./fonts/Stranger_things_Regular.json',
    (font) => {
        const firstGeometry = new TextGeometry(
            'A B C D E F G H',
            {
                font: font,
                size: 0.5,
                depth: 0.4,
            }
        )

        const secondGeometry = new TextGeometry(
            'I J K L M N O P  Q',
            {
                font: font,
                size: 0.5,
                depth: 0.4,
            }
        )

        const thirdGeometry = new TextGeometry(
            'R S T U V W X Y Z',
            {
                font: font,
                size: 0.5,
                depth: 0.3,
            }
        )
        const textMaterial = new THREE.MeshMatcapMaterial({matcap: matcapTexture})
        const firstRow = new THREE.Mesh(firstGeometry, textMaterial)
        const secondRow = new THREE.Mesh(secondGeometry, textMaterial)
        const thirdRow = new THREE.Mesh(thirdGeometry, textMaterial)

        // Positioning text
        firstRow.position.y = 1.2
        firstGeometry.center()
        secondGeometry.center()
        thirdGeometry.center()
        secondRow.position.y = firstRow.position.y -1.2
        thirdRow.position.y = secondRow.position.y  -1.2
        strangerBoard.add(firstRow, secondRow, thirdRow)
    }
)

strangerBoard.add(board)

// positioning strangerBoard
strangerBoard.position.y = cannon.position.y - 3
strangerBoard.position.z = -10

scene.add(strangerBoard)

// LINES

// Lamp Positions
const lamp1 = new THREE.Vector3(-1.5, 1.7 , 0.1)
const lamp2 = new THREE.Vector3(-0.8, 1.7 , 0.1)
const lamp3 = new THREE.Vector3(-0.1, 1.7 , 0.1)
const lamp4 = new THREE.Vector3(0.6, 1.7 , 0.1)
const lamp5 = new THREE.Vector3(1.3, 1.7 , 0.1)
const lamp6 = new THREE.Vector3(2, 1.7 , 0.1)

// FIRST SET OF LINE
const firstLinePoints = [
    new THREE.Vector3(-3.4, 0, 0.1),
    new THREE.Vector3(-2.5, 1.3 , 0.1),
    new THREE.Vector3(-2, 1.8, 0.1),
    lamp1,
    new THREE.Vector3(-1.3, 1.8 , 0.1),
    lamp2,
    new THREE.Vector3(-0.6, 1.8 , 0.1),
    lamp3,
    new THREE.Vector3(0.1, 1.8, 0.1),
    lamp4,
    new THREE.Vector3(0.8, 1.8 , 0.1),
    lamp5,
    new THREE.Vector3(1.5, 1.8 , 0.1),
    lamp6,
    new THREE.Vector3(2.5, 1.8 , 0.1),
    new THREE.Vector3(3.4, 0 , 0.1),
]
const firstCurve = new THREE.CatmullRomCurve3(firstLinePoints, false, 'centripetal', 0.1)
const firstCurvePoints = firstCurve.getPoints(100)

// Converts for Line Geometry
const firstPositions = []
firstCurvePoints.forEach(p => firstPositions.push(p.x, p.y, p.z))
const firstLineGeometry = new LineGeometry()
firstLineGeometry.setPositions(firstPositions)


const lineMaterial = new LineMaterial({
    color: 'black',
    linewidth: 2, 
    transparent: true,
    dashed: false,
})

// second Row of Lamp
const lamp7 = new THREE.Vector3(-1.5, 0.7 , 0.1)
const lamp8 = new THREE.Vector3(-0.8, 0.7 , 0.1)
const lamp9 = new THREE.Vector3(-0.1, 0.7 , 0.1)
const lamp10 = new THREE.Vector3(0.6, 0.7 , 0.1)
const lamp11 = new THREE.Vector3(1.3, 0.7 , 0.1)
const lamp12 = new THREE.Vector3(2, 0.7 , 0.1)

// SECOND SET OF LINE
const secondLinePoints = [
    new THREE.Vector3(-3.4, 0, 0.1),
    new THREE.Vector3(-2.5, 0.7 , 0.1),
    new THREE.Vector3(-2, 0.8, 0.1),
    lamp7,
    new THREE.Vector3(-1.3, 0.8 , 0.1),
    lamp8,
    new THREE.Vector3(-0.6, 0.8 , 0.1),
    lamp9,
    new THREE.Vector3(0.1, 0.8, 0.1),
    lamp10,
    new THREE.Vector3(0.8, 0.8 , 0.1),
    lamp11,
    new THREE.Vector3(1.5, 0.8 , 0.1),
    lamp12,
    new THREE.Vector3(2.5, 0.8 , 0.1),
    new THREE.Vector3(3.4, 0 , 0.1),
]
const secondCurve = new THREE.CatmullRomCurve3(secondLinePoints, false, 'centripetal', 0.1)
const secondCurvePoints = secondCurve.getPoints(100)
const secondPositions = []
secondCurvePoints.forEach(p => secondPositions.push(p.x, p.y, p.z))
const secondLineGeometry = new LineGeometry()
secondLineGeometry.setPositions(secondPositions)

// Third Row of Lamp
const lamp13 = new THREE.Vector3(-2, -0.6, 0.1)
const lamp14 = new THREE.Vector3(-1.3, -0.6 , 0.1)
const lamp15 = new THREE.Vector3(-0.6, -0.6 , 0.1)
const lamp16 = new THREE.Vector3(0.1, -0.6, 0.1)
const lamp17 = new THREE.Vector3(0.8, -0.6 , 0.1)
const lamp18 = new THREE.Vector3(1.5, -0.6 , 0.1)
const lamp19 = new THREE.Vector3(2.5, -0.6 , 0.1)

// THIRD SET OF LINE
const thirdLinePoints = [
    new THREE.Vector3(-3.4, 0, 0.1),
    new THREE.Vector3(-2.5, -0.5 , 0.1),
    lamp13,
    new THREE.Vector3(-1.5, -0.5 , 0.1),
    lamp14,
    new THREE.Vector3(-0.8, -0.5 , 0.1),
    lamp15,
    new THREE.Vector3(-0.1, -0.5 , 0.1),
    lamp16,
    new THREE.Vector3(0.6, -0.5 , 0.1),
    lamp17,
    new THREE.Vector3(1.3, -0.5 , 0.1),
    lamp18,
    new THREE.Vector3(2, -0.5 , 0.1),
    lamp19,
    new THREE.Vector3(3.4, 0 , 0.1),
]
const thirdCurve = new THREE.CatmullRomCurve3(thirdLinePoints, false, 'centripetal', 0.1)
const thirdCurvePoints = thirdCurve.getPoints(100)
const thirdPositions = []
thirdCurvePoints.forEach(p => thirdPositions.push(p.x, p.y, p.z))
const thirdLineGeometry = new LineGeometry()
thirdLineGeometry.setPositions(thirdPositions)

const line1 = new Line2(firstLineGeometry, lineMaterial)
const line2 = new Line2(secondLineGeometry, lineMaterial)
const line3 = new Line2(thirdLineGeometry, lineMaterial)



strangerBoard.add(line1, line2, line3)

// LAMPS
const lampPositions = [lamp1,lamp2,lamp3,lamp4,lamp5,lamp6,lamp7,lamp8,lamp9,lamp10,lamp11,lamp12,lamp13,lamp14,lamp15,lamp16,lamp17,lamp18,lamp19]
const lamps = []

const lampGeometry = new THREE.SphereGeometry(0.1)
const lampMaterial = new THREE.MeshPhysicalMaterial({
    ior: 1.5,
    thickness: 2,
    transmission: 0.7,
    metalness: 0.5,
    color: "#ffffff",           // corpo chiaro
    emissiveIntensity: 1.0,
    roughness: 0,
    metalness: 1
})

for(let i=0; i<lampPositions.length;i++){ 
    lamps.push(new THREE.Mesh(lampGeometry, lampMaterial.clone()))
}

const lampColors = [0xFFE53B, 0x5CFF72, 0x3DA5FF, 0xFF4A4A]

for(let i=0; i<lamps.length; i++){

    strangerBoard.add(lamps[i])
    lamps[i].position.copy(lampPositions[i])

}

for(let i=0; i<lamps.length; i++){
    let colorIndex = i % lampColors.length
    lamps[i].material.emissive = new THREE.Color(lampColors[colorIndex])
}




// Tubes

class CustomSinCurve extends THREE.Curve {
	getPoint( t, optionalTarget = new THREE.Vector3() ) {
		const tx = t * 3;
		const ty = Math.sin( 1 * Math.PI * t  );
		const tz = 0;
		return optionalTarget.set( tx, ty, tz );
	}
}
const path = new CustomSinCurve( 30 );
const tubeGeometry = new THREE.TubeGeometry( path, 20, 0.4, 8, false );
const tubeMaterial = new THREE.MeshStandardMaterial( {
    map: tubeColorTexture,
    aoMap: tubeAoTexture,
    roughnessMap: tubeRoughnessTexture,
    metalnessMap: tubeMetallicTexture,
    normalMap: tubeNormTexture,
    metalness: 1,
    roughness: 0.9
} );
const tube1Mesh = new THREE.Mesh( tubeGeometry, tubeMaterial );
const tube2Mesh = new THREE.Mesh( tubeGeometry, tubeMaterial)
strangerBoard.add( tube1Mesh , tube2Mesh );
tube1Mesh.rotateZ(5.4)
tube2Mesh.rotateY(3.35)
tube2Mesh.rotateZ(-0.8)

tube1Mesh.position.x = 3.17
tube2Mesh.position.x = -3.2



/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(35, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 6
scene.add(camera)

// // Controls
const controls = new OrbitControls(camera, canvas)
controls.enabled = false


/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))


// Lights
const keyLight = new THREE.DirectionalLight(0x89a1ff, 0.5);
keyLight.position.set(5, 10, 5);
scene.add(keyLight);

const ambientLight= new THREE.AmbientLight(0xffffff, 0.2)
scene.add(ambientLight)

const ufoLight = new THREE.SpotLight(0x4aa3ff, 1.2, 10, Math.PI * 0.3, 0.5 );
ufoLight.position.set(0, 4, 0);
ufoLight.target.position.set(0, 0, 0);
scene.add(ufoLight);
scene.add(ufoLight.target);

const hemi = new THREE.HemisphereLight(0x2244ff, 0x000000, 0.4);
scene.add(hemi);

const rim = new THREE.DirectionalLight(0xff0040, 0.4);
rim.position.set(-5, 2, -10);
scene.add(rim);

const leftAcc = new THREE.PointLight(0xffffff, 4);
leftAcc.position.set(-4.5, -2, -9); // vicino al tubo sinistro
scene.add(leftAcc);

const rightAcc = new THREE.PointLight(0xffffff, 4);
rightAcc.position.set(4.5, -1.7, -9.5);
scene.add(rightAcc);

// Particles
const particleTexture = textureLoader.load('./textures/particles/1.png')

// Geometry
const particlesCount = 500

const positions = new Float32Array(particlesCount * 3) // Multiply by 3 because each position is composed of 3 values (x, y, z)

for(let i = 0; i < particlesCount * 3; i++) // Multiply by 3 for same reason
{
    positions[i*3] = (Math.random() - 0.5) * 30
    positions[i*3 + 1] = (Math.random() - 0.5) * 10
    positions[i*3 + 2] = (Math.random() - 0.5) * 10
}

const particlesGeometry = new THREE.BufferGeometry()

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3)) // Create the Three.js BufferAttribute and specify that each information is composed of 3 values

// Material
const particlesMaterial = new THREE.PointsMaterial({
    map: particleTexture,
    transparent: true,
    size: 0.06,
    sizeAttenuation: true,
    alphaTest: 0.001,
    blending: THREE.AdditiveBlending,
})

const particles = new THREE.Points(particlesGeometry, particlesMaterial)
strangerBoard.add(particles)

const loader = new GLTFLoader()

let logoHat = null

loader.load('./logo/luffy_hat.glb', (gltf) => {
    logoHat = gltf.scene
    logoHat.scale.set(0.5, 0.5, 0.5)
    logoHat.position.set(0,3,-5)
    logoHat.rotateX(0.5)
    scene.add(logoHat)
});


/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    cannon.rotation.z = elapsedTime * 0.05

    particles.rotation.y = elapsedTime * 0.01

    // Update controls
    // controls.update()

    // Update hat
    if(logoHat){
        logoHat.rotation.y = elapsedTime * 0.5
    }
    

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

//Canvas
const canvas = document.querySelector('canvas.webgl')

//Scene
const scene = new THREE.Scene()

//Objects
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xA6ECE0 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

//Sizes
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight
}

//Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3
scene.add(camera)

//Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

//Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

//Handle window resize
window.addEventListener('resize', () =>
{
  //Update sizes
  sizes.width = window.innerWidth
  sizes.height = window.innerHeight

  //Update camera
  camera.aspect = sizes.width / sizes.height
  camera.updateProjectionMatrix()

  //Update renderer
  renderer.setSize(sizes.width, sizes.height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

//Handle fullscreen on double click
window.addEventListener('dblclick', () =>
{
  const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement

  if (!fullscreenElement)
  {
    if (canvas.requestFullscreen)
      canvas.requestFullscreen()
    else if (canvas.webkitRequestFullscreen)
      canvas.webkitRequestFullscreen()
  }
  else
  {
    if (document.exitFullscreen)
      document.exitFullscreen()
    else if (document.webkitExitFullscreen)
      document.webkitExitFullscreen()
  }
})

//Animation
const clock = new THREE.Clock()

const tick = () =>
{
  const elapsedTime = clock.getElapsedTime()

  //Animate cube rotation
  mesh.rotation.y = 0.3 * elapsedTime
  mesh.rotation.x = 0.2 * elapsedTime

  //Update controls
  controls.update()

  //Render scene
  renderer.render(scene, camera)

  //Next frame
  window.requestAnimationFrame(tick)
}

tick()
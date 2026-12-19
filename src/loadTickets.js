
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader'
import gsap from 'gsap'
import { Power2 } from 'gsap/src/all'
import {  Power4 } from 'gsap/all'


export const loadTickets = (canvas) => {

    const sizes = { width: window.innerWidth, height: window.innerHeight }

    let scene, camera, renderer, ticketsGroup, ambientLight, directionLight, directionLight2, pointLight, pointLight2, handleResize, tickets = []

    function init() {
        scene = new THREE.Scene()

        camera = new THREE.PerspectiveCamera(85, sizes.width / sizes.height, 0.1, 100)
        camera.rotation.set(-0.08, 0.0251327412287183, -0.358141562509236)
        camera.position.set(-0.3, 1.4, 10)
        scene.add(camera)

        renderer = new THREE.WebGLRenderer({ alpha: true, canvas: canvas, antialias: true, })
        renderer.useLegacyLights = true // lights were tuned for pre-r155 units
        renderer.shadowMap.enabled = true
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.setSize(sizes.width, sizes.height)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))


        ticketsGroup = new THREE.Group()
        ticketsGroup.rotation.set(0.955044166691297, 2.1865484868985, -0.207345115136926)
        ticketsGroup.position.set(0, 2.18752202305694, 0)
        scene.add(ticketsGroup)

        handleResize = window.addEventListener('resize', () => {
            sizes.width = window.innerWidth
            sizes.height = window.innerHeight
            camera.aspect = sizes.width / sizes.height
            camera.updateProjectionMatrix()
            renderer.setSize(sizes.width, sizes.height)
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        })

        loadTickets()
        lights()
        animate()
    }

    function loadTickets() {
        const loader = new GLTFLoader()
        const draco = new DRACOLoader()
        draco.setDecoderConfig({ type: 'js' })
        draco.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/')
        loader.setDRACOLoader(draco)

        loader.load('ticket.glb', (glb) => {
            glb.scene.children[0].children[0].material.metalness = 0.4
            glb.scene.children[0].children[0].material.roughness = .7
            glb.scene.children[0].children[0].material.map.colorSpace = THREE.SRGBColorSpace
            createTickets(glb.scene.children[0].children[0].geometry, glb.scene.children[0].children[0].material, 7, 3500)
            createTickets(glb.scene.children[0].children[1].geometry, glb.scene.children[0].children[1].material, 7, 3500)
            setTimeout(() => {
                ticketsGroup.position.set(5, 5, -10)
                gsap.to(ticketsGroup.position, {
                    z: 0,
                    x: 0,
                    y: 2.18752202305694,
                    duration: 1.5,
                    ease: Power4.easeInOut
                })
                gsap.to(directionLight, {
                    intensity: 1,
                    duration: .5,
                })
                gsap.to(directionLight2, {
                    intensity: 1,
                    duration: .5,
                })
                gsap.to(pointLight2, {
                    intensity: 1.5,
                    duration: .5,
                })


                createTickets(glb.scene.children[0].children[0].geometry, glb.scene.children[0].children[0].material, 7)
                createTickets(glb.scene.children[0].children[1].geometry, glb.scene.children[0].children[1].material, 7)

            }, 3500)

        })
    }

    function createTickets(geo, material, no, destruction) {
        for (let i = 0; i < no; i++) {
            const geometry = geo.clone()
            const ticket = new THREE.Mesh(geometry, material)
            if (destruction) {
                ticket.scale.set(1, 1, 1)
                ticket.rotation.y = (-i / 100) * i
                ticket.position.y = (i / 7) * 1.5

                bender(geometry, 'x', i / 30)
                bender(geometry, 'y', i / 30)


                setTimeout(() => {
                    ticketsGroup.remove(ticket)
                    geometry.dispose()
                }, destruction)

            } else {
                ticket.scale.set(1, 0, 0)
                gsap.to(ticket.rotation, {
                    delay: .5,
                    y: (-i / 100) * i,
                    duration: 1,
                    ease: Power4.easeInOut,
                })
                const bending = setInterval(() => {
                    bender(geometry, 'x', i * 0.0050)
                    bender(geometry, 'y', i * 0.002)
                }, 100)

                setTimeout(() => {
                    clearInterval(bending)
                }, 1000)

                gsap.to(ticket.position, {
                    delay: .5,
                    y: (i / 7) * 1.5,
                    duration: 1,
                    ease: Power2.easeInOut
                })
                gsap.to(ticket.scale, {
                    delay: .5,
                    x: 1,
                    y: 1,
                    z: 1,
                    duration: .7,
                    ease: Power4.easeInOut
                })
                tickets.push(ticket)
            }

            ticket.castShadow = true
            ticket.receiveShadow = true
            ticketsGroup.add(ticket)

        }
    }

    function lights() {

        ambientLight = new THREE.AmbientLight(0xffffff, 0)

        directionLight = new THREE.DirectionalLight(0xffffff, 0)
        directionLight.castShadow = true
        directionLight.shadow.bias = -0.0001
        directionLight.shadow.mapSize.width = 2048
        directionLight.shadow.mapSize.height = 2048
        directionLight.rotation.set(0, 0, 0.182212373908208)
        directionLight.position.set(-53.7, 66.6, 94.3)

        directionLight2 = new THREE.DirectionalLight(0xffffff, 0)
        directionLight2.castShadow = true
        directionLight2.shadow.bias = -0.0001
        directionLight2.shadow.mapSize.width = 2048
        directionLight2.shadow.mapSize.height = 2048
        directionLight2.position.set(8.9, 10.9, 3.5)

        pointLight = new THREE.PointLight(0XFFFFFF, 1)
        pointLight.castShadow = true
        pointLight.shadow.bias = -0.0001
        pointLight.shadow.mapSize.width = 2048
        pointLight.shadow.mapSize.height = 2048
        pointLight.position.set(15, 2.32, 2.3)

        pointLight2 = new THREE.PointLight(0XFFFFFF, 0)
        pointLight2.castShadow = true
        pointLight2.shadow.bias = -0.0001
        pointLight2.shadow.mapSize.width = 2048
        pointLight2.shadow.mapSize.height = 2048
        pointLight2.position.set(1.3, 2.7, 2.9)



        scene.add(ambientLight, directionLight, directionLight2, pointLight, pointLight2)

        gsap.to(pointLight.position, {
            x: -8,
            duration: 5,
            ease: Power4.easeOutCirc,
            onComplete: () => {
            }

        })
        gsap.to(pointLight.position, {
            delay: 1,
            y: 20,
            duration: 5,
            ease: Power4.easeInOut,
            onComplete: () => {
                pointLight.intensity = 0
                pointLight.position.set(-2.6, 2.4, 3.1)
            }

        })
    }

    function cleanup() {
        let i = 0

        tickets.forEach((ticket) => {
            gsap.to(directionLight, {
                intensity: 0,
                duration: 1,
            })
            gsap.to(directionLight2, {
                intensity: 0,
                duration: 1,
            })
            gsap.to(ambientLight, {
                intensity: 0,
                duration: 1,
            })
            gsap.to(pointLight2, {
                intensity: 0,
                duration: 1,
            })
            gsap.to(pointLight, {
                delay: .2,
                intensity: 1,
                duration: .5,
            })
            gsap.to(pointLight.position, {
                y: 1.8,
                duration: 2,
                ease: Power4.easeIn
            })
            gsap.to(pointLight.position, {
                x: 4,
                duration: 4,
                ease: Power4.easeInOut,
            })
            gsap.to(pointLight, {
                delay: 3,
                intensity: 0,
                duration: 1,
                onComplete: () => {
                    ticketsGroup.remove(ticket)
                    ticket.geometry.dispose()
                    ticket.material.dispose()
                    scene.remove(ambientLight, directionLight, directionLight2, pointLight, pointLight2)
                    ambientLight.dispose()
                    directionLight.dispose()
                    directionLight2.dispose()
                    pointLight.dispose()
                    pointLight2.dispose()
                    renderer.dispose()
                    window.removeEventListener('resize', handleResize)
                }

            })
        })
    }

    function bender(geometry, axis, angle) {
        let theta = 0
        if (angle !== 0) {
            const v = geometry.attributes.position.array
            for (let i = 0; i < v.length; i += 3) {
                let x = v[i]
                let y = v[i + 1]
                let z = v[i + 2]
                switch (axis) {
                    case "x":
                        theta = z * angle
                        break
                    case "y":
                        theta = x * angle
                        break
                    default: //z
                        theta = x * angle
                        break
                }
                let sinTheta = Math.sin(theta)
                let cosTheta = Math.cos(theta)
                switch (axis) {
                    case "x":
                        v[i] = x
                        v[i + 1] = (y - 1.0 / angle) * cosTheta + 1.0 / angle
                        v[i + 2] = -(y - 1.0 / angle) * sinTheta
                        break
                    case "y":
                        v[i] = -(z - 1.0 / angle) * sinTheta
                        v[i + 1] = y
                        v[i + 2] = (z - 1.0 / angle) * cosTheta + 1.0 / angle
                        break
                    default: //z
                        v[i] = -(y - 1.0 / angle) * sinTheta
                        v[i + 1] = (y - 1.0 / angle) * cosTheta + 1.0 / angle
                        v[i + 2] = z
                        break
                }
            }
            geometry.attributes.position.needsUpdate = true
        }
    }

    function animate() {
        renderer.render(scene, camera)
        window.requestAnimationFrame(animate)
    }

    init()

    return cleanup
}

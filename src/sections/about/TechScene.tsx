import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  Fog,
  MathUtils,
  Shape,
  Vector3,
  type BufferGeometry,
  type Group,
  type MeshPhysicalMaterial,
  type PerspectiveCamera,
  type Sprite,
  type SpriteMaterial,
} from 'three'
import { techColor, techIcons } from '../../content/techIcons'
import { technologies } from '../../content/technologies'
import { shapesFromPath, smoothExtrude } from '../../three/extrude'

const COUNT = technologies.length
const STEP = (Math.PI * 2) / COUNT
const RADIUS = 8.6
/** Cámara muy cerca, por debajo y con gran angular: el arco se abre en abanico. */
const CAMERA_GAP = 7
const TILE = 1.78
const TILE_DEPTH = 0.52

const REST_ICON = new Color('#c5efcb')
const TILE_COLOR = '#13241a'
const { damp } = MathUtils

/** Estado compartido con el HTML; cambia en cada fotograma, sin volver a renderizar React. */
export type RingState = {
  /** Giro actual y velocidad en radianes por segundo. */
  angle: number
  velocity: number
  /** Giro al que ir para dejar un logotipo al frente, o `null`. */
  target: number | null
  /** Logotipo bajo el cursor que aún no se ha elegido, o -1. */
  hovered: number
  dragging: boolean
  paused: boolean
}

type SceneHandlers = {
  onHover: (index: number | null, x: number, y: number) => void
  onSelect: (index: number) => void
}

type ItemProps = SceneHandlers & {
  index: number
  active: boolean
  icon: BufferGeometry
  tile: BufferGeometry
  ringRef: RefObject<RingState>
  labelRef: RefObject<HTMLElement | null>
  glow: CanvasTexture
}

const projected = new Vector3()

function Item({ index, active, icon, tile, ringRef, labelRef, glow, onHover, onSelect }: ItemProps) {
  const group = useRef<Group>(null)
  const body = useRef<Group>(null)
  const iconMaterial = useRef<MeshPhysicalMaterial>(null)
  const halo = useRef<Sprite>(null)
  const chosen = useRef(0)
  const lifted = useRef(0)
  const color = useMemo(() => new Color(techColor(technologies[index].id)), [index])

  useFrame(({ clock, camera, size }, delta) => {
    if (!group.current || !body.current || !iconMaterial.current || !halo.current) return
    const ring = ringRef.current
    const angle = index * STEP + ring.angle
    const k = (chosen.current = damp(chosen.current, active ? 1 : 0, 6, delta))
    // Respuesta inmediata pero discreta mientras se decide si el gesto va en serio.
    const lift = (lifted.current = damp(lifted.current, ring.hovered === index ? 1 : 0, 10, delta))

    group.current.position.set(Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS)
    group.current.rotation.y = angle

    body.current.position.set(0, k * 0.12, lift * 0.16 + k * 0.55)
    body.current.rotation.set(k * -0.05, k * Math.sin(clock.elapsedTime * 1.2) * 0.32, 0)
    body.current.scale.setScalar(1 + k * 0.12)

    iconMaterial.current.color.copy(REST_ICON).lerp(color, k)
    ;(halo.current.material as SpriteMaterial).opacity = k * 0.75
    halo.current.visible = k > 0.01

    if (active && labelRef.current) {
      projected.set(0, -TILE * 0.72, 0.5).applyMatrix4(group.current.matrixWorld).project(camera)
      const half = labelRef.current.offsetWidth / 2 + 12
      const x = MathUtils.clamp(((projected.x + 1) / 2) * size.width, half, size.width - half)
      labelRef.current.style.transform = `translate3d(${x}px, ${((1 - projected.y) / 2) * size.height}px, 0) translateX(-50%)`
    }
  })

  const hover = (event: ThreeEvent<PointerEvent>) => {
    if (event.pointerType !== 'mouse') return
    event.stopPropagation()
    onHover(index, event.nativeEvent.clientX, event.nativeEvent.clientY)
  }

  return (
    <group ref={group}>
      <sprite ref={halo} position={[0, 0, -1.6]} scale={6.6} visible={false}>
        <spriteMaterial map={glow} color={color} transparent opacity={0} depthWrite={false} fog={false} blending={AdditiveBlending} />
      </sprite>
      <group
        ref={body}
        onPointerOver={hover}
        onPointerMove={hover}
        onPointerOut={(event) => {
          if (event.pointerType === 'mouse') onHover(null, 0, 0)
        }}
        onClick={(event) => {
          event.stopPropagation()
          if (event.delta < 8) onSelect(index)
        }}
      >
        {/* La placa maciza da fondo al logotipo: nada se ve a través de sus huecos. */}
        <mesh geometry={tile}>
          {/* Un solo material para cara y canto: la placa no lleva borde. */}
          <meshStandardMaterial color={TILE_COLOR} roughness={0.8} envMapIntensity={0.25} />
        </mesh>
        <mesh geometry={icon} position={[0, 0, TILE_DEPTH / 2]}>
          <meshPhysicalMaterial ref={iconMaterial} color={REST_ICON} roughness={0.3} metalness={0.1} clearcoat={1} clearcoatRoughness={0.14} />
        </mesh>
        {/* El mismo logotipo en la otra cara: al fondo del anillo se lee del derecho. */}
        <mesh geometry={icon} position={[0, 0, -TILE_DEPTH / 2]} rotation={[0, Math.PI, 0]}>
          <meshPhysicalMaterial color={REST_ICON} roughness={0.3} metalness={0.1} clearcoat={1} clearcoatRoughness={0.14} />
        </mesh>
      </group>
    </group>
  )
}

function RingCamera() {
  const get = useThree((state) => state.get)
  const aspect = useThree((state) => state.size.width / state.size.height)

  useEffect(() => {
    const { scene } = get()
    const camera = get().camera as PerspectiveCamera
    // En vertical se aleja un poco para que se vean las placas vecinas.
    const gap = CAMERA_GAP + Math.max(0, 1.2 - aspect) * 4
    camera.position.set(0, -2.9, RADIUS + gap)
    camera.fov = 42
    camera.lookAt(0, -0.25, RADIUS)
    camera.updateProjectionMatrix()
    scene.fog = new Fog('#020402', gap + 1, gap + RADIUS * 3)
  }, [get, aspect])

  return null
}

function useGlow() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 128
    const context = canvas.getContext('2d')!
    const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64)
    gradient.addColorStop(0, 'rgba(255,255,255,0.75)')
    gradient.addColorStop(0.35, 'rgba(255,255,255,0.28)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, 128, 128)
    return new CanvasTexture(canvas)
  }, [])
  useEffect(() => () => texture.dispose(), [texture])
  return texture
}

function tileGeometry() {
  const half = TILE / 2
  const radius = 0.38
  const shape = new Shape()
  shape.moveTo(-half + radius, -half)
  shape.lineTo(half - radius, -half)
  shape.absarc(half - radius, -half + radius, radius, -Math.PI / 2, 0)
  shape.lineTo(half, half - radius)
  shape.absarc(half - radius, half - radius, radius, 0, Math.PI / 2)
  shape.lineTo(-half + radius, half)
  shape.absarc(-half + radius, half - radius, radius, Math.PI / 2, Math.PI)
  shape.lineTo(-half, -half + radius)
  shape.absarc(-half + radius, -half + radius, radius, Math.PI, Math.PI * 1.5)

  const bevel = 0.09
  const tile = smoothExtrude(shape, {
    depth: TILE_DEPTH - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 5,
    curveSegments: 10,
  }).translate(0, 0, bevel - TILE_DEPTH / 2)
  tile.clearGroups()
  return tile
}

function iconGeometry(path: string) {
  // El SVG crece hacia abajo: se gira (en vez de reflejarse) para conservar las normales.
  return smoothExtrude(shapesFromPath(path), {
    depth: 2,
    bevelEnabled: true,
    bevelThickness: 0.35,
    bevelSize: 0.14,
    bevelOffset: -0.14,
    bevelSegments: 3,
    curveSegments: 6,
  })
    .translate(-12, -12, -2)
    .rotateX(Math.PI)
    .scale(0.049, 0.049, 0.049)
}

type RingProps = SceneHandlers & {
  active: number | null
  ringRef: RefObject<RingState>
  labelRef: RefObject<HTMLElement | null>
  autoSpeed: number
}

function Ring({ active, ringRef, labelRef, autoSpeed, ...handlers }: RingProps) {
  const glow = useGlow()
  const tile = useMemo(() => tileGeometry(), [])
  const icons = useMemo(() => technologies.map(({ id }) => iconGeometry(techIcons[id].path)), [])
  useEffect(
    () => () => {
      tile.dispose()
      for (const icon of icons) icon.dispose()
    },
    [tile, icons],
  )

  useFrame((_, rawDelta) => {
    const state = ringRef.current
    const delta = Math.min(rawDelta, 0.05)
    if (state.dragging) return
    if (state.target !== null) {
      state.angle = damp(state.angle, state.target, 4, delta)
      state.velocity = 0
      return
    }
    // Se detiene bajo el cursor; la inercia del arrastre se funde con el giro automático.
    const held = state.hovered >= 0 || active !== null
    state.velocity = damp(state.velocity, state.paused || held ? 0 : autoSpeed, held ? 9 : 2.2, delta)
    state.angle += state.velocity * delta
  })

  return technologies.map(({ id }, index) => (
    <Item
      key={id}
      index={index}
      active={active === index}
      icon={icons[index]}
      tile={tile}
      ringRef={ringRef}
      labelRef={labelRef}
      glow={glow}
      {...handlers}
    />
  ))
}

type TechSceneProps = RingProps & { visible: boolean; onLost: () => void }

export default function TechScene({ visible, onLost, ...props }: TechSceneProps) {
  return (
    <Canvas
      flat
      aria-hidden="true"
      frameloop={visible ? 'always' : 'never'}
      dpr={[1, 1.75]}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })}
      style={{ touchAction: 'pan-y' }}
    >
      <RingCamera />
      <ambientLight intensity={0.5} />
      <directionalLight position={[-5, 6, 16]} intensity={2.2} color="#f1fff2" />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={4} position={[0, 5, 3]} scale={[12, 1.5, 1]} />
        <Lightformer intensity={3} position={[0, -5, 3]} scale={[12, 1, 1]} color="#dfffe4" />
        <Lightformer intensity={2} position={[-6, 0, 2]} scale={[1.5, 7, 1]} color="#c5efcb" />
        <Lightformer intensity={1.4} position={[6, 0, 2]} scale={[1.5, 7, 1]} color="#ffc48a" />
      </Environment>
      <Ring {...props} />
    </Canvas>
  )
}

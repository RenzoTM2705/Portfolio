import { ExtrudeGeometry, type BufferGeometry, type ExtrudeGeometryOptions, type Shape } from 'three'
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'

const loader = new SVGLoader()

/** Convierte el atributo `d` de un trazado SVG en formas de Three.js. */
export function shapesFromPath(d: string): Shape[] {
  return loader
    .parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`)
    .paths.flatMap((path) => path.toShapes())
}

/** Extrusión con las curvas y biseles suavizados. */
export function smoothExtrude(shapes: Shape | Shape[], options: ExtrudeGeometryOptions): BufferGeometry {
  const geometry = new ExtrudeGeometry(shapes, options)
  const smooth = toCreasedNormals(geometry, 0.7)
  smooth.groups = geometry.groups
  // Las tapas (grupo 0) son planas: si heredan la curva del bisel, el brillo se deforma.
  const normals = smooth.getAttribute('normal')
  for (const { start, count, materialIndex } of geometry.groups) {
    if (materialIndex !== 0) continue
    for (let i = start; i < start + count; i += 1) {
      normals.setXYZ(i, 0, 0, Math.sign(normals.getZ(i)) || 1)
    }
  }
  if (smooth !== geometry) geometry.dispose()
  return smooth
}

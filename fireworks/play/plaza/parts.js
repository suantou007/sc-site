import * as THREE from 'three'

// Stamp the small ornaments into one indexed, vertex-coloured mesh per moving part.
// Nothing in these meshes depends on a canvas, a texture download or an extra light.
export class Parts {
  constructor() {
    this.positions = []
    this.normals = []
    this.colors = []
    this.indices = []
  }

  add(geometry, colour, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    const start = this.positions.length / 3
    const c = new THREE.Color(colour)
    geometry.scale(sx, sy, sz)
    if (rx) geometry.rotateX(rx)
    if (ry) geometry.rotateY(ry)
    if (rz) geometry.rotateZ(rz)
    geometry.translate(x, y, z)
    this.positions.push(...geometry.attributes.position.array)
    this.normals.push(...geometry.attributes.normal.array)
    for (let i = 0; i < geometry.attributes.position.count; i++) this.colors.push(c.r, c.g, c.b)
    if (geometry.index) for (const i of geometry.index.array) this.indices.push(start + i)
    else for (let i=0;i<geometry.attributes.position.count;i++) this.indices.push(start + i)
    geometry.dispose()
    return this
  }

  orb(c, x, y, z, w, h = w, d = w, roll = 0, n = 10) {
    return this.add(new THREE.SphereGeometry(1, n, Math.max(5, Math.round(n * .66))), c, x, y, z, w, h, d, 0, 0, roll)
  }

  box(c, x, y, z, w, h, d, roll = 0, yaw = 0, pitch = 0) {
    return this.add(new THREE.BoxGeometry(), c, x, y, z, w, h, d, pitch, yaw, roll)
  }

  tube(c, x, y, z, r, h, top = r, n = 12) {
    return this.add(new THREE.CylinderGeometry(top, r, h, n), c, x, y, z)
  }

  band(c, x, y, z, radius, thick, vertical = false, n = 14) {
    return this.add(new THREE.TorusGeometry(radius, thick, 5, n), c, x, y, z, 1, 1, 1, vertical ? 0 : Math.PI / 2)
  }

  append(parts, x, y, z) {
    const start = this.positions.length / 3
    const p = parts.positions
    for (let i = 0; i < p.length; i += 3) this.positions.push(p[i] + x, p[i + 1] + y, p[i + 2] + z)
    this.normals.push(...parts.normals)
    this.colors.push(...parts.colors)
    for (let i = 0; i < parts.indices.length; i++) this.indices.push(start + parts.indices[i])
  }

  bake(group, name) {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3))
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3))
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3))
    geometry.setIndex(this.indices)
    const mesh = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({
      vertexColors: true, emissive: 0x160906, emissiveIntensity: .6
    }))
    mesh.name = name
    group.add(mesh)
    return mesh
  }
}

export const gold = 0xffc153, honey = 0xffed9a, red = 0xea2438, ruby = 0x961436
export const mint = 0x51ebda, ink = 0x202551, cream = 0xffeedb
export const palette = [red, gold, mint, 0x929cff, 0xff83d0, 0xff8243]
export const TAU = Math.PI * 2

export function branch(parent, name, x = 0, y = 0, z = 0) {
  const node = new THREE.Group()
  node.name = name
  node.position.set(x, y, z)
  if (parent) parent.add(node)
  return node
}

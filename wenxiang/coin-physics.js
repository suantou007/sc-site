(function(root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./vendor/cannon-es.js"));
  else root.CoinPhysics = factory(root.CANNON);
})(globalThis, function(C) {
  "use strict";
  const STEP = 1 / 120;
  const FLOOR = -0.13;
  const REST_Y = FLOOR + 0.102;
  const positions = [[-2.08, REST_Y, 0.25], [0, REST_Y, -0.18], [2.08, REST_Y, 0.22]];

  class Toss {
    constructor({ random = Math.random, poses, onImpact = () => {} } = {}) {
      if (!C) throw new Error("Physics engine is unavailable");
      this.random = random;
      this.onImpact = onImpact;
      this.time = 0;
      this.stableFor = 0;
      this.done = false;
      this.failed = false;
      this.impacts = [];
      this.world = new C.World({ gravity: new C.Vec3(0, -18, 0), allowSleep: true });
      this.world.solver.iterations = 18;
      this.world.solver.tolerance = 1e-7;
      const bronze = new C.Material("bronze");
      const stone = new C.Material("stone");
      this.world.addContactMaterial(new C.ContactMaterial(bronze, stone, {
        friction: 0.48, restitution: 0.26, contactEquationStiffness: 1e8, contactEquationRelaxation: 4
      }));
      this.world.addContactMaterial(new C.ContactMaterial(bronze, bronze, { friction: 0.32, restitution: 0.3 }));
      this.ground = new C.Body({ mass: 0, material: stone, shape: new C.Plane() });
      this.ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
      this.ground.position.y = FLOOR;
      this.world.addBody(this.ground);
      this.bodies = positions.map((position, index) => {
        // A convex disc is a stable collision proxy; the rendered coin retains its square hole.
        const body = new C.Body({ mass: 0.024, material: bronze, shape: new C.Cylinder(0.88, 0.88, 0.204, 32),
          linearDamping: 0.035, angularDamping: 0.055, allowSleep: true, sleepSpeedLimit: 0.12, sleepTimeLimit: 0.35 });
        const axialInertia = 0.5 * body.mass * 0.88 ** 2;
        const radialInertia = body.mass * (3 * 0.88 ** 2 + 0.204 ** 2) / 12;
        body.inertia.set(radialInertia, axialInertia, radialInertia);
        body.invInertia.set(1 / radialInertia, 1 / axialInertia, 1 / radialInertia);
        body.updateInertiaWorld(true);
        const start = poses?.[index];
        body.position.set(...(start?.position || position));
        if (start?.quaternion) body.quaternion.set(...start.quaternion);
        else body.quaternion.setFromEuler(0, index * 0.42 - 0.38, 0);
        body.launch = { start: body.position.clone(), delay: 0.36 + index * 0.018, released: false, lastImpact: -1 };
        body.addEventListener("collide", event => {
          const speed = Math.abs(event.contact.getImpactVelocityAlongNormal());
          if (speed < 0.38 || this.time - body.launch.lastImpact < 0.065) return;
          body.launch.lastImpact = this.time;
          const offset = event.contact.bi === body ? event.contact.ri : event.contact.rj;
          const impact = { index, speed, time: this.time, ground: event.body === this.ground,
            point: { x: body.position.x + offset.x, y: body.position.y + offset.y, z: body.position.z + offset.z } };
          this.impacts.push(impact);
          this.onImpact(impact);
        });
        return body;
      });
    }

    step() {
      if (this.done || this.failed) return;
      this.time += STEP;
      this.bodies.forEach((body, index) => {
        if (!body.launch.released) {
          const t = Math.min(1, this.time / body.launch.delay);
          const gather = t * t * (3 - 2 * t);
          body.position.x = body.launch.start.x + (positions[index][0] - body.launch.start.x) * gather;
          body.position.z = body.launch.start.z + (positions[index][2] - body.launch.start.z) * gather;
          body.position.y = body.launch.start.y + (0.72 - body.launch.start.y) * t * t;
          if (t === 1) {
            body.launch.released = true;
            const liftVelocity = 2 * (0.72 - body.launch.start.y) / body.launch.delay;
            body.velocity.set((this.random() - 0.5) * 0.65 - (index - 1) * 0.08, Math.max(3.5, liftVelocity) + 1.4 + (this.random() - 0.5) * 0.5, (this.random() - 0.5) * 0.55);
            const direction = this.random() < 0.5 ? -1 : 1;
            body.angularVelocity.set(direction * (8 + this.random() * 20), (this.random() - 0.5) * 8, (this.random() - 0.5) * 9);
            this.world.addBody(body);
          }
        }
        // Rolling resistance dissipates edge wobble only after a real table contact.
        const touching = this.world.contacts.some(contact => contact.bi === body || contact.bj === body);
        body.angularDamping = touching ? 0.48 : 0.055;
      });
      this.world.step(STEP);
      const stable = this.bodies.every(body => body.launch.released &&
        body.velocity.lengthSquared() < 0.025 && body.angularVelocity.lengthSquared() < 0.06 &&
        Math.abs(body.quaternion.vmult(new C.Vec3(0, 1, 0)).y) > 0.94 && body.position.y < 0.5);
      this.stableFor = stable ? this.stableFor + STEP : 0;
      if (this.stableFor > 0.28) this.done = true;
      if (this.time > 1.5 && this.bodies.every(body => body.sleepState === C.Body.SLEEPING) && !stable) this.failed = true;
      if (this.time > 9 && !this.done) this.failed = true;
    }

    results() {
      if (!this.done) return null;
      return this.bodies.map(body => body.quaternion.vmult(new C.Vec3(0, 1, 0)).y > 0);
    }

    poses() {
      return this.bodies.map(body => ({ position: body.position.toArray(), quaternion: body.quaternion.toArray() }));
    }
  }
  return { Toss, STEP, FLOOR, REST_Y, positions };
});

import { Parts, branch, gold, red, ruby, honey, cream, mint, ink } from './parts.js'

// Local festival outfit for rooms in which the host could not load a player mesh.
export function festivalChild(variant) {
  const skin = 0xffcca4, hair = 0x341c32, streak = 0x582d3c
  const coat = [red, 0x2779ac, 0x9b43a5][variant % 3] || red
  const root = branch(null, 'FestivalChild')
  const hips = branch(root, 'Hips', 0, .548)
  const spine = branch(hips, 'Spine1')
  const head = branch(spine, 'Head', 0, .53)
  const jacket = new Parts()
    .orb(ink, 0, .019, 0, .212, .145, .176)
    .tube(coat, 0, .236, 0, .243, .45, .18, 18)
    .orb(coat, 0, .417, 0, .211, .093, .196)
    .band(gold, 0, .046, 0, .236, .012)
    .band(ruby, 0, .205, 0, .215, .019)
    .band(cream, 0, .454, 0, .179, .051)
    .box(gold, .014, .327, -.206, .018, .155, .023, -.22)
    .box(ruby, 0, .27, .204, .2, .2, .043, Math.PI / 4)
    .box(gold, 0, .27, .225, .143, .143, .033, Math.PI / 4)
    .band(red, 0, .27, .253, .052, .016, true)
    .box(gold, 0, .139, .235, .015, .153, .018)
    .orb(mint, 0, .085, .253, .029)
  for (let i = 0; i < 3; i++) {
    jacket.orb(honey, .001 + .013 * i, .253 + i * .069, -.215 + i * .007, .037, .014, .019)
  }
  jacket.bake(spine, 'silk')
  const face = new Parts()
    .orb(skin, 0, .223, -.021, .39, .342, .375, 0, 20)
    .orb(hair, 0, .294, .046, .415, .382, .39, 0, 18)
    .orb(streak, -.019, .475, -.23, .159, .121, .148, .32)
    .orb(skin, 0, .154, -.39, .026, .015, .021)
    .orb(0x9f3343, 0, .094, -.364, .046, .028, .025)
    .orb(0xfe818b, 0, .079, -.38, .024, .013, .008)
  const blink = branch(head, 'Lids', 0, .218, -.353)
  const eyes = new Parts()
  for (const s of [-1, 1]) {
    face.orb(skin, s * .388, .152, -.004, .067, .084, .044)
      .orb(0xff8673, s * .222, .127, -.311, .059, .025, .019)
      .orb(hair, s * .354, .262, -.124, .068, .186, .118, s * -.14)
      .orb(hair, s * .174, .436, -.246, .201, .114, .133, s * -.5)
      .orb(hair, s * .313, .569, .065, .155, .153, .158, 0, 12)
      .band(gold, s * .317, .578, .065, .152, .011, true)
      .orb(coat, s * .338, .512, -.095, .077, .07, .048)
      .orb(gold, s * .388, .43, -.149, .031)
      .orb(mint, s * .391, .359, -.163, .018, .051, .023)
      .orb(hair, s * .138, .34, -.348, .064, .017, .019, -s * .08)
    eyes.orb(cream, s * .144, 0, .009, .067, .088, .041)
      .orb(hair, s * .141, .003, -.009, .057, .079, .04)
      .orb(0x985037, s * .141, -.032, -.033, .039, .032, .014)
      .orb(0xfff6e6, s * .141 - .017, .032, -.045, .019)
      .orb(honey, s * .141 + .017, -.033, -.047, .009)
  }
  face.bake(head, 'twin-buns')
  eyes.bake(blink, 'eyes')
  const limbs = []
  for (const s of [-1, 1]) {
    const side = s > 0 ? 'Right' : 'Left'
    const arm = branch(spine, side + 'Arm', s * .205, .397)
    const elbow = branch(arm, side + 'ForeArm', 0, -.214)
    branch(elbow, side + 'Hand', 0, -.202)
    new Parts()
      .orb(coat, 0, -.089, 0, .099, .157, .105)
      .band(gold, 0, -.114, 0, .095, .009)
      .bake(arm, 'puff')
    new Parts()
      .tube(coat, 0, -.059, 0, .102, .205, .084)
      .band(gold, 0, -.093, 0, .101, .009)
      .band(cream, 0, -.144, 0, .087, .027)
      .orb(skin, 0, -.208, 0, .072, .087, .071)
      .orb(skin, 0, -.194, -.057, .038, .049, .043)
      .bake(elbow, 'cuff')
    const thigh = branch(hips, side + 'UpLeg', s * .116)
    const knee = branch(thigh, side + 'Leg', 0, -.235)
    const shoe = branch(knee, side + 'Foot', 0, -.207)
    new Parts().orb(ink, 0, -.111, 0, .099, .177, .116).bake(thigh, 'trouser')
    new Parts().tube(ink, 0, -.07, 0, .079, .225, .094)
      .band(cream, 0, -.126, 0, .079, .018).bake(knee, 'boot')
    new Parts().orb(coat, 0, -.016, -.045, .102, .086, .155)
      .orb(cream, 0, -.072, -.045, .103, .034, .158)
      .orb(gold, 0, .022, -.161, .047, .021, .026).bake(shoe, 'slipper')
    limbs.push({ s, arm, elbow, thigh, knee, shoe })
  }

  function stride(time, phase, weight, dance, bend) {
    blink.scale.y = .08 + .92 * Math.min(1, Math.abs((time + variant * .22) % 3.4 - 2.3) * 12)
    let floor = Infinity
    for (const { s, arm, elbow, thigh, knee, shoe } of limbs) {
      const swing = Math.sin(phase) * s, lift = Math.max(0, s * Math.cos(phase))
      const hop = Math.max(0, Math.sin(time * 6.2) * s) * dance
      arm.rotation.set(-swing * .78 * weight - .04, 0, s * (.27 + .045 * Math.sin(time * 3)))
      elbow.rotation.x = .32 + weight * .62
      const flex = lift * .95 * weight + hop * .61 + bend * .74
      thigh.rotation.x = swing * weight * .85 + flex * .79
      knee.rotation.x = -flex - .04
      const angle = thigh.rotation.x + knee.rotation.x
      shoe.rotation.x = -angle
      // Analytic sole depth keeps at least one foot anchored during every step.
      floor = Math.min(floor, -.235 * Math.cos(thigh.rotation.x) - .207 * Math.cos(angle) - .106)
    }
    hips.position.y = -floor
    spine.rotation.set(-weight * .145, Math.sin(phase) * weight * .112, .018 * Math.sin(time * 1.7))
    head.rotation.y = Math.sin(time * 1.6) * .063
  }
  return { root, stride }
}

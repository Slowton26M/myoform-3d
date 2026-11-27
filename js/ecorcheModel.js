import * as THREE from 'three';

/**
 * Procedural striated muscle fiber + white tendon taper texture
 */
function createMuscleFiberTextures() {
  const width = 512;
  const height = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bctx = bumpCanvas.getContext('2d');

  // Base deep anatomical muscle belly gradient (tendon -> belly -> tendon along Y)
  const baseGrad = ctx.createLinearGradient(0, 0, 0, height);
  baseGrad.addColorStop(0.0, '#E7DEC9');   // Ivory origin tendon
  baseGrad.addColorStop(0.11, '#CFAFA0');  // Myotendinous junction
  baseGrad.addColorStop(0.22, '#A34137');  // Outer muscle belly
  baseGrad.addColorStop(0.50, '#93342B');  // Rich deep myofibril core
  baseGrad.addColorStop(0.78, '#A34137');
  baseGrad.addColorStop(0.89, '#CFAFA0');
  baseGrad.addColorStop(1.0, '#E7DEC9');   // Ivory insertion tendon
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, width, height);

  // Longitudinal muscle fiber striations
  for (let i = 0; i < 240; i++) {
    const x = (i / 240) * width + (Math.sin(i * 13.7) * 1.6);
    const w = 1.1 + (i % 3) * 0.65;
    const isLight = i % 2 === 0;

    ctx.strokeStyle = isLight ? 'rgba(235, 165, 148, 0.20)' : 'rgba(62, 14, 10, 0.24)';
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + Math.sin(i) * 3, height * 0.33, x - Math.sin(i) * 3, height * 0.66, x, height);
    ctx.stroke();

    bctx.strokeStyle = isLight ? 'rgba(235,235,235,0.55)' : 'rgba(40,40,40,0.55)';
    bctx.lineWidth = w * 1.1;
    bctx.beginPath();
    bctx.moveTo(x, 0);
    bctx.lineTo(x, height);
    ctx.stroke();
    bctx.stroke();
  }

  // Subtle fascicle cross-sheath highlights
  const sheenGrad = ctx.createLinearGradient(0, 0, width, 0);
  sheenGrad.addColorStop(0, 'rgba(255,255,255,0.03)');
  sheenGrad.addColorStop(0.5, 'rgba(255,235,225,0.09)');
  sheenGrad.addColorStop(1, 'rgba(255,255,255,0.03)');
  ctx.fillStyle = sheenGrad;
  ctx.fillRect(0, 0, width, height);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;

  return { map, bumpMap };
}

/**
 * Creates a sculpted fusiform (spindle-shaped) anatomical muscle geometry along Y axis from -0.5 to +0.5
 */
function createFusiformGeometry(radialSegs = 18, heightSegs = 20, bellyProfile = 1.0, flattenZ = 0.78) {
  const geo = new THREE.CylinderGeometry(1, 1, 1, radialSegs, heightSegs, false);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // u goes from 0 (bottom, -0.5) to 1 (top, +0.5)
    const u = v.y + 0.5;
    // Anatomical spindle curve: slender tendon ends, full curved belly
    const s = Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
    const tendonFloor = 0.20;
    const radius = tendonFloor + (1 - tendonFloor) * Math.pow(s, 0.78) * bellyProfile;
    // Slight double-head / fascicle contour around circumference
    const angle = Math.atan2(v.z, v.x);
    const groove = 1.0 - 0.06 * Math.cos(angle * 2);

    v.x *= radius * groove;
    v.z *= radius * flattenZ * groove;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

const STATE_COLORS = {
  neutral: new THREE.Color('#B55A4F'),
  selected: new THREE.Color('#D46246'),
  contract: new THREE.Color('#E3291B'),
  stretch: new THREE.Color('#1979BD'),
  stabilize: new THREE.Color('#D68816'),
  mistake: new THREE.Color('#F24C13'),
  fixed: new THREE.Color('#25855A'),
  dimmed: new THREE.Color('#9E8E80')
};

const STATE_EMISSIVE = {
  neutral: new THREE.Color('#140403'),
  selected: new THREE.Color('#421409'),
  contract: new THREE.Color('#660D06'),
  stretch: new THREE.Color('#072E4F'),
  stabilize: new THREE.Color('#422703'),
  mistake: new THREE.Color('#6B1B03'),
  fixed: new THREE.Color('#083822'),
  dimmed: new THREE.Color('#050404')
};

export class EcorcheHumanModel {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.scene.add(this.root);

    // Figure container (moves/rotates for standing vs bench lying vs incline)
    this.figure = new THREE.Group();
    this.root.add(this.figure);

    this.joints = {};
    this.anchors = {};
    this.dynamicMuscles = [];
    this.interactiveMeshes = [];
    this.muscleVisualState = new Map(); // subPartId or groupId -> { state, intensity }
    this.hoveredGroupId = null;
    this.hoveredSubId = null;
    this.clockTime = 0;

    const { map, bumpMap, roughnessMap } = createMuscleFiberTextures();
    this.fiberMap = map;
    this.fiberBump = bumpMap;
    this.fiberRoughness = roughnessMap;

    this.boneMat = new THREE.MeshStandardMaterial({
      color: '#E6DDD0',
      roughness: 0.58,
      metalness: 0.04
    });

    this.cartilageMat = new THREE.MeshStandardMaterial({
      color: '#EFE8DC',
      roughness: 0.44,
      metalness: 0.03
    });

    this.fasciaMat = new THREE.MeshStandardMaterial({
      color: '#DFD4C4',
      roughness: 0.52,
      metalness: 0.05
    });

    this.deepMyoMat = new THREE.MeshStandardMaterial({
      map: this.fiberMap,
      color: '#8D4940',
      roughness: 0.56,
      metalness: 0.04
    });

    this.fusiformGeo = createFusiformGeometry(18, 18, 1.0, 0.78);
    this.broadMuscleGeo = createFusiformGeometry(20, 18, 1.05, 0.45);
    this.cordMuscleGeo = createFusiformGeometry(16, 16, 0.92, 0.88);

    this._buildStudioFloor();
    this._buildSkeletonAndLandmarks();
    this._buildDynamicMuscles();
    this._buildEquipmentProps();
    this._buildErrorIndicator();

    this.resetNeutralPose();
  }

  _buildStudioFloor() {
    // Subtle anatomical studio plinth / measurement ring on beige floor
    const floorGroup = new THREE.Group();
    const discGeo = new THREE.CircleGeometry(1.55, 64);
    const discMat = new THREE.MeshStandardMaterial({
      color: '#E5DAC7',
      roughness: 0.92,
      metalness: 0.0
    });
    const disc = new THREE.Mesh(discGeo, discMat);
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.001;
    disc.receiveShadow = true;
    floorGroup.add(disc);

    const ringGeo = new THREE.RingGeometry(1.12, 1.145, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#C2B095',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.003;
    floorGroup.add(ring);

    const innerRing = new THREE.Mesh(new THREE.RingGeometry(0.68, 0.692, 64), ringMat);
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = 0.003;
    floorGroup.add(innerRing);

    this.scene.add(floorGroup);
  }

  _makeJoint(name, parent, x, y, z) {
    const g = new THREE.Group();
    g.name = name;
    g.position.set(x, y, z);
    parent.add(g);
    this.joints[name] = g;
    return g;
  }

  _makeAnchor(name, parent, x, y, z) {
    const o = new THREE.Object3D();
    o.position.set(x, y, z);
    parent.add(o);
    this.anchors[name] = o;
    return o;
  }

  _buildSkeletonAndLandmarks() {
    // Root Pelvis at standing hip height (y = 0.96m)
    const pelvis = this._makeJoint('pelvis', this.figure, 0, 0.96, 0);

    // Sculpted Pelvis / Iliac Crest bone
    const pelvisBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.115, 0.13, 20), this.boneMat);
    pelvisBowl.scale.set(1.15, 1, 0.72);
    pelvisBowl.position.set(0, 0.0, 0);
    pelvisBowl.castShadow = true;
    pelvis.add(pelvisBowl);

    // Lumbar & Thoracic Spine
    const lumbar = this._makeJoint('lumbar', pelvis, 0, 0.07, -0.01);
    const lumbarCol = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.18, 12), this.boneMat);
    lumbarCol.position.set(0, 0.09, -0.025);
    lumbar.add(lumbarCol);

    // Deep myofascial abdominal trunk + Linea alba white seam
    const coreFascia = new THREE.Mesh(new THREE.CylinderGeometry(0.130, 0.115, 0.24, 22), this.deepMyoMat);
    coreFascia.scale.set(1.04, 1, 0.68);
    coreFascia.position.set(0, 0.11, 0.006);
    lumbar.add(coreFascia);

    const lineaAlba = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.23, 0.014), this.fasciaMat);
    lineaAlba.position.set(0, 0.11, 0.096);
    lumbar.add(lineaAlba);

    // Thoracolumbar Fascia Diamond + Vertebral Spinous Process Ridge (matching medical écorché!)
    const thoracoUpper = new THREE.Mesh(new THREE.ConeGeometry(0.088, 0.19, 4), this.fasciaMat);
    thoracoUpper.scale.set(1.18, 1, 0.22);
    thoracoUpper.rotation.y = Math.PI / 4;
    thoracoUpper.position.set(0, 0.10, -0.090);
    lumbar.add(thoracoUpper);

    const thoracoLower = new THREE.Mesh(new THREE.ConeGeometry(0.088, 0.16, 4), this.fasciaMat);
    thoracoLower.scale.set(1.18, 1, 0.22);
    thoracoLower.rotation.y = Math.PI / 4;
    thoracoLower.rotation.x = Math.PI;
    thoracoLower.position.set(0, -0.04, -0.090);
    lumbar.add(thoracoLower);

    // Rectus Sheath Six-Pack Tendinous Intersections (horizontal white fascia bands on anterior core)
    [0.04, 0.11, 0.18].forEach((ay) => {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.012, 0.016), this.fasciaMat);
      band.position.set(0, ay, 0.108);
      lumbar.add(band);
    });

    const thoracic = this._makeJoint('thoracic', lumbar, 0, 0.19, 0);

    // Vertebral Spinous Process Ridge & Nuchal Ligament (white spine line down the back)
    const spineCord = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.34, 10), this.fasciaMat);
    spineCord.position.set(0, 0.15, -0.112);
    thoracic.add(spineCord);
    for (let v = 0; v < 9; v++) {
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 8), this.cartilageMat);
      knob.scale.set(0.85, 1.15, 0.9);
      knob.position.set(0, 0.01 + v * 0.038, -0.118);
      thoracic.add(knob);
    }

    // Anatomical Ribcage & Deep Intercostal Layer
    const ribCage = new THREE.Mesh(new THREE.SphereGeometry(0.158, 24, 20), this.deepMyoMat);
    ribCage.scale.set(1.04, 1.24, 0.74);
    ribCage.position.set(0, 0.14, 0.004);
    ribCage.castShadow = true;
    thoracic.add(ribCage);

    // Subtle anterior costal cartilage arcs (tucked cleanly inside back contour so ribs never poke through lats!)
    for (let r = 0; r < 4; r++) {
      const ribRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.134 - r * 0.005, 0.007, 8, 24, Math.PI * 0.85),
        this.cartilageMat
      );
      ribRing.rotation.x = Math.PI / 2 + 0.14;
      ribRing.rotation.z = Math.PI * 0.075;
      ribRing.scale.set(1.06, 0.74, 1);
      ribRing.position.set(0, 0.07 + r * 0.038, 0.018);
      thoracic.add(ribRing);
    }

    // Sternum (Breastbone) — visible between left/right pec origins!
    const sternum = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.17, 0.022), this.cartilageMat);
    sternum.position.set(0, 0.165, 0.125);
    sternum.rotation.x = -0.08;
    thoracic.add(sternum);

    // Neck & Detailed Écorché Head (Galea aponeurotica, Frontalis, Masseter, Nuchal ridge)
    const neck = this._makeJoint('neck', thoracic, 0, 0.31, -0.005);
    const neckCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.062, 0.11, 16), this.deepMyoMat);
    neckCyl.position.set(0, 0.05, 0);
    neck.add(neckCyl);

    const nuchalLigament = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.11, 0.016), this.fasciaMat);
    nuchalLigament.position.set(0, 0.05, -0.055);
    neck.add(nuchalLigament);

    const head = this._makeJoint('head', neck, 0, 0.105, 0.005);
    // Cranium with striated temporalis/occipitalis tone + white galea aponeurotica crown
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.104, 24, 22), this.deepMyoMat);
    cranium.scale.set(0.88, 1.08, 1.02);
    cranium.position.set(0, 0.085, -0.008);
    cranium.castShadow = true;
    head.add(cranium);

    const galeaCap = new THREE.Mesh(new THREE.SphereGeometry(0.096, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.42), this.fasciaMat);
    galeaCap.scale.set(0.89, 1.06, 1.03);
    galeaCap.position.set(0, 0.090, -0.008);
    head.add(galeaCap);

    // Jaw / Masseter Facial Block
    const jaw = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.048, 0.095, 14), this.deepMyoMat);
    jaw.scale.set(0.95, 1, 0.95);
    jaw.position.set(0, 0.032, 0.028);
    head.add(jaw);

    // Brow ridge, nose bridge & subtle ears
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.020, 0.032), this.fasciaMat);
    brow.position.set(0, 0.095, 0.082);
    head.add(brow);

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.046, 8), this.cartilageMat);
    nose.rotation.x = Math.PI * 0.42;
    nose.position.set(0, 0.068, 0.103);
    head.add(nose);

    [-1, 1].forEach((es) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), this.cartilageMat);
      ear.scale.set(0.45, 1.25, 0.75);
      ear.position.set(es * 0.092, 0.072, -0.006);
      head.add(ear);
    });

    // Build Left (-1 -> +X is left in anatomical view? Let's use standard: Left side of human = +X, Right side = -X when facing +Z!)
    // Facing +Z: Human's Left side is +X, Human's Right side is -X.
    ['L', 'R'].forEach((side) => {
      const s = side === 'L' ? 1 : -1;

      // Clavicle / Scapular girdle joint (enables shoulder elevation/depression & protraction/retraction!)
      const clavicle = this._makeJoint(`clavicle${side}`, thoracic, s * 0.025, 0.275, 0.02);

      // Visible collarbone mesh
      const clavBone = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.175, 10), this.boneMat);
      clavBone.rotation.z = -s * (Math.PI / 2 - 0.12);
      clavBone.rotation.y = -s * 0.18;
      clavBone.position.set(s * 0.088, 0.008, 0.045);
      clavicle.add(clavBone);

      // Sculpted rounded Scapular Spine & Acromion Tendon Ridge on posterior ribcage
      const scapulaPlate = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 12), this.boneMat);
      scapulaPlate.scale.set(0.88, 1.18, 0.22);
      scapulaPlate.position.set(s * 0.095, -0.058, -0.102);
      scapulaPlate.rotation.z = s * 0.15;
      scapulaPlate.rotation.y = s * 0.18;
      clavicle.add(scapulaPlate);

      const scapSpineRidge = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.012, 0.125, 8), this.fasciaMat);
      scapSpineRidge.rotation.z = -s * (Math.PI / 2 - 0.24);
      scapSpineRidge.position.set(s * 0.11, -0.018, -0.105);
      clavicle.add(scapSpineRidge);

      // Shoulder (Glenohumeral) joint
      const shoulder = this._makeJoint(`shoulder${side}`, clavicle, s * 0.185, -0.005, -0.01);
      const humeralHead = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 14), this.boneMat);
      shoulder.add(humeralHead);

      // Humerus shaft
      const humerus = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.019, 0.29, 12), this.boneMat);
      humerus.position.set(0, -0.145, 0);
      humerus.castShadow = true;
      shoulder.add(humerus);

      // Elbow joint
      const elbow = this._makeJoint(`elbow${side}`, shoulder, 0, -0.295, 0);
      const elbowKnob = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 12), this.boneMat);
      elbow.add(elbowKnob);

      // Forearm radius/ulna
      const ulna = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 0.255, 10), this.boneMat);
      ulna.position.set(0, -0.128, 0);
      ulna.castShadow = true;
      elbow.add(ulna);

      // Wrist & Sculpted Hand + Fingers
      const wrist = this._makeJoint(`wrist${side}`, elbow, 0, -0.26, 0);
      const wristCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.020, 0.020, 12), this.fasciaMat);
      wristCuff.scale.set(1.15, 1, 0.72);
      wrist.add(wristCuff);
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.058, 0.022), this.deepMyoMat);
      hand.position.set(0, -0.032, 0.004);
      wrist.add(hand);
      for (let f = 0; f < 4; f++) {
        const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0038, 0.036, 6), this.cartilageMat);
        finger.position.set((f - 1.5) * 0.010, -0.072, 0.004);
        wrist.add(finger);
      }

      // Grip anchor inside palm for barbells / dumbbells / cables
      this._makeAnchor(`grip${side}`, wrist, 0, -0.052, 0.012);

      // LOWER BODY: Hip -> Knee -> Ankle
      const hip = this._makeJoint(`hip${side}`, pelvis, s * 0.105, -0.03, 0);
      const femurHead = new THREE.Mesh(new THREE.SphereGeometry(0.042, 14, 14), this.boneMat);
      hip.add(femurHead);

      const femur = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.42, 12), this.boneMat);
      femur.position.set(0, -0.21, 0);
      femur.castShadow = true;
      hip.add(femur);

      // Iliotibial (IT) Band white fascia strip along outer thigh
      const itBand = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.36, 0.022), this.fasciaMat);
      itBand.position.set(s * 0.058, -0.21, -0.005);
      hip.add(itBand);

      const knee = this._makeJoint(`knee${side}`, hip, 0, -0.425, 0);
      const patella = new THREE.Mesh(new THREE.SphereGeometry(0.033, 14, 14), this.cartilageMat);
      patella.scale.set(0.95, 1.05, 0.75);
      patella.position.set(0, 0.005, 0.032);
      knee.add(patella);

      const tibia = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.018, 0.41, 12), this.boneMat);
      tibia.position.set(0, -0.205, 0);
      tibia.castShadow = true;
      knee.add(tibia);

      const ankle = this._makeJoint(`ankle${side}`, knee, 0, -0.415, 0);
      const ankleBone = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 12), this.boneMat);
      ankle.add(ankleBone);

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.044, 0.195), this.boneMat);
      foot.position.set(0, -0.028, 0.055);
      foot.castShadow = true;
      ankle.add(foot);

      // Upper & Lower Muscle Origin/Insertion Anchors for side
      // Chest (Pectoralis Major — Clavicular + Sternal heads)
      this._makeAnchor(`pecClavOrig${side}`, clavicle, s * 0.065, 0.005, 0.078);
      this._makeAnchor(`pecSternUpOrig${side}`, thoracic, s * 0.018, 0.215, 0.132);
      this._makeAnchor(`pecSternMidOrig${side}`, thoracic, s * 0.018, 0.145, 0.138);
      this._makeAnchor(`pecSternLowOrig${side}`, thoracic, s * 0.022, 0.085, 0.128);
      this._makeAnchor(`pecHumerusIns${side}`, shoulder, s * 0.012, -0.078, 0.034);

      // Deltoids (Anterior, Lateral, Posterior)
      this._makeAnchor(`deltAntOrig${side}`, clavicle, s * 0.145, 0.012, 0.052);
      this._makeAnchor(`deltLatOrig${side}`, clavicle, s * 0.188, 0.018, 0.0);
      this._makeAnchor(`deltPostOrig${side}`, clavicle, s * 0.145, 0.006, -0.062);
      this._makeAnchor(`deltTuberosity${side}`, shoulder, s * 0.030, -0.125, 0.0);

      // Biceps & Triceps & Forearms
      this._makeAnchor(`bicepOrig${side}`, shoulder, -s * 0.005, 0.01, 0.036);
      this._makeAnchor(`bicepIns${side}`, elbow, 0, -0.048, 0.032);

      this._makeAnchor(`tricepOrig${side}`, shoulder, s * 0.008, -0.015, -0.038);
      this._makeAnchor(`tricepIns${side}`, elbow, 0, 0.012, -0.034);

      this._makeAnchor(`forearmFlexOrig${side}`, elbow, -s * 0.015, -0.01, 0.022);
      this._makeAnchor(`forearmFlexIns${side}`, wrist, 0, 0.02, 0.016);
      this._makeAnchor(`forearmExtOrig${side}`, elbow, s * 0.018, -0.01, -0.018);
      this._makeAnchor(`forearmExtIns${side}`, wrist, 0, 0.02, -0.014);

      // Back: Lats & Traps / Rhomboids
      this._makeAnchor(`latOrigUp${side}`, thoracic, s * 0.02, 0.05, -0.122);
      this._makeAnchor(`latOrigLow${side}`, pelvis, s * 0.045, 0.065, -0.088);
      this._makeAnchor(`latIns${side}`, shoulder, -s * 0.015, -0.075, -0.022);

      this._makeAnchor(`trapUpOrig${side}`, neck, s * 0.015, 0.085, -0.038);
      this._makeAnchor(`trapUpIns${side}`, clavicle, s * 0.165, 0.018, -0.025);

      this._makeAnchor(`trapMidOrig${side}`, thoracic, s * 0.012, 0.22, -0.12);
      this._makeAnchor(`trapMidIns${side}`, clavicle, s * 0.115, -0.035, -0.098);

      this._makeAnchor(`trapLowOrig${side}`, thoracic, s * 0.012, 0.07, -0.122);
      this._makeAnchor(`trapLowIns${side}`, clavicle, s * 0.095, -0.055, -0.102);

      // Neck Sternocleidomastoid (visual anatomical realism, non-primary or neck mistake!)
      this._makeAnchor(`scmOrig${side}`, head, s * 0.048, 0.02, -0.018);
      this._makeAnchor(`scmIns${side}`, thoracic, s * 0.022, 0.275, 0.088);

      // Core: Rectus Abdominis & External Obliques & Erector Spinae
      this._makeAnchor(`absTop${side}`, thoracic, s * 0.042, 0.065, 0.122);
      this._makeAnchor(`absPubis${side}`, pelvis, s * 0.034, -0.015, 0.096);

      this._makeAnchor(`obliqueTop${side}`, thoracic, s * 0.128, 0.075, 0.055);
      this._makeAnchor(`obliquePelvis${side}`, pelvis, s * 0.118, 0.045, 0.042);

      this._makeAnchor(`erectorTop${side}`, thoracic, s * 0.045, 0.16, -0.115);
      this._makeAnchor(`erectorSacrum${side}`, pelvis, s * 0.042, 0.03, -0.092);

      // Glutes (Gluteus Maximus & Medius)
      this._makeAnchor(`gluteOrig${side}`, pelvis, s * 0.055, 0.055, -0.095);
      this._makeAnchor(`gluteIns${side}`, hip, s * 0.038, -0.115, -0.058);
      this._makeAnchor(`gluteMedOrig${side}`, pelvis, s * 0.125, 0.065, -0.025);
      this._makeAnchor(`gluteMedIns${side}`, hip, s * 0.055, -0.035, -0.01);

      // Quadriceps (Rectus Femoris, Vastus Lateralis, Vastus Medialis)
      this._makeAnchor(`quadRectOrig${side}`, pelvis, s * 0.095, 0.015, 0.065);
      this._makeAnchor(`quadRectIns${side}`, knee, 0, 0.02, 0.048);

      this._makeAnchor(`quadLatOrig${side}`, hip, s * 0.045, -0.055, 0.015);
      this._makeAnchor(`quadLatIns${side}`, knee, s * 0.032, 0.025, 0.035);

      this._makeAnchor(`quadMedOrig${side}`, hip, -s * 0.028, -0.095, 0.022);
      this._makeAnchor(`quadMedIns${side}`, knee, -s * 0.028, 0.015, 0.036);

      // Hamstrings (Biceps Femoris & Semitendinosus)
      this._makeAnchor(`hamLatOrig${side}`, pelvis, s * 0.088, -0.055, -0.065);
      this._makeAnchor(`hamLatIns${side}`, knee, s * 0.032, -0.025, -0.038);

      this._makeAnchor(`hamMedOrig${side}`, pelvis, s * 0.062, -0.055, -0.068);
      this._makeAnchor(`hamMedIns${side}`, knee, -s * 0.026, -0.025, -0.038);

      // Calves (Gastrocnemius Medial & Lateral + Soleus)
      this._makeAnchor(`calfMedOrig${side}`, knee, -s * 0.022, 0.01, -0.036);
      this._makeAnchor(`calfLatOrig${side}`, knee, s * 0.024, 0.01, -0.036);
      this._makeAnchor(`achillesIns${side}`, ankle, 0, -0.022, -0.042);
    });
  }

  _addDynamicMuscle({
    groupId,
    subPartId,
    label,
    originName,
    insertionName,
    radiusX,
    radiusZ,
    geoType = 'fusiform',
    localOffset = [0, 0, 0]
  }) {
    const mat = new THREE.MeshStandardMaterial({
      map: this.fiberMap,
      bumpMap: this.fiberBump,
      bumpScale: 0.014,
      roughnessMap: this.fiberRoughness,
      color: STATE_COLORS.neutral.clone(),
      emissive: STATE_EMISSIVE.neutral.clone(),
      emissiveIntensity: 0.35,
      roughness: 0.44,
      metalness: 0.06
    });

    const geo =
      geoType === 'broad'
        ? this.broadMuscleGeo
        : geoType === 'cord'
          ? this.cordMuscleGeo
          : this.fusiformGeo;

    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = {
      muscleGroupId: groupId,
      subPartId: subPartId || groupId,
      label
    };

    this.scene.add(mesh);
    this.interactiveMeshes.push(mesh);

    const record = {
      mesh,
      mat,
      groupId,
      subPartId: subPartId || groupId,
      origin: this.anchors[originName],
      insertion: this.anchors[insertionName],
      baseRadiusX: radiusX,
      baseRadiusZ: radiusZ,
      restLength: null,
      localOffset: new THREE.Vector3(...localOffset)
    };
    this.dynamicMuscles.push(record);
  }

  _buildDynamicMuscles() {
    ['L', 'R'].forEach((side) => {
      const s = side === 'L' ? 1 : -1;

      // 1. CHEST (Pectoralis Major — 3 plush overlapping fanned fascicle bundles per side!)
      this._addDynamicMuscle({
        groupId: 'chest',
        subPartId: 'upper_chest',
        label: 'Upper Chest (Clavicular Pec)',
        originName: `pecClavOrig${side}`,
        insertionName: `pecHumerusIns${side}`,
        radiusX: 0.052,
        radiusZ: 0.036,
        geoType: 'broad',
        localOffset: [0, 0, 0.014]
      });
      this._addDynamicMuscle({
        groupId: 'chest',
        subPartId: 'chest',
        label: 'Mid Chest (Sternal Pec)',
        originName: `pecSternUpOrig${side}`,
        insertionName: `pecHumerusIns${side}`,
        radiusX: 0.066,
        radiusZ: 0.040,
        geoType: 'broad',
        localOffset: [0, 0, 0.018]
      });
      this._addDynamicMuscle({
        groupId: 'chest',
        subPartId: 'chest',
        label: 'Lower Chest (Costal Pec)',
        originName: `pecSternLowOrig${side}`,
        insertionName: `pecHumerusIns${side}`,
        radiusX: 0.062,
        radiusZ: 0.038,
        geoType: 'broad',
        localOffset: [0, 0, 0.015]
      });

      // 2. SHOULDERS (Anterior, Lateral, Posterior Deltoid — distinct subPartIds for Mistake clicking!)
      this._addDynamicMuscle({
        groupId: 'shoulders',
        subPartId: 'front_delt',
        label: 'Front Delt (Anterior Deltoid)',
        originName: `deltAntOrig${side}`,
        insertionName: `deltTuberosity${side}`,
        radiusX: 0.044,
        radiusZ: 0.040,
        localOffset: [s * 0.008, 0, 0.016]
      });
      this._addDynamicMuscle({
        groupId: 'shoulders',
        subPartId: 'side_delt',
        label: 'Side Delt (Lateral Deltoid)',
        originName: `deltLatOrig${side}`,
        insertionName: `deltTuberosity${side}`,
        radiusX: 0.048,
        radiusZ: 0.044,
        localOffset: [s * 0.020, 0.005, 0]
      });
      this._addDynamicMuscle({
        groupId: 'shoulders',
        subPartId: 'rear_delt',
        label: 'Rear Delt (Posterior Deltoid)',
        originName: `deltPostOrig${side}`,
        insertionName: `deltTuberosity${side}`,
        radiusX: 0.042,
        radiusZ: 0.038,
        localOffset: [s * 0.008, 0, -0.016]
      });

      // 3. BICEPS (Biceps Brachii)
      this._addDynamicMuscle({
        groupId: 'biceps',
        subPartId: 'biceps',
        label: 'Biceps Brachii',
        originName: `bicepOrig${side}`,
        insertionName: `bicepIns${side}`,
        radiusX: 0.044,
        radiusZ: 0.044,
        localOffset: [0, 0, 0.014]
      });

      // 4. TRICEPS (Triceps Brachii)
      this._addDynamicMuscle({
        groupId: 'triceps',
        subPartId: 'triceps',
        label: 'Triceps Brachii',
        originName: `tricepOrig${side}`,
        insertionName: `tricepIns${side}`,
        radiusX: 0.046,
        radiusZ: 0.044,
        localOffset: [s * 0.006, 0, -0.014]
      });

      // Forearms (Flexor & Extensor bellies — clickable as forearms in mistakes or arm synergy!)
      this._addDynamicMuscle({
        groupId: 'biceps',
        subPartId: 'forearms',
        label: 'Forearm Flexors & Brachioradialis',
        originName: `forearmFlexOrig${side}`,
        insertionName: `forearmFlexIns${side}`,
        radiusX: 0.033,
        radiusZ: 0.030,
        geoType: 'cord',
        localOffset: [0, 0.02, 0.008]
      });
      this._addDynamicMuscle({
        groupId: 'triceps',
        subPartId: 'forearms',
        label: 'Forearm Extensors',
        originName: `forearmExtOrig${side}`,
        insertionName: `forearmExtIns${side}`,
        radiusX: 0.030,
        radiusZ: 0.028,
        geoType: 'cord',
        localOffset: [s * 0.006, 0.02, -0.008]
      });

      // 5. LATS (Latissimus Dorsi — Upper & Lower sweep)
      this._addDynamicMuscle({
        groupId: 'lats',
        subPartId: 'lats',
        label: 'Latissimus Dorsi (Upper Wing)',
        originName: `latOrigUp${side}`,
        insertionName: `latIns${side}`,
        radiusX: 0.068,
        radiusZ: 0.034,
        geoType: 'broad',
        localOffset: [s * 0.018, 0, -0.014]
      });
      this._addDynamicMuscle({
        groupId: 'lats',
        subPartId: 'lats',
        label: 'Latissimus Dorsi (Lower Sweep)',
        originName: `latOrigLow${side}`,
        insertionName: `latIns${side}`,
        radiusX: 0.072,
        radiusZ: 0.034,
        geoType: 'broad',
        localOffset: [s * 0.026, 0, -0.012]
      });

      // 6. TRAPS & UPPER BACK (Upper Traps, Mid Traps/Rhomboids, Lower Traps, Neck SCM)
      this._addDynamicMuscle({
        groupId: 'traps',
        subPartId: 'upper_traps',
        label: 'Upper Trapezius & Neck',
        originName: `trapUpOrig${side}`,
        insertionName: `trapUpIns${side}`,
        radiusX: 0.042,
        radiusZ: 0.036,
        localOffset: [0, 0.006, -0.008]
      });
      this._addDynamicMuscle({
        groupId: 'traps',
        subPartId: 'traps',
        label: 'Mid Trapezius & Rhomboids',
        originName: `trapMidOrig${side}`,
        insertionName: `trapMidIns${side}`,
        radiusX: 0.058,
        radiusZ: 0.032,
        geoType: 'broad',
        localOffset: [0, 0, -0.012]
      });
      this._addDynamicMuscle({
        groupId: 'traps',
        subPartId: 'lower_traps',
        label: 'Lower Trapezius (Scapular Depressor)',
        originName: `trapLowOrig${side}`,
        insertionName: `trapLowIns${side}`,
        radiusX: 0.052,
        radiusZ: 0.030,
        geoType: 'broad',
        localOffset: [0, 0, -0.012]
      });
      this._addDynamicMuscle({
        groupId: 'traps',
        subPartId: 'neck',
        label: 'Neck Flexors (Sternocleidomastoid)',
        originName: `scmOrig${side}`,
        insertionName: `scmIns${side}`,
        radiusX: 0.020,
        radiusZ: 0.020,
        geoType: 'cord',
        localOffset: [s * 0.006, 0, 0.008]
      });

      // 7. ABS & CORE (Rectus Abdominis & Obliques)
      this._addDynamicMuscle({
        groupId: 'abs',
        subPartId: 'abs',
        label: 'Rectus Abdominis (Six-Pack Core)',
        originName: `absTop${side}`,
        insertionName: `absPubis${side}`,
        radiusX: 0.058,
        radiusZ: 0.036,
        geoType: 'broad',
        localOffset: [0, 0, 0.012]
      });
      this._addDynamicMuscle({
        groupId: 'abs',
        subPartId: 'obliques',
        label: 'External Obliques (Lateral Core)',
        originName: `obliqueTop${side}`,
        insertionName: `obliquePelvis${side}`,
        radiusX: 0.056,
        radiusZ: 0.040,
        geoType: 'broad',
        localOffset: [s * 0.010, 0, 0.004]
      });

      // 8. LOWER BACK (Erector Spinae)
      this._addDynamicMuscle({
        groupId: 'lower_back',
        subPartId: 'lower_back',
        label: 'Lower Back (Erector Spinae)',
        originName: `erectorTop${side}`,
        insertionName: `erectorSacrum${side}`,
        radiusX: 0.052,
        radiusZ: 0.038,
        localOffset: [0, 0, -0.012]
      });

      // 9. GLUTES (Gluteus Maximus & Medius)
      this._addDynamicMuscle({
        groupId: 'glutes',
        subPartId: 'glutes',
        label: 'Gluteus Maximus',
        originName: `gluteOrig${side}`,
        insertionName: `gluteIns${side}`,
        radiusX: 0.068,
        radiusZ: 0.056,
        localOffset: [s * 0.012, 0, -0.024]
      });
      this._addDynamicMuscle({
        groupId: 'glutes',
        subPartId: 'glutes',
        label: 'Gluteus Medius (Upper Hip)',
        originName: `gluteMedOrig${side}`,
        insertionName: `gluteMedIns${side}`,
        radiusX: 0.046,
        radiusZ: 0.042,
        localOffset: [s * 0.016, 0.01, -0.008]
      });

      // 10. QUADRICEPS (Rectus Femoris, Vastus Lateralis, Vastus Medialis)
      this._addDynamicMuscle({
        groupId: 'quads',
        subPartId: 'quads',
        label: 'Rectus Femoris (Center Quad & Hip Flexor)',
        originName: `quadRectOrig${side}`,
        insertionName: `quadRectIns${side}`,
        radiusX: 0.046,
        radiusZ: 0.044,
        localOffset: [0, 0, 0.024]
      });
      this._addDynamicMuscle({
        groupId: 'quads',
        subPartId: 'quads',
        label: 'Vastus Lateralis (Outer Quad Sweep)',
        originName: `quadLatOrig${side}`,
        insertionName: `quadLatIns${side}`,
        radiusX: 0.048,
        radiusZ: 0.046,
        localOffset: [s * 0.020, 0, 0.010]
      });
      this._addDynamicMuscle({
        groupId: 'quads',
        subPartId: 'quads',
        label: 'Vastus Medialis (Teardrop Quad)',
        originName: `quadMedOrig${side}`,
        insertionName: `quadMedIns${side}`,
        radiusX: 0.042,
        radiusZ: 0.040,
        localOffset: [-s * 0.016, -0.02, 0.014]
      });

      // 11. HAMSTRINGS (Biceps Femoris & Semitendinosus)
      this._addDynamicMuscle({
        groupId: 'hamstrings',
        subPartId: 'hamstrings',
        label: 'Biceps Femoris (Outer Hamstring)',
        originName: `hamLatOrig${side}`,
        insertionName: `hamLatIns${side}`,
        radiusX: 0.042,
        radiusZ: 0.042,
        localOffset: [s * 0.008, 0, -0.018]
      });
      this._addDynamicMuscle({
        groupId: 'hamstrings',
        subPartId: 'hamstrings',
        label: 'Semitendinosus (Inner Hamstring)',
        originName: `hamMedOrig${side}`,
        insertionName: `hamMedIns${side}`,
        radiusX: 0.042,
        radiusZ: 0.042,
        localOffset: [-s * 0.008, 0, -0.018]
      });

      // 12. CALVES (Gastrocnemius Medial & Lateral)
      this._addDynamicMuscle({
        groupId: 'calves',
        subPartId: 'calves',
        label: 'Gastrocnemius (Medial Calf Head)',
        originName: `calfMedOrig${side}`,
        insertionName: `achillesIns${side}`,
        radiusX: 0.036,
        radiusZ: 0.038,
        localOffset: [-s * 0.006, 0.04, -0.016]
      });
      this._addDynamicMuscle({
        groupId: 'calves',
        subPartId: 'calves',
        label: 'Gastrocnemius (Lateral Calf Head)',
        originName: `calfLatOrig${side}`,
        insertionName: `achillesIns${side}`,
        radiusX: 0.034,
        radiusZ: 0.036,
        localOffset: [s * 0.006, 0.04, -0.016]
      });
    });
  }

  _buildEquipmentProps() {
    this.props = {};

    const leatherMat = new THREE.MeshStandardMaterial({
      color: '#4A382B',
      roughness: 0.62,
      metalness: 0.08
    });
    const frameMat = new THREE.MeshStandardMaterial({
      color: '#8C7A65',
      roughness: 0.38,
      metalness: 0.55
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#D8D4CC',
      roughness: 0.22,
      metalness: 0.85
    });
    const plateMat = new THREE.MeshStandardMaterial({
      color: '#342C25',
      roughness: 0.52,
      metalness: 0.35
    });

    // 1. FLAT BENCH (along Z axis, pad top at y = 0.44m)
    const flatBench = new THREE.Group();
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.065, 1.24), leatherMat);
    pad.position.set(0, 0.41, -0.05);
    pad.castShadow = true;
    pad.receiveShadow = true;
    flatBench.add(pad);

    [-0.50, 0.42].forEach((zLeg) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.38, 0.05), frameMat);
      leg.position.set(0, 0.19, zLeg);
      flatBench.add(leg);
      const footBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.03, 0.06), frameMat);
      footBar.position.set(0, 0.015, zLeg);
      flatBench.add(footBar);
    });
    flatBench.visible = false;
    this.scene.add(flatBench);
    this.props.flatBench = flatBench;

    // 2. INCLINE / SEATED BENCH (for Incline Press & Lat Pulldown seat)
    const seatBench = new THREE.Group();
    const seatPad = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.055, 0.36), leatherMat);
    seatPad.position.set(0, 0.44, 0.04);
    seatBench.add(seatPad);
    const seatPost = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.44, 12), frameMat);
    seatPost.position.set(0, 0.22, 0.04);
    seatBench.add(seatPost);
    const backPad = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.68, 0.06), leatherMat);
    backPad.position.set(0, 0.75, -0.20);
    backPad.rotation.x = 0.52; // ~30 deg incline
    seatBench.add(backPad);
    this.props.inclineBackPad = backPad;
    seatBench.visible = false;
    this.scene.add(seatBench);
    this.props.seatBench = seatBench;

    // 3. OLYMPIC BARBELL
    const barbell = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.86, 16), chromeMat);
    shaft.rotation.z = Math.PI / 2;
    shaft.castShadow = true;
    barbell.add(shaft);

    [-1, 1].forEach((s) => {
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.03, 14), chromeMat);
      collar.rotation.z = Math.PI / 2;
      collar.position.x = s * 0.62;
      barbell.add(collar);

      const bigPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.034, 28), plateMat);
      bigPlate.rotation.z = Math.PI / 2;
      bigPlate.position.x = s * 0.66;
      bigPlate.castShadow = true;
      barbell.add(bigPlate);

      const smallPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.026, 24), plateMat);
      smallPlate.rotation.z = Math.PI / 2;
      smallPlate.position.x = s * 0.70;
      barbell.add(smallPlate);
    });
    barbell.visible = false;
    this.scene.add(barbell);
    this.props.barbell = barbell;

    // 4. DUMBBELLS (Left & Right)
    ['L', 'R'].forEach((side) => {
      const db = new THREE.Group();
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.15, 12), chromeMat);
      handle.rotation.z = Math.PI / 2;
      db.add(handle);
      [-0.085, 0.085].forEach((hx) => {
        const hex = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.042, 6), plateMat);
        hex.rotation.z = Math.PI / 2;
        hex.position.x = hx;
        hex.castShadow = true;
        db.add(hex);
      });
      db.visible = false;
      this.scene.add(db);
      this.props[`dumbbell${side}`] = db;
    });

    // 5. OVERHEAD CABLE / PULLDOWN RIG
    const cableRig = new THREE.Group();
    const upright = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.28, 0.06), frameMat);
    upright.position.set(0, 1.14, 0.52);
    cableRig.add(upright);
    const topBoom = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.56), frameMat);
    topBoom.position.set(0, 2.26, 0.27);
    cableRig.add(topBoom);

    const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.92, 14), chromeMat);
    handleBar.rotation.z = Math.PI / 2;
    cableRig.add(handleBar);
    this.props.cableHandle = handleBar;

    const cableLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 2.24, 0.06),
      new THREE.Vector3(0, 1.5, 0.06)
    ]);
    const cableLine = new THREE.Line(
      cableLineGeo,
      new THREE.LineBasicMaterial({ color: '#4A4036', linewidth: 2 })
    );
    cableRig.add(cableLine);
    this.props.cableLine = cableLine;

    cableRig.visible = false;
    this.scene.add(cableRig);
    this.props.cableRig = cableRig;
  }

  _buildErrorIndicator() {
    // 3D glowing double-ring beacon placed on compensating/faulty joint during Mistake Mode
    this.errorBeacon = new THREE.Group();
    const outer = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.008, 12, 36),
      new THREE.MeshBasicMaterial({ color: '#F24C13', transparent: true, opacity: 0.9 })
    );
    const inner = new THREE.Mesh(
      new THREE.TorusGeometry(0.072, 0.006, 12, 32),
      new THREE.MeshBasicMaterial({ color: '#FFB020', transparent: true, opacity: 0.85 })
    );
    inner.rotation.x = Math.PI / 2;
    this.errorBeacon.add(outer, inner);
    this.errorBeacon.visible = false;
    this.scene.add(this.errorBeacon);
  }

  resetNeutralPose() {
    this.figure.position.set(0, 0, 0);
    this.figure.rotation.set(0, 0, 0);

    Object.values(this.joints).forEach((j) => {
      j.rotation.set(0, 0, 0);
    });
    this.joints.pelvis.position.set(0, 0.96, 0);

    // Slight natural heroic anatomical A-stance
    this.joints.shoulderL.rotation.z = 0.16;
    this.joints.shoulderR.rotation.z = -0.16;
    this.joints.elbowL.rotation.x = -0.14;
    this.joints.elbowR.rotation.x = -0.14;
    this.joints.hipL.rotation.z = 0.05;
    this.joints.hipR.rotation.z = -0.05;

    this.setEquipment('none');
    this.errorBeacon.visible = false;
    this.figure.updateMatrixWorld(true);
    this._updateDynamicMuscles(0.016, true);
  }

  setEquipment(equipConfig = 'none') {
    Object.keys(this.props).forEach((k) => {
      if (['flatBench', 'seatBench', 'barbell', 'dumbbellL', 'dumbbellR', 'cableRig'].includes(k)) {
        this.props[k].visible = false;
      }
    });
    this.currentEquip = equipConfig;

    if (equipConfig === 'bench_barbell') {
      this.props.flatBench.visible = true;
      this.props.barbell.visible = true;
    } else if (equipConfig === 'incline_dumbbell') {
      this.props.seatBench.visible = true;
      this.props.inclineBackPad.visible = true;
      this.props.dumbbellL.visible = true;
      this.props.dumbbellR.visible = true;
    } else if (equipConfig === 'standing_dumbbell') {
      this.props.dumbbellL.visible = true;
      this.props.dumbbellR.visible = true;
    } else if (equipConfig === 'standing_barbell' || equipConfig === 'squat_barbell' || equipConfig === 'hip_thrust') {
      this.props.barbell.visible = true;
      if (equipConfig === 'hip_thrust') {
        this.props.flatBench.visible = true;
      }
    } else if (equipConfig === 'lat_pulldown') {
      this.props.seatBench.visible = true;
      this.props.inclineBackPad.visible = false;
      this.props.cableRig.visible = true;
      this.props.cableHandle.scale.set(1, 1, 1);
    } else if (equipConfig === 'cable_pushdown') {
      this.props.cableRig.visible = true;
      this.props.cableHandle.scale.set(0.42, 1, 1);
    }
  }

  /**
   * Apply symmetrical or asymmetrical biomechanical joint angles from pose descriptor
   */
  applyPose(pose) {
    if (!pose) return;

    // Reset all joint rotations first
    Object.values(this.joints).forEach((j) => j.rotation.set(0, 0, 0));

    // Whole figure placement (standing, supine on bench, incline, floor crunch, etc.)
    const figPos = pose.figurePos || [0, 0, 0];
    const figRot = pose.figureRot || [0, 0, 0];
    this.figure.position.set(figPos[0], figPos[1], figPos[2]);
    this.figure.rotation.set(figRot[0], figRot[1], figRot[2]);

    const pelvisY = pose.pelvisY !== undefined ? pose.pelvisY : 0.96;
    const pelvisZ = pose.pelvisZ !== undefined ? pose.pelvisZ : 0;
    this.joints.pelvis.position.set(0, pelvisY, pelvisZ);

    const setRot = (jName, arr) => {
      if (arr && this.joints[jName]) {
        this.joints[jName].rotation.set(arr[0] || 0, arr[1] || 0, arr[2] || 0);
      }
    };

    setRot('pelvis', pose.pelvis);
    setRot('lumbar', pose.lumbar);
    setRot('thoracic', pose.thoracic);
    setRot('neck', pose.neck);
    setRot('head', pose.head);

    // Symmetrical limb helper: [rx, ry, rz] specified for Left (+X); Right (-X) mirrors Y and Z!
    const applyMirrored = (baseName, rotL, rotR) => {
      const rL = rotL || [0, 0, 0];
      const rR = rotR || [rL[0], -(rL[1] || 0), -(rL[2] || 0)];
      setRot(`${baseName}L`, rL);
      setRot(`${baseName}R`, rR);
    };

    applyMirrored('clavicle', pose.clavicle, pose.clavicleR);
    applyMirrored('shoulder', pose.shoulder, pose.shoulderR);
    applyMirrored('elbow', pose.elbow, pose.elbowR);
    applyMirrored('wrist', pose.wrist, pose.wristR);
    applyMirrored('hip', pose.hip, pose.hipR);
    applyMirrored('knee', pose.knee, pose.kneeR);
    applyMirrored('ankle', pose.ankle, pose.ankleR);
  }

  /**
   * Updates visual state map for muscles:
   * statesObj: { [id]: { state: 'contract'|'stretch'|'stabilize'|'mistake'|'fixed'|'selected', intensity: 0..1 } }
   * dimOthers: boolean
   */
  setMuscleStates(statesObj = {}, dimOthers = false) {
    this.muscleVisualState.clear();
    Object.entries(statesObj).forEach(([k, val]) => {
      this.muscleVisualState.set(k, val);
    });
    this.dimUninvolved = dimOthers;
  }

  setHoveredMuscle(groupId, subPartId) {
    this.hoveredGroupId = groupId;
    this.hoveredSubId = subPartId;
  }

  showErrorBeaconAtMuscle(targetSubOrGroupId, enabled = true) {
    if (!enabled || !targetSubOrGroupId) {
      this.errorBeacon.visible = false;
      this.beaconTargetId = null;
      return;
    }
    this.beaconTargetId = targetSubOrGroupId;
    this.errorBeacon.visible = true;
  }

  _updateEquipmentPositions() {
    this.figure.updateMatrixWorld(true);
    const pL = new THREE.Vector3();
    const pR = new THREE.Vector3();
    this.anchors.gripL.getWorldPosition(pL);
    this.anchors.gripR.getWorldPosition(pR);
    const midGrip = pL.clone().add(pR).multiplyScalar(0.5);

    if (this.currentEquip === 'bench_barbell' || this.currentEquip === 'standing_barbell') {
      this.props.barbell.position.copy(midGrip);
      this.props.barbell.rotation.set(0, 0, 0);
    } else if (this.currentEquip === 'squat_barbell') {
      const trapPos = new THREE.Vector3(0, 0.28, -0.085);
      this.joints.thoracic.localToWorld(trapPos);
      this.props.barbell.position.copy(trapPos);
      this.props.barbell.rotation.set(0, 0, 0);
    } else if (this.currentEquip === 'hip_thrust') {
      this.props.flatBench.position.set(0, 0, -0.52);
      this.props.flatBench.rotation.y = Math.PI / 2;
      const hipCrease = new THREE.Vector3(0, 0.04, 0.12);
      this.joints.pelvis.localToWorld(hipCrease);
      this.props.barbell.position.copy(hipCrease);
    } else {
      this.props.flatBench.position.set(0, 0, 0);
      this.props.flatBench.rotation.y = 0;
    }

    if (this.currentEquip === 'incline_dumbbell' || this.currentEquip === 'standing_dumbbell') {
      this.props.dumbbellL.position.copy(pL);
      this.props.dumbbellR.position.copy(pR);
    }

    if (this.currentEquip === 'lat_pulldown' || this.currentEquip === 'cable_pushdown') {
      const zRig = this.currentEquip === 'lat_pulldown' ? 0.36 : 0.48;
      this.props.cableRig.position.set(0, 0, zRig);
      const localMid = midGrip.clone().sub(this.props.cableRig.position);
      this.props.cableHandle.position.copy(localMid);
      const posAttr = this.props.cableLine.geometry.attributes.position;
      posAttr.setXYZ(0, 0, 2.24, 0.04);
      posAttr.setXYZ(1, localMid.x, localMid.y, localMid.z);
      posAttr.needsUpdate = true;
    }
  }

  _updateDynamicMuscles(dt, captureRest = false) {
    const oPos = new THREE.Vector3();
    const iPos = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const mid = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const quat = new THREE.Quaternion();
    const worldOffset = new THREE.Vector3();

    let beaconPosSum = null;
    let beaconCount = 0;

    for (const m of this.dynamicMuscles) {
      m.origin.getWorldPosition(oPos);
      m.insertion.getWorldPosition(iPos);

      dir.subVectors(iPos, oPos);
      const len = Math.max(0.03, dir.length());
      if (captureRest || !m.restLength) {
        m.restLength = len;
      }

      mid.addVectors(oPos, iPos).multiplyScalar(0.5);
      dir.normalize();
      quat.setFromUnitVectors(up, dir);

      worldOffset.copy(m.localOffset).applyQuaternion(this.figure.quaternion);
      mid.add(worldOffset);

      m.mesh.position.copy(mid);
      m.mesh.quaternion.copy(quat);

      // Determine active visual state (subPartId takes precedence over groupId!)
      const spec =
        this.muscleVisualState.get(m.subPartId) ||
        this.muscleVisualState.get(m.groupId) ||
        null;

      let bulgeFactor = 1.0;
      const targetColor = STATE_COLORS.neutral.clone();
      const targetEmissive = STATE_EMISSIVE.neutral.clone();
      let targetEmissiveInt = 0.32;

      if (spec) {
        const k = Math.min(1, Math.max(0, spec.intensity ?? 1.0));
        const st = spec.state;
        const pulse = 0.5 + 0.5 * Math.sin(this.clockTime * 5.2);

        if (st === 'contract') {
          bulgeFactor = 1.0 + 0.28 * k + 0.03 * pulse * k;
          targetColor.lerp(STATE_COLORS.contract, 0.35 + 0.65 * k);
          targetEmissive.lerp(STATE_EMISSIVE.contract, k);
          targetEmissiveInt = 0.35 + 0.65 * k + 0.15 * pulse * k;
        } else if (st === 'stretch') {
          bulgeFactor = 1.0 - 0.14 * k;
          targetColor.lerp(STATE_COLORS.stretch, 0.35 + 0.65 * k);
          targetEmissive.lerp(STATE_EMISSIVE.stretch, k);
          targetEmissiveInt = 0.35 + 0.55 * k;
        } else if (st === 'stabilize') {
          bulgeFactor = 1.0 + 0.08 * k;
          targetColor.lerp(STATE_COLORS.stabilize, 0.3 + 0.65 * k);
          targetEmissive.lerp(STATE_EMISSIVE.stabilize, k);
          targetEmissiveInt = 0.35 + 0.40 * k;
        } else if (st === 'mistake') {
          bulgeFactor = 1.0 + 0.22 * k + 0.06 * pulse;
          targetColor.lerp(STATE_COLORS.mistake, 0.55 + 0.45 * k);
          targetEmissive.lerp(STATE_EMISSIVE.mistake, 1.0);
          targetEmissiveInt = 0.55 + 0.55 * pulse;
        } else if (st === 'fixed') {
          bulgeFactor = 1.0 + 0.20 * k;
          targetColor.lerp(STATE_COLORS.fixed, 0.45 + 0.55 * k);
          targetEmissive.lerp(STATE_EMISSIVE.fixed, k);
          targetEmissiveInt = 0.45 + 0.35 * k;
        } else if (st === 'selected') {
          bulgeFactor = 1.08;
          targetColor.lerp(STATE_COLORS.selected, 0.85);
          targetEmissive.lerp(STATE_EMISSIVE.selected, 0.9);
          targetEmissiveInt = 0.55 + 0.18 * pulse;
        }
      } else if (this.dimUninvolved) {
        targetColor.lerp(STATE_COLORS.dimmed, 0.72);
        targetEmissiveInt = 0.12;
      }

      // Hover highlight boost
      const isHovered =
        (this.hoveredSubId && m.subPartId === this.hoveredSubId) ||
        (!this.hoveredSubId && this.hoveredGroupId && m.groupId === this.hoveredGroupId);
      if (isHovered) {
        targetColor.offsetHSL(0, 0.06, 0.10);
        targetEmissiveInt += 0.28;
        bulgeFactor *= 1.04;
      }

      // Natural volume conservation combined with physiological activation bulge
      const lengthRatio = Math.min(1.35, Math.max(0.72, len / m.restLength));
      const passiveVolume = 1.0 / Math.sqrt(lengthRatio);
      const radScale = passiveVolume * bulgeFactor;

      m.mesh.scale.set(
        m.baseRadiusX * radScale,
        len * 1.06,
        m.baseRadiusZ * radScale
      );

      const lerpAlpha = Math.min(1, dt * 10);
      m.mat.color.lerp(targetColor, lerpAlpha);
      m.mat.emissive.lerp(targetEmissive, lerpAlpha);
      m.mat.emissiveIntensity += (targetEmissiveInt - m.mat.emissiveIntensity) * lerpAlpha;

      // Track Left-side error beacon position if matching target
      if (
        this.beaconTargetId &&
        (m.subPartId === this.beaconTargetId || m.groupId === this.beaconTargetId) &&
        mid.x >= -0.01
      ) {
        if (!beaconPosSum) beaconPosSum = new THREE.Vector3();
        beaconPosSum.add(mid);
        beaconCount++;
      }
    }

    if (this.errorBeacon.visible && beaconPosSum && beaconCount > 0) {
      beaconPosSum.divideScalar(beaconCount);
      this.errorBeacon.position.copy(beaconPosSum);
      this.errorBeacon.rotation.y = this.clockTime * 1.8;
      this.errorBeacon.rotation.z = this.clockTime * 1.1;
      const s = 1.0 + 0.12 * Math.sin(this.clockTime * 6.0);
      this.errorBeacon.scale.setScalar(s);
    }
  }

  update(dt) {
    this.clockTime += dt;
    this._updateEquipmentPositions();
    this._updateDynamicMuscles(dt, false);
  }
}

/**
 * Biomechanical Pose & Muscle State Interpolator
 */

const JOINT_KEYS = [
  'pelvis',
  'lumbar',
  'thoracic',
  'neck',
  'head',
  'clavicle',
  'clavicleR',
  'shoulder',
  'shoulderR',
  'elbow',
  'elbowR',
  'wrist',
  'wristR',
  'hip',
  'hipR',
  'knee',
  'kneeR',
  'ankle',
  'ankleR'
];

export function smoothStep(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

function lerpNum(a, b, t) {
  return a + (b - a) * t;
}

function lerpVec3Arr(a, b, t, fallback = [0, 0, 0]) {
  const va = a || fallback;
  const vb = b || fallback;
  return [
    lerpNum(va[0] || 0, vb[0] || 0, t),
    lerpNum(va[1] || 0, vb[1] || 0, t),
    lerpNum(va[2] || 0, vb[2] || 0, t)
  ];
}

export function interpolatePose(poseA = {}, poseB = {}, rawT = 0) {
  const t = smoothStep(rawT);
  const out = {
    figurePos: lerpVec3Arr(poseA.figurePos, poseB.figurePos, t, [0, 0, 0]),
    figureRot: lerpVec3Arr(poseA.figureRot, poseB.figureRot, t, [0, 0, 0]),
    pelvisY: lerpNum(
      poseA.pelvisY !== undefined ? poseA.pelvisY : 0.96,
      poseB.pelvisY !== undefined ? poseB.pelvisY : 0.96,
      t
    ),
    pelvisZ: lerpNum(
      poseA.pelvisZ !== undefined ? poseA.pelvisZ : 0,
      poseB.pelvisZ !== undefined ? poseB.pelvisZ : 0,
      t
    )
  };

  for (const key of JOINT_KEYS) {
    if (poseA[key] || poseB[key]) {
      out[key] = lerpVec3Arr(poseA[key], poseB[key], t, [0, 0, 0]);
    }
  }
  return out;
}

export function interpolateMuscleStates(musclesA = {}, musclesB = {}, rawT = 0) {
  const t = smoothStep(rawT);
  const allKeys = new Set([...Object.keys(musclesA), ...Object.keys(musclesB)]);
  const result = {};

  for (const k of allKeys) {
    const a = musclesA[k];
    const b = musclesB[k];

    if (a && b) {
      if (a.state === b.state) {
        result[k] = {
          state: a.state,
          intensity: lerpNum(a.intensity ?? 1, b.intensity ?? 1, t)
        };
      } else {
        // Crossfade smoothly through mid-transition
        if (t < 0.5) {
          const localT = t * 2;
          result[k] = {
            state: a.state,
            intensity: lerpNum(a.intensity ?? 1, 0.25, localT)
          };
        } else {
          const localT = (t - 0.5) * 2;
          result[k] = {
            state: b.state,
            intensity: lerpNum(0.25, b.intensity ?? 1, localT)
          };
        }
      }
    } else if (a && !b) {
      const fade = lerpNum(a.intensity ?? 1, 0, t);
      if (fade > 0.06) {
        result[k] = { state: a.state, intensity: fade };
      }
    } else if (!a && b) {
      const fade = lerpNum(0, b.intensity ?? 1, t);
      if (fade > 0.06) {
        result[k] = { state: b.state, intensity: fade };
      }
    }
  }

  return result;
}

/**
 * Adds a subtle micro-motion oscillation around a single pose (for inspecting a single step or mistake!)
 */
export function addMicroBreathingOrRepHint(pose, phaseTime, amplitude = 1.0) {
  const wave = Math.sin(phaseTime * 2.4) * 0.035 * amplitude;
  const cloned = { ...pose };
  if (pose.shoulder) {
    cloned.shoulder = [
      pose.shoulder[0] + wave,
      pose.shoulder[1],
      pose.shoulder[2] + wave * 0.5
    ];
  }
  if (pose.elbow) {
    cloned.elbow = [pose.elbow[0] - wave * 1.2, pose.elbow[1], pose.elbow[2]];
  }
  if (pose.thoracic) {
    cloned.thoracic = [pose.thoracic[0] - wave * 0.45, pose.thoracic[1], pose.thoracic[2]];
  }
  return cloned;
}

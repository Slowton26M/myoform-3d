/**
 * Muscle Physiology, Step-by-Step Biomechanical Keyframes, and Mistake Diagnostics
 */

export const MUSCLE_GROUPS = [
  {
    id: 'chest',
    name: 'Chest',
    latin: 'Pectoralis Major (Clavicular & Sternal)',
    region: 'upper-front',
    attachments: 'Clavicle, Sternum & Ribs 1–6 → Bicipital groove of Humerus',
    action: 'Horizontal shoulder adduction, flexion & internal rotation (bringing upper arms across the torso).',
    cue: 'Puff your sternum proud and drive your inner biceps/elbows together across your midline—don’t shrug your shoulders.',
    camera: { pos: [0.85, 1.38, 1.85], target: [0, 1.24, 0] }
  },
  {
    id: 'shoulders',
    name: 'Shoulders',
    latin: 'Deltoideus (Anterior, Lateral & Posterior)',
    region: 'upper-front',
    attachments: 'Clavicle, Acromion & Scapular Spine → Deltoid tuberosity of Humerus',
    action: 'Shoulder abduction (side raise), flexion (front press) & horizontal abduction (rear delt).',
    cue: 'Keep shoulder blades heavy and depressed in your back pockets while sweeping elbows—not hands—away from your body.',
    camera: { pos: [1.15, 1.48, 1.65], target: [0, 1.32, 0] }
  },
  {
    id: 'biceps',
    name: 'Biceps',
    latin: 'Biceps Brachii & Brachioradialis',
    region: 'upper-front',
    attachments: 'Scapula (Supraglenoid & Coracoid) → Radial tuberosity of Forearm',
    action: 'Elbow flexion (bending arm) & forearm supination (turning pinky inward/upward).',
    cue: 'Pin your upper arms against your ribs and twist your pinky finger toward your outer shoulder at the top.',
    camera: { pos: [1.05, 1.30, 1.68], target: [0, 1.16, 0] }
  },
  {
    id: 'triceps',
    name: 'Triceps',
    latin: 'Triceps Brachii (Long, Lateral & Medial Heads)',
    region: 'upper-back',
    attachments: 'Infraglenoid tubercle of Scapula & posterior Humerus → Olecranon of Ulna',
    action: 'Elbow extension (straightening the arm) & shoulder extension stability.',
    cue: 'Imagine a steel rod through both elbows—only your forearms hinge until your arms lock straight.',
    camera: { pos: [-1.35, 1.34, -1.45], target: [0, 1.18, 0] }
  },
  {
    id: 'lats',
    name: 'Lats (Back Width)',
    latin: 'Latissimus Dorsi',
    region: 'upper-back',
    attachments: 'T7–L5 Spine, Iliac Crest & Lower Ribs → Intertubercular groove of Humerus',
    action: 'Shoulder adduction & extension (pulling upper arms down and back toward hips).',
    cue: 'Treat your hands like hooks and pull your elbows down into your back pockets—lead with scapular depression.',
    camera: { pos: [-1.15, 1.36, -1.75], target: [0, 1.20, 0] }
  },
  {
    id: 'traps',
    name: 'Upper Back & Traps',
    latin: 'Trapezius & Rhomboideus Major/Minor',
    region: 'upper-back',
    attachments: 'Occiput & C7–T12 Spine → Clavicle, Acromion & Medial Border of Scapula',
    action: 'Scapular retraction (pinching blades), elevation (upper) & depression (lower traps).',
    cue: 'Wrap your shoulder blades forward on the stretch, then crush a walnut between your mid-shoulder blades.',
    camera: { pos: [0.55, 1.48, -1.85], target: [0, 1.28, 0] }
  },
  {
    id: 'abs',
    name: 'Abs & Core',
    latin: 'Rectus Abdominis & External Obliques',
    region: 'lower',
    attachments: 'Pubic Crest & Symphysis → Costal Cartilages of Ribs 5–7 & Xiphoid',
    action: 'Spinal flexion (curling ribcage toward pelvis), posterior pelvic tilt & anti-extension bracing.',
    cue: 'Curl your breastbone down toward your belt buckle one vertebra at a time—don’t just fold flat at the hips.',
    camera: { pos: [0.85, 1.18, 1.78], target: [0, 1.08, 0] }
  },
  {
    id: 'lower_back',
    name: 'Lower Back',
    latin: 'Erector Spinae (Iliocostalis, Longissimus)',
    region: 'upper-back',
    attachments: 'Sacrum & Iliac Crest → Lumbar/Thoracic Vertebrae & Angles of Ribs',
    action: 'Spinal extension & isometric anti-flexion stabilization during hinges and squats.',
    cue: 'Lock your ribcage stacked over your pelvis with a 360° breath so your spine moves as one rigid cylinder.',
    camera: { pos: [-0.85, 1.18, -1.80], target: [0, 1.05, 0] }
  },
  {
    id: 'quads',
    name: 'Quadriceps',
    latin: 'Rectus Femoris, Vastus Lateralis, Medialis & Intermedius',
    region: 'lower',
    attachments: 'Anterior Inferior Iliac Spine & Femur → Patella & Tibial Tuberosity',
    action: 'Knee extension (straightening the leg) & hip flexion (Rectus Femoris).',
    cue: 'Let your knees travel smoothly over your mid-toes under control, then push the entire floor away.',
    camera: { pos: [1.05, 0.88, 1.92], target: [0, 0.72, 0] }
  },
  {
    id: 'hamstrings',
    name: 'Hamstrings',
    latin: 'Biceps Femoris, Semitendinosus & Semimembranosus',
    region: 'lower',
    attachments: 'Ischial Tuberosity (Sit Bones) → Posterior Tibia & Head of Fibula',
    action: 'Hip extension (hinging upright) & knee flexion (curling heel toward glutes).',
    cue: 'Keep a soft, unchanging bend in your knees and push your tailbone straight back like closing a car door.',
    camera: { pos: [-1.15, 0.88, -1.85], target: [0, 0.72, 0] }
  },
  {
    id: 'glutes',
    name: 'Glutes',
    latin: 'Gluteus Maximus & Gluteus Medius',
    region: 'lower',
    attachments: 'Posterior Ilium, Sacrum & Coccyx → Gluteal Tuberosity of Femur & IT Tract',
    action: 'Powerful hip extension, external rotation & pelvic stabilization.',
    cue: 'Tuck your back pockets toward the back of your knees at lockout without arching your lower back.',
    camera: { pos: [1.25, 0.96, -1.72], target: [0, 0.84, 0] }
  },
  {
    id: 'calves',
    name: 'Calves',
    latin: 'Gastrocnemius & Soleus',
    region: 'lower',
    attachments: 'Femoral Condyles & Posterior Tibia → Calcaneus via Achilles Tendon',
    action: 'Ankle plantarflexion (pressing onto the balls of your feet).',
    cue: 'Pause 1 full second in the deep heel-drop stretch, then rise straight through your big-toe joint.',
    camera: { pos: [0.95, 0.55, -1.65], target: [0, 0.36, 0] }
  }
];

/**
 * EXERCISES DATABASE
 * Each exercise defines:
 * - targetGroup & secondary groups
 * - equipment prop config + recommended camera angle
 * - steps[]: each step has a pose keyframe, muscle states, stretchPct, contractPct, and beginner cues!
 * - mistakes[]: triggered either via UI chips OR clicking `triggerMuscles` directly on the 3D human body!
 */
export const EXERCISES = {
  barbell_bench_press: {
    id: 'barbell_bench_press',
    name: 'Barbell Bench Press',
    targetGroup: 'chest',
    equipment: 'bench_barbell',
    equipmentLabel: 'Flat Bench • Barbell Compound',
    difficulty: 'Beginner Essential',
    camera: { pos: [2.15, 1.58, 1.72], target: [0, 0.56, 0.06] },
    primaryNames: 'Pectoralis Major (Sternal & Clavicular)',
    secondaryNames: 'Triceps Brachii, Anterior Deltoid',
    stabilizerNames: 'Lower Traps, Lats (Scapular Lock), Glutes',
    summary:
      'The foundational upper-body push. Keeping your chest puffed up and shoulders depressed protects your rotator cuffs and channels maximum stretch and squeeze into the pecs.',
    steps: [
      {
        title: 'Puff Out Chest & Depress Shoulders',
        phase: 'setup',
        phaseLabel: 'Posture Setup',
        stretchPct: 18,
        contractPct: 25,
        cue: 'Arch your upper back gently to puff your breastbone toward the ceiling, pinch your shoulder blades together, and pull your shoulders DOWN toward your hips (scapular depression).',
        tip: 'Notice the Lower Traps & Lats glowing amber—they lock your shoulder blades onto the bench pad!',
        pose: {
          figurePos: [0, 0.55, 0.34],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.06,
          lumbar: [-0.14, 0, 0],
          thoracic: [-0.24, 0, 0], // Puffed chest thoracic arch!
          clavicle: [-0.08, -0.24, -0.20], // Retracted & DEPRESSED shoulders!
          shoulder: [-1.46, 0.08, 0.28],
          elbow: [-0.10, 0, 0],
          hip: [0.26, 0, 0.24],
          knee: [1.34, 0, 0],
          ankle: [-0.05, 0, 0]
        },
        muscles: {
          chest: { state: 'stabilize', intensity: 0.45 },
          lower_traps: { state: 'stabilize', intensity: 0.95 },
          traps: { state: 'stabilize', intensity: 0.75 },
          lats: { state: 'stabilize', intensity: 0.80 },
          triceps: { state: 'stabilize', intensity: 0.50 }
        }
      },
      {
        title: 'Controlled Lowering — Deep Pec Stretch',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 95,
        contractPct: 15,
        cue: 'Lower the bar over 2–3 seconds toward your lower sternum with elbows tucked ~45–60° (arrow shape, not a T-shape). Feel the chest fibers elongate deeply under load.',
        tip: 'Blue glow = Eccentric Muscle Stretch! Keep your chest puffed up to meet the bar.',
        pose: {
          figurePos: [0, 0.55, 0.34],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.06,
          lumbar: [-0.15, 0, 0],
          thoracic: [-0.26, 0, 0],
          clavicle: [-0.08, -0.28, -0.20],
          shoulder: [0.16, 0.0, 0.98], // Humerus drops below torso plane with ~55 deg tuck
          elbow: [-1.72, 0, 0], // Forearms stacked vertical!
          hip: [0.26, 0, 0.24],
          knee: [1.34, 0, 0],
          ankle: [-0.05, 0, 0]
        },
        muscles: {
          chest: { state: 'stretch', intensity: 1.0 },
          upper_chest: { state: 'stretch', intensity: 0.92 },
          front_delt: { state: 'stretch', intensity: 0.65 },
          triceps: { state: 'stretch', intensity: 0.55 },
          lower_traps: { state: 'stabilize', intensity: 0.90 },
          lats: { state: 'stabilize', intensity: 0.80 }
        }
      },
      {
        title: 'Mid-Range Drive & Leg Anchor',
        phase: 'contract',
        phaseLabel: 'Concentric Drive',
        stretchPct: 45,
        contractPct: 78,
        cue: 'Push your feet into the floor to keep glutes & upper back glued to the pad while driving elbows inward and upward—keep shoulders pinned down!',
        tip: 'Transition from stretch to powerful concentric pec fiber shortening.',
        pose: {
          figurePos: [0, 0.55, 0.34],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.06,
          lumbar: [-0.14, 0, 0],
          thoracic: [-0.25, 0, 0],
          clavicle: [-0.08, -0.24, -0.20],
          shoulder: [-0.72, 0.04, 0.66],
          elbow: [-0.95, 0, 0],
          hip: [0.26, 0, 0.24],
          knee: [1.34, 0, 0],
          ankle: [-0.05, 0, 0]
        },
        muscles: {
          chest: { state: 'contract', intensity: 0.85 },
          upper_chest: { state: 'contract', intensity: 0.80 },
          front_delt: { state: 'contract', intensity: 0.55 },
          triceps: { state: 'contract', intensity: 0.65 },
          lower_traps: { state: 'stabilize', intensity: 0.85 },
          glutes: { state: 'stabilize', intensity: 0.60 }
        }
      },
      {
        title: 'Lockout & Peak Pec Contraction',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 10,
        contractPct: 98,
        cue: 'Press to full arm extension directly over your shoulders while keeping your shoulder blades tucked BACK (do not push your shoulders forward off the pad!).',
        tip: 'Crimson glow + fiber bulge = Peak Concentric Contraction of Pectoralis Major!',
        pose: {
          figurePos: [0, 0.55, 0.34],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.06,
          lumbar: [-0.14, 0, 0],
          thoracic: [-0.24, 0, 0],
          clavicle: [-0.08, -0.22, -0.20], // Still depressed & retracted!
          shoulder: [-1.48, 0.12, 0.26],
          elbow: [-0.08, 0, 0],
          hip: [0.26, 0, 0.24],
          knee: [1.34, 0, 0],
          ankle: [-0.05, 0, 0]
        },
        muscles: {
          chest: { state: 'contract', intensity: 1.0 },
          upper_chest: { state: 'contract', intensity: 0.95 },
          triceps: { state: 'contract', intensity: 0.82 },
          front_delt: { state: 'contract', intensity: 0.52 },
          lower_traps: { state: 'stabilize', intensity: 0.85 }
        }
      }
    ],
    mistakes: [
      {
        id: 'bench_front_delt',
        chipLabel: 'Feel it in Front Delt',
        triggerMuscles: ['front_delt', 'shoulders', 'side_delt'],
        title: 'Feeling Pain or Burn in Front Delts Instead of Chest',
        whatWrong:
          'Your chest is collapsed flat, your shoulders are shrugged/rolled forward off the bench, and your elbows are flared out at 90° like a "T".',
        whyPhysio:
          'When shoulders protract (roll forward) ahead of your sternum, the Anterior Deltoid becomes the highest point of leverage and gets crushed under load while the Pectoralis Major loses mechanical tension.',
        fixes: [
          'Puff your chest up proudly before unracking so your sternum sits higher than your front delts.',
          'Pull your shoulder blades BACK and DOWN toward your back pockets and keep them pinned there at lockout.',
          'Tuck your elbows to a 45°–60° arrow angle instead of flaring 90°.'
        ],
        wrongPose: {
          figurePos: [0, 0.55, 0.34],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.06,
          lumbar: [0.06, 0, 0],
          thoracic: [0.12, 0, 0], // Collapsed flat/sunken chest!
          clavicle: [0.14, 0.34, 0.26], // Shrugged UP & rolled FORWARD off bench!
          shoulder: [0.10, 0.0, 1.54], // 90-deg guillotine elbow flare!
          elbow: [-1.58, 0, 0],
          hip: [0.26, 0, 0.24],
          knee: [1.34, 0, 0]
        },
        wrongMuscles: {
          front_delt: { state: 'mistake', intensity: 1.0 },
          upper_traps: { state: 'mistake', intensity: 0.72 },
          chest: { state: 'stabilize', intensity: 0.20 }
        },
        beaconTarget: 'front_delt',
        fixedStepIndex: 1
      },
      {
        id: 'bench_biceps',
        chipLabel: 'Feel it in Biceps / Inner Arm',
        triggerMuscles: ['biceps', 'forearms'],
        title: 'Feeling Strain in Biceps or Front Shoulder Groove',
        whatWrong:
          'Your wrists are bent backward, your forearms collapse inward (elbows wider than hands), and rolled-forward shoulders pinch the long-head biceps tendon at the bottom.',
        whyPhysio:
          'The long head of the Biceps Brachii crosses the front of the shoulder joint to stabilize the humeral head. When scapulae are unstable and forearms aren’t stacked vertically, the biceps overworks to keep the bar from wobbling.',
        fixes: [
          'Stack your wrists directly vertical above your elbows at the bottom of the rep (90° forearm-to-floor).',
          'Depress & retract your shoulder blades to open the bicipital groove so the tendon isn’t pinched.',
          'Keep knuckles punched toward the ceiling instead of letting wrists bend back.'
        ],
        wrongPose: {
          figurePos: [0, 0.55, 0.34],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.06,
          lumbar: [0.04, 0, 0],
          thoracic: [0.08, 0, 0],
          clavicle: [0.12, 0.28, 0.16], // Anterior shoulder glide
          shoulder: [0.08, 0.15, 1.24],
          elbow: [-2.12, 0.25, 0], // Over-bent unstacked forearms curling bar!
          wrist: [0.55, 0, 0], // Bent-back wrists
          hip: [0.26, 0, 0.24],
          knee: [1.34, 0, 0]
        },
        wrongMuscles: {
          biceps: { state: 'mistake', intensity: 1.0 },
          forearms: { state: 'mistake', intensity: 0.85 },
          front_delt: { state: 'mistake', intensity: 0.65 }
        },
        beaconTarget: 'biceps',
        fixedStepIndex: 1
      },
      {
        id: 'bench_triceps',
        chipLabel: 'Only Feel Triceps',
        triggerMuscles: ['triceps'],
        title: 'Triceps Burning Out Before Chest Works',
        whatWrong:
          'Your grip is too narrow and your elbows are pinned tightly at 0° against your ribs, turning the Bench Press into a close-grip triceps extension.',
        whyPhysio:
          'Tucking elbows completely to your sides eliminates horizontal adduction—the primary biomechanical function of the Pectoralis Major—shifting almost all torque to elbow extension (Triceps).',
        fixes: [
          'Widen your grip slightly (1.5× shoulder width) so forearms are vertical at the bottom.',
          'Open elbow angle to ~45°–60° away from your ribs so upper arms sweep across your chest.',
          'Think about squeezing your biceps/inner elbows toward each other rather than just straightening your elbows.'
        ],
        wrongPose: {
          figurePos: [0, 0.55, 0.34],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.06,
          lumbar: [-0.08, 0, 0],
          thoracic: [-0.14, 0, 0],
          clavicle: [-0.05, -0.15, -0.10],
          shoulder: [0.22, 0.0, 0.16], // Over-tucked tight against ribs
          elbow: [-1.88, 0, 0],
          hip: [0.26, 0, 0.24],
          knee: [1.34, 0, 0]
        },
        wrongMuscles: {
          triceps: { state: 'mistake', intensity: 1.0 },
          chest: { state: 'stabilize', intensity: 0.25 }
        },
        beaconTarget: 'triceps',
        fixedStepIndex: 2
      },
      {
        id: 'bench_neck_traps',
        chipLabel: 'Feel Neck / Upper Traps',
        triggerMuscles: ['upper_traps', 'neck', 'traps'],
        title: 'Neck & Upper Traps Cramping During Press',
        whatWrong:
          'You are shrugging your shoulders up toward your ears and lifting/craning your head off the bench as the weight gets heavy.',
        whyPhysio:
          'Shrugging elevates the clavicles via Upper Trapezius & Sternocleidomastoid, unlocking your scapular shelf and destabilizing the shoulder joint.',
        fixes: [
          'Keep the back of your head resting gently on the pad (don’t crane your neck to watch the bar touch).',
          'Actively push your shoulders DOWN away from your ears using your lats and lower traps.'
        ],
        wrongPose: {
          figurePos: [0, 0.55, 0.34],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.06,
          thoracic: [0.06, 0, 0],
          neck: [0.55, 0, 0], // Craning head forward off bench!
          clavicle: [0.05, 0.18, 0.36], // High shrugged shoulders!
          shoulder: [-0.65, 0, 0.95],
          elbow: [-1.20, 0, 0],
          hip: [0.26, 0, 0.24],
          knee: [1.34, 0, 0]
        },
        wrongMuscles: {
          upper_traps: { state: 'mistake', intensity: 1.0 },
          neck: { state: 'mistake', intensity: 0.95 }
        },
        beaconTarget: 'upper_traps',
        fixedStepIndex: 0
      }
    ]
  },

  incline_dumbbell_press: {
    id: 'incline_dumbbell_press',
    name: 'Incline Dumbbell Press (30°)',
    targetGroup: 'chest',
    equipment: 'incline_dumbbell',
    equipmentLabel: '30° Incline Bench • Dumbbells',
    difficulty: 'Beginner Friendly',
    camera: { pos: [1.45, 1.38, 1.35], target: [0, 0.88, 0.0] },
    primaryNames: 'Upper Chest (Clavicular Pectoralis)',
    secondaryNames: 'Anterior Deltoid, Triceps Brachii',
    stabilizerNames: 'Lower Traps, Rhomboids, Rotator Cuff',
    summary:
      'Setting the bench at a modest 30° incline aligns your humeral path directly with the upward-sloping clavicular chest fibers for upper-chest fullness.',
    steps: [
      {
        title: 'Set 30° Arch & Depress Scapulae',
        phase: 'setup',
        phaseLabel: 'Posture Setup',
        stretchPct: 20,
        contractPct: 30,
        cue: 'Lean onto the 30° pad, lift your upper chest toward the ceiling, and tuck your shoulder blades down and back.',
        tip: 'A proud ribcage turns a steep incline into the exact fiber angle of your upper chest.',
        pose: {
          figurePos: [0, 0, 0],
          pelvisY: 0.50,
          lumbar: [-0.26, 0, 0],
          thoracic: [-0.30, 0, 0],
          neck: [0.35, 0, 0],
          clavicle: [-0.06, -0.20, -0.16],
          shoulder: [-1.05, 0.10, 0.35],
          elbow: [-0.18, 0, 0],
          hip: [-1.15, 0, 0.24],
          knee: [1.48, 0, 0]
        },
        muscles: {
          upper_chest: { state: 'stabilize', intensity: 0.55 },
          lower_traps: { state: 'stabilize', intensity: 0.90 }
        }
      },
      {
        title: 'Deep Stretch Beside Upper Chest',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 96,
        contractPct: 14,
        cue: 'Lower the dumbbells cleanly outside your upper chest with elbows tucked ~45° so the clavicular pec stretches fully.',
        tip: 'Notice the upper chest bundle elongating in deep blue.',
        pose: {
          figurePos: [0, 0, 0],
          pelvisY: 0.50,
          lumbar: [-0.26, 0, 0],
          thoracic: [-0.32, 0, 0],
          neck: [0.35, 0, 0],
          clavicle: [-0.06, -0.24, -0.16],
          shoulder: [0.08, -0.25, 0.85],
          elbow: [-1.68, 0, 0],
          hip: [-1.15, 0, 0.24],
          knee: [1.48, 0, 0]
        },
        muscles: {
          upper_chest: { state: 'stretch', intensity: 1.0 },
          chest: { state: 'stretch', intensity: 0.80 },
          front_delt: { state: 'stretch', intensity: 0.65 },
          lower_traps: { state: 'stabilize', intensity: 0.85 }
        }
      },
      {
        title: 'Converging Press & Upper Pec Squeeze',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 12,
        contractPct: 97,
        cue: 'Press the dumbbells up and slightly inward over your collarbone—squeeze your inner biceps toward your chin without shrugging!',
        tip: 'Bringing the upper arms slightly inward maximizes clavicular pec shortening.',
        pose: {
          figurePos: [0, 0, 0],
          pelvisY: 0.50,
          lumbar: [-0.26, 0, 0],
          thoracic: [-0.30, 0, 0],
          neck: [0.35, 0, 0],
          clavicle: [-0.06, -0.18, -0.16],
          shoulder: [-1.15, 0.22, 0.22],
          elbow: [-0.14, 0, 0],
          hip: [-1.15, 0, 0.24],
          knee: [1.48, 0, 0]
        },
        muscles: {
          upper_chest: { state: 'contract', intensity: 1.0 },
          chest: { state: 'contract', intensity: 0.78 },
          front_delt: { state: 'contract', intensity: 0.60 },
          triceps: { state: 'contract', intensity: 0.75 }
        }
      }
    ],
    mistakes: [
      {
        id: 'inc_front_delt',
        chipLabel: 'Feel Front Delts Taking Over',
        triggerMuscles: ['front_delt', 'shoulders'],
        title: 'Incline Press Turning Into a Shoulder Press',
        whatWrong: 'Bench set too steep (60°+), chest sunken flat, and shoulders shrugging upward as you press.',
        whyPhysio: 'Above 45° with a flat ribcage, shoulder flexion torque shifts heavily from the clavicular pec to the Anterior Deltoid & Upper Traps.',
        fixes: [
          'Use a 30° bench angle (1–2 notches up from flat).',
          'Lift your sternum toward the ceiling and keep shoulder blades pulled down.'
        ],
        wrongPose: {
          figurePos: [0, 0, 0],
          pelvisY: 0.50,
          lumbar: [-0.08, 0, 0],
          thoracic: [-0.05, 0, 0],
          neck: [0.15, 0, 0],
          clavicle: [0.08, 0.20, 0.28],
          shoulder: [-0.65, -0.25, 1.38],
          elbow: [-1.45, 0, 0],
          hip: [-1.15, 0, 0.24],
          knee: [1.48, 0, 0]
        },
        wrongMuscles: {
          front_delt: { state: 'mistake', intensity: 1.0 },
          upper_traps: { state: 'mistake', intensity: 0.85 }
        },
        beaconTarget: 'front_delt',
        fixedStepIndex: 1
      },
      {
        id: 'inc_biceps',
        chipLabel: 'Feel Biceps / Elbow Strain',
        triggerMuscles: ['biceps', 'forearms'],
        title: 'Biceps Tendon Pinching at Bottom of Incline',
        whatWrong: 'Dropping dumbbells with elbows flared behind torso while wrists fold inward.',
        whyPhysio: 'Extreme horizontal abduction with rolled-forward shoulders stretches the biceps tendon tightly over the humeral head.',
        fixes: [
          'Tuck elbows forward ~45° into the scapular plane.',
          'Keep forearms perpendicular to the floor throughout the press.'
        ],
        wrongPose: {
          figurePos: [0, 0, 0],
          pelvisY: 0.50,
          lumbar: [-0.15, 0, 0],
          thoracic: [-0.12, 0, 0],
          clavicle: [0.10, 0.24, 0.14],
          shoulder: [0.20, -0.42, 1.25],
          elbow: [-2.05, 0, 0],
          hip: [-1.15, 0, 0.24],
          knee: [1.48, 0, 0]
        },
        wrongMuscles: {
          biceps: { state: 'mistake', intensity: 1.0 },
          forearms: { state: 'mistake', intensity: 0.80 }
        },
        beaconTarget: 'biceps',
        fixedStepIndex: 1
      }
    ]
  },

  dumbbell_lateral_raise: {
    id: 'dumbbell_lateral_raise',
    name: 'Dumbbell Lateral Raise',
    targetGroup: 'shoulders',
    equipment: 'standing_dumbbell',
    equipmentLabel: 'Dumbbells • Side Delt Isolation',
    difficulty: 'Beginner Essential',
    camera: { pos: [1.25, 1.38, 1.80], target: [0, 1.18, 0] },
    primaryNames: 'Lateral (Side) Deltoid',
    secondaryNames: 'Anterior Deltoid, Supraspinatus',
    stabilizerNames: 'Lower Traps, Core, Forearm Extensors',
    summary:
      'Builds shoulder width ("capped delts") by sweeping the arms out in the scapular plane (~20–30° forward of your torso) while keeping traps relaxed down.',
    steps: [
      {
        title: 'Slight Lean & Depressed Shoulders',
        phase: 'setup',
        phaseLabel: 'Posture Setup',
        stretchPct: 30,
        contractPct: 18,
        cue: 'Hinge forward 10° at the hips, soften your elbows 15°, and push your shoulders DOWN away from your ears.',
        tip: 'Starting with depressed clavicles stops the Upper Traps from hijacking the first 30°.',
        pose: {
          pelvisY: 0.96,
          lumbar: [0.10, 0, 0],
          thoracic: [0.06, 0, 0],
          clavicle: [0, 0.05, -0.14],
          shoulder: [-0.12, 0, 0.14],
          elbow: [-0.26, 0, 0]
        },
        muscles: {
          side_delt: { state: 'stretch', intensity: 0.45 },
          lower_traps: { state: 'stabilize', intensity: 0.85 },
          abs: { state: 'stabilize', intensity: 0.55 }
        }
      },
      {
        title: 'Sweep Out to Shoulder Height — Peak Side Delt',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 10,
        contractPct: 98,
        cue: 'Push the dumbbells AWAY toward the side walls (25° slightly in front of you) until elbows reach shoulder level—keep wrists level with elbows.',
        tip: 'Raising higher than shoulder level rotates the scapula upward and shifts load to Upper Traps!',
        pose: {
          pelvisY: 0.96,
          lumbar: [0.10, 0, 0],
          thoracic: [0.06, 0, 0],
          clavicle: [0, 0.06, -0.06],
          shoulder: [-0.32, 0.15, 1.34],
          elbow: [-0.28, 0, 0]
        },
        muscles: {
          side_delt: { state: 'contract', intensity: 1.0 },
          front_delt: { state: 'contract', intensity: 0.45 },
          rear_delt: { state: 'contract', intensity: 0.40 },
          lower_traps: { state: 'stabilize', intensity: 0.80 }
        }
      },
      {
        title: 'Slow 3-Second Eccentric Lowering',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 88,
        contractPct: 22,
        cue: 'Resist gravity all the way down, stopping 5 cm from your thighs so tension never drops off the side delts.',
        tip: 'Controlled eccentric lowering keeps constant tension on the lateral deltoid fibers.',
        pose: {
          pelvisY: 0.96,
          lumbar: [0.10, 0, 0],
          thoracic: [0.06, 0, 0],
          clavicle: [0, 0.05, -0.15],
          shoulder: [-0.14, 0, 0.22],
          elbow: [-0.26, 0, 0]
        },
        muscles: {
          side_delt: { state: 'stretch', intensity: 0.92 },
          lower_traps: { state: 'stabilize', intensity: 0.75 }
        }
      }
    ],
    mistakes: [
      {
        id: 'lat_upper_traps',
        chipLabel: 'Feel Upper Traps / Neck',
        triggerMuscles: ['upper_traps', 'traps', 'neck'],
        title: 'Upper Traps Shrugging the Weight Instead of Side Delts',
        whatWrong: 'You are shrugging your shoulders up toward your ears and swinging the dumbbells above shoulder height.',
        whyPhysio: 'Elevating the clavicle shortens the Upper Trapezius and rotates the scapula, stealing tension away from glenohumeral abduction (Side Delt).',
        fixes: [
          'Think "push out toward the side walls," NOT "lift up toward the ceiling."',
          'Stop when your elbows reach shoulder height while keeping your neck long.'
        ],
        wrongPose: {
          pelvisY: 0.96,
          lumbar: [-0.08, 0, 0],
          clavicle: [0, 0.10, 0.42], // Huge trap shrug!
          shoulder: [-0.15, 0, 1.58],
          elbow: [-0.75, 0, 0]
        },
        wrongMuscles: {
          upper_traps: { state: 'mistake', intensity: 1.0 },
          neck: { state: 'mistake', intensity: 0.80 },
          side_delt: { state: 'stabilize', intensity: 0.30 }
        },
        beaconTarget: 'upper_traps',
        fixedStepIndex: 1
      },
      {
        id: 'lat_front_delt',
        chipLabel: 'Feel Front Delts Only',
        triggerMuscles: ['front_delt'],
        title: 'Front Delts Taking Over Lateral Raise',
        whatWrong: 'Thumbs are turned steeply upward ("thumbs-up grip") with elbows bent 90° and torso leaning backward.',
        whyPhysio: 'External shoulder rotation (thumbs high) rotates the Anterior Deltoid directly onto the top line of pull against gravity.',
        fixes: [
          'Hinge forward 10° at the hips and keep palms facing the floor (neutral pinky/thumb level).',
          'Lead the lift with your elbows higher than or equal to your wrists.'
        ],
        wrongPose: {
          pelvisY: 0.96,
          lumbar: [-0.14, 0, 0], // Leaning back!
          thoracic: [-0.12, 0, 0],
          shoulder: [-0.75, -0.55, 1.15], // Externally rotated front raise
          elbow: [-1.25, 0, 0]
        },
        wrongMuscles: {
          front_delt: { state: 'mistake', intensity: 1.0 },
          biceps: { state: 'mistake', intensity: 0.60 }
        },
        beaconTarget: 'front_delt',
        fixedStepIndex: 1
      }
    ]
  },

  overhead_press: {
    id: 'overhead_press',
    name: 'Standing Barbell Overhead Press',
    targetGroup: 'shoulders',
    equipment: 'standing_barbell',
    equipmentLabel: 'Barbell • Vertical Push Compound',
    difficulty: 'Intermediate / Beginner',
    camera: { pos: [1.45, 1.42, 1.65], target: [0, 1.25, 0] },
    primaryNames: 'Anterior & Lateral Deltoids',
    secondaryNames: 'Triceps Brachii, Clavicular Upper Chest',
    stabilizerNames: 'Abs, Glutes (Anti-Hyperextension), Serratus & Traps',
    summary:
      'Builds complete shoulder and triceps strength. Squeezing glutes and abs locks your ribcage down so you press vertically instead of bending backward.',
    steps: [
      {
        title: 'Front Rack Brace — Squeeze Glutes & Core',
        phase: 'setup',
        phaseLabel: 'Posture Setup',
        stretchPct: 45,
        contractPct: 25,
        cue: 'Rest the bar on your front delts/collarbone with elbows slightly in front of the bar. Squeeze your glutes and brace your abs tight!',
        tip: 'Glutes + Abs form a rigid pillar to protect your lumbar spine.',
        pose: {
          pelvisY: 0.96,
          clavicle: [0, -0.05, -0.05],
          shoulder: [-0.65, 0.25, 0.42],
          elbow: [-2.18, 0, 0],
          knee: [0.05, 0, 0]
        },
        muscles: {
          front_delt: { state: 'stretch', intensity: 0.65 },
          abs: { state: 'stabilize', intensity: 0.90 },
          glutes: { state: 'stabilize', intensity: 0.85 }
        }
      },
      {
        title: 'Press Past Forehead & Stack Overhead',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 12,
        contractPct: 98,
        cue: 'Tuck your chin slightly back as the bar passes, then push your head "through the window" so the bar locks directly above your mid-foot.',
        tip: 'Full overhead lockout strongly contracts Anterior & Side Delts plus Triceps.',
        pose: {
          pelvisY: 0.96,
          neck: [0.02, 0, 0],
          clavicle: [0, 0.05, 0.22],
          shoulder: [-2.88, 0.15, 0.22],
          elbow: [-0.10, 0, 0]
        },
        muscles: {
          front_delt: { state: 'contract', intensity: 1.0 },
          side_delt: { state: 'contract', intensity: 0.90 },
          triceps: { state: 'contract', intensity: 0.88 },
          upper_chest: { state: 'contract', intensity: 0.65 },
          abs: { state: 'stabilize', intensity: 0.90 },
          glutes: { state: 'stabilize', intensity: 0.85 }
        }
      },
      {
        title: 'Controlled Eccentric Return to Collarbone',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 90,
        contractPct: 20,
        cue: 'Lower the bar smoothly back to your collarbone, letting elbows track forward (not flared behind you) for a clean front-delt stretch.',
        tip: 'Forward elbows at the bottom load the delts safely.',
        pose: {
          pelvisY: 0.96,
          shoulder: [-0.58, 0.22, 0.48],
          elbow: [-2.22, 0, 0]
        },
        muscles: {
          front_delt: { state: 'stretch', intensity: 0.92 },
          triceps: { state: 'stretch', intensity: 0.78 },
          abs: { state: 'stabilize', intensity: 0.85 }
        }
      }
    ],
    mistakes: [
      {
        id: 'ohp_lower_back',
        chipLabel: 'Feel Lower Back Pain',
        triggerMuscles: ['lower_back'],
        title: 'Lower Back Hyperextending ("Standing Incline Press")',
        whatWrong: 'Your abs and glutes are relaxed, causing your ribs to flare upward and your lumbar spine to arch sharply backward.',
        whyPhysio: 'Excessive lumbar extension compresses the posterior spinal facet joints under axial overhead load.',
        fixes: [
          'Squeeze your glutes as hard as possible before pressing.',
          'Exhale slightly to pull your bottom ribs down over your belt buckle.'
        ],
        wrongPose: {
          pelvisY: 0.95,
          pelvis: [0.22, 0, 0],
          lumbar: [-0.38, 0, 0], // Severe back arch!
          thoracic: [-0.28, 0, 0],
          shoulder: [-2.35, 0.10, 0.45],
          elbow: [-0.35, 0, 0]
        },
        wrongMuscles: {
          lower_back: { state: 'mistake', intensity: 1.0 },
          front_delt: { state: 'contract', intensity: 0.45 }
        },
        beaconTarget: 'lower_back',
        fixedStepIndex: 1
      }
    ]
  },

  lat_pulldown: {
    id: 'lat_pulldown',
    name: 'Wide-Grip Lat Pulldown',
    targetGroup: 'lats',
    equipment: 'lat_pulldown',
    equipmentLabel: 'Cable Pulldown • Back Width',
    difficulty: 'Beginner Essential',
    camera: { pos: [-1.45, 1.38, -1.42], target: [0, 1.05, 0.05] },
    primaryNames: 'Latissimus Dorsi',
    secondaryNames: 'Lower & Mid Trapezius, Rear Deltoid, Biceps',
    stabilizerNames: 'Core, Rotator Cuff',
    summary:
      'Teaches vertical pulling mechanics. Initiating every rep by pulling your shoulder blades down before bending your elbows unlocks real back width.',
    steps: [
      {
        title: 'Overhead Stretch & Scapular Depression',
        phase: 'stretch',
        phaseLabel: 'Stretch → Setup',
        stretchPct: 95,
        contractPct: 20,
        cue: 'Let the cable gently stretch your lats overhead, then FIRST pull your shoulders DOWN away from your ears (scapular depression) while lifting your chest 15°.',
        tip: 'Feel the deep stretch from your armpits all the way down toward your waist!',
        pose: {
          pelvisY: 0.49,
          lumbar: [-0.10, 0, 0],
          thoracic: [-0.16, 0, 0],
          clavicle: [0, -0.08, 0.14],
          shoulder: [-2.55, 0.10, 0.52],
          elbow: [-0.22, 0, 0],
          hip: [-1.32, 0, 0.18],
          knee: [1.45, 0, 0]
        },
        muscles: {
          lats: { state: 'stretch', intensity: 1.0 },
          lower_traps: { state: 'stabilize', intensity: 0.85 },
          biceps: { state: 'stretch', intensity: 0.45 }
        }
      },
      {
        title: 'Drive Elbows Down Toward Hips',
        phase: 'contract',
        phaseLabel: 'Concentric Pull',
        stretchPct: 35,
        contractPct: 82,
        cue: 'Keep your chest proud and drive your elbows straight down in line with your torso—pretend your hands are weightless hooks.',
        tip: 'Leading with elbows—not curling wrists—transfers load directly into Latissimus Dorsi.',
        pose: {
          pelvisY: 0.49,
          lumbar: [-0.12, 0, 0],
          thoracic: [-0.22, 0, 0],
          clavicle: [0, -0.18, -0.16],
          shoulder: [-1.25, 0.05, 0.78],
          elbow: [-1.25, 0, 0],
          hip: [-1.32, 0, 0.18],
          knee: [1.45, 0, 0]
        },
        muscles: {
          lats: { state: 'contract', intensity: 0.85 },
          traps: { state: 'contract', intensity: 0.70 },
          lower_traps: { state: 'contract', intensity: 0.85 },
          biceps: { state: 'contract', intensity: 0.50 }
        }
      },
      {
        title: 'Upper Chest Touch — Peak Lat Squeeze',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 10,
        contractPct: 99,
        cue: 'Bring the bar to your collarbone with elbows tucked toward your ribs and shoulder blades depressed—do NOT roll your shoulders forward at the bottom!',
        tip: 'Pause 1 second squeezing your armpits down toward your hips.',
        pose: {
          pelvisY: 0.49,
          lumbar: [-0.14, 0, 0],
          thoracic: [-0.26, 0, 0], // Proud arched upper back
          clavicle: [-0.06, -0.24, -0.22], // Depressed & retracted!
          shoulder: [-0.25, 0.05, 0.45],
          elbow: [-2.05, 0, 0],
          hip: [-1.32, 0, 0.18],
          knee: [1.45, 0, 0]
        },
        muscles: {
          lats: { state: 'contract', intensity: 1.0 },
          lower_traps: { state: 'contract', intensity: 0.92 },
          traps: { state: 'contract', intensity: 0.82 },
          rear_delt: { state: 'contract', intensity: 0.68 },
          biceps: { state: 'contract', intensity: 0.55 }
        }
      }
    ],
    mistakes: [
      {
        id: 'lat_biceps_forearms',
        chipLabel: 'Only Feel Biceps / Forearms',
        triggerMuscles: ['biceps', 'forearms'],
        title: 'Biceps & Forearms Burning Out With Zero Back Feel',
        whatWrong: 'Death-gripping the bar, flexing your wrists, and rounding your shoulders forward at the bottom to push the bar toward your stomach.',
        whyPhysio: 'When your shoulders roll forward and chest caves in, shoulder extension stops early and your Biceps & Forearm Flexors try to finish the pull.',
        fixes: [
          'Use a thumbless "hook grip" (thumbs over the bar) and relax your wrists straight.',
          'Lift your sternum UP toward the bar and stop pulling at collarbone height with elbows pointing down, not backward.'
        ],
        wrongPose: {
          pelvisY: 0.49,
          lumbar: [0.15, 0, 0],
          thoracic: [0.24, 0, 0], // Rounded hunched upper back!
          clavicle: [0.12, 0.28, 0.22], // Rolled forward & shrugged shoulders!
          shoulder: [0.18, 0.20, 0.55],
          elbow: [-2.35, 0, 0],
          wrist: [-0.55, 0, 0], // Curling wrists!
          hip: [-1.32, 0, 0.18],
          knee: [1.45, 0, 0]
        },
        wrongMuscles: {
          biceps: { state: 'mistake', intensity: 1.0 },
          forearms: { state: 'mistake', intensity: 0.95 },
          front_delt: { state: 'mistake', intensity: 0.65 },
          lats: { state: 'stabilize', intensity: 0.20 }
        },
        beaconTarget: 'biceps',
        fixedStepIndex: 2
      },
      {
        id: 'lat_traps_neck',
        chipLabel: 'Feel Neck / Upper Traps',
        triggerMuscles: ['upper_traps', 'neck'],
        title: 'Upper Traps & Neck Straining During Pulldown',
        whatWrong: 'Starting the pull with shrugged shoulders and pulling the bar behind your neck.',
        whyPhysio: 'Pulling behind the neck forces extreme external rotation and cervical forward head posture, overloading the upper traps and rotator cuff.',
        fixes: [
          'Always pull to the FRONT of your collarbone, never behind your neck.',
          'Initiate every rep by pulling your shoulder blades DOWN before your elbows bend.'
        ],
        wrongPose: {
          pelvisY: 0.49,
          neck: [0.55, 0, 0], // Forward head ducking for behind-neck pull!
          clavicle: [0, 0.05, 0.35],
          shoulder: [-0.45, -0.35, 1.15],
          elbow: [-2.15, 0, 0],
          hip: [-1.32, 0, 0.18],
          knee: [1.45, 0, 0]
        },
        wrongMuscles: {
          upper_traps: { state: 'mistake', intensity: 1.0 },
          neck: { state: 'mistake', intensity: 0.95 }
        },
        beaconTarget: 'upper_traps',
        fixedStepIndex: 2
      }
    ]
  },

  barbell_row: {
    id: 'barbell_row',
    name: 'Barbell Bent-Over Row',
    targetGroup: 'traps',
    equipment: 'standing_barbell',
    equipmentLabel: 'Barbell • Upper Back & Thickness',
    difficulty: 'Beginner / Intermediate',
    camera: { pos: [-1.45, 1.25, 1.35], target: [0, 0.95, 0] },
    primaryNames: 'Mid/Lower Trapezius, Rhomboids, Latissimus Dorsi',
    secondaryNames: 'Rear Deltoid, Biceps Brachii',
    stabilizerNames: 'Erector Spinae (Lower Back), Hamstrings, Core',
    summary:
      'Builds dense upper-back thickness and posture strength. Maintaining a crisp hip hinge lets your shoulder blades protract for stretch and retract for contraction.',
    steps: [
      {
        title: '45° Hip Hinge & Neutral Spine Brace',
        phase: 'setup',
        phaseLabel: 'Posture Setup',
        stretchPct: 40,
        contractPct: 25,
        cue: 'Push your hips back with soft knees until your torso is ~45° to the floor. Brace your core 360° so your lower back stays flat.',
        tip: 'Hamstrings and Erector Spinae hold your torso rock-solid.',
        pose: {
          pelvisY: 0.88,
          pelvis: [0.62, 0, 0],
          lumbar: [0.05, 0, 0],
          thoracic: [0.04, 0, 0],
          neck: [-0.35, 0, 0],
          clavicle: [0, 0.12, -0.05],
          shoulder: [-0.62, 0, 0.22],
          elbow: [-0.15, 0, 0],
          hip: [-0.68, 0, 0.06],
          knee: [0.42, 0, 0],
          ankle: [-0.18, 0, 0]
        },
        muscles: {
          lower_back: { state: 'stabilize', intensity: 0.85 },
          hamstrings: { state: 'stabilize', intensity: 0.75 },
          abs: { state: 'stabilize', intensity: 0.80 },
          traps: { state: 'stretch', intensity: 0.55 }
        }
      },
      {
        title: 'Protract Scapulae — Full Rhomboid & Trap Stretch',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 95,
        contractPct: 12,
        cue: 'Let your shoulder blades wrap smoothly around your ribcage at the bottom WITHOUT rounding your lower spine!',
        tip: 'Allowing scapular protraction doubles the stretch on Rhomboids & Mid Traps.',
        pose: {
          pelvisY: 0.88,
          pelvis: [0.65, 0, 0],
          lumbar: [0.06, 0, 0],
          thoracic: [0.08, 0, 0],
          neck: [-0.35, 0, 0],
          clavicle: [0.08, 0.28, -0.05], // Protracted stretch!
          shoulder: [-0.72, 0, 0.18],
          elbow: [-0.08, 0, 0],
          hip: [-0.70, 0, 0.06],
          knee: [0.42, 0, 0],
          ankle: [-0.18, 0, 0]
        },
        muscles: {
          traps: { state: 'stretch', intensity: 1.0 },
          lower_traps: { state: 'stretch', intensity: 0.90 },
          lats: { state: 'stretch', intensity: 0.88 },
          rear_delt: { state: 'stretch', intensity: 0.70 },
          lower_back: { state: 'stabilize', intensity: 0.85 }
        }
      },
      {
        title: 'Row to Lower Ribs — Pinch Shoulder Blades',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 10,
        contractPct: 98,
        cue: 'Drive your elbows past your torso at a 45° angle and squeeze your shoulder blades tightly together at the top.',
        tip: 'Crimson glow across Mid Traps, Rhomboids, Lats & Rear Delts!',
        pose: {
          pelvisY: 0.88,
          pelvis: [0.62, 0, 0],
          lumbar: [0.02, 0, 0],
          thoracic: [-0.06, 0, 0],
          neck: [-0.35, 0, 0],
          clavicle: [-0.06, -0.28, -0.14], // Hard scapular retraction!
          shoulder: [0.48, 0, 0.65],
          elbow: [-1.75, 0, 0],
          hip: [-0.68, 0, 0.06],
          knee: [0.42, 0, 0],
          ankle: [-0.18, 0, 0]
        },
        muscles: {
          traps: { state: 'contract', intensity: 1.0 },
          lower_traps: { state: 'contract', intensity: 0.95 },
          lats: { state: 'contract', intensity: 0.90 },
          rear_delt: { state: 'contract', intensity: 0.88 },
          biceps: { state: 'contract', intensity: 0.55 },
          lower_back: { state: 'stabilize', intensity: 0.85 }
        }
      }
    ],
    mistakes: [
      {
        id: 'row_lower_back',
        chipLabel: 'Lower Back Pain',
        triggerMuscles: ['lower_back'],
        title: 'Lower Back Rounding & Aching During Rows',
        whatWrong: 'Bending from your waist with a rounded lumbar spine instead of hinging your hips back to load your hamstrings.',
        whyPhysio: 'Flexing the lumbar spine under forward shear disables spinal ligament locking and overloads the Erector Spinae.',
        fixes: [
          'Push your hips further BACK so your weight sits over mid-foot and hamstrings share the load.',
          'Brace your abs hard before lifting and keep your chest proud.'
        ],
        wrongPose: {
          pelvisY: 0.90,
          pelvis: [0.35, 0, 0],
          lumbar: [0.48, 0, 0], // Rounded lower back!
          thoracic: [0.32, 0, 0],
          shoulder: [-0.55, 0, 0.22],
          elbow: [-0.45, 0, 0],
          hip: [-0.35, 0, 0.05],
          knee: [0.22, 0, 0]
        },
        wrongMuscles: {
          lower_back: { state: 'mistake', intensity: 1.0 }
        },
        beaconTarget: 'lower_back',
        fixedStepIndex: 0
      },
      {
        id: 'row_biceps_traps',
        chipLabel: 'Feel Biceps / Upper Traps',
        triggerMuscles: ['biceps', 'upper_traps'],
        title: 'Standing Too Upright & Shrugging With Biceps',
        whatWrong: 'Standing nearly vertical (75°) and curling the bar into your chest while shrugging your ears.',
        whyPhysio: 'An upright torso turns a horizontal row into an upright shrug + bicep curl, starving the mid-back and lats.',
        fixes: [
          'Hinge forward to ~45° and pull toward your lower ribs/belly button, not your collarbone.',
          'Keep shoulders depressed away from your ears.'
        ],
        wrongPose: {
          pelvisY: 0.94,
          pelvis: [0.18, 0, 0],
          clavicle: [0, 0.05, 0.36], // Shrug!
          shoulder: [-0.15, 0, 0.35],
          elbow: [-1.95, 0, 0],
          hip: [-0.20, 0, 0.05],
          knee: [0.15, 0, 0]
        },
        wrongMuscles: {
          upper_traps: { state: 'mistake', intensity: 1.0 },
          biceps: { state: 'mistake', intensity: 0.92 }
        },
        beaconTarget: 'upper_traps',
        fixedStepIndex: 2
      }
    ]
  },

  dumbbell_curl: {
    id: 'dumbbell_curl',
    name: 'Standing Supinating Dumbbell Curl',
    targetGroup: 'biceps',
    equipment: 'standing_dumbbell',
    equipmentLabel: 'Dumbbells • Biceps Isolation',
    difficulty: 'Beginner Essential',
    camera: { pos: [1.18, 1.28, 1.55], target: [0, 1.12, 0] },
    primaryNames: 'Biceps Brachii (Short & Long Heads)',
    secondaryNames: 'Brachialis, Brachioradialis (Forearms)',
    stabilizerNames: 'Rear Deltoid, Scapular Retractors, Core',
    summary:
      'Isolates both elbow flexion and forearm supination. Keeping your upper arm vertical while fully lengthening at the bottom maximizes bicep peak.',
    steps: [
      {
        title: 'Full Bottom Extension — Deep Bicep Stretch',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 96,
        contractPct: 10,
        cue: 'Stand tall, pull shoulders gently back, and flex your triceps for 0.5s at the bottom so the biceps start from a true full stretch.',
        tip: 'Contracting triceps reciprocally relaxes and stretches the biceps fully.',
        pose: {
          pelvisY: 0.96,
          clavicle: [0, -0.10, -0.08],
          shoulder: [0.06, 0, 0.14],
          elbow: [-0.06, 0, 0]
        },
        muscles: {
          biceps: { state: 'stretch', intensity: 1.0 },
          triceps: { state: 'stabilize', intensity: 0.50 },
          traps: { state: 'stabilize', intensity: 0.55 }
        }
      },
      {
        title: 'Curl & Supinate — Elbows Pinned at Sides',
        phase: 'contract',
        phaseLabel: 'Concentric Curl',
        stretchPct: 40,
        contractPct: 78,
        cue: 'Curl the dumbbells smoothly upward while twisting your palms skyward (pinky turned slightly higher than thumb)—do NOT let elbows swing forward!',
        tip: 'Supination recruits both heads of Biceps Brachii maximally.',
        pose: {
          pelvisY: 0.96,
          clavicle: [0, -0.10, -0.08],
          shoulder: [0.02, 0, 0.14],
          elbow: [-1.35, -0.25, 0],
          wrist: [0, -0.20, 0]
        },
        muscles: {
          biceps: { state: 'contract', intensity: 0.82 },
          forearms: { state: 'contract', intensity: 0.55 },
          abs: { state: 'stabilize', intensity: 0.50 }
        }
      },
      {
        title: 'Top Squeeze — Peak Bicep Contraction',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 8,
        contractPct: 99,
        cue: 'Stop just before your elbows float forward so gravity still pulls against the biceps, and squeeze hard for 1 second!',
        tip: 'Notice the Biceps Brachii belly visibly thickening at peak contraction!',
        pose: {
          pelvisY: 0.96,
          clavicle: [0, -0.12, -0.10],
          shoulder: [-0.08, 0, 0.14], // Upper arm stays vertical!
          elbow: [-2.22, -0.35, 0],
          wrist: [0, -0.25, 0]
        },
        muscles: {
          biceps: { state: 'contract', intensity: 1.0 },
          forearms: { state: 'contract', intensity: 0.62 },
          rear_delt: { state: 'stabilize', intensity: 0.60 }
        }
      }
    ],
    mistakes: [
      {
        id: 'curl_front_delt',
        chipLabel: 'Feel Front Delts / Shoulder',
        triggerMuscles: ['front_delt', 'shoulders'],
        title: 'Swinging Elbows Forward (Front Delt Curl)',
        whatWrong: 'Driving your elbows way out in front of your chest so the dumbbells rest effortlessly on top of your bones at the top.',
        whyPhysio: 'Swinging the humerus forward turns the curl into shoulder flexion (Anterior Deltoid) and puts forearms vertical where gravity exerts zero torque on the biceps.',
        fixes: [
          'Glue your elbows to the sides of your ribs throughout the curl.',
          'Contract your rear delts slightly to hold your upper arm vertical.'
        ],
        wrongPose: {
          pelvisY: 0.96,
          lumbar: [-0.16, 0, 0], // Momentum lean back!
          shoulder: [-0.92, 0, 0.18], // Elbows swung high in front!
          elbow: [-2.15, 0, 0]
        },
        wrongMuscles: {
          front_delt: { state: 'mistake', intensity: 1.0 },
          lower_back: { state: 'mistake', intensity: 0.72 },
          biceps: { state: 'stabilize', intensity: 0.30 }
        },
        beaconTarget: 'front_delt',
        fixedStepIndex: 2
      },
      {
        id: 'curl_forearms',
        chipLabel: 'Forearms Cramping First',
        triggerMuscles: ['forearms'],
        title: 'Forearms Burning Out Before Biceps',
        whatWrong: 'Cupping/curling your wrists hard inward toward your forearms before bending your elbows.',
        whyPhysio: 'Active wrist flexion maximally recruits Flexor Carpi Radialis/Ulnaris and causes "active insufficiency" that weakens grip & elbow flexion.',
        fixes: [
          'Keep your wrists neutral or extended back 10° so the weight pulls directly on the biceps insertion.',
          'Hold the dumbbell gently in your fingers rather than crushing the handle.'
        ],
        wrongPose: {
          pelvisY: 0.96,
          shoulder: [-0.05, 0, 0.16],
          elbow: [-1.55, 0, 0],
          wrist: [-0.72, 0, 0] // Strongly cupped wrist!
        },
        wrongMuscles: {
          forearms: { state: 'mistake', intensity: 1.0 }
        },
        beaconTarget: 'forearms',
        fixedStepIndex: 1
      }
    ]
  },

  cable_tricep_pushdown: {
    id: 'cable_tricep_pushdown',
    name: 'Cable Tricep Pushdown',
    targetGroup: 'triceps',
    equipment: 'cable_pushdown',
    equipmentLabel: 'High Cable • Triceps Isolation',
    difficulty: 'Beginner Essential',
    camera: { pos: [1.38, 1.30, 1.25], target: [0, 1.10, 0.08] },
    primaryNames: 'Triceps Brachii (Lateral, Medial & Long Heads)',
    secondaryNames: 'Anconeus',
    stabilizerNames: 'Lats, Lower Traps, Abs',
    summary:
      'Isolates pure elbow extension. Locking your shoulder blades down and hinging slightly forward gives your forearms clean room to straighten completely.',
    steps: [
      {
        title: 'Top Eccentric Stretch — Elbows Pinned',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 94,
        contractPct: 12,
        cue: 'Step back slightly, hinge forward 15°, lock shoulders down, and let your forearms rise until biceps & forearms touch—without elbows floating up!',
        tip: 'Full elbow flexion stretches all three heads of Triceps Brachii.',
        pose: {
          pelvisY: 0.95,
          pelvis: [0.16, 0, 0],
          thoracic: [0.05, 0, 0],
          clavicle: [0, -0.14, -0.14],
          shoulder: [0.08, 0, 0.16],
          elbow: [-2.18, 0, 0],
          knee: [0.12, 0, 0]
        },
        muscles: {
          triceps: { state: 'stretch', intensity: 1.0 },
          lats: { state: 'stabilize', intensity: 0.70 },
          abs: { state: 'stabilize', intensity: 0.65 }
        }
      },
      {
        title: 'Full Lockout Extension — Peak Tricep Squeeze',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 8,
        contractPct: 99,
        cue: 'Press the handle straight down and slightly back past your thighs until your elbows lock 100% straight—hold the horseshoe squeeze for 1 second!',
        tip: 'Slight shoulder extension (upper arm 5° behind torso) peaks the Long Head of the Triceps!',
        pose: {
          pelvisY: 0.95,
          pelvis: [0.16, 0, 0],
          thoracic: [0.04, 0, 0],
          clavicle: [0, -0.16, -0.16],
          shoulder: [0.18, 0, 0.18],
          elbow: [-0.04, 0, 0],
          knee: [0.12, 0, 0]
        },
        muscles: {
          triceps: { state: 'contract', intensity: 1.0 },
          lats: { state: 'stabilize', intensity: 0.75 },
          rear_delt: { state: 'stabilize', intensity: 0.60 }
        }
      }
    ],
    mistakes: [
      {
        id: 'tri_shoulders_chest',
        chipLabel: 'Feel Shoulders / Chest Pressing',
        triggerMuscles: ['front_delt', 'chest', 'upper_traps'],
        title: 'Hunching Over & Pressing With Chest / Shoulders',
        whatWrong: 'Standing too close, flaring elbows wide, and hunching your shoulders over the handle to push down with body weight.',
        whyPhysio: 'Hunching forward turns an elbow-extension isolation into an internal-rotation chest/delt dip.',
        fixes: [
          'Take half a step back from the cable stack.',
          'Lift your chest proud, pull shoulders down & back, and keep elbows tucked by your ribs.'
        ],
        wrongPose: {
          pelvisY: 0.94,
          thoracic: [0.35, 0, 0], // Hunched over handle!
          clavicle: [0.15, 0.30, 0.25],
          shoulder: [-0.45, -0.30, 0.72], // Flared elbows forward!
          elbow: [-1.15, 0, 0]
        },
        wrongMuscles: {
          front_delt: { state: 'mistake', intensity: 1.0 },
          chest: { state: 'mistake', intensity: 0.85 },
          upper_traps: { state: 'mistake', intensity: 0.75 }
        },
        beaconTarget: 'front_delt',
        fixedStepIndex: 1
      }
    ]
  },

  barbell_squat: {
    id: 'barbell_squat',
    name: 'Barbell Back Squat',
    targetGroup: 'quads',
    equipment: 'squat_barbell',
    equipmentLabel: 'Barbell • Lower Body Compound',
    difficulty: 'Beginner Essential',
    camera: { pos: [1.65, 1.05, 1.55], target: [0, 0.78, 0] },
    primaryNames: 'Quadriceps (Vastus Lateralis, Medialis, Rectus Femoris)',
    secondaryNames: 'Gluteus Maximus, Adductor Magnus',
    stabilizerNames: 'Abs & Obliques, Erector Spinae, Upper Back Shelf',
    summary:
      'The king of lower-body mechanics. Breaking simultaneously at the hips and knees while keeping mid-foot balance gives deep quad stretch and powerful glute-quad drive.',
    steps: [
      {
        title: 'Upper-Back Shelf & 360° Core Brace',
        phase: 'setup',
        phaseLabel: 'Posture Setup',
        stretchPct: 15,
        contractPct: 25,
        cue: 'Pinch your shoulder blades to create a muscular trap shelf for the bar, take a big belly breath into your belt, and grip the floor with your tripod feet.',
        tip: 'Stacking ribcage directly over pelvis protects your spine before descending.',
        pose: {
          pelvisY: 0.95,
          clavicle: [0, -0.22, -0.05],
          shoulder: [0.22, -0.35, 0.85],
          elbow: [-2.15, 0, 0],
          hip: [-0.06, 0, 0.14],
          knee: [0.08, 0, 0]
        },
        muscles: {
          abs: { state: 'stabilize', intensity: 0.92 },
          obliques: { state: 'stabilize', intensity: 0.85 },
          lower_back: { state: 'stabilize', intensity: 0.85 },
          traps: { state: 'stabilize', intensity: 0.80 }
        }
      },
      {
        title: 'Deep Squat Bottom — Maximum Quad & Glute Stretch',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 98,
        contractPct: 18,
        cue: 'Break at hips and knees TOGETHER—sit DOWN between your heels while letting knees track cleanly over your 2nd/3rd toes.',
        tip: 'Deep knee flexion puts Quadriceps into peak stretch under load!',
        pose: {
          pelvisY: 0.56,
          pelvisZ: -0.08,
          pelvis: [0.42, 0, 0],
          lumbar: [-0.04, 0, 0],
          thoracic: [-0.06, 0, 0],
          neck: [-0.22, 0, 0],
          clavicle: [0, -0.22, -0.05],
          shoulder: [0.22, -0.35, 0.85],
          elbow: [-2.15, 0, 0],
          hip: [-1.85, 0, 0.26],
          knee: [1.95, 0, 0],
          ankle: [-0.48, 0, 0]
        },
        muscles: {
          quads: { state: 'stretch', intensity: 1.0 },
          glutes: { state: 'stretch', intensity: 0.95 },
          abs: { state: 'stabilize', intensity: 0.92 },
          lower_back: { state: 'stabilize', intensity: 0.88 }
        }
      },
      {
        title: 'Drive Floor Away — Chest & Hips Rise Together',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 12,
        contractPct: 98,
        cue: 'Push the whole foot through the floor so your shoulders and hips rise at the exact same speed to tall lockout!',
        tip: 'Simultaneous knee and hip extension fires Quads & Glutes together.',
        pose: {
          pelvisY: 0.95,
          clavicle: [0, -0.22, -0.05],
          shoulder: [0.22, -0.35, 0.85],
          elbow: [-2.15, 0, 0],
          hip: [-0.04, 0, 0.14],
          knee: [0.05, 0, 0]
        },
        muscles: {
          quads: { state: 'contract', intensity: 1.0 },
          glutes: { state: 'contract', intensity: 0.92 },
          abs: { state: 'stabilize', intensity: 0.85 }
        }
      }
    ],
    mistakes: [
      {
        id: 'squat_lower_back',
        chipLabel: 'Feel Lower Back ("Good-Morning Squat")',
        triggerMuscles: ['lower_back', 'hamstrings'],
        title: 'Hips Shooting Up First & Folding Over Into Lower Back',
        whatWrong: 'Out of the bottom, your hips shoot straight up while your chest collapses forward, forcing your lower back to lever the bar upright.',
        whyPhysio: 'Early knee extension without hip extension shifts the bar forward of mid-foot and multiplies moment-arm torque on the lumbar spine.',
        fixes: [
          'Drive your upper back UP into the bar as you leave the bottom.',
          'Push your knees slightly forward/outward out of the hole to keep quads engaged.'
        ],
        wrongPose: {
          pelvisY: 0.78,
          pelvisZ: -0.14,
          pelvis: [0.95, 0, 0], // Torso folded flat!
          lumbar: [0.22, 0, 0],
          shoulder: [0.22, -0.35, 0.85],
          elbow: [-2.15, 0, 0],
          hip: [-1.35, 0, 0.18],
          knee: [0.85, 0, 0],
          ankle: [-0.15, 0, 0]
        },
        wrongMuscles: {
          lower_back: { state: 'mistake', intensity: 1.0 },
          hamstrings: { state: 'mistake', intensity: 0.72 },
          quads: { state: 'stabilize', intensity: 0.25 }
        },
        beaconTarget: 'lower_back',
        fixedStepIndex: 1
      },
      {
        id: 'squat_calves_knees',
        chipLabel: 'Heels Lifting / Knee Pain',
        triggerMuscles: ['calves'],
        title: 'Tipping Onto Toes With Heels Peeling Off Floor',
        whatWrong: 'Initiating with knees shooting far forward while heels lift off the ground.',
        whyPhysio: 'Losing heel contact shifts the center of mass past your toes, overloading the patellar tendon and calves while losing glute drive.',
        fixes: [
          'Keep equal pressure across big toe, pinky toe, and heel ("tripod foot").',
          'Elevate heels slightly on small 2.5 kg plates if ankle mobility is tight.'
        ],
        wrongPose: {
          pelvisY: 0.64,
          pelvisZ: 0.10,
          pelvis: [0.15, 0, 0],
          shoulder: [0.22, -0.35, 0.85],
          elbow: [-2.15, 0, 0],
          hip: [-1.45, 0, 0.12],
          knee: [2.15, 0, 0],
          ankle: [-0.72, 0, 0]
        },
        wrongMuscles: {
          calves: { state: 'mistake', intensity: 1.0 },
          quads: { state: 'mistake', intensity: 0.70 }
        },
        beaconTarget: 'calves',
        fixedStepIndex: 1
      }
    ]
  },

  romanian_deadlift: {
    id: 'romanian_deadlift',
    name: 'Romanian Deadlift (RDL)',
    targetGroup: 'hamstrings',
    equipment: 'standing_barbell',
    equipmentLabel: 'Barbell • Posterior Chain Hinge',
    difficulty: 'Beginner Essential',
    camera: { pos: [1.68, 1.02, 1.15], target: [0, 0.82, 0] },
    primaryNames: 'Hamstrings (Biceps Femoris, Semitendinosus) & Gluteus Maximus',
    secondaryNames: 'Adductor Magnus',
    stabilizerNames: 'Erector Spinae, Lats (Bar Close), Traps, Core',
    summary:
      'Pure hip-hinge mastery. Pushing your hips straight backward with soft, fixed knees stretches the hamstrings deeply before driving hips forward.',
    steps: [
      {
        title: 'Tall Brace, Soft Knees & Lats Engaged',
        phase: 'setup',
        phaseLabel: 'Posture Setup',
        stretchPct: 18,
        contractPct: 25,
        cue: 'Unlock your knees ~15–20° (and freeze that knee angle!), brace your core, and gently pull the bar against your thighs with your lats.',
        tip: 'Lats keep the barbell shaving your legs so it never drifts forward.',
        pose: {
          pelvisY: 0.94,
          clavicle: [0, -0.14, -0.10],
          shoulder: [0.06, 0, 0.12],
          elbow: [-0.06, 0, 0],
          hip: [-0.14, 0, 0.08],
          knee: [0.26, 0, 0],
          ankle: [-0.12, 0, 0]
        },
        muscles: {
          lats: { state: 'stabilize', intensity: 0.82 },
          abs: { state: 'stabilize', intensity: 0.85 },
          lower_back: { state: 'stabilize', intensity: 0.80 }
        }
      },
      {
        title: 'Push Hips Back — Maximum Hamstring Stretch',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 99,
        contractPct: 14,
        cue: 'Push your tailbone straight toward the wall behind you! Stop the exact moment your hips stop moving backward (usually mid-shin)—don’t chase the floor by rounding your spine!',
        tip: 'Deep blue glow shows extreme eccentric stretch across Hamstrings & Glutes.',
        pose: {
          pelvisY: 0.86,
          pelvisZ: -0.16,
          pelvis: [1.08, 0, 0],
          lumbar: [0.0, 0, 0], // Flat neutral spine!
          thoracic: [-0.05, 0, 0],
          neck: [-0.35, 0, 0],
          clavicle: [0, -0.12, -0.10],
          shoulder: [-0.95, 0, 0.12], // Arms hang vertically shaving shins!
          elbow: [-0.05, 0, 0],
          hip: [-1.22, 0, 0.08],
          knee: [0.28, 0, 0], // Fixed soft knee!
          ankle: [0.08, 0, 0]
        },
        muscles: {
          hamstrings: { state: 'stretch', intensity: 1.0 },
          glutes: { state: 'stretch', intensity: 0.92 },
          lower_back: { state: 'stabilize', intensity: 0.88 },
          lats: { state: 'stabilize', intensity: 0.82 }
        }
      },
      {
        title: 'Drive Hips Forward — Hamstring & Glute Contraction',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 10,
        contractPct: 97,
        cue: 'Push the floor down through your heels and drive your hips forward to meet the bar—finish tall without leaning backward!',
        tip: 'Powerful concentric hip extension contracts Hamstrings & Glutes.',
        pose: {
          pelvisY: 0.95,
          clavicle: [0, -0.14, -0.10],
          shoulder: [0.05, 0, 0.12],
          elbow: [-0.06, 0, 0],
          hip: [-0.04, 0, 0.08],
          knee: [0.18, 0, 0],
          ankle: [-0.08, 0, 0]
        },
        muscles: {
          hamstrings: { state: 'contract', intensity: 1.0 },
          glutes: { state: 'contract', intensity: 0.96 },
          lower_back: { state: 'stabilize', intensity: 0.80 }
        }
      }
    ],
    mistakes: [
      {
        id: 'rdl_lower_back',
        chipLabel: 'Lower Back Pain / No Hamstring Stretch',
        triggerMuscles: ['lower_back'],
        title: 'Rounding Spine & Letting Bar Drift Away From Shins',
        whatWrong: 'Lowering the bar all the way to your toes by curving your lower back after your hips stopped moving back, with the bar hanging inches in front of your shins.',
        whyPhysio: 'Once pelvis rotation stops, any extra depth comes purely from lumbar flexion under heavy shear load.',
        fixes: [
          'Stop lowering the instant your hips stop traveling backward (around knee to mid-shin).',
          'Keep the bar touching your thighs/shins using your lats.'
        ],
        wrongPose: {
          pelvisY: 0.84,
          pelvisZ: -0.04,
          pelvis: [0.72, 0, 0],
          lumbar: [0.58, 0, 0], // Rounded cat-back!
          thoracic: [0.42, 0, 0],
          shoulder: [-1.45, 0, 0.14], // Bar drifted forward!
          hip: [-0.82, 0, 0.08],
          knee: [0.25, 0, 0]
        },
        wrongMuscles: {
          lower_back: { state: 'mistake', intensity: 1.0 },
          hamstrings: { state: 'stabilize', intensity: 0.30 }
        },
        beaconTarget: 'lower_back',
        fixedStepIndex: 1
      },
      {
        id: 'rdl_quads',
        chipLabel: 'Feel Quads Squatting It',
        triggerMuscles: ['quads'],
        title: 'Bending Knees Too Much ("Squatting Your RDL")',
        whatWrong: 'Dropping your hips down and bending your knees 90° as you lower the bar.',
        whyPhysio: 'Bending the knees slackens the distal hamstring insertion behind the knee, killing the hamstring stretch.',
        fixes: [
          'Set a soft 15° knee bend at the top and FREEZE that exact knee angle.',
          'Think "hips move HORIZONTALLY backward," not vertically down.'
        ],
        wrongPose: {
          pelvisY: 0.68,
          pelvisZ: -0.05,
          pelvis: [0.55, 0, 0],
          shoulder: [-0.62, 0, 0.12],
          hip: [-1.35, 0, 0.12],
          knee: [1.35, 0, 0], // Squatting knees!
          ankle: [-0.35, 0, 0]
        },
        wrongMuscles: {
          quads: { state: 'mistake', intensity: 1.0 },
          hamstrings: { state: 'stabilize', intensity: 0.25 }
        },
        beaconTarget: 'quads',
        fixedStepIndex: 1
      }
    ]
  },

  barbell_hip_thrust: {
    id: 'barbell_hip_thrust',
    name: 'Barbell Hip Thrust',
    targetGroup: 'glutes',
    equipment: 'hip_thrust',
    equipmentLabel: 'Bench + Barbell • Peak Glute Builder',
    difficulty: 'Beginner Essential',
    camera: { pos: [1.65, 1.05, 0.85], target: [0, 0.52, -0.10] },
    primaryNames: 'Gluteus Maximus & Gluteus Medius',
    secondaryNames: 'Hamstrings, Quadriceps',
    stabilizerNames: 'Rectus Abdominis (Posterior Pelvic Tilt)',
    summary:
      'Places peak mechanical resistance right at full hip extension where the Gluteus Maximus is strongest. Chin tuck and vertical shins at lockout are the secret!',
    steps: [
      {
        title: 'Upper Back Pivot & Eccentric Glute Stretch',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 92,
        contractPct: 15,
        cue: 'Anchor the bottom of your shoulder blades on the bench edge, keep your chin tucked looking forward, and lower your hips with torso & pelvis moving as ONE rigid plank.',
        tip: 'Stretches Gluteus Maximus cleanly without arching your lower back.',
        pose: {
          figurePos: [0, 0.25, -0.06],
          figureRot: [-1.18, 0, 0],
          pelvisY: 0.0,
          lumbar: [0.05, 0, 0],
          neck: [0.65, 0, 0],
          shoulder: [-0.25, 0, 0.45],
          elbow: [-0.85, 0, 0],
          hip: [-0.55, 0, 0.20],
          knee: [1.68, 0, 0],
          ankle: [-0.15, 0, 0]
        },
        muscles: {
          glutes: { state: 'stretch', intensity: 1.0 },
          abs: { state: 'stabilize', intensity: 0.88 }
        }
      },
      {
        title: 'Tabletop Lockout & Posterior Pelvic Tuck',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 8,
        contractPct: 100,
        cue: 'Drive through your heels to horizontal tabletop, ensure shins are 90° vertical, keep chin tucked, and tuck your belt buckle toward your ribs for maximum glute squeeze!',
        tip: '100% Peak Contraction of Gluteus Maximus at full hip extension!',
        pose: {
          figurePos: [0, 0.48, -0.02],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.0,
          pelvis: [-0.12, 0, 0], // Posterior pelvic tilt!
          lumbar: [0.08, 0, 0],
          neck: [0.78, 0, 0], // Chin tucked looking forward!
          shoulder: [-0.25, 0, 0.42],
          elbow: [-0.65, 0, 0],
          hip: [0.02, 0, 0.20], // Full hip extension!
          knee: [1.48, 0, 0], // Vertical shins!
          ankle: [0, 0, 0]
        },
        muscles: {
          glutes: { state: 'contract', intensity: 1.0 },
          abs: { state: 'stabilize', intensity: 0.92 },
          hamstrings: { state: 'contract', intensity: 0.48 },
          quads: { state: 'contract', intensity: 0.42 }
        }
      }
    ],
    mistakes: [
      {
        id: 'ht_lower_back',
        chipLabel: 'Feel Lower Back Arching',
        triggerMuscles: ['lower_back'],
        title: 'Throwing Head Back & Hyperextending Lumbar Spine',
        whatWrong: 'Looking backward at the ceiling and pushing your belly up by arching your lower back instead of extending your hip joints.',
        whyPhysio: 'Anterior pelvic tilt blocks true hip extension and jams the lumbar vertebrae.',
        fixes: [
          'Keep your chin tucked and eyes locked straight forward at the wall in front of you.',
          'Keep your abs braced so ribs stay knitted down.'
        ],
        wrongPose: {
          figurePos: [0, 0.50, -0.02],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.0,
          pelvis: [0.28, 0, 0],
          lumbar: [-0.45, 0, 0], // Severe lumbar arch!
          neck: [-0.35, 0, 0], // Head thrown back!
          shoulder: [-0.25, 0, 0.42],
          elbow: [-0.65, 0, 0],
          hip: [-0.22, 0, 0.20],
          knee: [1.48, 0, 0]
        },
        wrongMuscles: {
          lower_back: { state: 'mistake', intensity: 1.0 },
          glutes: { state: 'stabilize', intensity: 0.30 }
        },
        beaconTarget: 'lower_back',
        fixedStepIndex: 1
      },
      {
        id: 'ht_hamstrings',
        chipLabel: 'Hamstrings Cramping',
        triggerMuscles: ['hamstrings'],
        title: 'Feet Placed Too Far Forward (Hamstring Takeover)',
        whatWrong: 'Your feet are walked too far away from the bench (shin angle > 110°), forcing hamstrings to pull you up.',
        whyPhysio: 'Wide knee angles lengthen hamstrings into mechanical dominance while reducing glute leverage.',
        fixes: [
          'Walk your heels closer toward your glutes until your shins are dead-vertical (90°) at the top.'
        ],
        wrongPose: {
          figurePos: [0, 0.48, -0.02],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.0,
          neck: [0.65, 0, 0],
          hip: [-0.08, 0, 0.20],
          knee: [0.92, 0, 0], // Feet far out!
          ankle: [0.35, 0, 0]
        },
        wrongMuscles: {
          hamstrings: { state: 'mistake', intensity: 1.0 }
        },
        beaconTarget: 'hamstrings',
        fixedStepIndex: 1
      }
    ]
  },

  abdominal_crunch: {
    id: 'abdominal_crunch',
    name: 'Biomechanical Abdominal Crunch',
    targetGroup: 'abs',
    equipment: 'none',
    equipmentLabel: 'Bodyweight • Spinal Flexion Isolation',
    difficulty: 'Beginner Essential',
    camera: { pos: [1.52, 0.85, 1.05], target: [0, 0.28, 0.05] },
    primaryNames: 'Rectus Abdominis (Upper & Lower Six-Pack)',
    secondaryNames: 'External & Internal Obliques',
    stabilizerNames: 'Transversus Abdominis, Deep Neck Flexors',
    summary:
      'True ab training requires flexing the spine (bringing ribs toward pelvis), NOT hinging flat-backed at the hips with your hip flexors!',
    steps: [
      {
        title: 'Floor Eccentric Stretch & Pelvic Tuck',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 90,
        contractPct: 20,
        cue: 'Lie on your back with knees bent, flatten your lower back gently into the floor, and let your upper ribcage open cleanly on the inhale.',
        tip: 'Posterior pelvic tilt pre-engages the lower Rectus Abdominis.',
        pose: {
          figurePos: [0, 0.14, 0.35],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.12,
          lumbar: [-0.08, 0, 0],
          thoracic: [-0.10, 0, 0],
          neck: [0.18, 0, 0],
          shoulder: [-0.35, -0.25, 1.25],
          elbow: [-2.25, 0, 0],
          hip: [-1.05, 0, 0.14],
          knee: [1.75, 0, 0]
        },
        muscles: {
          abs: { state: 'stretch', intensity: 0.95 },
          obliques: { state: 'stretch', intensity: 0.80 }
        }
      },
      {
        title: 'Exhale & Curl Ribs to Pelvis — Peak Ab Squeeze',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 8,
        contractPct: 100,
        cue: 'Exhale ALL your air while curling ONLY your shoulder blades off the floor—shorten the distance between your breastbone and belt buckle while lower back stays glued down!',
        tip: 'Full exhaling squeeze achieves 100% Rectus Abdominis contraction!',
        pose: {
          figurePos: [0, 0.14, 0.35],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.12,
          lumbar: [0.36, 0, 0], // Spinal flexion!
          thoracic: [0.46, 0, 0], // Curling thoracic spine!
          neck: [0.22, 0, 0],
          shoulder: [-0.45, -0.15, 1.05],
          elbow: [-2.20, 0, 0],
          hip: [-1.05, 0, 0.14],
          knee: [1.75, 0, 0]
        },
        muscles: {
          abs: { state: 'contract', intensity: 1.0 },
          obliques: { state: 'contract', intensity: 0.88 }
        }
      }
    ],
    mistakes: [
      {
        id: 'abs_hip_flexor',
        chipLabel: 'Feel Hip Flexors / Quads',
        triggerMuscles: ['quads'],
        title: 'Anchoring Feet & Folding at Hips (Hip Flexor Sit-Up)',
        whatWrong: 'Keeping a stiff, arched spine and pulling your whole torso upright using your hip flexors (Rectus Femoris & Psoas).',
        whyPhysio: 'The Rectus Abdominis does NOT cross the hip joint—if your spine doesn’t round/curl, your abs only act isometrically while hip flexors do all the work.',
        fixes: [
          'Keep your feet unanchored and heels light.',
          'Focus only on curling your shoulder blades 15–20 cm off the floor while keeping your lower back pressed flat.'
        ],
        wrongPose: {
          figurePos: [0, 0.18, 0.35],
          figureRot: [-1.05, 0, 0], // Sitting up flat-backed from hips!
          pelvisY: 0.14,
          lumbar: [-0.18, 0, 0],
          thoracic: [-0.10, 0, 0],
          shoulder: [-0.65, 0, 0.85],
          elbow: [-2.10, 0, 0],
          hip: [-1.55, 0, 0.14],
          knee: [1.55, 0, 0]
        },
        wrongMuscles: {
          quads: { state: 'mistake', intensity: 1.0 },
          lower_back: { state: 'mistake', intensity: 0.75 }
        },
        beaconTarget: 'quads',
        fixedStepIndex: 1
      },
      {
        id: 'abs_neck',
        chipLabel: 'Neck Pain / Strain',
        triggerMuscles: ['neck', 'upper_traps'],
        title: 'Yanking Behind Your Head With Hands',
        whatWrong: 'Interlocking fingers behind your skull and pulling your chin violently into your chest with your arms.',
        whyPhysio: 'Cervical flexion does zero abdominal work and strains cervical discs & neck muscles.',
        fixes: [
          'Touch fingertips lightly to your temples (never interlock behind your head).',
          'Keep a fist-sized space under your chin and lift from your breastbone.'
        ],
        wrongPose: {
          figurePos: [0, 0.14, 0.35],
          figureRot: [-Math.PI / 2, 0, 0],
          pelvisY: 0.12,
          lumbar: [0.05, 0, 0],
          thoracic: [0.08, 0, 0],
          neck: [0.82, 0, 0], // Yanking neck hard!
          shoulder: [-1.25, 0.25, 0.45],
          elbow: [-2.35, 0, 0],
          hip: [-1.05, 0, 0.14],
          knee: [1.75, 0, 0]
        },
        wrongMuscles: {
          neck: { state: 'mistake', intensity: 1.0 },
          upper_traps: { state: 'mistake', intensity: 0.85 }
        },
        beaconTarget: 'neck',
        fixedStepIndex: 1
      }
    ]
  },

  standing_calf_raise: {
    id: 'standing_calf_raise',
    name: 'Standing Calf Raise',
    targetGroup: 'calves',
    equipment: 'standing_dumbbell',
    equipmentLabel: 'Dumbbells / Step • Calf Hypertrophy',
    difficulty: 'Beginner Essential',
    camera: { pos: [1.25, 0.72, -1.55], target: [0, 0.48, 0] },
    primaryNames: 'Gastrocnemius (Medial & Lateral Heads) & Soleus',
    secondaryNames: 'Tibialis Posterior, Flexor Hallucis',
    stabilizerNames: 'Quadriceps (Straight Knee Lock), Glutes, Core',
    summary:
      'Because the Achilles tendon acts like a spring, bouncing steals calf growth. Pausing in the deep stretch and locking knees straight forces true Gastrocnemius work.',
    steps: [
      {
        title: 'Paused Heel Drop — Full Calf Stretch',
        phase: 'stretch',
        phaseLabel: 'Muscle Stretching',
        stretchPct: 98,
        contractPct: 10,
        cue: 'Keep knees straight (not hyperextended), drop your heels smoothly below neutral, and PAUSE 1.5 seconds to dissipate elastic Achilles bounce!',
        tip: 'Straight knees stretch the bi-articular Gastrocnemius across both knee & ankle.',
        pose: {
          pelvisY: 0.93,
          shoulder: [0, 0, 0.14],
          elbow: [-0.08, 0, 0],
          knee: [0.02, 0, 0],
          ankle: [-0.42, 0, 0] // Dorsiflexed heel drop!
        },
        muscles: {
          calves: { state: 'stretch', intensity: 1.0 },
          quads: { state: 'stabilize', intensity: 0.65 }
        }
      },
      {
        title: 'Big-Toe Drive — Peak Tiplock Contraction',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 6,
        contractPct: 100,
        cue: 'Drive straight up onto the ball of your BIG TOE and second toe as high as anatomically possible—hold the top squeeze for 1 second!',
        tip: 'Pressing through the big toe hits both Medial & Lateral Gastrocnemius heads.',
        pose: {
          pelvisY: 1.03, // Body rises 10 cm!
          shoulder: [0, 0, 0.14],
          elbow: [-0.08, 0, 0],
          knee: [0.02, 0, 0],
          ankle: [0.58, 0, 0] // Full plantarflexion!
        },
        muscles: {
          calves: { state: 'contract', intensity: 1.0 },
          quads: { state: 'stabilize', intensity: 0.72 },
          glutes: { state: 'stabilize', intensity: 0.65 }
        }
      }
    ],
    mistakes: [
      {
        id: 'calf_quad_bounce',
        chipLabel: 'Feel Quads / Achilles Bouncing',
        triggerMuscles: ['quads'],
        title: 'Bending & Bouncing Knees to Cheat the Weight Up',
        whatWrong: 'Dipping your knees at the bottom and using a mini-squat + Achilles spring bounce instead of pure ankle plantarflexion.',
        whyPhysio: 'Knee flexion slackens the Gastrocnemius at the femur condyles, turning the movement into a bouncy quad/Achilles-recoil drill.',
        fixes: [
          'Keep your knees softly locked straight throughout the entire set.',
          'Count "one-one-thousand" dead still at the bottom stretch of every rep.'
        ],
        wrongPose: {
          pelvisY: 0.86,
          hip: [-0.38, 0, 0.08],
          knee: [0.75, 0, 0], // Bent bouncing knees!
          ankle: [-0.25, 0, 0]
        },
        wrongMuscles: {
          quads: { state: 'mistake', intensity: 1.0 },
          calves: { state: 'stabilize', intensity: 0.25 }
        },
        beaconTarget: 'quads',
        fixedStepIndex: 1
      }
    ]
  },

  back_extension_hinge: {
    id: 'back_extension_hinge',
    name: 'Standing Good-Morning / Back Hinge',
    targetGroup: 'lower_back',
    equipment: 'squat_barbell',
    equipmentLabel: 'Barbell • Spinal Erectors & Posterior Chain',
    difficulty: 'Beginner / Posture',
    camera: { pos: [-1.55, 1.08, -1.25], target: [0, 0.88, 0] },
    primaryNames: 'Erector Spinae, Hamstrings, Gluteus Maximus',
    secondaryNames: 'Multifidus, Upper Back Shelf',
    stabilizerNames: 'Transversus Abdominis, Obliques',
    summary:
      'Strengthens the spinal erectors safely through isometric anti-flexion paired with controlled hip-hinge mechanics.',
    steps: [
      {
        title: 'Brace Spine Cylinder & Hinge Back',
        phase: 'stretch',
        phaseLabel: 'Stretch & Isometric Load',
        stretchPct: 92,
        contractPct: 55,
        cue: 'Brace abs 360°, unlock knees 15°, and hinge hips backward while Erector Spinae hold your spine rock-flat against gravity.',
        tip: 'Erector Spinae work maximally as anti-flexion stabilizers while hamstrings stretch.',
        pose: {
          pelvisY: 0.88,
          pelvisZ: -0.15,
          pelvis: [0.95, 0, 0],
          clavicle: [0, -0.22, -0.05],
          shoulder: [0.22, -0.35, 0.85],
          elbow: [-2.15, 0, 0],
          hip: [-1.08, 0, 0.10],
          knee: [0.25, 0, 0]
        },
        muscles: {
          lower_back: { state: 'contract', intensity: 0.88 },
          hamstrings: { state: 'stretch', intensity: 0.95 },
          glutes: { state: 'stretch', intensity: 0.85 },
          abs: { state: 'stabilize', intensity: 0.90 }
        }
      },
      {
        title: 'Extend Tall to Neutral Lockout',
        phase: 'contract',
        phaseLabel: 'Peak Contraction',
        stretchPct: 12,
        contractPct: 94,
        cue: 'Drive hips forward smoothly until standing tall—keep ribs stacked over pelvis.',
        tip: 'Builds resilient posture for squats, rows, and daily lifting.',
        pose: {
          pelvisY: 0.95,
          clavicle: [0, -0.22, -0.05],
          shoulder: [0.22, -0.35, 0.85],
          elbow: [-2.15, 0, 0],
          hip: [-0.05, 0, 0.10],
          knee: [0.12, 0, 0]
        },
        muscles: {
          lower_back: { state: 'contract', intensity: 0.95 },
          glutes: { state: 'contract', intensity: 0.92 },
          hamstrings: { state: 'contract', intensity: 0.88 }
        }
      }
    ],
    mistakes: [
      {
        id: 'gm_neck_bar',
        chipLabel: 'Feel Neck / Cervical Spine',
        triggerMuscles: ['neck', 'upper_traps'],
        title: 'Resting Barbell High on Neck Bone & Looking Up',
        whatWrong: 'Bar placed on C7 neck vertebra instead of muscular traps, rolling forward onto your neck as you hinge.',
        whyPhysio: 'High cervical placement creates painful forward leverage on the neck.',
        fixes: [
          'Place the bar lower across your rear delts / mid-trap shelf ("low-bar position").',
          'Keep your neck neutral in line with your spine (gaze at the floor 1.5 m ahead).'
        ],
        wrongPose: {
          pelvisY: 0.88,
          pelvis: [0.95, 0, 0],
          neck: [-0.68, 0, 0], // Craning neck up!
          clavicle: [0, 0.10, 0.25],
          shoulder: [0.22, -0.35, 0.85],
          elbow: [-2.15, 0, 0],
          hip: [-1.05, 0, 0.10],
          knee: [0.25, 0, 0]
        },
        wrongMuscles: {
          neck: { state: 'mistake', intensity: 1.0 },
          upper_traps: { state: 'mistake', intensity: 0.85 }
        },
        beaconTarget: 'neck',
        fixedStepIndex: 0
      }
    ]
  }
};

/**
 * Map each muscle group to its top recommended exercises (including primary + compound crossovers!)
 */
export const EXERCISES_BY_MUSCLE = {
  chest: ['barbell_bench_press', 'incline_dumbbell_press'],
  shoulders: ['dumbbell_lateral_raise', 'overhead_press', 'incline_dumbbell_press'],
  biceps: ['dumbbell_curl', 'lat_pulldown', 'barbell_row'],
  triceps: ['cable_tricep_pushdown', 'barbell_bench_press', 'overhead_press'],
  lats: ['lat_pulldown', 'barbell_row'],
  traps: ['barbell_row', 'lat_pulldown'],
  abs: ['abdominal_crunch', 'barbell_squat', 'overhead_press'],
  lower_back: ['back_extension_hinge', 'romanian_deadlift', 'barbell_row'],
  quads: ['barbell_squat', 'barbell_hip_thrust'],
  hamstrings: ['romanian_deadlift', 'barbell_hip_thrust'],
  glutes: ['barbell_hip_thrust', 'barbell_squat', 'romanian_deadlift'],
  calves: ['standing_calf_raise']
};

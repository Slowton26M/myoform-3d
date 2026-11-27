import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EcorcheHumanModel } from './ecorcheModel.js';
import { MUSCLE_GROUPS, EXERCISES, EXERCISES_BY_MUSCLE } from './anatomyData.js';
import {
  interpolatePose,
  interpolateMuscleStates,
  addMicroBreathingOrRepHint,
  smoothStep
} from './poseEngine.js';
import {
  UI_STRINGS,
  MUSCLE_PART_LABELS_VI,
  MUSCLE_GROUPS_VI,
  EXERCISES_VI
} from './i18n.js';

class MyoFormApp {
  constructor() {
    this.container = document.getElementById('canvasContainer');

    // Application State
    this.lang = localStorage.getItem('myoform_lang') || 'en';
    this.mode = 'explore'; // 'explore' | 'exercise' | 'mistakes'
    this.regionFilter = 'all';
    this.selectedMuscleId = null;
    this.activeExerciseId = null;

    // Exercise Playback State
    this.playMode = 'loop'; // 'loop' | 'step'
    this.isPlaying = true;
    this.speed = 1.0;
    this.repProgress = 0; // 0..1 across full cycle of steps
    this.activeStepIndex = 0;
    this.stepTransitionT = 1.0;
    this.prevPoseSnapshot = null;

    // Mistake Diagnostic State
    this.activeMistakeIndex = 0;
    this.mistakeViewState = 'wrong'; // 'wrong' | 'fixed'
    this.mistakeMorphT = 1.0;
    this.mistakeFromPose = null;
    this.mistakeToPose = null;

    // Camera Transition State
    this.camAnim = null;
    this.autoRotate = false;

    this._initThree();
    this._initModel();
    this._initRaycasting();
    this._bindUI();
    this._applyLanguage(this.lang);

    // Start render loop
    this.lastTime = performance.now();
    this._animate = this._animate.bind(this);
    requestAnimationFrame(this._animate);
  }

  _initThree() {
    const w = this.container.clientWidth || 800;
    const h = this.container.clientHeight || 600;

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 30);
    this.camera.position.set(1.32, 1.34, 2.85);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.container.appendChild(this.renderer.domElement);

    // Warm Anatomical Studio Lighting (Beige / Alabaster Key + Rim + Fill)
    const hemi = new THREE.HemisphereLight('#FFF8EE', '#D8C7AE', 1.15);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFF7EB', 1.55);
    keyLight.position.set(2.4, 3.6, 2.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 10;
    keyLight.shadow.camera.left = -1.8;
    keyLight.shadow.camera.right = 1.8;
    keyLight.shadow.camera.top = 2.4;
    keyLight.shadow.camera.bottom = -0.5;
    keyLight.shadow.bias = -0.0005;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#F5DEC2', 0.92);
    rimLight.position.set(-2.5, 2.4, -2.6);
    this.scene.add(rimLight);

    const frontFill = new THREE.DirectionalLight('#FAF0E4', 0.48);
    frontFill.position.set(0, 1.2, 3.0);
    this.scene.add(frontFill);

    // 360° OrbitControls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(0, 0.90, 0);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.075;
    this.controls.minDistance = 0.95;
    this.controls.maxDistance = 4.8;
    this.controls.maxPolarAngle = Math.PI * 0.51;
    this.controls.minPolarAngle = 0.18;

    // Cancel scripted camera fly-to if user grabs orbit controls
    this.controls.addEventListener('start', () => {
      this.camAnim = null;
    });

    window.addEventListener('resize', () => this._onResize());
  }

  _initModel() {
    this.human = new EcorcheHumanModel(this.scene);
  }

  _initRaycasting() {
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.downPos = { x: 0, y: 0, time: 0 };

    const dom = this.renderer.domElement;
    const tooltip = document.getElementById('hoverTooltip');
    const tooltipName = document.getElementById('tooltipName');
    const tooltipRole = document.getElementById('tooltipRole');

    dom.addEventListener('pointerdown', (e) => {
      this.downPos = { x: e.clientX, y: e.clientY, time: performance.now() };
    });

    dom.addEventListener('pointermove', (e) => {
      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.human.interactiveMeshes, false);

      if (hits.length > 0) {
        const hitMesh = hits[0].object;
        const { muscleGroupId, subPartId, label } = hitMesh.userData;
        this.human.setHoveredMuscle(muscleGroupId, this.activeExerciseId ? subPartId : null);
        dom.style.cursor = 'pointer';

        tooltip.classList.remove('hidden');
        tooltip.style.left = `${e.clientX - rect.left}px`;
        tooltip.style.top = `${e.clientY - rect.top}px`;
        const tr = this._t();
        tooltipName.textContent = this._getPartLabel(label);

        if (this.activeExerciseId) {
          const ex = EXERCISES[this.activeExerciseId];
          const exTitle = this._getExField(ex.id, 'name', ex.name);
          const matchedMistake = this._findMistakeForMuscle(ex, subPartId, muscleGroupId);
          if (matchedMistake) {
            tooltipRole.textContent = `${tr.tooltipWrongFeelPrefix} ${exTitle} ${tr.tooltipWrongFeelSuffix}`.trim();
          } else if (muscleGroupId === ex.targetGroup) {
            tooltipRole.textContent = `${tr.tooltipPrimaryTarget} ${exTitle}`;
          } else {
            tooltipRole.textContent = `${tr.tooltipInspectPrefix} ${this._getGroupName(muscleGroupId)} ${tr.tooltipInspectSuffix}`.trim();
          }
        } else {
          tooltipRole.textContent = tr.tooltipClickExplore;
        }
      } else {
        this.human.setHoveredMuscle(null, null);
        dom.style.cursor = 'grab';
        tooltip.classList.add('hidden');
      }
    });

    dom.addEventListener('pointerleave', () => {
      this.human.setHoveredMuscle(null, null);
      tooltip.classList.add('hidden');
    });

    dom.addEventListener('pointerup', (e) => {
      const dx = e.clientX - this.downPos.x;
      const dy = e.clientY - this.downPos.y;
      const dist = Math.hypot(dx, dy);
      const elapsed = performance.now() - this.downPos.time;
      if (dist > 6 || elapsed > 400) return; // Dragged to rotate 360°, not a click!

      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.human.interactiveMeshes, false);
      if (hits.length === 0) return;

      const { muscleGroupId, subPartId } = hits[0].object.userData;
      this._handle3DMuscleClick(muscleGroupId, subPartId);
    });
  }

  _findMistakeForMuscle(ex, subPartId, groupId) {
    if (!ex || !ex.mistakes) return null;
    const idx = ex.mistakes.findIndex(
      (m) => m.triggerMuscles.includes(subPartId) || m.triggerMuscles.includes(groupId)
    );
    return idx >= 0 ? { mistake: ex.mistakes[idx], index: idx } : null;
  }

  _t() {
    return UI_STRINGS[this.lang] || UI_STRINGS.en;
  }

  _getPartLabel(enLabel) {
    if (this.lang === 'vi') {
      return MUSCLE_PART_LABELS_VI[enLabel] || enLabel;
    }
    return enLabel;
  }

  _getGroupField(groupId, field, fallback) {
    if (this.lang === 'vi' && MUSCLE_GROUPS_VI[groupId] && MUSCLE_GROUPS_VI[groupId][field]) {
      return MUSCLE_GROUPS_VI[groupId][field];
    }
    return fallback;
  }

  _getExField(exId, field, fallback) {
    if (this.lang === 'vi' && EXERCISES_VI[exId] && EXERCISES_VI[exId][field]) {
      return EXERCISES_VI[exId][field];
    }
    return fallback;
  }

  _getStepLocalized(exId, idx, step) {
    if (this.lang === 'vi' && EXERCISES_VI[exId]?.steps?.[idx]) {
      return { ...step, ...EXERCISES_VI[exId].steps[idx] };
    }
    return step;
  }

  _getMistakeLocalized(exId, idx, mistake) {
    if (this.lang === 'vi' && EXERCISES_VI[exId]?.mistakes?.[idx]) {
      return { ...mistake, ...EXERCISES_VI[exId].mistakes[idx] };
    }
    return mistake;
  }

  _getGroupName(id) {
    const g = MUSCLE_GROUPS.find((m) => m.id === id);
    if (!g) return id;
    return this._getGroupField(id, 'name', g.name);
  }

  _handle3DMuscleClick(muscleGroupId, subPartId) {
    // When an exercise is active, clicking ANY compensating muscle on the 3D body diagnoses why you feel it there!
    if (this.activeExerciseId) {
      const ex = EXERCISES[this.activeExerciseId];
      const match = this._findMistakeForMuscle(ex, subPartId, muscleGroupId);
      if (match) {
        this.switchToMistakesTab(match.index);
        return;
      }
      // If user is explicitly on the Mistakes tab and clicks the target primary muscle, show Fixed Form!
      if (this.mode === 'mistakes' && muscleGroupId === ex.targetGroup) {
        this._setMistakeComparison('fixed');
        return;
      }
    }

    // Otherwise, select that muscle group in the Explorer!
    this.selectMuscleGroup(muscleGroupId, true);
  }

  _bindUI() {
    // Language Switcher (EN / VI)
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._applyLanguage(btn.dataset.lang);
      });
    });

    // Update dynamic All count
    const allChip = document.querySelector('.filter-chip[data-region="all"]');
    if (allChip) allChip.textContent = `All (${MUSCLE_GROUPS.length})`;

    // Brand reset home
    document.getElementById('btnResetHome').addEventListener('click', () => {
      this.returnToExplorer();
    });

    document.getElementById('btnClearMuscle').addEventListener('click', () => {
      this.returnToExplorer(true);
    });

    // Top Mode Tabs
    document.getElementById('tabExplore').addEventListener('click', () => {
      this.returnToExplorer(false);
    });
    document.getElementById('tabExercise').addEventListener('click', () => {
      if (this.activeExerciseId) this.switchToStepsTab();
    });
    document.getElementById('tabMistakes').addEventListener('click', () => {
      if (this.activeExerciseId) this.switchToMistakesTab(this.activeMistakeIndex);
    });

    // Region filter chips
    document.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.regionFilter = btn.dataset.region;
        this._renderMuscleGrid();
      });
    });

    // Camera Preset Buttons
    document.querySelectorAll('.cam-btn[data-cam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cam-btn[data-cam]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this._applyCameraPreset(btn.dataset.cam);
      });
    });

    const spinBtn = document.getElementById('btnAutoRotate');
    spinBtn.addEventListener('click', () => {
      this.autoRotate = !this.autoRotate;
      this.controls.autoRotate = this.autoRotate;
      this.controls.autoRotateSpeed = 1.6;
      spinBtn.classList.toggle('active', this.autoRotate);
    });

    // Quick-start Demo Buttons on Empty State
    document.getElementById('btnQuickBench').addEventListener('click', () => {
      this.selectMuscleGroup('chest', false);
      this.selectExercise('barbell_bench_press');
    });
    document.querySelectorAll('[data-quick-ex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.quickEx;
        const ex = EXERCISES[exId];
        if (ex) {
          this.selectMuscleGroup(ex.targetGroup, false);
          this.selectExercise(exId);
        }
      });
    });

    // Right Panel Subtabs (Steps vs Common Mistakes)
    document.getElementById('subtabSteps').addEventListener('click', () => {
      this.switchToStepsTab();
    });
    document.getElementById('subtabMistakes').addEventListener('click', () => {
      this.switchToMistakesTab(this.activeMistakeIndex);
    });
    document.getElementById('btnJumpToMistakes').addEventListener('click', () => {
      this.switchToMistakesTab(0);
    });

    // Playback Controls
    document.getElementById('btnPlayToggle').addEventListener('click', () => {
      if (this.playMode === 'step') {
        this.playMode = 'loop';
        this.isPlaying = true;
      } else {
        this.isPlaying = !this.isPlaying;
      }
      this._syncPlaybackUI();
    });

    document.getElementById('btnFocusStep').addEventListener('click', () => {
      this.playMode = this.playMode === 'step' ? 'loop' : 'step';
      if (this.playMode === 'loop') this.isPlaying = true;
      this._syncPlaybackUI();
    });

    document.querySelectorAll('.speed-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.speed-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.speed = parseFloat(btn.dataset.speed);
      });
    });

    const scrubber = document.getElementById('repScrubber');
    scrubber.addEventListener('input', (e) => {
      this.playMode = 'loop';
      this.isPlaying = false;
      this.repProgress = parseFloat(e.target.value) / 100;
      this._syncPlaybackUI();
    });

    // Mistake Wrong vs Fix Toggle Buttons
    document.getElementById('btnShowWrongForm').addEventListener('click', () => {
      this._setMistakeComparison('wrong');
    });
    document.getElementById('btnShowFixedForm').addEventListener('click', () => {
      this._setMistakeComparison('fixed');
    });
  }

  _applyCameraPreset(preset) {
    const centerY = this.activeExerciseId
      ? EXERCISES[this.activeExerciseId].camera.target[1]
      : 0.90;
    const dist = this.activeExerciseId ? 2.65 : 2.98;
    const target = [0, centerY, 0];

    if (preset === 'front') {
      this.flyCameraTo([0, centerY + 0.16, dist], target);
    } else if (preset === 'back') {
      this.flyCameraTo([0, centerY + 0.16, -dist], target);
    } else if (preset === 'side') {
      this.flyCameraTo([dist, centerY + 0.14, 0.05], target);
    } else {
      this.flyCameraTo([dist * 0.52, centerY + 0.36, dist * 0.85], target);
    }
  }

  flyCameraTo(posArr, targetArr, duration = 0.68) {
    this.camAnim = {
      startPos: this.camera.position.clone(),
      endPos: new THREE.Vector3(...posArr),
      startTarget: this.controls.target.clone(),
      endTarget: new THREE.Vector3(...targetArr),
      elapsed: 0,
      duration
    };
  }

  _applyLanguage(lang) {
    this.lang = lang === 'vi' ? 'vi' : 'en';
    localStorage.setItem('myoform_lang', this.lang);
    document.documentElement.lang = this.lang;

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === this.lang);
    });

    const tr = this._t();
    const setText = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = val;
    };
    const setHTML = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.innerHTML = val;
    };

    setText('.brand-subtitle', tr.brandSubtitle);
    setHTML('#tabExplore', `<span class="step-dot">1</span> ${tr.tabExplore}`);
    setHTML('#tabExercise', `<span class="step-dot">2</span> ${tr.tabExercise}`);
    setHTML('#tabMistakes', `<span class="step-dot">3</span> ${tr.tabMistakes}`);
    setText('#contextHintText', this.activeExerciseId ? tr.hintExercise : tr.hintExplore);

    // Left panel
    setText('.panel-left .eyebrow', tr.eyebrowAnatomy);
    setText('#leftPanelTitle', tr.leftTitle);
    setText('#leftPanelDesc', tr.leftDesc);
    setText('.filter-chip[data-region="all"]', `${tr.regionAll} (${MUSCLE_GROUPS.length})`);
    setText('.filter-chip[data-region="upper-front"]', tr.regionUpperFront);
    setText('.filter-chip[data-region="upper-back"]', tr.regionUpperBack);
    setText('.filter-chip[data-region="lower"]', tr.regionLower);
    setText('#btnClearMuscle', tr.allMusclesBtn);

    const bioKeys = document.querySelectorAll('.bio-meta .bio-key');
    if (bioKeys[0]) bioKeys[0].textContent = tr.bioAttachments;
    if (bioKeys[1]) bioKeys[1].textContent = tr.bioAction;
    if (bioKeys[2]) bioKeys[2].textContent = tr.bioCue;

    // Camera dock & Legend
    setText('.dock-label', tr.dockViewLabel);
    setText('.cam-btn[data-cam="threeQuarter"]', tr.cam34);
    setText('.cam-btn[data-cam="front"]', tr.camFront);
    setText('.cam-btn[data-cam="side"]', tr.camSide);
    setText('.cam-btn[data-cam="back"]', tr.camBack);
    setText('#btnAutoRotate', tr.camSpin);

    const legendItems = document.querySelectorAll('.legend-bar .legend-item');
    const legendPairs = [
      [tr.legendContractTitle, tr.legendContractSub],
      [tr.legendStretchTitle, tr.legendStretchSub],
      [tr.legendStabilizeTitle, tr.legendStabilizeSub],
      [tr.legendMistakeTitle, tr.legendMistakeSub],
      [tr.legendFixTitle, tr.legendFixSub]
    ];
    legendItems.forEach((item, i) => {
      if (!legendPairs[i]) return;
      const st = item.querySelector('strong');
      const sm = item.querySelector('small');
      if (st) st.textContent = legendPairs[i][0];
      if (sm) sm.textContent = legendPairs[i][1];
    });

    const meterHeads = document.querySelectorAll('.live-meters .meter-head span');
    if (meterHeads[0]) meterHeads[0].textContent = tr.meterContract;
    if (meterHeads[1]) meterHeads[1].textContent = tr.meterStretch;

    // Right panel empty state
    setText('#rightEmptyState h3', tr.emptyTitle);
    setText('#rightEmptyState > p', tr.emptyIntro);
    const featItems = document.querySelectorAll('.feature-checklist li');
    const featPairs = [
      [tr.emptyFeat1Title, tr.emptyFeat1Desc],
      [tr.emptyFeat2Title, tr.emptyFeat2Desc],
      [tr.emptyFeat3Title, tr.emptyFeat3Desc]
    ];
    featItems.forEach((li, i) => {
      if (!featPairs[i]) return;
      const st = li.querySelector('strong');
      const sp = li.querySelector('span');
      if (st) st.textContent = featPairs[i][0];
      if (sp) sp.textContent = featPairs[i][1];
    });
    setText('.quick-start-box .eyebrow', tr.popularDemoEyebrow);
    setText('#btnQuickBench', tr.btnQuickBench);
    setText('[data-quick-ex="lat_pulldown"]', tr.quickLat);
    setText('[data-quick-ex="barbell_squat"]', tr.quickSquat);
    setText('[data-quick-ex="dumbbell_curl"]', tr.quickCurl);

    // Right panel exercise coach static labels
    setText('#subtabSteps', tr.subtabSteps);
    const misBadge = document.getElementById('mistakeCountBadge');
    const misTab = document.getElementById('subtabMistakes');
    if (misTab && misBadge) {
      const count = misBadge.textContent;
      misTab.innerHTML = `${tr.subtabMistakes} <span class="badge-warn" id="mistakeCountBadge">${count}</span>`;
    }
    setText('.wm-primary', tr.wmPrimary);
    setText('.wm-secondary', tr.wmSecondary);
    setText('.wm-stabilizer', tr.wmStabilizers);
    const scrubLabels = document.querySelectorAll('.scrubber-labels span');
    if (scrubLabels[0]) scrubLabels[0].textContent = tr.scrubSetup;
    if (scrubLabels[1]) scrubLabels[1].textContent = tr.scrubStretch;
    if (scrubLabels[2]) scrubLabels[2].textContent = tr.scrubContract;
    setText('.steps-list-header span', tr.stepsListHeader);
    setText('#btnJumpToMistakes strong', tr.mistakeCtaTitle);
    setText('#btnJumpToMistakes span', tr.mistakeCtaDesc);

    setText('.mistake-intro-box strong', tr.mistakeIntroTitle);
    setHTML('.mistake-intro-box p', tr.mistakeIntroDesc);
    setText('#mistakeClickPrompt strong', tr.mistakePromptTitle);
    setText('#mistakeClickPrompt span:last-child', tr.mistakePromptSub);
    setText('#btnShowWrongForm', tr.btnShowWrong);
    setText('#btnShowFixedForm', tr.btnShowFixed);
    setText('.wrong-block .diag-label', tr.diagWhatWrong);
    setText('.physio-block .diag-label', tr.diagWhy);
    setText('.fix-block .diag-label', tr.diagHowFix);

    // Re-render dynamic lists/cards for current state
    this._renderMuscleGrid();
    if (this.selectedMuscleId) {
      this._renderSelectedMuscleCard();
      if (!this.activeExerciseId) {
        const grp = MUSCLE_GROUPS.find((m) => m.id === this.selectedMuscleId);
        if (grp) {
          setText('#stageBannerTag', tr.stageSelectedMuscle);
          setText('#stageBannerTitle', `${this._getGroupField(grp.id, 'name', grp.name)} (${grp.latin.split('(')[0].trim()})`);
          setText('#stageBannerCue', tr.stageSelectedCue);
        }
      }
    }

    if (this.activeExerciseId) {
      const ex = EXERCISES[this.activeExerciseId];
      if (ex) {
        setText('#exEquipmentTag', this._getExField(ex.id, 'equipmentLabel', ex.equipmentLabel));
        setText('#exTitle', this._getExField(ex.id, 'name', ex.name));
        setText('#exSummary', this._getExField(ex.id, 'summary', ex.summary));
        setText('#wmPrimary', this._getExField(ex.id, 'primaryNames', ex.primaryNames));
        setText('#wmSecondary', this._getExField(ex.id, 'secondaryNames', ex.secondaryNames));
        setText('#wmStabilizers', this._getExField(ex.id, 'stabilizerNames', ex.stabilizerNames));
        this._renderStepCards(ex);
        this._renderMistakeChips(ex);
        this._syncPlaybackUI();
        if (this.mode === 'mistakes') {
          this.switchToMistakesTab(this.activeMistakeIndex);
        }
      }
    }
  }

  _renderMuscleGrid() {
    const grid = document.getElementById('muscleGrid');
    grid.innerHTML = '';
    const tr = this._t();

    const list = MUSCLE_GROUPS.filter(
      (m) => this.regionFilter === 'all' || m.region === this.regionFilter
    );

    list.forEach((m) => {
      const btn = document.createElement('button');
      btn.className = `muscle-chip-btn ${this.selectedMuscleId === m.id ? 'active' : ''}`;
      const exCount = (EXERCISES_BY_MUSCLE[m.id] || []).length;
      const mName = this._getGroupField(m.id, 'name', m.name);
      btn.innerHTML = `
        <div class="mc-name">
          <span>${mName}</span>
          <small>${exCount} ${tr.exCountSuffix}</small>
        </div>
        <div class="mc-sub">${m.latin}</div>
      `;
      btn.addEventListener('click', () => this.selectMuscleGroup(m.id, true));
      grid.appendChild(btn);
    });
  }

  returnToExplorer(clearSelection = false) {
    this.mode = 'explore';
    this.activeExerciseId = null;
    if (clearSelection) {
      this.selectedMuscleId = null;
    }

    this.human.resetNeutralPose();
    this.human.showErrorBeaconAtMuscle(null, false);

    if (this.selectedMuscleId) {
      this.human.setMuscleStates({
        [this.selectedMuscleId]: { state: 'selected', intensity: 1.0 }
      }, false);
      const grp = MUSCLE_GROUPS.find((g) => g.id === this.selectedMuscleId);
      if (grp) this.flyCameraTo(grp.camera.pos, grp.camera.target);
    } else {
      this.human.setMuscleStates({}, false);
      this.flyCameraTo([1.32, 1.34, 2.85], [0, 0.90, 0]);
      document.getElementById('selectedMuscleSection').classList.add('hidden');
    }

    document.getElementById('rightEmptyState').classList.remove('hidden');
    document.getElementById('rightExerciseContent').classList.add('hidden');
    document.getElementById('stageBanner').classList.add('hidden');
    document.getElementById('mistakeClickPrompt').classList.add('hidden');
    document.getElementById('liveMeters').classList.add('hidden');

    this._updateTopModeTabs();
    this._renderMuscleGrid();
    if (this.selectedMuscleId) this._renderSelectedMuscleCard();

    document.getElementById('contextHintText').textContent = this._t().hintExplore;
  }

  selectMuscleGroup(muscleId, focusCamera = true) {
    const grp = MUSCLE_GROUPS.find((m) => m.id === muscleId);
    if (!grp) return;
    const tr = this._t();

    this.selectedMuscleId = muscleId;
    this.activeExerciseId = null;
    this.mode = 'explore';

    this.human.resetNeutralPose();
    this.human.showErrorBeaconAtMuscle(null, false);
    this.human.setMuscleStates(
      { [muscleId]: { state: 'selected', intensity: 1.0 } },
      true
    );

    if (focusCamera) {
      this.flyCameraTo(grp.camera.pos, grp.camera.target);
    }

    this._renderMuscleGrid();
    this._renderSelectedMuscleCard();

    document.getElementById('rightEmptyState').classList.remove('hidden');
    document.getElementById('rightExerciseContent').classList.add('hidden');
    document.getElementById('stageBanner').classList.remove('hidden');
    document.getElementById('stageBannerTag').textContent = tr.stageSelectedMuscle;
    document.getElementById('stageBannerTitle').textContent = `${this._getGroupField(grp.id, 'name', grp.name)} (${grp.latin.split('(')[0].trim()})`;
    document.getElementById('stageBannerCue').textContent = tr.stageSelectedCue;
    document.getElementById('mistakeClickPrompt').classList.add('hidden');
    document.getElementById('liveMeters').classList.add('hidden');

    this._updateTopModeTabs();
  }

  _renderSelectedMuscleCard() {
    const grp = MUSCLE_GROUPS.find((m) => m.id === this.selectedMuscleId);
    if (!grp) return;
    const tr = this._t();

    const sec = document.getElementById('selectedMuscleSection');
    sec.classList.remove('hidden');

    const gName = this._getGroupField(grp.id, 'name', grp.name);
    document.getElementById('muscleLatinName').textContent = grp.latin;
    document.getElementById('muscleCommonName').textContent = gName;
    document.getElementById('muscleAttachments').textContent = this._getGroupField(grp.id, 'attachments', grp.attachments);
    document.getElementById('muscleAction').textContent = this._getGroupField(grp.id, 'action', grp.action);
    document.getElementById('muscleCue').textContent = this._getGroupField(grp.id, 'cue', grp.cue);

    const subHeader = document.querySelector('.exercises-subheader span');
    if (subHeader) {
      subHeader.innerHTML = `${tr.topExercisesFor} <strong id="exerciseTargetName">${gName}</strong>`;
    }

    const exIds = EXERCISES_BY_MUSCLE[grp.id] || [];
    document.getElementById('exerciseCountPill').textContent = String(exIds.length);

    const exListEl = document.getElementById('exerciseList');
    exListEl.innerHTML = '';

    exIds.forEach((exId) => {
      const ex = EXERCISES[exId];
      if (!ex) return;
      const btn = document.createElement('button');
      btn.className = `exercise-card-btn ${this.activeExerciseId === exId ? 'active' : ''}`;
      const isPrimary = ex.targetGroup === grp.id;
      const exName = this._getExField(ex.id, 'name', ex.name);
      const exDiff = this._getExField(ex.id, 'difficulty', ex.difficulty);
      btn.innerHTML = `
        <div class="ex-card-top">
          <span class="ex-card-name">${exName}</span>
          <span class="ex-card-arrow">${tr.animateArrow}</span>
        </div>
        <div class="ex-card-tags">
          <span class="mini-tag tag-beginner">${exDiff}</span>
          <span class="mini-tag">${isPrimary ? tr.primaryTargetTag : tr.compoundSynergyTag}</span>
          <span class="mini-tag">${ex.steps.length} ${tr.stepsCountSuffix}</span>
        </div>
      `;
      btn.addEventListener('click', () => this.selectExercise(exId));
      exListEl.appendChild(btn);
    });
  }

  selectExercise(exId) {
    const ex = EXERCISES[exId];
    if (!ex) return;
    const tr = this._t();

    this.activeExerciseId = exId;
    if (!this.selectedMuscleId) {
      this.selectedMuscleId = ex.targetGroup;
    }

    this.mode = 'exercise';
    this.playMode = 'loop';
    this.isPlaying = true;
    this.repProgress = 0;
    this.activeStepIndex = 0;
    this.activeMistakeIndex = 0;

    this.human.setEquipment(ex.equipment);
    this.human.showErrorBeaconAtMuscle(null, false);
    this.flyCameraTo(ex.camera.pos, ex.camera.target, 0.75);

    // Populate Right Exercise Coach UI
    document.getElementById('rightEmptyState').classList.add('hidden');
    document.getElementById('rightExerciseContent').classList.remove('hidden');
    document.getElementById('liveMeters').classList.remove('hidden');

    document.getElementById('exEquipmentTag').textContent = this._getExField(ex.id, 'equipmentLabel', ex.equipmentLabel);
    document.getElementById('exTitle').textContent = this._getExField(ex.id, 'name', ex.name);
    document.getElementById('exSummary').textContent = this._getExField(ex.id, 'summary', ex.summary);
    document.getElementById('wmPrimary').textContent = this._getExField(ex.id, 'primaryNames', ex.primaryNames);
    document.getElementById('wmSecondary').textContent = this._getExField(ex.id, 'secondaryNames', ex.secondaryNames);
    document.getElementById('wmStabilizers').textContent = this._getExField(ex.id, 'stabilizerNames', ex.stabilizerNames);
    document.getElementById('mistakeCountBadge').textContent = String((ex.mistakes || []).length);

    this._renderMuscleGrid();
    this._renderSelectedMuscleCard();
    this._renderStepCards(ex);
    this._renderMistakeChips(ex);

    this.switchToStepsTab();

    document.getElementById('contextHintText').textContent = tr.hintExercise;
  }

  _renderStepCards(ex) {
    const list = document.getElementById('stepsList');
    list.innerHTML = '';

    ex.steps.forEach((rawStep, idx) => {
      const step = this._getStepLocalized(ex.id, idx, rawStep);
      const card = document.createElement('div');
      card.className = `step-card ${idx === this.activeStepIndex ? 'active' : ''}`;
      card.dataset.stepIdx = String(idx);

      const pillClass =
        step.phase === 'stretch'
          ? 'phase-stretch'
          : step.phase === 'contract'
            ? 'phase-contract'
            : 'phase-setup';

      card.innerHTML = `
        <div class="step-card-head">
          <div class="step-num-title">
            <span class="step-index">${idx + 1}</span>
            <span>${step.title}</span>
          </div>
          <span class="phase-pill ${pillClass}">${step.phaseLabel}</span>
        </div>
        <div class="step-card-cue">${step.cue}</div>
        <div class="step-card-Tip">💡 ${step.tip}</div>
      `;

      card.addEventListener('click', () => {
        this._focusSpecificStep(idx);
      });

      list.appendChild(card);
    });
  }

  _focusSpecificStep(stepIdx) {
    const ex = EXERCISES[this.activeExerciseId];
    if (!ex) return;

    this.prevPoseSnapshot = this.lastAppliedPose || ex.steps[0].pose;
    this.activeStepIndex = stepIdx;
    this.playMode = 'step';
    this.stepTransitionT = 0;

    // Sync scrubber position to step
    this.repProgress = stepIdx / ex.steps.length;
    document.getElementById('repScrubber').value = String(Math.round(this.repProgress * 100));

    this._highlightActiveStepCard();
    this._syncPlaybackUI();
  }

  _highlightActiveStepCard() {
    document.querySelectorAll('#stepsList .step-card').forEach((el, i) => {
      el.classList.toggle('active', i === this.activeStepIndex);
    });
  }

  _syncPlaybackUI() {
    const playBtn = document.getElementById('btnPlayToggle');
    const focusBtn = document.getElementById('btnFocusStep');
    const playIcon = document.getElementById('playIcon');
    const playLabel = document.getElementById('playLabel');
    const tr = this._t();

    if (this.playMode === 'step') {
      playBtn.classList.remove('active');
      playIcon.textContent = '▶';
      playLabel.textContent = tr.loopBtnResume;
      focusBtn.classList.add('active');
      focusBtn.textContent = `${tr.inspectingStepPrefix} ${this.activeStepIndex + 1}`;
    } else {
      focusBtn.classList.remove('active');
      focusBtn.textContent = tr.focusSelectedStep;
      playBtn.classList.toggle('active', this.isPlaying);
      playIcon.textContent = this.isPlaying ? '⏸' : '▶';
      playLabel.textContent = this.isPlaying ? tr.loopAllSteps : tr.pausedLabel;
    }
  }

  switchToStepsTab() {
    if (!this.activeExerciseId) return;
    this.mode = 'exercise';

    document.getElementById('subtabSteps').classList.add('active');
    document.getElementById('subtabMistakes').classList.remove('active');
    document.getElementById('paneSteps').classList.remove('hidden');
    document.getElementById('paneMistakes').classList.add('hidden');
    document.getElementById('mistakeClickPrompt').classList.add('hidden');
    document.getElementById('liveMeters').classList.remove('hidden');
    document.getElementById('stageBanner').classList.remove('hidden');

    this.human.showErrorBeaconAtMuscle(null, false);
    this._syncPlaybackUI();
    this._updateTopModeTabs();
  }

  _renderMistakeChips(ex) {
    const wrap = document.getElementById('symptomChips');
    wrap.innerHTML = '';

    (ex.mistakes || []).forEach((rawM, idx) => {
      const m = this._getMistakeLocalized(ex.id, idx, rawM);
      const chip = document.createElement('button');
      chip.className = `symptom-chip ${idx === this.activeMistakeIndex ? 'active' : ''}`;
      chip.textContent = m.chipLabel;
      chip.addEventListener('click', () => {
        this.switchToMistakesTab(idx);
      });
      wrap.appendChild(chip);
    });
  }

  switchToMistakesTab(mistakeIndex = 0) {
    const ex = EXERCISES[this.activeExerciseId];
    if (!ex || !ex.mistakes || ex.mistakes.length === 0) return;

    this.mode = 'mistakes';
    this.activeMistakeIndex = Math.max(0, Math.min(ex.mistakes.length - 1, mistakeIndex));

    document.getElementById('subtabSteps').classList.remove('active');
    document.getElementById('subtabMistakes').classList.add('active');
    document.getElementById('paneSteps').classList.add('hidden');
    document.getElementById('paneMistakes').classList.remove('hidden');
    document.getElementById('mistakeClickPrompt').classList.remove('hidden');
    document.getElementById('liveMeters').classList.add('hidden');
    document.getElementById('stageBanner').classList.remove('hidden');

    document.querySelectorAll('#symptomChips .symptom-chip').forEach((el, idx) => {
      el.classList.toggle('active', idx === this.activeMistakeIndex);
    });

    const m = this._getMistakeLocalized(ex.id, this.activeMistakeIndex, ex.mistakes[this.activeMistakeIndex]);
    document.getElementById('mistakeTitle').textContent = m.title;
    document.getElementById('mistakeWhatWrong').textContent = m.whatWrong;
    document.getElementById('mistakeWhy').textContent = m.whyPhysio;

    const fixList = document.getElementById('mistakeFixList');
    fixList.innerHTML = '';
    m.fixes.forEach((f) => {
      const li = document.createElement('li');
      li.textContent = f;
      fixList.appendChild(li);
    });

    this._setMistakeComparison('wrong');
    this._updateTopModeTabs();
  }

  _setMistakeComparison(viewState) {
    const ex = EXERCISES[this.activeExerciseId];
    if (!ex) return;
    const rawM = ex.mistakes[this.activeMistakeIndex];
    if (!rawM) return;
    const m = this._getMistakeLocalized(ex.id, this.activeMistakeIndex, rawM);
    const tr = this._t();

    this.mistakeViewState = viewState;
    this.mistakeMorphT = 0;
    this.mistakeFromPose = this.lastAppliedPose || rawM.wrongPose;

    const fixedStep = ex.steps[rawM.fixedStepIndex ?? 0] || ex.steps[0];
    this.mistakeToPose = viewState === 'wrong' ? rawM.wrongPose : fixedStep.pose;

    const btnWrong = document.getElementById('btnShowWrongForm');
    const btnFix = document.getElementById('btnShowFixedForm');
    const statusBanner = document.getElementById('mistakeStatusBanner');

    if (viewState === 'wrong') {
      btnWrong.className = 'compare-btn active-wrong';
      btnFix.className = 'compare-btn';
      statusBanner.className = 'mistake-status-pill wrong';
      statusBanner.textContent = `${tr.mistakeBannerWrongPrefix} ${m.chipLabel.replace('Feel it in ', '').replace('Feel ', '')}`;
      this.human.showErrorBeaconAtMuscle(rawM.beaconTarget, true);

      document.getElementById('stageBannerTag').textContent = tr.stageMistakeTag;
      document.getElementById('stageBannerTitle').textContent = m.title;
      document.getElementById('stageBannerCue').textContent = tr.stageMistakeCue;
    } else {
      btnWrong.className = 'compare-btn';
      btnFix.className = 'compare-btn active-fix';
      statusBanner.className = 'mistake-status-pill fixed';
      statusBanner.textContent = `${tr.mistakeBannerFixedPrefix} ${this._getGroupName(ex.targetGroup)}!`;
      this.human.showErrorBeaconAtMuscle(null, false);

      const exTitle = this._getExField(ex.id, 'name', ex.name);
      document.getElementById('stageBannerTag').textContent = tr.stageFixedTag;
      document.getElementById('stageBannerTitle').textContent = `${exTitle} — ${tr.stageFixedSuffix}`;
      document.getElementById('stageBannerCue').textContent = m.fixes[0];
    }
  }

  _updateTopModeTabs() {
    const tExplore = document.getElementById('tabExplore');
    const tEx = document.getElementById('tabExercise');
    const tMis = document.getElementById('tabMistakes');

    tEx.disabled = !this.activeExerciseId;
    tMis.disabled = !this.activeExerciseId;

    tExplore.classList.toggle('active', this.mode === 'explore');
    tEx.classList.toggle('active', this.mode === 'exercise');
    tMis.classList.toggle('active', this.mode === 'mistakes');
  }

  _updateExerciseMotion(dt) {
    const ex = EXERCISES[this.activeExerciseId];
    if (!ex) return;
    const steps = ex.steps;
    const n = steps.length;

    if (this.mode === 'exercise') {
      if (this.playMode === 'loop') {
        if (this.isPlaying) {
          // ~5.2 seconds per full multi-step biomechanical repetition at 1x speed
          const cycleDuration = Math.max(3.8, n * 1.45);
          this.repProgress = (this.repProgress + (dt * this.speed) / cycleDuration) % 1.0;
          document.getElementById('repScrubber').value = String(Math.round(this.repProgress * 100));
        }

        const scaled = this.repProgress * n;
        const idxA = Math.floor(scaled) % n;
        const idxB = (idxA + 1) % n;
        const localT = scaled - Math.floor(scaled);

        if (idxA !== this.activeStepIndex) {
          this.activeStepIndex = idxA;
          this._highlightActiveStepCard();
        }

        const stepA = steps[idxA];
        const stepB = steps[idxB];

        const pose = interpolatePose(stepA.pose, stepB.pose, localT);
        const muscles = interpolateMuscleStates(stepA.muscles, stepB.muscles, localT);

        this.human.applyPose(pose);
        this.human.setMuscleStates(muscles, true);
        this.lastAppliedPose = pose;

        const easedT = smoothStep(localT);
        const stretch = Math.round(stepA.stretchPct + (stepB.stretchPct - stepA.stretchPct) * easedT);
        const contract = Math.round(stepA.contractPct + (stepB.contractPct - stepA.contractPct) * easedT);
        this._updateLiveTelemetry(stretch, contract, stepA, ex);
      } else {
        // Focus Selected Step mode: smoothly transition to the step and show subtle kinematic cue pulse
        const step = steps[this.activeStepIndex] || steps[0];
        this.stepTransitionT = Math.min(1.0, this.stepTransitionT + dt * 2.4);
        const basePose = interpolatePose(
          this.prevPoseSnapshot || step.pose,
          step.pose,
          this.stepTransitionT
        );
        const livePose = addMicroBreathingOrRepHint(basePose, this.human.clockTime, 0.85);

        this.human.applyPose(livePose);
        this.human.setMuscleStates(step.muscles, true);
        this.lastAppliedPose = livePose;
        this._updateLiveTelemetry(step.stretchPct, step.contractPct, step, ex);
      }
    } else if (this.mode === 'mistakes') {
      const m = ex.mistakes[this.activeMistakeIndex];
      if (!m) return;

      this.mistakeMorphT = Math.min(1.0, this.mistakeMorphT + dt * 2.2);
      const basePose = interpolatePose(
        this.mistakeFromPose || this.mistakeToPose,
        this.mistakeToPose,
        this.mistakeMorphT
      );
      const livePose = addMicroBreathingOrRepHint(basePose, this.human.clockTime, 1.1);
      this.human.applyPose(livePose);
      this.lastAppliedPose = livePose;

      if (this.mistakeViewState === 'wrong') {
        this.human.setMuscleStates(m.wrongMuscles, true);
      } else {
        const fixedStep = ex.steps[m.fixedStepIndex ?? 0] || ex.steps[0];
        // Highlight primary target muscles in soothing botanical 'fixed' green + stabilizers!
        const fixedMap = {};
        Object.entries(fixedStep.muscles).forEach(([k, val]) => {
          fixedMap[k] = {
            state: val.state === 'stabilize' ? 'stabilize' : 'fixed',
            intensity: val.intensity
          };
        });
        this.human.setMuscleStates(fixedMap, true);
      }
    }
  }

  _updateLiveTelemetry(stretchPct, contractPct, rawStep, ex) {
    const step = this._getStepLocalized(ex.id, this.activeStepIndex, rawStep);
    const exTitle = this._getExField(ex.id, 'name', ex.name);
    const stepWord = this.lang === 'vi' ? 'BƯỚC' : 'STEP';

    document.getElementById('valContraction').textContent = `${contractPct}%`;
    document.getElementById('barContraction').style.width = `${contractPct}%`;

    document.getElementById('valStretch').textContent = `${stretchPct}%`;
    document.getElementById('barStretch').style.width = `${stretchPct}%`;

    document.getElementById('stageBannerTag').textContent = `${exTitle.toUpperCase()} • ${stepWord} ${this.activeStepIndex + 1}/${ex.steps.length}`;
    document.getElementById('stageBannerTitle').textContent = step.title;
    document.getElementById('stageBannerCue').textContent = step.cue;
  }

  _updateCameraFly(dt) {
    if (!this.camAnim) return;
    this.camAnim.elapsed += dt;
    const rawT = Math.min(1, this.camAnim.elapsed / this.camAnim.duration);
    const t = smoothStep(rawT);

    this.camera.position.lerpVectors(this.camAnim.startPos, this.camAnim.endPos, t);
    this.controls.target.lerpVectors(this.camAnim.startTarget, this.camAnim.endTarget, t);

    if (rawT >= 1) {
      this.camAnim = null;
    }
  }

  _onResize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w <= 0 || h <= 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  _animate(now) {
    requestAnimationFrame(this._animate);
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    if (this.activeExerciseId) {
      this._updateExerciseMotion(dt);
    }

    this._updateCameraFly(dt);
    this.controls.update();
    this.human.update(dt);
    this.renderer.render(this.scene, this.camera);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.myoFormApp = new MyoFormApp();
});

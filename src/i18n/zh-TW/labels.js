/** Labels of fixed values, keyed by the value the code uses (for example equipment: { dumbbell: '…' }). */
export default {
  // Layer ids in src/body/loadBody.js
  layer: {
    skin: '皮膚',
    muscles: '肌肉',
    arteries: '動脈',
    veins: '靜脈',
    nerves: '神經系統',
    organs: '器官',
    skeleton: '骨骼',
  },
  // PRESETS in src/ui/layers.js
  preset: {
    'All layers': '全部圖層',
    Skin: '皮膚',
    Muscles: '肌肉',
    Skeleton: '骨骼',
    Circulation: '循環',
    Nervous: '神經',
    Organs: '器官',
    'X-ray': 'X 光',
  },
  // Body systems in src/data/structures.js
  system: {
    Skeletal: '骨骼系統',
    Circulatory: '循環系統',
  },
  // MUSCLE_GROUPS in src/data/exerciseMuscles.js
  muscle: {
    chest: '胸部',
    lats: '背闊肌',
    'middle back': '中背',
    'lower back': '下背',
    traps: '斜方肌',
    shoulders: '肩部',
    biceps: '二頭肌',
    triceps: '三頭肌',
    forearms: '前臂',
    abdominals: '腹肌',
    glutes: '臀肌',
    quadriceps: '股四頭肌',
    hamstrings: '腿後肌',
    calves: '小腿',
    adductors: '內收肌',
    abductors: '外展肌',
    neck: '頸部',
  },
  // REGIONS in src/data/exerciseMuscles.js, plus Other
  region: {
    Chest: '胸部',
    Back: '背部',
    Shoulders: '肩部',
    Arms: '手臂',
    Core: '核心',
    Legs: '腿部',
    Neck: '頸部',
    Other: '其他',
  },
  // Values in public/data/exercises.json
  equipment: {
    barbell: '槓鈴',
    dumbbell: '啞鈴',
    cable: '滑輪',
    machine: '器械',
  },
  level: {
    beginner: '初階',
    intermediate: '中階',
    expert: '高階',
  },
  force: {},
  category: {},
  mechanic: {},
};

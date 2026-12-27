/** Labels of fixed values, keyed by the value the code uses (for example equipment: { dumbbell: '…' }). */
export default {
  // Layer ids in src/body/loadBody.js
  layer: {
    skin: '皮膚', // [A] 醫學名詞 20769388 "skin"
    muscles: '肌肉', // [A] 醫學名詞 20761800 "muscle"
    arteries: '動脈', // [A] 醫學名詞 20746046 "artery"
    veins: '靜脈', // [A] 醫學名詞 20772937 "vein"
    nerves: '神經系統', // [A] 醫學名詞 20762584 "nervous system"
    organs: '器官', // [A] 醫學名詞 20763573 "organ"
    skeleton: '骨骼', // [C] 待審：官方只在複合詞用「骨骼」（骨骼肌），bone 譯為「骨」
  },
  // PRESETS in src/ui/layers.js
  preset: {
    all: '全部圖層', // [UI]
    skin: '皮膚', // [A] 醫學名詞 20769388 "skin"
    muscles: '肌肉', // [A] 醫學名詞 20761800 "muscle"
    skeleton: '骨骼', // [C] 待審：同 layer.skeleton
    circulation: '循環', // [A] 醫學名詞 20749768 "circulation"
    nervous: '神經', // [A] 醫學名詞 20762534 "nerve"
    organs: '器官', // [A] 醫學名詞 20763573 "organ"
    xray: 'X 光', // [UI]
  },
  // Body systems in src/data/structures.js
  system: {
    skeletal: '骨骼系統', // [C] 待審：官方作「骨骼系」（人體解剖學 3173909 "Systema sceleti"），沒有「骨骼系統」
    muscular: '肌肉系統', // [B] 醫學名詞 20761800 "muscle" + 醫學名詞 20771137 "system"
    circulatory: '循環系統', // [B] 醫學名詞 20749770 "circulatory"（原文：循環的） + 醫學名詞 20771137 "system"
    nervous: '神經系統', // [A] 醫學名詞 20762584 "nervous system"
    sensory: '感覺系統', // [B] 醫學名詞 20769021 "sensory"（原文：感覺的） + 醫學名詞 20771137 "system"
    respiratory: '呼吸系統', // [A] 兩岸醫學名詞 3185503 "respiratory system"
    digestive: '消化系統', // [B] 醫學名詞 20752228 "digestive"（原文：消化的） + 醫學名詞 20771137 "system"
    digestiveEndocrine: '消化／內分泌系統', // [B] 醫學名詞 20752228 "digestive"（原文：消化的） + 兩岸醫學名詞 3185084 "endocrine system"
    endocrine: '內分泌系統', // [A] 兩岸醫學名詞 3185084 "endocrine system"
    lymphatic: '淋巴系統', // [A] 醫學名詞 20760153 "lymphatic system"
    urinary: '泌尿系統', // [C] 待審：官方只有「泌尿器」（人體解剖學 3168729 "*Organa urinalia"），urinary 譯為「尿的」
    reproductive: '生殖系統', // [B] 醫學名詞 20756000 "genital"（原文：生殖的） + 醫學名詞 20771137 "system"
    integumentary: '皮膚系統', // [B] 醫學名詞 20769388 "skin" + 醫學名詞 20771137 "system"
  },
  // MUSCLE_GROUPS in src/data/exerciseMuscles.js
  muscle: {
    chest: '胸部', // [A] 醫學名詞 20749366 "chest"
    lats: '背闊肌', // [A] 醫學名詞 20761966 "musculus latissimus dorsi"
    'middle back': '中背', // [C] 待審：官方詞庫沒有這個詞
    'lower back': '下背', // [C] 待審：官方詞庫沒有這個詞
    traps: '斜方肌', // [A] 醫學名詞 20772000 "trapezius"
    shoulders: '肩部', // [B] 醫學名詞 20769207 "shoulder"
    biceps: '二頭肌', // [A] 醫學名詞 20747261 "bicipital muscle"
    triceps: '三頭肌', // [A] 醫學名詞 20772187 "tricipital muscle"
    forearms: '前臂', // [A] 人體解剖學 3169443 "Antibrachium"
    abdominals: '腹肌', // [A] 兩岸醫學名詞 3184824 "abdominal muscle"
    glutes: '臀肌', // [B] 醫學名詞 20756219 "gluteal"（原文：臀的） + 醫學名詞 20761828 "muscula"
    quadriceps: '股四頭肌', // [A] 醫學名詞 20767394 "quadriceps femoris"
    hamstrings: '腿後肌', // [A] 體育名詞 21379210 "hamstrings"
    calves: '小腿', // [C] 待審：官方 calf 譯為「小腿肚」（醫學名詞 20748290）；「小腿」只見於複合詞
    adductors: '內收肌', // [A] 醫學名詞 20744054 "adductor"
    abductors: '外展肌', // [A] 醫學名詞 20743302 "abductor"
    neck: '頸部', // [A] 醫學名詞 20762440 "neck"（原文：頸；頸部）
  },
  // REGIONS in src/data/exerciseMuscles.js, plus other
  region: {
    chest: '胸部', // [A] 醫學名詞 20749366 "chest"
    back: '背部', // [B] 醫學名詞 20746769 "back"
    shoulders: '肩部', // [B] 醫學名詞 20769207 "shoulder"
    arms: '手臂', // [C] 待審：官方 arm 譯為「臂」（醫學名詞 20745939）
    core: '核心', // [C] 待審：官方「核心」是 nucleus 的譯名之一，沒有身體部位的意思
    legs: '腿部', // [B] 醫學名詞 20759564 "leg"
    neck: '頸部', // [A] 醫學名詞 20762440 "neck"（原文：頸；頸部）
    other: '其他', // [UI]
  },
  // Values in public/data/exercises.json
  equipment: {
    barbell: '槓鈴', // [A] 體育名詞 21331549 "barbell"
    dumbbell: '啞鈴', // [C] 待審：官方只在「啞鈴狀瘤」出現
    cable: '滑輪', // [C] 待審：官方「滑輪」都指滑輪溜冰，沒有器材的意思
    machine: '器械', // [C] 待審：官方「器械」指醫療器械（醫學名詞 20758483 "instrument"）或武術兵器
    kettlebells: '壺鈴', // [C] 待審：官方詞庫沒有這個詞
    bands: '彈力帶', // [C] 待審：官方詞庫沒有這個詞
    'medicine ball': '藥球', // [C] 待審：官方詞庫沒有這個詞
    'exercise ball': '抗力球', // [C] 待審：官方詞庫沒有這個詞
    'foam roll': '滾筒', // [C] 待審：官方只在「滾筒幫浦」出現
    'e-z curl bar': 'EZ槓', // [C] 待審：官方詞庫沒有這個詞
    'body only': '徒手', // [C] 待審：官方只在複合詞用「徒手」（徒手體操）
    other: '其他', // [UI]
  },
  level: {
    beginner: '初階', // [UI]
    intermediate: '中階', // [UI]
    expert: '高階', // [UI]
  },
  force: {
    push: '推', // [C] 待審：官方 push 只有特定運動的意思（推人、推水）
    pull: '拉', // [C] 待審：官方 pull 只有「牽曳」等意思
    static: '靜態', // [C] 待審：官方只在複合詞用「靜態」（靜態伸展）
  },
  category: {
    strength: '肌力', // [A] 體育運動詞庫 0e5a727e "strength"
    stretching: '伸展', // [A] 體育名詞 21334716 "stretching"
    plyometrics: '增強式訓練', // [A] 體育名詞 21333905 "plyometrics"
    powerlifting: '健力', // [A] 體育運動詞庫 8481c3df "Powerlifting"
    'olympic weightlifting': '奧林匹克舉重', // [C] 待審：官方 weightlifting 譯為「舉重」（體育名詞 21335237），沒有「奧林匹克舉重」
    strongman: '大力士', // [C] 待審：官方詞庫沒有這個詞
    cardio: '有氧', // [C] 待審：官方只在複合詞用「有氧」（有氧動力）
  },
  mechanic: {
    compound: '複合動作', // [C] 待審：官方詞庫沒有這個詞
    isolation: '孤立動作', // [C] 待審：官方詞庫沒有這個詞
  },
};

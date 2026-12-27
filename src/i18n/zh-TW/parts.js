/**
 * Names of the 3D model parts, keyed by part id: the English name in lower case with underscores and
 * without left/right (src/data/partId.js), for example short_head_of_biceps_brachii.
 */
export default {
  femur: '股骨', // [A] 醫學名詞 20754948 "femur"
  patella: '髕骨', // [A] 醫學名詞 20764572 "patella"（原文：髕骨；膝蓋骨）
  tibia: '脛骨', // [A] 醫學名詞 20771670 "tibia"
  long_head_of_biceps_brachii: '肱二頭肌長頭', // [B] 醫學名詞 20747252 "biceps brachii" + 人體解剖學 3169852 "Caput longum"
  short_head_of_biceps_brachii: '肱二頭肌短頭', // [B] 醫學名詞 20747252 "biceps brachii" + 人體解剖學 3169844 "Caput breve"
};

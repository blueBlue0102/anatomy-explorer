import { englishText, entryText, label, t, tEn, translation } from '../i18n/index.js';

/**
 * Curated structures: id → body system. Their names and descriptions are in src/i18n/<language>/structures.js.
 * The 3D model has ~2,500 named parts; those whose name slug matches an id here, or that
 * match an entry in ALIASES, get this description. "Left"/"Right" is prefixed at display time.
 */
const RAW = {
  // ---------------- Skeleton ----------------
  skull: 'skeletal',
  mandible: 'skeletal',
  teeth: 'skeletal',
  cervical_vertebrae: 'skeletal',
  thoracic_vertebrae: 'skeletal',
  lumbar_vertebrae: 'skeletal',
  intervertebral_discs: 'skeletal',
  sacrum: 'skeletal',
  coccyx: 'skeletal',
  true_ribs: 'skeletal',
  false_ribs: 'skeletal',
  floating_ribs: 'skeletal',
  costal_cartilage: 'skeletal',
  sternum: 'skeletal',
  clavicle: 'skeletal',
  scapula: 'skeletal',
  hip_bone: 'skeletal',
  humerus: 'skeletal',
  ulna: 'skeletal',
  radius: 'skeletal',
  carpals: 'skeletal',
  metacarpals: 'skeletal',
  phalanges_hand: 'skeletal',
  femur: 'skeletal',
  patella: 'skeletal',
  tibia: 'skeletal',
  fibula: 'skeletal',
  talus: 'skeletal',
  calcaneus: 'skeletal',
  tarsals: 'skeletal',
  metatarsals: 'skeletal',
  phalanges_foot: 'skeletal',

  // ---------------- Muscles ----------------
  temporalis: 'muscular',
  masseter: 'muscular',
  sternocleidomastoid: 'muscular',
  trapezius: 'muscular',
  erector_spinae: 'muscular',
  latissimus_dorsi: 'muscular',
  pectoralis_major: 'muscular',
  serratus_anterior: 'muscular',
  external_oblique: 'muscular',
  rectus_abdominis: 'muscular',
  gluteus_maximus: 'muscular',
  gluteus_medius: 'muscular',
  deltoid: 'muscular',
  biceps_brachii: 'muscular',
  triceps_brachii: 'muscular',
  brachioradialis: 'muscular',
  forearm_flexors: 'muscular',
  forearm_extensors: 'muscular',
  rectus_femoris: 'muscular',
  vastus_lateralis: 'muscular',
  vastus_medialis: 'muscular',
  sartorius: 'muscular',
  adductors: 'muscular',
  biceps_femoris: 'muscular',
  semitendinosus: 'muscular',
  gastrocnemius: 'muscular',
  soleus: 'muscular',
  achilles_tendon: 'muscular',
  tibialis_anterior: 'muscular',
  fibularis_longus: 'muscular',
  patellar_tendon: 'muscular',
  diaphragm: 'muscular',

  // ---------------- Arteries ----------------
  aorta: 'circulatory',
  brachiocephalic_trunk: 'circulatory',
  common_carotid_artery: 'circulatory',
  superficial_temporal_artery: 'circulatory',
  facial_artery: 'circulatory',
  subclavian_artery: 'circulatory',
  brachial_artery: 'circulatory',
  radial_artery: 'circulatory',
  ulnar_artery: 'circulatory',
  palmar_arch: 'circulatory',
  common_iliac_artery: 'circulatory',
  external_iliac_artery: 'circulatory',
  femoral_artery: 'circulatory',
  popliteal_artery: 'circulatory',
  posterior_tibial_artery: 'circulatory',
  anterior_tibial_artery: 'circulatory',
  renal_artery: 'circulatory',
  celiac_trunk: 'circulatory',
  superior_mesenteric_artery: 'circulatory',

  // ---------------- Veins ----------------
  superior_vena_cava: 'circulatory',
  brachiocephalic_vein: 'circulatory',
  inferior_vena_cava: 'circulatory',
  internal_jugular_vein: 'circulatory',
  external_jugular_vein: 'circulatory',
  subclavian_vein: 'circulatory',
  cephalic_vein: 'circulatory',
  basilic_vein: 'circulatory',
  median_cubital_vein: 'circulatory',
  common_iliac_vein: 'circulatory',
  external_iliac_vein: 'circulatory',
  femoral_vein: 'circulatory',
  popliteal_vein: 'circulatory',
  great_saphenous_vein: 'circulatory',
  small_saphenous_vein: 'circulatory',
  renal_vein: 'circulatory',
  hepatic_portal_vein: 'circulatory',

  // ---------------- Nervous ----------------
  cerebrum: 'nervous',
  cerebellum: 'nervous',
  brainstem: 'nervous',
  spinal_cord: 'nervous',
  cauda_equina: 'nervous',
  optic_nerve: 'nervous',
  vagus_nerve: 'nervous',
  sympathetic_trunk: 'nervous',
  intercostal_nerves: 'nervous',
  brachial_plexus: 'nervous',
  median_nerve: 'nervous',
  ulnar_nerve: 'nervous',
  radial_nerve: 'nervous',
  femoral_nerve: 'nervous',
  sciatic_nerve: 'nervous',
  tibial_nerve: 'nervous',
  common_fibular_nerve: 'nervous',

  // ---------------- Organs ----------------
  eye: 'sensory',
  thyroid_gland: 'endocrine',
  larynx: 'respiratory',
  trachea: 'respiratory',
  bronchi: 'respiratory',
  lung: 'respiratory',
  heart: 'circulatory',
  esophagus: 'digestive',
  liver: 'digestive',
  gallbladder: 'digestive',
  stomach: 'digestive',
  spleen: 'lymphatic',
  thymus: 'lymphatic',
  pancreas: 'digestiveEndocrine',
  kidney: 'urinary',
  adrenal_gland: 'endocrine',
  ureter: 'urinary',
  urinary_bladder: 'urinary',
  small_intestine: 'digestive',
  large_intestine: 'digestive',
  appendix: 'digestive',
  prostate: 'reproductive',
  seminal_vesicle: 'reproductive',

  // ---------------- Skin ----------------
  skin: 'integumentary',
};

export const STRUCTURES = Object.fromEntries(
  Object.entries(RAW).map(([id, system]) => [id, { id, system, ...englishText('structures', id) }]),
);

/** Model part names (regex on the Z-Anatomy name) that share a curated description. */
const ALIASES = [
  [/^(vertebra c\d|atlas|axis)\b/i, 'cervical_vertebrae'],
  [/^vertebra t\d/i, 'thoracic_vertebrae'],
  [/^vertebra l\d/i, 'lumbar_vertebrae'],
  [/^(intervertebral disc|nucleus pulposus)/i, 'intervertebral_discs'],
  [/^(costal cartilage)/i, 'costal_cartilage'],
  [/^(first|second|third|fourth|fifth|sixth|seventh) rib/i, 'true_ribs'],
  [/^(eighth|ninth|tenth) rib/i, 'false_ribs'],
  [/^(eleventh|twelfth) rib/i, 'floating_ribs'],
  [/sternum|manubrium|xiphoid/i, 'sternum'],
  [/^(scaphoid|lunate|triquetrum|pisiform|trapezium|trapezoid|capitate|hamate) bone/i, 'carpals'],
  [/metacarpal bone/i, 'metacarpals'],
  [/phalanx of .*hand/i, 'phalanges_hand'],
  [/phalanx of .*foot/i, 'phalanges_foot'],
  [/^(navicular|cuboid|(medial|intermediate|lateral) cuneiform) bone/i, 'tarsals'],
  [/metatarsal bone/i, 'metatarsals'],
  [/incisor|canine tooth|premolar|molar tooth/i, 'teeth'],
  [/^(frontal|parietal|occipital|temporal|sphenoid|ethmoid|nasal|lacrimal|zygomatic|palatine) bone|^maxilla|^vomer/i, 'skull'],
  [/^temporalis muscle/i, 'temporalis'],
  [/masseter/i, 'masseter'],
  [/sternocleidomastoid/i, 'sternocleidomastoid'],
  [/trapezius muscle/i, 'trapezius'],
  [/^(iliocostalis|longissimus|spinalis)/i, 'erector_spinae'],
  [/latissimus dorsi/i, 'latissimus_dorsi'],
  [/pectoralis major/i, 'pectoralis_major'],
  [/serratus anterior/i, 'serratus_anterior'],
  [/external abdominal oblique/i, 'external_oblique'],
  [/rectus abdominis/i, 'rectus_abdominis'],
  [/gluteus maximus/i, 'gluteus_maximus'],
  [/gluteus medius/i, 'gluteus_medius'],
  [/part of deltoid muscle|^deltoid muscle/i, 'deltoid'],
  [/biceps brachii/i, 'biceps_brachii'],
  [/triceps brachii/i, 'triceps_brachii'],
  [/brachioradialis/i, 'brachioradialis'],
  [/flexor carpi|flexor digitorum (superficialis|profundus)|flexor pollicis longus|palmaris longus|pronator teres/i, 'forearm_flexors'],
  [/extensor carpi|^extensor digitorum$|extensor digiti minimi|extensor indicis|extensor pollicis|abductor pollicis longus/i, 'forearm_extensors'],
  [/rectus femoris/i, 'rectus_femoris'],
  [/vastus lateralis/i, 'vastus_lateralis'],
  [/vastus medialis/i, 'vastus_medialis'],
  [/^sartorius/i, 'sartorius'],
  [/^\(?adductor (longus|brevis|magnus|minimus)|^gracilis/i, 'adductors'],
  [/biceps femoris/i, 'biceps_femoris'],
  [/semitendinosus|semimembranosus/i, 'semitendinosus'],
  [/gastrocnemius/i, 'gastrocnemius'],
  [/^soleus/i, 'soleus'],
  [/calcaneal tendon/i, 'achilles_tendon'],
  [/tibialis anterior/i, 'tibialis_anterior'],
  [/fibularis longus/i, 'fibularis_longus'],
  [/patellar ligament/i, 'patellar_tendon'],
  [/aortic arch|(ascending|thoracic|abdominal) aorta/i, 'aorta'],
  [/common carotid artery/i, 'common_carotid_artery'],
  [/subclavian artery/i, 'subclavian_artery'],
  [/palmar arch/i, 'palmar_arch'],
  [/renal artery/i, 'renal_artery'],
  [/co?eliac trunk/i, 'celiac_trunk'],
  [/brachiocephalic vein/i, 'brachiocephalic_vein'],
  [/inferior vena cava/i, 'inferior_vena_cava'],
  [/subclavian vein/i, 'subclavian_vein'],
  [/renal vein/i, 'renal_vein'],
  [/cerebell|vermis|flocculus|biventral|quadrangular lobule|semilunar lobule/i, 'cerebellum'],
  [/ lobe$|gyrus|sulcus|lobule|insula|cuneus|precuneus|operculum/i, 'cerebrum'],
  [/^pons|medulla oblongata|midbrain|peduncle|tegmentum/i, 'brainstem'],
  [/spinal cord|tract$|fasciculus/i, 'spinal_cord'],
  [/^optic nerve/i, 'optic_nerve'],
  [/^vagus nerve/i, 'vagus_nerve'],
  [/brachial plexus/i, 'brachial_plexus'],
  [/eyeball|^sclera|^cornea|^iris|^lens|^retina|vitreous body/i, 'eye'],
  [/thyroid cartilage|cricoid cartilage|arytenoid|epiglottis|laryngopharynx/i, 'larynx'],
  [/main bronchus/i, 'bronchi'],
  [/lobe of (left|right) lung/i, 'lung'],
  [/atrium|ventricle$/i, 'heart'],
  [/^oesophagus/i, 'esophagus'],
  [/suprarenal gland/i, 'adrenal_gland'],
  [/jejunum|ileum|duodenum/i, 'small_intestine'],
  [/colon$|caecum|rectum/i, 'large_intestine'],
  [/vermiform appendix/i, 'appendix'],
  [/seminal gland/i, 'seminal_vesicle'],
  [/^thymus|lobe of thymus/i, 'thymus'],
];

const infoCache = new Map();

/** Curated entry (in English) for a part id: direct match, else the first alias that matches its model name. */
export function describe(id) {
  if (infoCache.has(id)) return infoCache.get(id);
  let s = STRUCTURES[id] ?? null;
  if (!s) {
    const name = englishText('parts', id) ?? '';
    const hit = ALIASES.find(([re]) => re.test(name));
    s = hit ? STRUCTURES[hit[1]] ?? null : null;
  }
  infoCache.set(id, s);
  return s;
}

/** The entry of `describe()` in the current language. */
export function describeText(id) {
  const s = describe(id);
  return s && { system: label('system', s.system), ...entryText('structures', s.id) };
}

const lowerFirst = (s) => s.charAt(0).toLowerCase() + s.slice(1);

/** English name of a part, whatever the current language. */
export function englishName(id, side = 0) {
  const name = englishText('parts', id) ?? STRUCTURES[id]?.name ?? id;
  return side ? tEn(side > 0 ? 'name.left' : 'name.right', { name: lowerFirst(name) }) : name;
}

/** Name of a part in the current language. Untranslated parts are English throughout, "Left" included. */
export function displayName(id, side = 0) {
  const name = translation('parts', id);
  if (!name) return englishName(id, side);
  return side ? t(side > 0 ? 'name.left' : 'name.right', { name }) : name;
}

/** `displayName()` for use inside a sentence: English names start in lower case there. */
export const inlineName = (id, side) =>
  (translation('parts', id) ? displayName(id, side) : lowerFirst(englishName(id, side)));

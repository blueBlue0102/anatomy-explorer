/**
 * Muscle groups that people search for, such as the hip flexors: group id → its parts in the muscle layer.
 * A muscle can be in several groups. The names and aliases are in src/i18n/<language>/tags.js.
 *
 * Each comment lists the sources that name the muscle as a member. docs/muscle-tags.md explains the source
 * codes, the rules for including a muscle, and why some are left out. Run `npm run check-tags` after a change.
 */
const MAIN = 'main';
const ASSIST = 'assist'; // has a smaller part in the movement
const PARTIAL = 'partial'; // only some of its fibres do this

export const MUSCLE_TAGS = {
  // ---------- Named groups ----------
  iliopsoas: {
    psoas_major: MAIN, // TA2 2595、O、K
    iliacus_muscle: MAIN, // TA2 2594、O、K
  },
  quadriceps: {
    rectus_femoris_muscle: MAIN, // TA2 2613–2620、O、K
    vastus_lateralis_muscle: MAIN, // TA2 2613–2620、O、K
    vastus_intermedius_muscle: MAIN, // TA2 2613–2620、O、K
    vastus_medialis_muscle: MAIN, // TA2 2613–2620、O、K
  },
  rotator_cuff: {
    supraspinatus_muscle: MAIN, // TA2 2456–2460、O、K
    infraspinatus_muscle: MAIN, // TA2 2456–2460、O、K
    teres_minor_muscle: MAIN, // TA2 2456–2460、O、K
    subscapularis_muscle: MAIN, // TA2 2456–2460、O、K
  },
  erector_spinae: {
    iliocostalis_lumborum_muscle: MAIN, // TA2 2254–2270
    iliocostalis_thoracis_muscle: MAIN, // TA2 2254–2270
    iliocostalis_colli_muscle: MAIN, // TA2 2254–2270
    longissimus_thoracis_muscle: MAIN, // TA2 2254–2270
    longissimus_colli_muscle: MAIN, // TA2 2254–2270
    longissimus_capitis_muscle: MAIN, // TA2 2254–2270
    spinalis_thoracis_muscle: MAIN, // TA2 2254–2270
    spinalis_colli_muscle: MAIN, // TA2 2254–2270
    spinalis_capitis_muscle: MAIN, // TA2 2254–2270
  },
  triceps_surae: {
    medial_head_of_gastrocnemius: MAIN, // TA2 2656–2659
    lateral_head_of_gastrocnemius: MAIN, // TA2 2656–2659
    soleus_muscle: MAIN, // TA2 2656–2660
  },
  hamstrings: {
    long_head_of_biceps_femoris: MAIN, // G、T、K、O
    short_head_of_biceps_femoris: MAIN, // G、T、K、O
    semitendinosus_muscle: MAIN, // G、T、K、O
    semimembranosus_muscle: MAIN, // G、T、K、O
  },
  // ---------- Hip ----------
  hip_flexors: {
    psoas_major: MAIN, // G、T、K
    iliacus_muscle: MAIN, // G、T、K
    rectus_femoris_muscle: MAIN, // G、T、K
    sartorius_muscle: ASSIST, // G、T、K、O
    pectineus_muscle: ASSIST, // G、T、K、O
    tensor_fasciae_latae: ASSIST, // K、O
    adductor_longus: ASSIST, // G、K、O、U
    adductor_brevis: ASSIST, // G、K、U
  },
  hip_extensors: {
    gluteus_maximus_muscle: MAIN, // G、T、K
    long_head_of_biceps_femoris: MAIN, // G、T、K、O
    semitendinosus_muscle: MAIN, // G、T、K、O
    semimembranosus_muscle: MAIN, // G、T、K、O
    adductor_magnus: PARTIAL, // G、T、K、O、U
  },
  hip_abductors: {
    gluteus_medius_muscle: MAIN, // G、T、K、U
    gluteus_minimus_muscle: MAIN, // G、T、K、U
    tensor_fasciae_latae: ASSIST, // T、K、O
    sartorius_muscle: ASSIST, // T、K、O
  },
  hip_adductors: {
    adductor_longus: MAIN, // G、T、K、O、U
    adductor_brevis: MAIN, // G、T、K、O、U
    adductor_magnus: MAIN, // G、T、K、O、U
    adductor_minimus: MAIN, // TA2 2632（列在內收大肌之下）
    gracilis_muscle: MAIN, // G、T、K、O
    pectineus_muscle: MAIN, // G、T、K、O
    quadratus_femoris_muscle: ASSIST, // K、U
    obturator_externus: ASSIST, // T、U
  },
  hip_external_rotators: {
    gluteus_maximus_muscle: MAIN, // G、T、K
    piriformis_muscle: MAIN, // G、T、K、O
    obturator_internus: MAIN, // G、T、K、O
    obturator_externus: MAIN, // G、T、K、O
    superior_gemellus_muscle: MAIN, // G、T、K、O
    inferior_gemellus_muscle: MAIN, // G、T、K、O
    quadratus_femoris_muscle: MAIN, // G、T、K、O
    sartorius_muscle: ASSIST, // G、T、K、O
    long_head_of_biceps_femoris: ASSIST, // T、K
  },
  hip_internal_rotators: {
    tensor_fasciae_latae: MAIN, // G、T、K
    gluteus_minimus_muscle: MAIN, // G、T、K、U
    gluteus_medius_muscle: PARTIAL, // G、T、K、U
    semitendinosus_muscle: ASSIST, // T、K
    semimembranosus_muscle: ASSIST, // T、K
  },
  // ---------- Knee and ankle ----------
  knee_extensors: {
    rectus_femoris_muscle: MAIN, // G、T、K、O
    vastus_lateralis_muscle: MAIN, // G、T、K、O
    vastus_intermedius_muscle: MAIN, // G、T、K、O
    vastus_medialis_muscle: MAIN, // G、T、K、O
  },
  knee_flexors: {
    long_head_of_biceps_femoris: MAIN, // G、T、K、O
    short_head_of_biceps_femoris: MAIN, // G、T、K、O
    semitendinosus_muscle: MAIN, // G、T、K、O
    semimembranosus_muscle: MAIN, // G、T、K、O
    gracilis_muscle: ASSIST, // G、T、K、O
    sartorius_muscle: ASSIST, // G、T、K、O
    popliteus_muscle: ASSIST, // G、T、K、U
    medial_head_of_gastrocnemius: ASSIST, // G、T、K
    lateral_head_of_gastrocnemius: ASSIST, // G、T、K
    plantaris_muscle: ASSIST, // G、T、K、U
  },
  dorsiflexors: {
    tibialis_anterior_muscle: MAIN, // G、T、K、O
    extensor_hallucis_longus: MAIN, // G、T、K、O
    extensor_digitorum_longus: MAIN, // G、T、K、O
    fibularis_tertius_muscle: ASSIST, // G、T、K
  },
  plantar_flexors: {
    medial_head_of_gastrocnemius: MAIN, // G、T、K、U
    lateral_head_of_gastrocnemius: MAIN, // G、T、K、U
    soleus_muscle: MAIN, // G、T、K、U
    plantaris_muscle: ASSIST, // G、T、K、U
    tibialis_posterior_muscle: ASSIST, // G、T、K、U
    flexor_digitorum_longus: ASSIST, // G、K、U
    flexor_hallucis_longus: ASSIST, // G、K、U
    fibularis_longus_muscle: ASSIST, // G、T、K、U
    fibularis_brevis_muscle: ASSIST, // G、K、U
  },
  foot_invertors: {
    tibialis_anterior_muscle: MAIN, // G、T、K、U
    tibialis_posterior_muscle: MAIN, // G、T、K、U
  },
  foot_evertors: {
    fibularis_longus_muscle: MAIN, // G、T、K、U
    fibularis_brevis_muscle: MAIN, // G、T、K、U
    fibularis_tertius_muscle: ASSIST, // G、T、K、U
  },
  // ---------- Shoulder, elbow and forearm ----------
  shoulder_external_rotators: {
    infraspinatus_muscle: MAIN, // G、T、K、O
    teres_minor_muscle: MAIN, // G、T、K、O
    scapular_spinal_part_of_deltoid_muscle: ASSIST, // K、O、U
  },
  shoulder_internal_rotators: {
    subscapularis_muscle: MAIN, // G、T、K、O
    teres_major_muscle: MAIN, // G、T、K、O
    clavicular_head_of_pectoralis_major_muscle: MAIN, // G、T、K
    sternocostal_head_of_pectoralis_major_muscle: MAIN, // G、T、K
    abdominal_part_of_pectoralis_major_muscle: MAIN, // G、T、K
    latissimus_dorsi_muscle: MAIN, // G、T、K
    clavicular_part_of_deltoid_muscle: MAIN, // G、T、K
  },
  shoulder_flexors: {
    clavicular_part_of_deltoid_muscle: MAIN, // G、T、K、O、U
    clavicular_head_of_pectoralis_major_muscle: MAIN, // G、T、K、U
    coracobrachialis_muscle: ASSIST, // G、T、K、O、U
    long_head_of_biceps_brachii: ASSIST, // G、T、K、O
    short_head_of_biceps_brachii: ASSIST, // G、T、K、O
  },
  shoulder_extensors: {
    latissimus_dorsi_muscle: MAIN, // G、T、K、U
    teres_major_muscle: MAIN, // G、T、K、O
    scapular_spinal_part_of_deltoid_muscle: MAIN, // G、T、K、O、U
    long_head_of_triceps_brachii: ASSIST, // G、K
    teres_minor_muscle: ASSIST, // G、O
  },
  shoulder_abductors: {
    acromial_part_of_deltoid_muscle: MAIN, // G、T、K、O、U
    supraspinatus_muscle: MAIN, // G、T、K、O、U
  },
  shoulder_adductors: {
    clavicular_head_of_pectoralis_major_muscle: MAIN, // G、T、K、U
    sternocostal_head_of_pectoralis_major_muscle: MAIN, // G、T、K、U
    abdominal_part_of_pectoralis_major_muscle: MAIN, // G、T、K、U
    latissimus_dorsi_muscle: MAIN, // G、T、K、U
    teres_major_muscle: MAIN, // G、T、K、O、U
    coracobrachialis_muscle: ASSIST, // G、T、K、O、U
    subscapularis_muscle: ASSIST, // G、K、U
  },
  elbow_flexors: {
    long_head_of_biceps_brachii: MAIN, // T、K、O
    short_head_of_biceps_brachii: MAIN, // T、K、O
    brachialis_muscle: MAIN, // T、K、O
    brachioradialis_muscle: MAIN, // T、K、O
    superficial_head_of_pronator_teres: ASSIST, // G、K、U
    deep_head_of_pronator_teres: ASSIST, // G、K、U
  },
  elbow_extensors: {
    long_head_of_triceps_brachii: MAIN, // T、K、O
    lateral_head_of_triceps_brachii: MAIN, // T、K、O
    medial_head_of_triceps_brachii: MAIN, // T、K、O
    anconeus_muscle: ASSIST, // G、T、K、O、U
  },
  forearm_flexors: {
    flexor_carpi_radialis: MAIN, // TA2、K、O
    palmaris_longus_muscle: MAIN, // TA2、K、O
    humeral_head_of_flexor_carpi_ulnaris: MAIN, // TA2、K、O
    ulnar_head_of_flexor_carpi_ulnaris: MAIN, // TA2、K、O
    humero_ulnar_head_of_flexor_digitorum_superficialis: MAIN, // TA2、K、O
    radial_head_of_flexor_digitorum_superficialis: MAIN, // TA2、K、O
    flexor_digitorum_profundus: MAIN, // TA2、K、O
    flexor_pollicis_longus: MAIN, // TA2、K、O
    superficial_head_of_pronator_teres: MAIN, // TA2、K
    deep_head_of_pronator_teres: MAIN, // TA2、K
    pronator_quadratus: MAIN, // TA2、K
  },
  forearm_extensors: {
    extensor_carpi_radialis_longus: MAIN, // TA2、T、O
    extensor_carpi_radialis_brevis: MAIN, // TA2、T、O
    humeral_head_of_extensor_carpi_ulnaris: MAIN, // TA2、T、O
    ulnar_head_of_extensor_carpi_ulnaris: MAIN, // TA2、T、O
    extensor_digitorum: MAIN, // TA2、T、O
    extensor_digiti_minimi: MAIN, // TA2、T、O
    extensor_indicis: MAIN, // TA2、T、O
    extensor_pollicis_longus: MAIN, // TA2、T、O
    extensor_pollicis_brevis: MAIN, // TA2、T、O
    abductor_pollicis_longus: MAIN, // TA2、T、O
    anconeus_muscle: MAIN, // TA2、T、K
    supinator: MAIN, // TA2、T、K
    brachioradialis_muscle: MAIN, // TA2 2496、T、K
  },
  forearm_pronators: {
    superficial_head_of_pronator_teres: MAIN, // G、T、K、O、U
    deep_head_of_pronator_teres: MAIN, // G、T、K、O、U
    pronator_quadratus: MAIN, // G、T、K、O、U
    flexor_carpi_radialis: ASSIST, // G、K
  },
  forearm_supinators: {
    supinator: MAIN, // G、T、K、O、U
    long_head_of_biceps_brachii: MAIN, // G、T、K、O、U
    short_head_of_biceps_brachii: MAIN, // G、T、K、O、U
  },
  // ---------- Body regions ----------
  glutes: {
    gluteus_maximus_muscle: MAIN, // TA2 2598、T、K、O
    gluteus_medius_muscle: MAIN, // TA2 2599、T、K、O
    gluteus_minimus_muscle: MAIN, // TA2 2600、T、K、O
  },
  abdominals: {
    rectus_abdominis_muscle: MAIN, // TA2 2357、O
    external_abdominal_oblique_muscle: MAIN, // TA2 2364、O
    internal_abdominal_oblique_muscle: MAIN, // TA2 2373、O
    transversus_abdominis_muscle: MAIN, // TA2 2375、O
    pyramidalis_muscle: MAIN, // TA2 2363、K
  },
  pelvic_floor: {
    pubococcygeus_muscle: MAIN, // TA2 2405、T、K、O
    iliococcygeus_muscle: MAIN, // TA2 2404、T、K、O
    coccygeus_muscle: MAIN, // TA2 2412、G、T、K、O
    pubo_analis_muscle: MAIN, // TA2 2406、K
  },
};

/** Groups that are best seen from behind. */
export const BACK_TAGS = new Set([
  'erector_spinae', 'triceps_surae', 'hamstrings', 'hip_extensors', 'hip_abductors', 'hip_external_rotators',
  'hip_internal_rotators', 'knee_flexors', 'plantar_flexors', 'shoulder_external_rotators', 'shoulder_extensors',
  'shoulder_abductors', 'elbow_extensors', 'forearm_extensors', 'glutes', 'rotator_cuff',
]);

const byPart = new Map();
for (const [tag, members] of Object.entries(MUSCLE_TAGS)) {
  for (const [id, role] of Object.entries(members)) {
    if (!byPart.has(id)) byPart.set(id, []);
    byPart.get(id).push({ tag, role });
  }
}

/** Groups of a part: [{ tag, role }]. */
export const tagsForPart = (id) => byPart.get(id) ?? [];

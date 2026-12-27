import { entryText } from '../i18n/index.js';
import { englishName } from './structures.js';

/**
 * The main skeletal muscles: [key, regex on the English model part name]. The first match wins, so specific
 * patterns come before general ones. Attachments, action and nerve supply are in
 * src/i18n/<language>/muscles.js, by key.
 */
const MUSCLES = [
  // ---------------- Head and neck ----------------
  ['temporalis', /^temporalis/i],
  ['masseter', /masseter/i],
  ['frontalis', /^frontalis/i],
  ['orbicularis_oculi', /orbicularis oculi/i],
  ['orbicularis_oris', /orbicularis oris/i],
  ['zygomaticus_major', /^zygomaticus major/i],
  ['bucinator', /^bucinator/i],
  ['platysma', /^platysma/i],
  ['sternocleidomastoid', /sternocleidomastoid/i],
  ['scalenus_anterior', /^scalenus anterior/i],
  ['scalenus_medius', /^scalenus medius/i],
  ['scalenus_posterior', /^scalenus posterior/i],
  ['splenius_capitis', /^splenius capitis/i],
  ['levator_scapulae', /^levator scapulae/i],
  ['diaphragm', /^diaphragm/i],

  // ---------------- Back and shoulder girdle ----------------
  ['descending_part_of_trapezius', /descending part of trapezius/i],
  ['transverse_part_of_trapezius', /transverse part of trapezius/i],
  ['ascending_part_of_trapezius', /ascending part of trapezius/i],
  ['latissimus_dorsi', /latissimus dorsi/i],
  ['rhomboid_major', /^rhomboid major/i],
  ['rhomboid_minor', /^rhomboid minor/i],
  ['serratus_anterior', /^serratus anterior/i],
  ['pectoralis_minor', /^pectoralis minor/i],
  ['pectoralis_major', /pectoralis major/i],
  ['subclavius', /^subclavius/i],

  // ---------------- Shoulder ----------------
  ['clavicular_part_of_deltoid', /clavicular part of deltoid/i],
  ['acromial_part_of_deltoid', /acromial part of deltoid/i],
  ['spinal_part_of_deltoid', /spinal part of deltoid/i],
  ['supraspinatus', /^supraspinatus/i],
  ['infraspinatus', /^infraspinatus/i],
  ['teres_minor', /^teres minor/i],
  ['teres_major', /^teres major/i],
  ['subscapularis', /^subscapularis/i],

  // ---------------- Upper arm ----------------
  ['biceps_brachii', /biceps brachii/i],
  ['brachialis', /^brachialis/i],
  ['coracobrachialis', /^coracobrachialis/i],
  ['triceps_brachii', /triceps brachii/i],
  ['anconeus', /^anconeus/i],

  // ---------------- Forearm ----------------
  ['brachioradialis', /^brachioradialis/i],
  ['pronator_teres', /pronator teres/i],
  ['pronator_quadratus', /^pronator quadratus/i],
  ['supinator', /^supinator/i],
  ['flexor_carpi_radialis', /^flexor carpi radialis/i],
  ['palmaris_longus', /^palmaris longus/i],
  ['flexor_carpi_ulnaris', /flexor carpi ulnaris/i],
  ['flexor_digitorum_superficialis', /flexor digitorum superficialis/i],
  ['flexor_digitorum_profundus', /^flexor digitorum profundus/i],
  ['flexor_pollicis_longus', /^flexor pollicis longus/i],
  ['extensor_carpi_radialis_longus', /^extensor carpi radialis longus/i],
  ['extensor_carpi_radialis_brevis', /^extensor carpi radialis brevis/i],
  ['extensor_carpi_ulnaris', /extensor carpi ulnaris/i],
  ['extensor_digitorum', /^extensor digitorum$/i],

  // ---------------- Trunk ----------------
  ['rectus_abdominis', /rectus abdominis/i],
  ['external_abdominal_oblique', /external abdominal oblique/i],
  ['internal_abdominal_oblique', /internal abdominal oblique/i],
  ['transversus_abdominis', /transversus abdominis/i],
  ['external_intercostal', /external intercostal/i],
  ['internal_intercostal', /internal intercostal/i],
  ['quadratus_lumborum', /^quadratus lumborum/i],
  ['iliocostalis', /^iliocostalis/i],
  ['longissimus', /^longissimus/i],
  ['spinalis', /^spinalis/i],
  ['multifidus', /^multifidus/i],
  ['psoas_major', /^psoas major/i],
  ['iliacus', /^iliacus/i],

  // ---------------- Hip ----------------
  ['gluteus_maximus', /gluteus maximus/i],
  ['gluteus_medius', /gluteus medius/i],
  ['gluteus_minimus', /gluteus minimus/i],
  ['tensor_fasciae_latae', /tensor fasciae latae/i],
  ['piriformis', /^piriformis/i],

  // ---------------- Thigh ----------------
  ['sartorius', /^sartorius/i],
  ['rectus_femoris', /rectus femoris/i],
  ['vastus_lateralis', /vastus lateralis/i],
  ['vastus_medialis', /vastus medialis/i],
  ['vastus_intermedius', /vastus intermedius/i],
  ['adductor_longus', /^adductor longus/i],
  ['adductor_brevis', /^adductor brevis/i],
  ['adductor_magnus', /^adductor magnus/i],
  ['gracilis', /^gracilis/i],
  ['pectineus', /^pectineus/i],
  ['biceps_femoris', /biceps femoris/i],
  ['semitendinosus', /^semitendinosus/i],
  ['semimembranosus', /^semimembranosus/i],

  // ---------------- Lower leg ----------------
  ['gastrocnemius', /gastrocnemius/i],
  ['soleus', /^soleus/i],
  ['plantaris', /^plantaris/i],
  ['popliteus', /^popliteus/i],
  ['tibialis_anterior', /tibialis anterior/i],
  ['tibialis_posterior', /tibialis posterior/i],
  ['fibularis_longus', /fibularis longus/i],
  ['fibularis_brevis', /fibularis brevis/i],
  ['extensor_digitorum_longus', /^extensor digitorum longus/i],
  ['extensor_hallucis_longus', /^extensor hallucis longus/i],
];

const cache = new Map();

/** Attachments, action and nerve of a muscle part, or null when it isn't one of the main muscles. */
export function muscleInfo(id) {
  if (!cache.has(id)) {
    const name = englishName(id);
    const key = MUSCLES.find(([, match]) => match.test(name))?.[0];
    cache.set(id, key ? entryText('muscles', key) : null);
  }
  return cache.get(id);
}

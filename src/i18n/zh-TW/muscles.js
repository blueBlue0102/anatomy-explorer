/** Muscle facts: same keys and fields as ../en/muscles.js. */
export default {
  // ---------------- Head and neck ----------------
  temporalis: {
    // [T] 說明：「顳窩」官方作「顳凹」（人體解剖學 3170880 "Fossa temporalis"）；fossa 台灣常見說法是「窩」，其他的窩也一樣
    origin: '頭骨側面的顳窩與顳筋膜。',
    // [T] 說明：「冠狀突」官方作「喙狀突」（醫學名詞 20750800 "coronoid process"），和「喙突」太像，改用常見說法
    insertion: '下顎骨的冠狀突與下顎枝前緣。',
    // [T]
    action: '閉合下顎（咬合），並把下顎往後拉。',
    // [T]
    nerve: '顳深神經（下顎神經，CN V3）。',
  },
  masseter: {
    // [T]
    origin: '顴弓與上顎骨的顴突。',
    // [T]
    insertion: '下顎枝與下顎角的外側面。',
    // [T]
    action: '用很大的力量閉合下顎（咬合）；淺部也幫忙把下顎往前推。',
    // [T]
    nerve: '嚼肌神經（下顎神經，CN V3）。',
  },
  frontalis: {
    // [T]
    origin: '帽狀腱膜。',
    // [T]
    insertion: '眉毛與額頭的皮膚。',
    // [T]
    action: '抬起眉毛，讓額頭出現皺紋。',
    // [T]
    nerve: '顏面神經的顳支（CN VII）。',
  },
  orbicularis_oculi: {
    // [T]
    origin: '眼眶內側緣、瞼內側韌帶與淚骨。',
    // [T]
    insertion: '眼眶周圍的皮膚與瞼外側縫。',
    // [T]
    action: '閉上眼睛，可以輕閉（眨眼），也可以用力緊閉（瞇眼）。',
    // [T]
    nerve: '顏面神經的顳支與顴支（CN VII）。',
  },
  orbicularis_oris: {
    // [T]
    origin: '上顎骨與下顎骨靠近中線處，以及在嘴巴周圍會合的肌肉。',
    // [T]
    insertion: '嘴唇的皮膚與黏膜。',
    // [T]
    action: '閉上嘴唇、噘嘴。',
    // [T]
    nerve: '顏面神經的頰支與下顎緣支（CN VII）。',
  },
  zygomaticus_major: {
    // [T]
    origin: '顴骨。',
    // [T]
    insertion: '嘴角。',
    // [T]
    action: '把嘴角往上、往外拉，例如微笑時。',
    // [T]
    nerve: '顏面神經的顴支與頰支（CN VII）。',
  },
  bucinator: {
    // [T] 說明：「翼下顎縫」官方詞庫沒有，依「蝶下顎韌帶」的構詞自譯
    origin: '上顎骨與下顎骨在臼齒旁的齒槽突，以及翼下顎縫。',
    // [T]
    insertion: '嘴角，並與口輪匝肌相融合。',
    // [T]
    action: '咀嚼和吹氣時，把臉頰壓向牙齒。',
    // [T]
    nerve: '顏面神經的頰支（CN VII）。',
  },
  platysma: {
    // [T]
    origin: '胸大肌上部與三角肌表面的筋膜。',
    // [T]
    insertion: '下顎骨下緣與臉部下方的皮膚。',
    // [T]
    action: '繃緊頸部皮膚，並把嘴角往下拉。',
    // [T]
    nerve: '顏面神經的頸支（CN VII）。',
  },
  sternocleidomastoid: {
    // [T]
    origin: '胸骨柄與鎖骨內側三分之一。',
    // [T] 說明：「上項線」官方作「項界線」（人體解剖學 3168519 "*Linea nuchalis terminalis"），是舊名；採常見說法
    insertion: '顳骨的乳突與枕骨的上項線。',
    // [T]
    action: '單側收縮時，頭倒向同側、臉轉向對側；兩側一起收縮時，脖子向前彎。',
    // [T]
    nerve: '副神經（CN XI），感覺纖維來自 C2–C3。',
  },
  scalenus_anterior: {
    // [T]
    origin: 'C3–C6 的橫突。',
    // [T]
    insertion: '第一肋骨的斜角肌結節。',
    // [T]
    action: '用力呼吸時抬起第一肋骨；讓脖子向前彎、向側面彎。',
    // [T]
    nerve: 'C4–C6 脊神經的前支。',
  },
  scalenus_medius: {
    // [T]
    origin: 'C2–C7 的橫突。',
    // [T]
    insertion: '第一肋骨的上表面。',
    // [T]
    action: '抬起第一肋骨；讓脖子向側面彎。',
    // [T]
    nerve: 'C3–C8 脊神經的前支。',
  },
  scalenus_posterior: {
    // [T]
    origin: 'C4–C6 的橫突。',
    // [T]
    insertion: '第二肋骨的外側面。',
    // [T]
    action: '抬起第二肋骨；讓脖子向側面彎。',
    // [T]
    nerve: 'C6–C8 脊神經的前支。',
  },
  splenius_capitis: {
    // [T]
    origin: '項韌帶與 C7–T3 的棘突。',
    // [T]
    insertion: '乳突與上項線外側段。',
    // [T]
    action: '兩側一起收縮時，頭向後仰；單側收縮時，頭轉向同側。',
    // [T]
    nerve: '中段頸神經的後支。',
  },
  levator_scapulae: {
    // [T]
    origin: 'C1–C4 的橫突。',
    // [T] 說明：「肩胛棘」官方作「肩胛岡」（人體解剖學 3173598 "Spina scapulæ"）；採常見說法，也和「棘上肌、棘下肌」一致
    insertion: '肩胛骨內側緣，從上角到肩胛棘的一段。',
    // [T]
    action: '抬起肩胛骨（聳肩），並讓肩胛骨的關節盂轉向下方。',
    // [T]
    nerve: '肩胛背神經（C5）與頸神經 C3–C4。',
  },
  diaphragm: {
    // [T] 說明：「膈腳」官方詞庫只有「(膈)中間腳」（人體解剖學 3170249）；crura 是橫膈膜附著在腰椎的兩束，採常見說法
    origin: '劍突、下方六對肋骨的內側面，以及 L1–L3 的椎體（膈腳）。',
    // [T]
    insertion: '橫膈膜的中心腱。',
    // [T]
    action: '最主要的呼吸肌：收縮時變平，把空氣吸進肺部。',
    // [T]
    nerve: '膈神經（C3–C5）。',
  },

  // ---------------- Back and shoulder girdle ----------------
  descending_part_of_trapezius: {
    // [T]
    origin: '枕外隆凸、上項線與項韌帶。',
    // [T]
    insertion: '鎖骨外側三分之一。',
    // [T]
    action: '抬起肩胛骨（聳肩），並讓肩胛骨向上旋轉。',
    // [T]
    nerve: '副神經（CN XI），感覺纖維來自 C3–C4。',
  },
  transverse_part_of_trapezius: {
    // [T]
    origin: 'C7–T3 的棘突。',
    // [T]
    insertion: '肩峰與肩胛棘。',
    // [T]
    action: '把兩側肩胛骨往中間夾緊。',
    // [T]
    nerve: '副神經（CN XI），感覺纖維來自 C3–C4。',
  },
  ascending_part_of_trapezius: {
    // [T]
    origin: 'T4–T12 的棘突。',
    // [T]
    insertion: '肩胛棘的內側端。',
    // [T]
    action: '把肩胛骨往下拉，並協助肩胛骨向上旋轉。',
    // [T]
    nerve: '副神經（CN XI），感覺纖維來自 C3–C4。',
  },
  latissimus_dorsi: {
    // [T] 說明：「胸腰筋膜」官方作「腰背筋膜」（人體解剖學 3170669 "Fascia lumbodorsalis"），是舊名；採常見說法
    origin: 'T7–L5 的棘突、胸腰筋膜、髂嵴，以及最下方的 3–4 根肋骨。',
    // [T]
    insertion: '肱骨結節間溝的底部。',
    // [T]
    action: '把手臂往下、往後拉，並向內旋轉，例如引體向上和划船。',
    // [T]
    nerve: '胸背神經（C6–C8）。',
  },
  rhomboid_major: {
    // [T]
    origin: 'T2–T5 的棘突。',
    // [T]
    insertion: '肩胛骨內側緣，肩胛棘以下的一段。',
    // [T]
    action: '把肩胛骨拉向脊椎，並讓肩胛骨的關節盂轉向下方。',
    // [T]
    nerve: '肩胛背神經（C4–C5）。',
  },
  rhomboid_minor: {
    // [T]
    origin: '項韌帶與 C7–T1 的棘突。',
    // [T]
    insertion: '肩胛骨內側緣，肩胛棘根部的位置。',
    // [T]
    action: '把肩胛骨拉向脊椎。',
    // [T]
    nerve: '肩胛背神經（C4–C5）。',
  },
  serratus_anterior: {
    // [T]
    origin: '第一至第八肋骨的外側面。',
    // [T]
    insertion: '肩胛骨內側緣的前面。',
    // [T]
    action: '把肩胛骨往前推（出拳），並讓它向上旋轉；也讓肩胛骨平貼在肋骨上。',
    // [T]
    nerve: '胸長神經（C5–C7）。',
  },
  pectoralis_minor: {
    // [T]
    origin: '第三至第五肋骨靠近肋軟骨處。',
    // [T]
    insertion: '肩胛骨的喙突。',
    // [T]
    action: '把肩胛骨往前、往下拉；用力呼吸時抬起肋骨。',
    // [T] 說明：「胸內側神經」官方詞庫沒有；採常見說法，指支配胸肌的神經，和胸椎發出的「胸神經」不同
    nerve: '胸內側神經（C8–T1）。',
  },
  pectoralis_major: {
    // [T]
    origin: '鎖骨部：鎖骨內側半段。胸肋部：胸骨與第一至第六肋軟骨。腹部：腹外斜肌的腱膜。',
    // [T] 說明：「外側唇」官方詞庫沒有，只有「外脣」（人體解剖學 3171259）；唇指骨溝或骨線的邊緣，採常見說法
    insertion: '肱骨結節間溝的外側唇。',
    // [T]
    action: '把手臂橫過身體前方往內收，並向內旋轉。鎖骨部把手臂向前抬起；胸肋部把抬高的手臂往下拉。',
    // [T] 說明：「胸外側神經、胸內側神經」官方詞庫沒有；採常見說法，指支配胸肌的神經，和胸椎發出的「胸神經」不同
    nerve: '胸外側與胸內側神經（C5–T1）。',
  },
  subclavius: {
    // [T]
    origin: '第一肋骨與第一肋軟骨。',
    // [T]
    insertion: '鎖骨中段三分之一的下面。',
    // [T]
    action: '固定鎖骨，並把鎖骨往下拉。',
    // [T] 說明：「鎖骨下肌神經」官方作「鎖骨下神經」（人體解剖學 3172107 "N. subclavius"）；加「肌」表示是支配鎖骨下肌的神經
    nerve: '鎖骨下肌神經（C5–C6）。',
  },

  // ---------------- Shoulder ----------------
  clavicular_part_of_deltoid: {
    // [T]
    origin: '鎖骨外側三分之一。',
    // [T]
    insertion: '肱骨的三角肌粗隆。',
    // [T]
    action: '把手臂向前抬起，並向內旋轉。',
    // [T]
    nerve: '腋神經（C5–C6）。',
  },
  acromial_part_of_deltoid: {
    // [T]
    origin: '肩胛骨的肩峰。',
    // [T]
    insertion: '肱骨的三角肌粗隆。',
    // [T]
    action: '把手臂向外側抬起（由棘上肌先啟動這個動作）。',
    // [T]
    nerve: '腋神經（C5–C6）。',
  },
  spinal_part_of_deltoid: {
    // [T]
    origin: '肩胛棘。',
    // [T]
    insertion: '肱骨的三角肌粗隆。',
    // [T]
    action: '把手臂往後拉，並向外旋轉。',
    // [T]
    nerve: '腋神經（C5–C6）。',
  },
  supraspinatus: {
    // [T] 說明：「棘上窩」官方作「岡上凹」（人體解剖學 3168396 "*Fossa supra spinam"）；採常見說法，和「棘上肌」一致
    origin: '肩胛骨的棘上窩。',
    // [T]
    insertion: '肱骨大結節的上方小平面。',
    // [T]
    action: '啟動手臂向外側抬起的動作，並把肱骨頭穩定在關節盂裡（旋轉肌群之一）。',
    // [T]
    nerve: '肩胛上神經（C5–C6）。',
  },
  infraspinatus: {
    // [T] 說明：「棘下窩」官方作「岡下凹」（人體解剖學 3168393 "*Fossa infra spinam"）；採常見說法，和「棘下肌」一致
    origin: '肩胛骨的棘下窩。',
    // [T]
    insertion: '肱骨大結節的中間小平面。',
    // [T]
    action: '把手臂向外旋轉，並穩定肩關節（旋轉肌群之一）。',
    // [T]
    nerve: '肩胛上神經（C5–C6）。',
  },
  teres_minor: {
    // [T]
    origin: '肩胛骨外側緣的上方三分之二。',
    // [T]
    insertion: '肱骨大結節的下方小平面。',
    // [T]
    action: '把手臂向外旋轉，並穩定肩關節（旋轉肌群之一）。',
    // [T]
    nerve: '腋神經（C5–C6）。',
  },
  teres_major: {
    // [T]
    origin: '肩胛骨下角的背面。',
    // [T]
    insertion: '肱骨結節間溝的內側唇。',
    // [T]
    action: '把手臂往下、往後拉，並向內旋轉。',
    // [T]
    nerve: '下肩胛下神經（C5–C7）。',
  },
  subscapularis: {
    // [T] 說明：「肩胛下窩」官方作「肩胛下凹」（人體解剖學 3170877 "Fossa subscapularis"）；採常見說法「窩」
    origin: '肩胛骨前面的肩胛下窩。',
    // [T]
    insertion: '肱骨的小結節。',
    // [T]
    action: '把手臂向內旋轉，並穩定肩關節（旋轉肌群之一）。',
    // [T]
    nerve: '上、下肩胛下神經（C5–C7）。',
  },

  // ---------------- Upper arm ----------------
  biceps_brachii: {
    // [T] 說明：「盂上結節」官方作「關節上粗隆」（人體解剖學 3169101 "*Tuberositas supraarticularis"），看不出是哪個關節；採常見說法，盂指肩胛骨的關節盂
    origin: '長頭：肩胛骨的盂上結節。短頭：喙突。',
    // [T] 說明：「肱二頭肌腱膜」官方作「腱膜」（人體解剖學 3171271 "Lacertus fibrosus"），太籠統；採常見說法
    insertion: '橈骨粗隆，並經由肱二頭肌腱膜連到前臂筋膜。',
    // [T]
    action: '彎曲手肘，並把掌心轉向上；協助把手臂向前抬起。',
    // [T]
    nerve: '肌皮神經（C5–C6）。',
  },
  brachialis: {
    // [T]
    origin: '肱骨前面的下半段。',
    // [T]
    insertion: '尺骨的冠狀突與尺骨粗隆。',
    // [T]
    action: '不論手掌朝哪個方向，都能彎曲手肘；是彎曲手肘最主要的肌肉。',
    // [T]
    nerve: '肌皮神經（C5–C6），另有一小分支來自橈神經。',
  },
  coracobrachialis: {
    // [T]
    origin: '肩胛骨的喙突。',
    // [T]
    insertion: '肱骨中段的內側。',
    // [T]
    action: '把手臂向前抬起，並往身體靠攏。',
    // [T]
    nerve: '肌皮神經（C5–C7）。',
  },
  triceps_brachii: {
    // [T] 說明：「盂下結節」官方作「關節下粗隆」（人體解剖學 3169098 "*Tuberositas infraarticularis"），看不出是哪個關節；採常見說法，盂指肩胛骨的關節盂
    origin: '長頭：肩胛骨的盂下結節。外側頭：肱骨背面、橈神經溝以上。內側頭：肱骨背面、橈神經溝以下。',
    // [T]
    insertion: '尺骨的鷹嘴突。',
    // [T]
    action: '伸直手肘；長頭也把手臂往後拉、往身體靠攏。',
    // [T]
    nerve: '橈神經（C6–C8）。',
  },
  anconeus: {
    // [T]
    origin: '肱骨外上髁。',
    // [T]
    insertion: '鷹嘴突的側面與尺骨背面上段。',
    // [T]
    action: '協助伸直手肘，並穩定肘關節。',
    // [T]
    nerve: '橈神經（C7–C8）。',
  },

  // ---------------- Forearm ----------------
  brachioradialis: {
    // [T] 說明：「髁上嵴」官方詞庫只有形容詞「髁上的」（醫學名詞 20770846）；採常見說法
    origin: '肱骨的外側髁上嵴。',
    // [T]
    insertion: '橈骨莖突的基部。',
    // [T]
    action: '彎曲手肘，拇指朝上時最有力（錘式彎舉）。',
    // [T]
    nerve: '橈神經（C5–C6）。',
  },
  pronator_teres: {
    // [T]
    origin: '肱頭：肱骨內上髁。尺頭：尺骨的冠狀突。',
    // [T]
    insertion: '橈骨外側面的中段。',
    // [T]
    action: '把掌心轉向下，並協助彎曲手肘。',
    // [T]
    nerve: '正中神經（C6–C7）。',
  },
  pronator_quadratus: {
    // [T]
    origin: '尺骨前面的下方四分之一。',
    // [T]
    insertion: '橈骨前面的下方四分之一。',
    // [T]
    action: '把掌心轉向下最主要的肌肉。',
    // [T] 說明：「前骨間神經」官方作「前臂掌側骨間神經」（人體解剖學 3172073 "N. interosseus antebrachii volaris"）；採常見說法
    nerve: '前骨間神經（正中神經，C7–C8）。',
  },
  supinator: {
    // [T]
    origin: '肱骨外上髁與尺骨的旋後肌嵴。',
    // [T]
    insertion: '橈骨的上方三分之一。',
    // [T]
    action: '把掌心轉向上。',
    // [T]
    nerve: '橈神經深支（C6–C7）。',
  },
  flexor_carpi_radialis: {
    // [T]
    origin: '肱骨內上髁（屈肌總起點）。',
    // [T]
    insertion: '第二、第三掌骨的底部。',
    // [T]
    action: '把手腕往掌心方向彎，並讓手掌偏向拇指側。',
    // [T]
    nerve: '正中神經（C6–C7）。',
  },
  palmaris_longus: {
    // [T]
    origin: '肱骨內上髁。',
    // [T]
    insertion: '腕橫韌帶與掌腱膜。',
    // [T]
    action: '把手腕往掌心方向彎，並繃緊手掌。大約每七人就有一人沒有這條肌肉。',
    // [T]
    nerve: '正中神經（C7–C8）。',
  },
  flexor_carpi_ulnaris: {
    // [T]
    origin: '肱頭：肱骨內上髁。尺頭：鷹嘴突與尺骨背面。',
    // [T]
    insertion: '豌豆骨、鉤狀骨的鉤部與第五掌骨底部。',
    // [T]
    action: '把手腕往掌心方向彎，並讓手掌偏向小指側。',
    // [T]
    nerve: '尺神經（C7–T1）。',
  },
  flexor_digitorum_superficialis: {
    // [T]
    origin: '肱骨內上髁、尺骨的冠狀突與橈骨前面。',
    // [T]
    insertion: '拇指以外四指的中間指骨。',
    // [T]
    action: '彎曲手指中間的關節，並協助彎曲掌指關節（指根）和手腕。',
    // [T]
    nerve: '正中神經（C8–T1）。',
  },
  flexor_digitorum_profundus: {
    // [T]
    origin: '尺骨的前面與內側面，以及前臂骨間膜。',
    // [T]
    insertion: '拇指以外四指的遠側指骨。',
    // [T]
    action: '唯一能彎曲指尖的肌肉；也能彎曲手指的其他關節和手腕。',
    // [T]
    nerve: '食指與中指：前骨間神經（正中神經）。無名指與小指：尺神經（C8–T1）。',
  },
  flexor_pollicis_longus: {
    // [T]
    origin: '橈骨前面與前臂骨間膜。',
    // [T]
    insertion: '拇指的遠側指骨。',
    // [T]
    action: '彎曲拇指，包括指尖。',
    // [T]
    nerve: '前骨間神經（正中神經，C7–C8）。',
  },
  extensor_carpi_radialis_longus: {
    // [T]
    origin: '肱骨的外側髁上嵴。',
    // [T]
    insertion: '第二掌骨底部。',
    // [T]
    action: '把手腕往手背方向伸，並讓手掌偏向拇指側。',
    // [T]
    nerve: '橈神經（C6–C7）。',
  },
  extensor_carpi_radialis_brevis: {
    // [T]
    origin: '肱骨外上髁（伸肌總起點）。',
    // [T]
    insertion: '第三掌骨底部。',
    // [T]
    action: '把手腕往手背方向伸，並讓手掌偏向拇指側。網球肘通常就是這條肌肉的肌腱出問題。',
    // [T]
    nerve: '橈神經深支（C7–C8）。',
  },
  extensor_carpi_ulnaris: {
    // [T]
    origin: '肱骨外上髁與尺骨背面。',
    // [T]
    insertion: '第五掌骨底部。',
    // [T]
    action: '把手腕往手背方向伸，並讓手掌偏向小指側。',
    // [T] 說明：「後骨間神經」官方作「骨間後神經」（醫學名詞 20766249 "posterior interosseous nerve"）；採常見說法，和「前骨間神經」一致
    nerve: '後骨間神經（橈神經，C7–C8）。',
  },
  extensor_digitorum: {
    // [T]
    origin: '肱骨外上髁。',
    // [T] 說明：「指背腱膜」官方詞庫沒有；指伸肌腱在手指背面展開的薄片，採常見說法
    insertion: '拇指以外四指的指背腱膜。',
    // [T]
    action: '伸直手指，並協助把手腕往手背方向伸。',
    // [T]
    nerve: '後骨間神經（橈神經，C7–C8）。',
  },

  // ---------------- Trunk ----------------
  rectus_abdominis: {
    // [T] 說明：「恥骨嵴」官方詞庫沒有；採常見說法，和「髂嵴」一致
    origin: '恥骨嵴與恥骨聯合。',
    // [T]
    insertion: '劍突與第五至第七肋軟骨。',
    // [T]
    action: '讓軀幹向前捲曲（例如捲腹），並收緊腹部。',
    // [T] 說明：「胸腹神經」官方詞庫沒有；指下段肋間神經延伸到腹壁的部分，採常見說法
    nerve: '胸腹神經（T7–T11）與肋下神經（T12）。',
  },
  external_abdominal_oblique: {
    // [T]
    origin: '第五至第十二肋骨的外側面。',
    // [T]
    insertion: '白線、恥骨結節與髂嵴的前半段。',
    // [T]
    action: '讓軀幹向前彎，並轉向對側；收緊腹部。',
    // [T]
    nerve: '胸腹神經（T7–T11）與肋下神經（T12）。',
  },
  internal_abdominal_oblique: {
    // [T]
    origin: '胸腰筋膜、髂嵴前段與腹股溝韌帶外側段。',
    // [T] 說明：「聯合腱」官方作「腹股溝鐮」（人體解剖學 3170652 "Falx inguinalis"）；採常見說法
    insertion: '最下方的 3–4 根肋骨、白線，並經由聯合腱連到恥骨。',
    // [T]
    action: '讓軀幹向前彎，並轉向同側；收緊腹部。',
    // [T]
    nerve: '胸腹神經（T7–T11）、肋下神經，以及髂腹下神經與髂腹股溝神經（L1）。',
  },
  transversus_abdominis: {
    // [T]
    origin: '第七至第十二肋軟骨、胸腰筋膜、髂嵴與腹股溝韌帶。',
    // [T]
    insertion: '白線與恥骨嵴。',
    // [T]
    action: '像束腹一樣把腹壁往內收，穩定軀幹並提高腹內壓。',
    // [T]
    nerve: '胸腹神經（T7–T11）、肋下神經，以及髂腹下神經與髂腹股溝神經（L1）。',
  },
  external_intercostal: {
    // [T]
    origin: '每根肋骨的下緣。',
    // [T]
    insertion: '下一根肋骨的上緣。',
    // [T]
    action: '抬起肋骨，幫助吸氣。',
    // [T]
    nerve: '肋間神經（T1–T11）。',
  },
  internal_intercostal: {
    // [T]
    origin: '每根肋骨的上緣。',
    // [T]
    insertion: '上一根肋骨的下緣。',
    // [T]
    action: '把肋骨往下拉，幫助用力吐氣。',
    // [T]
    nerve: '肋間神經（T1–T11）。',
  },
  quadratus_lumborum: {
    // [T]
    origin: '髂嵴與髂腰韌帶。',
    // [T]
    insertion: '第十二肋骨與 L1–L4 的橫突。',
    // [T]
    action: '讓軀幹向側面彎，協助下背向後挺，並在呼吸時固定第十二肋骨。',
    // [T]
    nerve: 'T12–L4 脊神經的前支。',
  },
  iliocostalis: {
    // [T]
    origin: '薦骨、髂嵴與肋骨的肋角。',
    // [T]
    insertion: '上方肋骨的肋角與下段頸椎的橫突。',
    // [T]
    action: '豎脊肌的一部分：讓脊椎挺直，並向側面彎。',
    // [T]
    nerve: '脊神經的後支。',
  },
  longissimus: {
    // [T]
    origin: '薦骨、髂嵴，以及腰椎與胸椎的橫突。',
    // [T]
    insertion: '更上方的橫突、肋骨與乳突。',
    // [T]
    action: '豎脊肌的一部分：讓脊椎和頭部挺直，並向側面彎。',
    // [T]
    nerve: '脊神經的後支。',
  },
  spinalis: {
    // [T]
    origin: '上段腰椎與下段胸椎（或頸椎）的棘突。',
    // [T]
    insertion: '往上數節脊椎的棘突。',
    // [T]
    action: '豎脊肌的一部分：讓脊椎挺直。',
    // [T]
    nerve: '脊神經的後支。',
  },
  multifidus: {
    // [T] 說明：「髂後棘」官方詞庫沒有；英文沒有說是上棘或下棘，照譯
    origin: '薦骨、髂後棘，以及脊椎的橫突與關節突。',
    // [T]
    insertion: '往上 2–4 節脊椎的棘突。',
    // [T]
    action: '穩定每一節脊椎；也能挺直和扭轉脊椎。',
    // [T]
    nerve: '脊神經的後支。',
  },
  psoas_major: {
    // [T]
    origin: 'T12–L5 的椎體、椎間盤與橫突。',
    // [T]
    insertion: '股骨的小轉子（與髂肌一起）。',
    // [T]
    action: '把大腿向前抬起（髖關節屈曲），並讓下段脊椎向前彎。',
    // [T]
    nerve: 'L1–L3 脊神經的前支。',
  },
  iliacus: {
    // [T] 說明：「髂窩」官方作「髂凹」（人體解剖學 3170848 "Fossa ilica"）；採常見說法「窩」
    origin: '髖骨的髂窩。',
    // [T]
    insertion: '股骨的小轉子（與腰大肌一起）。',
    // [T]
    action: '把大腿向前抬起（髖關節屈曲）。',
    // [T]
    nerve: '股神經（L2–L3）。',
  },

  // ---------------- Hip ----------------
  gluteus_maximus: {
    // [T]
    origin: '髂骨背面、薦骨與尾骨，以及薦結節韌帶。',
    // [T]
    insertion: '髂脛束與股骨的臀肌粗隆。',
    // [T]
    action: '把大腿往後伸（髖關節伸展），並向外旋轉：起身、爬樓梯、衝刺都會用到。',
    // [T]
    nerve: '臀下神經（L5–S2）。',
  },
  gluteus_medius: {
    // [T] 說明：「臀前線、臀後線」官方只有舊名（人體解剖學 3168513 "*Linea glutæa cranialis" 作「臀顱側線」、人體解剖學 3168514 "*Linea glutæa dorsalis" 作「臀背側線」）；採常見說法
    origin: '髂骨外側面，臀前線與臀後線之間。',
    // [T]
    insertion: '大轉子的外側面。',
    // [T]
    action: '把大腿向外側抬起；單腳站立時讓骨盆保持水平。',
    // [T] 說明：「臀上神經」官方作「臂上神經」（醫學名詞 20770763 "superior gluteal nerve"），「臂」是「臀」的誤字
    nerve: '臀上神經（L4–S1）。',
  },
  gluteus_minimus: {
    // [T] 說明：「臀下線」官方只有舊名（人體解剖學 3168515 "*Linea glutæa supraacetabularis" 作「臀髖臼上線」）；採常見說法
    origin: '髂骨外側面，臀前線與臀下線之間。',
    // [T]
    insertion: '大轉子的前面。',
    // [T]
    action: '把大腿向外側抬起，並向內旋轉；也能穩定骨盆。',
    // [T]
    nerve: '臀上神經（L4–S1）。',
  },
  tensor_fasciae_latae: {
    // [T] 說明：「髂前上棘」官方作「髂骨前上棘」（醫學名詞 20745499 "anterior superior iliac spine"）；採常見的簡稱
    origin: '髂前上棘與髂嵴前段。',
    // [T]
    insertion: '髂脛束。',
    // [T]
    action: '把大腿向前、向外側抬起，並向內旋轉；透過髂脛束穩定膝關節。',
    // [T]
    nerve: '臀上神經（L4–S1）。',
  },
  piriformis: {
    // [T]
    origin: '薦骨前面。',
    // [T]
    insertion: '大轉子的頂端。',
    // [T]
    action: '腿伸直時，把大腿向外旋轉；髖關節彎曲時，把大腿往外側打開。',
    // [T]
    nerve: '梨狀肌神經（S1–S2）。',
  },

  // ---------------- Thigh ----------------
  sartorius: {
    // [T]
    origin: '髂前上棘。',
    // [T]
    insertion: '脛骨上段內側（鵝足）。',
    // [T]
    action: '彎曲髖關節和膝蓋，並把大腿向外旋轉，例如盤腿坐。是全身最長的肌肉。',
    // [T]
    nerve: '股神經（L2–L3）。',
  },
  rectus_femoris: {
    // [T] 說明：「髂前下棘」官方作「髂骨前下棘」（醫學名詞 20745443 "anterior inferior iliac spine"）；採常見的簡稱
    origin: '髂前下棘，以及髖臼正上方的髂骨。',
    // [T]
    insertion: '髕骨，並經由髕韌帶連到脛骨粗隆。',
    // [T]
    action: '伸直膝蓋，並把大腿向前抬起：股四頭肌中唯一跨過髖關節的肌肉。',
    // [T]
    nerve: '股神經（L2–L4）。',
  },
  vastus_lateralis: {
    // [T] 說明：「股骨粗線」官方作「股骨嵴」（人體解剖學 3168269 "*Crista femoris"）；linea aspera 指股骨背面粗糙的長線，採常見說法
    origin: '大轉子與股骨粗線的外側唇。',
    // [T]
    insertion: '髕骨與脛骨粗隆（經由股四頭肌肌腱）。',
    // [T]
    action: '伸直膝蓋。',
    // [T]
    nerve: '股神經（L2–L4）。',
  },
  vastus_medialis: {
    // [T] 說明：「轉子間線」官方作「粗隆間線」（人體解剖學 3171529 "Linea intertrochanterica"）；和「大轉子、小轉子」用字一致
    origin: '轉子間線與股骨粗線的內側唇。',
    // [T]
    insertion: '髕骨與脛骨粗隆（經由股四頭肌肌腱）。',
    // [T]
    action: '伸直膝蓋；最下方的肌纖維讓膝蓋骨維持在正確的軌道上。',
    // [T]
    nerve: '股神經（L2–L4）。',
  },
  vastus_intermedius: {
    // [T]
    origin: '股骨幹的前面與外側面。',
    // [T]
    insertion: '髕骨與脛骨粗隆（經由股四頭肌肌腱）。',
    // [T]
    action: '伸直膝蓋。',
    // [T]
    nerve: '股神經（L2–L4）。',
  },
  adductor_longus: {
    // [T]
    origin: '恥骨體，恥骨嵴的下方。',
    // [T]
    insertion: '股骨粗線的中段三分之一。',
    // [T]
    action: '把大腿往內夾，並協助把大腿向前抬起。',
    // [T]
    nerve: '閉孔神經（L2–L4）。',
  },
  adductor_brevis: {
    // [T]
    origin: '恥骨體與恥骨下枝。',
    // [T] 說明：「恥骨肌線」官方作「恥骨線」（人體解剖學 3171535 "Linea pectinea"）；這條線在股骨上，是恥骨肌的附著處，加「肌」避免誤會成在恥骨上
    insertion: '股骨粗線的上段與股骨的恥骨肌線。',
    // [T]
    action: '把大腿往內夾。',
    // [T]
    nerve: '閉孔神經（L2–L4）。',
  },
  adductor_magnus: {
    // [T]
    origin: '恥骨下枝、坐骨枝與坐骨結節。',
    // [T] 說明：「內收肌結節」官方詞庫沒有；內收大肌附著的小突起，採常見說法
    insertion: '股骨粗線與股骨的內收肌結節。',
    // [T]
    action: '把大腿往內夾；前側部分把大腿向前抬起，腿後肌部分把大腿往後伸（髖關節伸展）。',
    // [T]
    nerve: '閉孔神經（內收肌部分）與坐骨神經的脛神經部（腿後肌部分），L2–L4。',
  },
  gracilis: {
    // [T]
    origin: '恥骨體與恥骨下枝。',
    // [T]
    insertion: '脛骨上段內側（鵝足）。',
    // [T]
    action: '把大腿往內夾，並彎曲膝蓋。',
    // [T]
    nerve: '閉孔神經（L2–L3）。',
  },
  pectineus: {
    // [T]
    origin: '恥骨的恥骨梳。',
    // [T]
    insertion: '股骨的恥骨肌線。',
    // [T]
    action: '把大腿往內夾，並向前抬起。',
    // [T]
    nerve: '股神經（L2–L3），有時也有閉孔神經。',
  },
  biceps_femoris: {
    // [T]
    origin: '長頭：坐骨結節。短頭：股骨粗線。',
    // [T]
    insertion: '腓骨頭。',
    // [T]
    action: '彎曲膝蓋，並把小腿向外旋轉；長頭也把大腿往後伸（髖關節伸展）。',
    // [T]
    nerve: '長頭：坐骨神經的脛神經部。短頭：坐骨神經的腓總神經部（L5–S2）。',
  },
  semitendinosus: {
    // [T]
    origin: '坐骨結節。',
    // [T]
    insertion: '脛骨上段內側（鵝足）。',
    // [T]
    action: '彎曲膝蓋，並把大腿往後伸（髖關節伸展）；膝蓋彎曲時，把小腿向內旋轉。',
    // [T]
    nerve: '坐骨神經的脛神經部（L5–S2）。',
  },
  semimembranosus: {
    // [T]
    origin: '坐骨結節。',
    // [T]
    insertion: '脛骨內髁的背面。',
    // [T]
    action: '彎曲膝蓋，並把大腿往後伸（髖關節伸展）；膝蓋彎曲時，把小腿向內旋轉。',
    // [T]
    nerve: '坐骨神經的脛神經部（L5–S2）。',
  },

  // ---------------- Lower leg ----------------
  gastrocnemius: {
    // [T]
    origin: '外側頭：股骨外髁。內側頭：股骨內髁的正上方。',
    // [T]
    insertion: '經由跟腱（阿基里斯腱）連到跟骨。',
    // [T]
    action: '把腳尖往下壓（踮腳），並協助彎曲膝蓋。',
    // [T]
    nerve: '脛神經（S1–S2）。',
  },
  soleus: {
    // [T] 說明：「比目魚肌線」官方詞庫沒有；比目魚肌附著的骨線，採常見說法
    origin: '腓骨頭與腓骨背面上段，以及脛骨的比目魚肌線。',
    // [T]
    insertion: '經由跟腱（阿基里斯腱）連到跟骨。',
    // [T]
    action: '把腳尖往下壓；站立時防止身體往前倒，並把腿部的血液推回去。',
    // [T]
    nerve: '脛神經（S1–S2）。',
  },
  plantaris: {
    // [T] 說明：「髁上線」官方詞庫沒有；採常見說法
    origin: '股骨的外側髁上線。',
    // [T]
    insertion: '跟骨，緊鄰跟腱（阿基里斯腱）。',
    // [T]
    action: '協助腓腸肌，但力量很小。',
    // [T]
    nerve: '脛神經（S1–S2）。',
  },
  popliteus: {
    // [T]
    origin: '股骨外髁。',
    // [T]
    insertion: '脛骨背面，比目魚肌線的上方。',
    // [T]
    action: '解除膝蓋伸直時的鎖定，讓膝蓋可以彎曲。',
    // [T]
    nerve: '脛神經（L4–S1）。',
  },
  tibialis_anterior: {
    // [T]
    origin: '脛骨外髁、脛骨外側面上段，以及小腿骨間膜。',
    // [T]
    insertion: '內側楔骨與第一蹠骨底部。',
    // [T]
    action: '把腳掌往上勾（足背屈），並讓腳底向內翻。',
    // [T]
    nerve: '腓深神經（L4–L5）。',
  },
  tibialis_posterior: {
    // [T]
    origin: '脛骨、腓骨與小腿骨間膜的背面。',
    // [T] 說明：「足舟骨粗隆」官方作「舟骨粗骨」（人體解剖學 3174121 "Tuberositas ossis navicularis"），「粗骨」是「粗隆」的誤字；和「足舟骨」用字一致
    insertion: '足舟骨粗隆、楔骨，以及第二至第四蹠骨底部。',
    // [T]
    action: '把腳尖往下壓，讓腳底向內翻，並支撐足弓。',
    // [T]
    nerve: '脛神經（L4–L5）。',
  },
  fibularis_longus: {
    // [T]
    origin: '腓骨頭與腓骨外側面上段。',
    // [T]
    insertion: '內側楔骨與第一蹠骨底部。',
    // [T]
    action: '讓腳底向外翻，協助把腳尖往下壓，並支撐足弓。',
    // [T]
    nerve: '腓淺神經（L5–S1）。',
  },
  fibularis_brevis: {
    // [T]
    origin: '腓骨外側面下段。',
    // [T]
    insertion: '第五蹠骨粗隆。',
    // [T]
    action: '讓腳底向外翻。',
    // [T]
    nerve: '腓淺神經（L5–S1）。',
  },
  extensor_digitorum_longus: {
    // [T]
    origin: '脛骨外髁與腓骨前面上段。',
    // [T]
    insertion: '第二至第五趾的中間趾骨與遠側趾骨。',
    // [T]
    action: '伸直大拇趾以外的四根腳趾，並把腳掌往上勾。',
    // [T]
    nerve: '腓深神經（L5–S1）。',
  },
  extensor_hallucis_longus: {
    // [T]
    origin: '腓骨前面的中段與小腿骨間膜。',
    // [T]
    insertion: '大拇趾的遠側趾骨。',
    // [T]
    action: '伸直大拇趾，並把腳掌往上勾。',
    // [T]
    nerve: '腓深神經（L5）。',
  },
};

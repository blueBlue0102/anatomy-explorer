# 肌肉 tag 的收錄依據

搜尋「髖屈肌」這類統稱時，會列出有這個 tag 的肌肉。這份文件說明收錄規則、來源代號，以及有些肌肉為什麼不收。

每個 tag 的成員和來源寫在 `src/data/muscleTags.js`，名稱和別名在 `src/i18n/<語言>/tags.js`。改動後請執行 `npm run check-tags`。

## 收錄規則

1. **正式組合**以國際解剖學名詞 TA2 為準。
2. **功能類**至少要有兩個獨立來源列出同一條肌肉。
3. 只有部分纖維有這個作用時，至少兩個來源列出就收，標「部分纖維」。如果其他纖維的作用相反，只收來源較多的一邊；一樣多就都不收。
4. 來源互相矛盾的不收，並寫明原因。
5. 作用以身體站直的標準姿勢為準。只在關節彎曲時才有的作用不算。內收、旋後這類動作，標準姿勢本來就在終點，指的是回到那個姿勢的方向。
6. 不收沒有固定名單的說法：核心肌群、上背、下背。

角色：沒有標示的是主要成員；「協助」是作用較小；「部分纖維」見規則 3。

## 來源

| 代號 | 來源 |
| --- | --- |
| TA2 | 國際解剖學名詞第二版（數字是條目編號），取自 [Z-Anatomy 的 TA2.csv](https://github.com/Z-Anatomy/Models-of-human-anatomy) |
| G | [Gray's Anatomy，1918 年版](https://archive.org/details/anatomyofhumanbo00grayrich)。教科書，但年代久遠，不單獨採用 |
| T | TeachMeAnatomy：[髖](https://teachmeanatomy.info/lower-limb/joints/hip-joint/)、[臀](https://teachmeanatomy.info/lower-limb/muscles/gluteal-region/)、[膝](https://teachmeanatomy.info/lower-limb/joints/knee-joint/)、[踝](https://teachmeanatomy.info/lower-limb/joints/ankle-joint/)、[肩](https://teachmeanatomy.info/upper-limb/joints/shoulder/)、[肘](https://teachmeanatomy.info/upper-limb/joints/elbow-joint/)、[骨盆底](https://teachmeanatomy.info/pelvis/muscles/pelvic-floor/) |
| K | Kenhub：[髖](https://www.kenhub.com/en/library/anatomy/hip-joint)、[臀](https://www.kenhub.com/en/library/anatomy/gluteal-muscles)、[膝](https://www.kenhub.com/en/library/anatomy/the-knee-joint)、[踝](https://www.kenhub.com/en/library/anatomy/the-ankle-joint)、[肩](https://www.kenhub.com/en/library/anatomy/the-shoulder-joint)、[肘](https://www.kenhub.com/en/library/anatomy/elbow-joint)、[腹](https://www.kenhub.com/en/library/anatomy/anterior-abdominal-muscles)、[骨盆底](https://www.kenhub.com/en/library/anatomy/muscles-of-the-pelvic-floor) |
| O | OpenStax《Anatomy and Physiology 2e》：[軀幹](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-4-axial-muscles-of-the-abdominal-wall-and-thorax)、[上肢](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs)、[下肢](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs) |
| U | [華盛頓大學 Muscle Atlas](https://rad.uw.edu/muscle-atlas)，各肌肉有自己的頁面 |
| W | 維基百科：[髖](https://en.wikipedia.org/wiki/Hip)、[膝](https://en.wikipedia.org/wiki/Knee)、[腿後肌](https://en.wikipedia.org/wiki/Hamstring)。只供參考，不計入門檻 |

T 和 K 除了上面的關節頁，也查了個別肌肉和其他關節（前臂、距下關節）的頁面。O 只寫整條三角肌的作用，沒有分前、中、後；標 O 的三角肌各部分是由此推得。

名單由 AI 查證、互相討論，再由另一個沒有參與的 AI 審查後定案，沒有經過解剖或醫療專業人員審查。tag 的中文名稱、別名和「協助」的標示也是 AI 擬的。

## 不收的肌肉和說明

沒有列在這裡的 tag 沒有需要說明的地方。

### 一、正式組合（依 TA2）

#### 髂腰肌

TA2 2593 還包含腰小肌，模型沒有這一條。

#### 小腿三頭肌

不收：

- 蹠肌：TA2 把它列在小腿三頭肌之外

#### 腿後肌

TA2 沒有這個詞，但四個來源都列同樣三條肌肉。短頭沒有跨過髖關節，有些資料不把它算進去（W）；四個來源都寫整條股二頭肌，所以先收。

### 二、髖關節

#### 髖屈肌

不收：

- 股薄肌：計入門檻的來源只有 K
- 臀中肌：只有 G 列出，且只限前側纖維。臀小肌相同

#### 髖伸肌

不收：

- 股二頭肌短頭：起點在股骨，沒有跨過髖關節（G、W）

內收大肌上方的纖維反而協助屈髖（T、U），但支持伸髖的來源較多。

#### 髖外展肌

不收：

- 梨狀肌：T 和 K 的髖關節頁列出，沒有加條件；但 G、U、K 的肌肉頁都說只在髖關節彎曲時才外展，不符合規則 5
- 閉孔內肌：G、U 說只在髖關節彎曲時才外展
- 臀大肌：上部外展、下部內收，來源數相同（G、K）

#### 髖內收肌

不收：

- 臀大肌：同髖外展肌的說明

#### 髖外旋肌

不收：

- 內收長肌：來源矛盾：G、U 和 K 的肌肉頁說外旋，K 的髖關節頁卻說多數內收肌協助內旋，O 說看腳的位置
- 內收短肌：來源矛盾：G、T、U 和 K 的肌肉頁說外旋，K 的髖關節頁和 O 同上
- 內收大肌：只有 G 說外旋，K 的髖關節頁和 O 同上
- 臀中肌：後側纖維外旋（G、U），但支持內旋的來源較多

#### 髖內旋肌

不收：

- 內收長肌：來源矛盾，同髖外旋肌的說明。內收短肌、內收大肌相同

臀小肌收為主要：G、U 寫整條肌肉內旋，T 和 K 的髖關節頁只算前側纖維。臀中肌的後側纖維作用相反，所以標「部分纖維」。

### 三、膝與踝

#### 膝伸肌

不收：

- 闊筋膜張肌：計入門檻的來源只有 K，而且 K 說彎曲超過 20 度時反而協助屈膝

成員和股四頭肌完全相同。

#### 踝背屈肌

腓骨第三肌標「協助」：K 說它的背屈力量弱。

#### 踝蹠屈肌

主要成員只有腓腸肌和比目魚肌：K 說它們是主要的蹠屈肌，U 說它們的力量強。其他肌肉也會蹠屈，但作用小得多，標「協助」。

#### 足內翻肌

不收：

- 屈拇趾長肌：只有 K 明確列出內翻。U 說它協助足部旋後，旋後是包含內翻的複合動作，但 U 沒有直接寫內翻
- 屈趾長肌：只有 K 列出
- 伸拇趾長肌：沒有來源的肌肉頁列出。T 只在整群的說明裡提到小腿前側肌肉會內翻

T 說小腿後側整群肌肉都會內翻，但個別肌肉只在脛骨後肌寫出這個作用，所以整群的說法不計入。K 的距下關節頁說伸拇趾長肌、屈拇趾長肌、屈趾長肌協助旋後。這三條的作用小，目前來源不足，以後查到第二個來源可以補上「協助」。

#### 足外翻肌

不收：

- 伸趾長肌：只有 K 的肌肉頁列出。U 在腓骨第三肌那一頁提到兩條一起作用，但 U 的伸趾長肌頁沒有寫外翻

### 四、肩、肘、前臂

#### 肩屈肌

不收：

- 胸大肌胸肋部（中胸）：G 和 T 的肩關節頁寫整條胸大肌屈肩，但 T 的肌肉頁、K、U 都只算鎖骨部；K、U 還說胸肋部的作用相反
- 胸大肌腹部（下胸）：沒有來源說這個部分單獨能屈肩；T 的肌肉頁、K、U 都只算鎖骨部
- 肩胛下肌：只有 G 列出，而且限於手臂已經抬起時

K 的肩關節頁只列肱二頭肌長頭，但 K 的肌肉頁說兩個頭一起收縮時屈肩；G、T、O 都寫整條肱二頭肌，所以兩個頭都收。U 的肱二頭肌頁沒有提到肩膀。

#### 肩伸肌

不收：

- 胸大肌胸肋部（中胸）：U 和 K 的肩關節頁列出，但 K 的肌肉頁說它只是把抬高的手臂拉回標準姿勢，不符合規則 5
- 棘下肌：只有 G 列出
- 肱三頭肌外側頭：起點在肱骨，沒有跨過肩關節。內側頭相同

小圓肌只有 G 和 O 列出；T、K、U 的小圓肌頁都沒有提到伸肩。

#### 肩外展肌

不收：

- 前三角肌：G、O 寫整條三角肌，但分開寫的來源（T、K、U）都只算中間部分；K 說前、後部分的作用是穩定外展的方向。後三角肌相同
- 肱二頭肌長頭：只有 K 列出
- 斜方肌：作用是轉動肩胛骨，讓手臂能抬得更高，不是肩關節本身的外展（T）。前鋸肌相同

這裡只算肩關節本身（肱骨和肩胛骨之間）的動作。

#### 肩內收肌

不收：

- 肱三頭肌長頭：K 列出；G 只說手臂往後伸時「可能」協助，不計入
- 小圓肌：計入門檻的來源只有 K
- 後三角肌：只有 K 列出，而且說要看手臂的位置
- 肱二頭肌短頭：只有 K 列出

胸大肌的來源都是指整條肌肉，所以三個部分都收。

#### 肘屈肌

不收：

- 橈側伸腕長肌：G 只說「可能」協助，K 說作用極小

#### 肘伸肌

肘肌只是協助：K 的肘關節頁只列肱三頭肌，K 的肌肉頁和 U 說肘肌協助伸肘。

#### 前臂屈肌群

這是依位置分的群（前臂前側），不是依動作。注意：英文名稱 Forearm flexors 沿用 App 原有的說法，但 O 用這個詞指屈肘的肌肉。

#### 前臂伸肌群

這是依位置分的群（前臂後側），不是依動作。肱橈肌的作用其實是屈肘，旋後肌的作用是旋後，但 TA2、T、K 都把它們歸在這一側，所以收。

#### 前臂旋前肌

不收：

- 肱橈肌：來源矛盾：T 說協助旋後；K 說手掌朝上時協助旋前、朝下時協助旋後，只把前臂帶回中間位置

#### 前臂旋後肌

不收：

- 肱橈肌：來源矛盾，同前臂旋前肌的說明
- 伸拇指長肌：G 說拇指的伸肌稍微協助；K 只說「可能」協助，不計入。伸拇指短肌相同

「旋後肌」也是單一肌肉的名稱，這個 tag 另外包含肱二頭肌。肱二頭肌在手肘彎曲時旋後的力量最大。

### 五、部位肌群

#### 臀肌

不收：

- 闊筋膜張肌：來源矛盾：TA2、T、K 算進去；O 的臀肌群只有前三條，[Cleveland Clinic](https://my.clevelandclinic.org/health/body/gluteal-muscles-glutes) 也是
- 梨狀肌：屬於「深層臀肌」（TA2 2603），一般說臀肌不含這一組

成員和動作庫的「臀肌」一致。

#### 腹肌

不收：

- 腰方肌：TA2 2382 列在腹部肌肉之下，但 O 的四對腹肌不含它，並把它歸在後腹壁

#### 骨盆底肌

T、K 另列恥骨直腸肌，模型沒有這一條。

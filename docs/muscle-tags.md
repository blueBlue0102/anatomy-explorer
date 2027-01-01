# 肌肉 tag 的收錄依據

搜尋「髖屈肌」這類統稱時，會列出有這個 tag 的肌肉。這份文件說明收錄規則、來源代號，以及有些肌肉為什麼不收。

每個 tag 的成員和來源寫在 `src/data/muscleTags.js`，名稱和別名在 `src/i18n/<語言>/tags.js`。改動後請執行 `npm run check-tags`。

## 收錄規則

1. **正式組合**以國際解剖學名詞 TA2 為準。
2. **功能類**至少要有兩個獨立來源列出同一條肌肉。
3. 只有部分纖維有這個作用時，至少兩個來源列出就收，標「部分纖維」。如果其他纖維的作用相反，只收來源較多的一邊；一樣多就都不收。
4. 來源互相矛盾的不收，並寫明原因。
5. 作用以身體站直的標準姿勢為準。只在關節彎曲時才有的作用不算。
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

T 和 K 除了上面的關節頁，也查了個別肌肉的頁面。

名單由兩個 AI 各自查證、討論後定案，沒有經過解剖或醫療專業人員審查。tag 的中文名稱、別名和「協助」的標示也是 AI 擬的。

還沒做的 tag：肩屈肌、肩伸肌、肩外展肌、肩內收肌、足內翻肌、足外翻肌、前臂旋前肌。

## 不收的肌肉和說明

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

內收大肌上方的纖維反而協助屈髖（U），但支持伸髖的來源較多。

#### 髖外展肌

不收：

- 梨狀肌：K 的肌肉頁和 U 都說只在髖關節彎曲時才外展，不符合規則 5
- 閉孔內肌：G、U 說只在髖關節彎曲時才外展
- 臀大肌：上部外展、下部內收，來源數相同（G、K）

#### 髖內收肌

不收：

- 臀大肌：同髖外展肌的說明

#### 髖外旋肌

不收：

- 內收長肌：來源矛盾：G、U 說外旋，K 的髖關節頁說多數內收肌協助內旋，O 說看腳的位置。內收短肌、內收大肌相同
- 臀中肌：後側纖維外旋（G、U），但支持內旋的來源較多

#### 髖內旋肌

不收：

- 內收長肌：來源矛盾，同髖外旋肌的說明

### 三、膝與踝

#### 膝伸肌

不收：

- 闊筋膜張肌：計入門檻的來源只有 K，而且 K 說彎曲超過 20 度時反而協助屈膝

成員和股四頭肌完全相同。

### 四、肩、肘、前臂

#### 肘屈肌

不收：

- 橈側伸腕長肌：G 只說「可能」協助，K 說作用極小

#### 肘伸肌

K 的肘關節頁只列肱三頭肌。

#### 前臂屈肌群

這是依位置分的群（前臂前側），不是依動作。注意：英文名稱 Forearm flexors 沿用 App 原有的說法，但 O 用這個詞指屈肘的肌肉。

#### 前臂伸肌群

不收：

- 肱橈肌：位置在這一側，但作用是屈肘，O 稱它為屈肌，來源矛盾
- 旋後肌：位置在這一側，但 K 把它和前臂伸肌分開列

這是依位置分的群（前臂後側）。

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

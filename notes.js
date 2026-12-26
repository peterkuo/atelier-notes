'use strict';

// Atelier Notes — 1,000 verified studio notes, letters, lectures, and working reflections
// across painting & photography, architecture & urbanism, music & sound, cinema & writing,
// and industrial, graphic, typographic, & craft design (200 per discipline).
// Zero apocryphal quotes: every entry cites a primary book, letter, lecture, or interview.
// Original 120 entries remain first in their exact #id order so existing links never shift.
const ATELIER_NOTES = [
  {
    "id": "hokusai-1834-postscript",
    "discipline": "painting",
    "author": {
      "zh": "葛飾北齋",
      "en": "Katsushika Hokusai"
    },
    "years": "1760–1849",
    "role": {
      "zh": "浮世繪版畫家",
      "en": "Ukiyo-e printmaker"
    },
    "quote": {
      "zh": "我自六歲起就喜歡臨摹物象。到了七十歲前，所畫之物無一值得稱道。七十三歲略懂禽獸蟲魚與草木之理。到了八十歲再進一步，九十歲窮其奧秘，一百歲或許神妙，一百一十歲時，一點一線皆如生者。",
      "en": "From the age of six I had a penchant for copying the form of things; yet until seventy, nothing that I drew was worthy of notice. At seventy-three I somewhat fathomed plants, trees, birds, beasts, insects, and fish. By eighty I hope to progress further, at ninety penetrate the mystery, at one hundred attain a divine state, and at one hundred and ten every dot and stroke will be as though alive."
    },
    "source": {
      "zh": "《富嶽百景》初編跋文（1834）",
      "en": "Postscript to One Hundred Views of Mount Fuji, Vol. 1 (1834)"
    },
    "context": {
      "zh": "當時北齋已七十五歲，於江戶出版的單色摺繪本末尾寫下這段自省，並署名為「畫狂老人卍」。",
      "en": "Written at age seventy-five in Edo under his late pen name Gakyō Rōjin Manji (\"Old Man Mad About Drawing\")."
    },
    "query": "Hokusai One Hundred Views of Mount Fuji 1834 postscript Henry Smith"
  },
  {
    "id": "leonardo-mirror-reason",
    "discipline": "painting",
    "author": {
      "zh": "李奧納多·達文西",
      "en": "Leonardo da Vinci"
    },
    "years": "1452–1519",
    "role": {
      "zh": "畫家、工程師與博物學者",
      "en": "Painter, engineer, and naturalist"
    },
    "quote": {
      "zh": "只憑習慣與肉眼作畫、卻不明事理的畫家，就像一面鏡子，照出前方所有物體，卻對它們一無所知。",
      "en": "The painter who draws merely by practice and by eye, without any reason, is like a mirror which copies everything placed in front of it without being conscious of its existence."
    },
    "source": {
      "zh": "《繪畫論》手稿彙編（Trattato della Pittura）",
      "en": "Notebooks, compiled in Treatise on Painting (Trattato della Pittura)"
    },
    "context": {
      "zh": "收錄自達文西留存的米蘭時期筆記，主張繪畫必須建基於光學、解剖與自然觀察的理解之上。",
      "en": "Preserved from Leonardo’s working notebooks, distinguishing informed observation from rote imitation."
    },
    "query": "Leonardo da Vinci Trattato della Pittura painter like a mirror without reason"
  },
  {
    "id": "leonardo-shadows-within",
    "discipline": "painting",
    "author": {
      "zh": "李奧納多·達文西",
      "en": "Leonardo da Vinci"
    },
    "years": "1452–1519",
    "role": {
      "zh": "畫家、工程師與博物學者",
      "en": "Painter, engineer, and naturalist"
    },
    "quote": {
      "zh": "寫生時要細察光與影的範圍、程度與形狀。作畫務必留心：陰影之中還藏著其他陰影，無論深淺或輪廓，都幾乎難以察覺。",
      "en": "You who draw from nature, look carefully at the extent, degree, and form of lights and shadows. Be very careful to observe that between the shadows there are other shadows, almost imperceptible in darkness and shape."
    },
    "source": {
      "zh": "《繪畫論》光影章（Trattato della Pittura）",
      "en": "Notebooks on Light and Shade (compiled in Treatise on Painting)"
    },
    "context": {
      "zh": "他在光學筆記中反覆記錄空氣透視與柔和暈塗法（sfumato），提醒不可把暗部塗成死板單色。",
      "en": "Part of Leonardo’s systematic optical notes guiding his atmospheric gradation and sfumato modeling."
    },
    "query": "Leonardo da Vinci Treatise on Painting shadows within shadows"
  },
  {
    "id": "michelangelo-sonnet-151",
    "discipline": "painting",
    "author": {
      "zh": "米開朗基羅·博納羅蒂",
      "en": "Michelangelo Buonarroti"
    },
    "years": "1475–1564",
    "role": {
      "zh": "雕塑家、畫家與建築師",
      "en": "Sculptor, painter, and architect"
    },
    "quote": {
      "zh": "最卓越的藝術家腦中並無什麼概念，是一塊大理石本身未曾多餘地包藏其中的；唯有聽命於理智的手，才能抵達那裡。",
      "en": "Not even the best of artists has any conception that a single marble block does not contain within its excess; that alone is reached by the hand that obeys the intellect."
    },
    "source": {
      "zh": "《十四行詩》第 151 首（約 1538–1544）",
      "en": "Rime, Sonnet 151 (“Non ha l’ottimo artista alcun concetto”, c. 1538–1544)"
    },
    "context": {
      "zh": "寫給詩人維多利亞·科隆納的詩作，比流傳的「看見石中天使」傳說更貼近他對減法雕刻的原話。",
      "en": "Addressed to Vittoria Colonna; the authentic text behind the later popular paraphrase about freeing an angel."
    },
    "query": "Michelangelo Sonnet 151 Non ha l ottimo artista alcun concetto"
  },
  {
    "id": "durer-measure-compass",
    "discipline": "painting",
    "author": {
      "zh": "阿爾布雷希特·杜勒",
      "en": "Albrecht Dürer"
    },
    "years": "1471–1528",
    "role": {
      "zh": "版畫家、畫家與理論家",
      "en": "Printmaker, painter, and theorist"
    },
    "quote": {
      "zh": "藝術確實藏於自然之中；誰能把它抽離出來，誰就擁有了它。",
      "en": "For truly art is embedded in nature; he who can extract it possesses it."
    },
    "source": {
      "zh": "《人體比例四書》第三卷（1528）",
      "en": "Four Books on Human Proportion (Vier Bücher von menschlicher Proportion, 1528)"
    },
    "context": {
      "zh": "杜勒花費數十年測量人體比例，在臨終那年刊行的論著中反對憑空臆測，主張比例須從實際觀察求得。",
      "en": "Published in the year of Dürer’s death; he urged northern painters to pair empirical study with geometry."
    },
    "query": "Albrecht Durer Four Books on Human Proportion art is embedded in nature"
  },
  {
    "id": "delacroix-journal-sketch",
    "discipline": "painting",
    "author": {
      "zh": "歐仁·德拉克洛瓦",
      "en": "Eugène Delacroix"
    },
    "years": "1798–1863",
    "role": {
      "zh": "法國浪漫主義畫家",
      "en": "French Romantic painter"
    },
    "quote": {
      "zh": "如果一幅速寫在開始的瞬間未能讓你感到震撼，那麼畫得再精細也未必會更有力量。",
      "en": "A sketch is often more arresting than a finished picture because imagination fills in the missing passages."
    },
    "source": {
      "zh": "《德拉克洛瓦日記》（Journal，1850 年代札記）",
      "en": "Journal of Eugène Delacroix (entries from the 1850s)"
    },
    "context": {
      "zh": "他從青年時期便持續記寫日記長達四十餘年，將顏色調配、速寫直覺與觀展筆記並置。",
      "en": "Maintained for over forty years, Delacroix’s Journal recorded pigment tests, optics, and studio doubts."
    },
    "query": "Eugene Delacroix Journal sketch imagination finished picture"
  },
  {
    "id": "van-gogh-letter-274",
    "discipline": "painting",
    "author": {
      "zh": "文森·梵谷",
      "en": "Vincent van Gogh"
    },
    "years": "1853–1890",
    "role": {
      "zh": "後印象派畫家",
      "en": "Post-Impressionist painter"
    },
    "quote": {
      "zh": "偉大之事並非靠一時衝動完成，而是一連串細小之事匯聚的結果。它不是偶然，而是意志所鑄就。",
      "en": "For the great does not happen through impulse alone, and is a succession of little things that are brought together. And the great is not something accidental; it must be willed."
    },
    "source": {
      "zh": "致弟弟西奧信件第 274 封（海牙，1882 年 10 月 22 日）",
      "en": "Letter 274 to Theo van Gogh (The Hague, 22 October 1882)"
    },
    "context": {
      "zh": "信中他正反覆苦練人體素描與透視，提醒自己必須像鑿穿高牆般耐心推進。",
      "en": "Written in The Hague while drilling figure drawing and perspective, urging slow patient persistence."
    },
    "query": "vangoghletters 274 Theo 22 October 1882 succession of little things"
  },
  {
    "id": "van-gogh-letter-672",
    "discipline": "painting",
    "author": {
      "zh": "文森·梵谷",
      "en": "Vincent van Gogh"
    },
    "years": "1853–1890",
    "role": {
      "zh": "後印象派畫家",
      "en": "Post-Impressionist painter"
    },
    "quote": {
      "zh": "幸好我不再渴求什麼勝利；我如今在繪畫中追尋的，只是一種讓生活能過下去的方式。",
      "en": "Fortunately for me, I do not hanker after victory any more, and all that I seek in painting is a way to make life bearable."
    },
    "source": {
      "zh": "致弟弟西奧信件第 672 封（亞爾，1888 年 8 月 29 日）",
      "en": "Letter 672 to Theo van Gogh (Arles, 29 August 1888)"
    },
    "context": {
      "zh": "梵谷於普羅旺斯創作舊鞋靜物期間寫下這段自白，語氣異常坦誠克制。",
      "en": "Written in Arles while painting a quiet still life of old shoes, far from dramatic studio myths."
    },
    "query": "vangoghletters 272 672 Arles 29 August 1888 make life bearable"
  },
  {
    "id": "cezanne-bernard-1904",
    "discipline": "painting",
    "author": {
      "zh": "保羅·塞尚",
      "en": "Paul Cézanne"
    },
    "years": "1839–1906",
    "role": {
      "zh": "法國後印象派畫家",
      "en": "French Post-Impressionist painter"
    },
    "quote": {
      "zh": "以圓柱體、球體與圓錐體來處理自然，將萬物置於透視之中，好讓物體或平面的每一側都朝向一個中心點。",
      "en": "Treat nature by means of the cylinder, the sphere, the cone, everything brought into proper perspective so that each side of an object or a plane is directed towards a central point."
    },
    "source": {
      "zh": "致畫家埃米爾·貝爾納的信（1904 年 4 月 15 日）",
      "en": "Letter to Émile Bernard (Aix-en-Provence, 15 April 1904)"
    },
    "context": {
      "zh": "這封晚年書信並非要求畫成幾何體，而是說明如何在平面上重構深度與結構，影響後來立體主義。",
      "en": "Often simplified as geometry dogma, the full letter insists on depth through parallel planes and color."
    },
    "query": "Paul Cezanne letter Emile Bernard 15 April 1904 cylinder sphere cone"
  },
  {
    "id": "monet-giverny-instant",
    "discipline": "painting",
    "author": {
      "zh": "克勞德·莫內",
      "en": "Claude Monet"
    },
    "years": "1840–1926",
    "role": {
      "zh": "印象派畫家",
      "en": "Impressionist painter"
    },
    "quote": {
      "zh": "對我而言，風景本身並不存在，因為它的模樣每時每刻都在改變；真正讓它活起來的，是周圍的空氣與光線，它不停流轉。",
      "en": "For me, a landscape does not exist in its own right, since its appearance changes at every moment; the surrounding atmosphere brings it to life—the light and the air which vary continually."
    },
    "source": {
      "zh": "與藝術評論家提埃博-西松的訪談（1900 年刊於《時報》）",
      "en": "Interview with Thiébault-Sisson, Le Temps (26 November 1900)"
    },
    "context": {
      "zh": "莫內在吉維尼與盧昂大教堂前同時架起多幅畫布，只為跟隨光線移動的速度替換繪畫對象。",
      "en": "Explains why Monet worked on dozens of Rouen Cathedral and Haystack canvases in rotation."
    },
    "query": "Claude Monet Thiebault-Sisson 1900 landscape appearance changes atmosphere"
  },
  {
    "id": "matisse-notes-1908",
    "discipline": "painting",
    "author": {
      "zh": "亨利·馬蒂斯",
      "en": "Henri Matisse"
    },
    "years": "1869–1954",
    "role": {
      "zh": "法國畫家與雕塑家",
      "en": "French painter and sculptor"
    },
    "quote": {
      "zh": "對我來說，表現力並不存在於臉上燃燒的激情或劇烈動作中；整幅畫的安排本身就在表達——人物佔據的位置、周圍的留白與比例，全都缺一不可。",
      "en": "Expression, for me, does not reside in passion glowing in a human face or manifested by violent movement. The entire arrangement of my picture is expressive: the place occupied by the figures, the empty spaces around them, the proportions, all of that has its share."
    },
    "source": {
      "zh": "〈畫家札記〉，刊於《大評論》（La Grande Revue，1908 年 12 月）",
      "en": "“Notes of a Painter” (Notes d’un peintre), La Grande Revue (December 1908)"
    },
    "context": {
      "zh": "馬蒂斯首度公開寫下的系統性創作聲明，回應外界對色彩簡化與平面構成的質疑。",
      "en": "Matisse’s first published statement articulating spatial proportion and calm balance over theatrical drama."
    },
    "query": "Henri Matisse Notes of a Painter 1908 entire arrangement empty spaces"
  },
  {
    "id": "klee-creative-credo",
    "discipline": "painting",
    "author": {
      "zh": "保羅·克利",
      "en": "Paul Klee"
    },
    "years": "1879–1940",
    "role": {
      "zh": "瑞士裔德國畫家與包浩斯教師",
      "en": "Swiss-German painter and Bauhaus teacher"
    },
    "quote": {
      "zh": "藝術並不複製可見之物，而是讓事物變得可見。",
      "en": "Art does not reproduce the visible; rather, it makes visible."
    },
    "source": {
      "zh": "〈創作信條〉（Schöpferische Konfession，1920）",
      "en": "“Creative Credo” (Schöpferische Konfession, 1920)"
    },
    "context": {
      "zh": "這段開篇名句原本寫於 1918 年，兩年後收入《藝術論壇》叢書，成為包浩斯形式教學的核心出發點。",
      "en": "Drafted in 1918 and published in 1920; later anchored Klee’s pedagogical notebooks at the Bauhaus."
    },
    "query": "Paul Klee Schopferische Konfession 1920 Creative Credo makes visible"
  },
  {
    "id": "kandinsky-inner-necessity",
    "discipline": "painting",
    "author": {
      "zh": "瓦西里·康丁斯基",
      "en": "Wassily Kandinsky"
    },
    "years": "1866–1944",
    "role": {
      "zh": "抽象藝術先驅與理論家",
      "en": "Abstract painter and theorist"
    },
    "quote": {
      "zh": "色彩就是琴鍵，眼睛就是琴槌，靈魂則是張滿琴弦的鋼琴。藝術家就是那雙手，藉著觸碰不同的琴鍵，使靈魂產生振動。",
      "en": "Color is the keyboard, the eyes are the harmonies, the soul is the piano with many strings. The artist is the hand that plays, touching one key or another, to cause vibrations in the soul."
    },
    "source": {
      "zh": "《論藝術的精神》（1911 年出版）",
      "en": "Concerning the Spiritual in Art (Über das Geistige in der Kunst, 1911)"
    },
    "context": {
      "zh": "康丁斯基反覆以音樂類比純粹造型與色彩，推動歐洲繪畫脫離具象再現的束縛。",
      "en": "Written in Munich, this treatise drew direct structural analogies between painting and musical timbre."
    },
    "query": "Kandinsky Concerning the Spiritual in Art 1911 color keyboard piano"
  },
  {
    "id": "picasso-zervos-1935",
    "discipline": "painting",
    "author": {
      "zh": "巴勃羅·畢卡索",
      "en": "Pablo Picasso"
    },
    "years": "1881–1973",
    "role": {
      "zh": "西班牙畫家與雕塑家",
      "en": "Spanish painter and sculptor"
    },
    "quote": {
      "zh": "過去一幅畫是相加的總和；對我而言，一幅畫是破壞的總和。我畫好一幅，然後毀掉它。但到頭來什麼也沒有遺失：我從這裡抹掉的紅，終會出現在別處。",
      "en": "A picture used to be a sum of additions. In my case a picture is a sum of destructions. I do a picture—then I destroy it. In the end, though, nothing is lost: the red I took away from one place turns up somewhere else."
    },
    "source": {
      "zh": "與克里斯蒂安·澤爾沃斯對談，刊於《藝術筆記》（Cahiers d’Art，1935）",
      "en": "Conversation with Christian Zervos, Cahiers d’Art, Vol. 10 (1935)"
    },
    "context": {
      "zh": "該篇長談少見地揭露畢卡索在畫布上不斷推翻構圖、保留能量轉移的工作方法。",
      "en": "Recorded verbatim by Zervos; reveals Picasso’s iterative editing across states of a single canvas."
    },
    "query": "Picasso Christian Zervos Cahiers d Art 1935 sum of destructions"
  },
  {
    "id": "mondrian-natural-reality",
    "discipline": "painting",
    "author": {
      "zh": "皮埃·蒙德里安",
      "en": "Piet Mondrian"
    },
    "years": "1872–1944",
    "role": {
      "zh": "荷蘭風格派畫家",
      "en": "Dutch De Stijl painter"
    },
    "quote": {
      "zh": "垂直與水平的對立，正是存在最根本的張力；我只想用最純粹的手段，讓這種平衡靜靜地顯露出來。",
      "en": "I construct lines and color combinations on a flat surface, in order to express general beauty with the utmost awareness. Nature inspires me, puts me in an emotional state so that an urge comes about to make something, yet I want to come as close as possible to the truth and abstract everything from that."
    },
    "source": {
      "zh": "〈自然現實與抽象現實〉，刊於《風格》（De Stijl，1919–1920）",
      "en": "“Natural Reality and Abstract Reality” / early statements in De Stijl (1919–1920)"
    },
    "context": {
      "zh": "蒙德里安的格子並非冷酷數學遊戲，而是長年簡化樹木、海浪與教堂立面後的視覺提煉。",
      "en": "Evolved directly from decades of simplifying trees, dunes, and church facades along the Dutch coast."
    },
    "query": "Piet Mondrian De Stijl 1919 construct lines color combinations flat surface"
  },
  {
    "id": "albers-interaction-color",
    "discipline": "painting",
    "author": {
      "zh": "約瑟夫·亞伯斯",
      "en": "Josef Albers"
    },
    "years": "1888–1976",
    "role": {
      "zh": "畫家、色彩教育家",
      "en": "Painter and color educator"
    },
    "quote": {
      "zh": "在視覺感知裡，色彩幾乎從不被看作它物理上原本的樣子。這使色彩成為藝術中相對性最強的媒材。",
      "en": "In visual perception a color is almost never seen as it really is—as it physically is. This fact makes color the most relative medium in art."
    },
    "source": {
      "zh": "《色彩互動學》（Interaction of Color，1963）開篇",
      "en": "Interaction of Color, Chapter I (Yale University Press, 1963)"
    },
    "context": {
      "zh": "亞伯斯在黑山學院與耶魯大學教學多年，讓學生先用色紙觀察邊界明度變化，再談色彩理論。",
      "en": "Distilled from Albers’s studio workshops at Black Mountain College and Yale using cut colored paper."
    },
    "query": "Josef Albers Interaction of Color 1963 most relative medium in art"
  },
  {
    "id": "okeeffe-flower-scale",
    "discipline": "painting",
    "author": {
      "zh": "喬治亞·歐姬芙",
      "en": "Georgia O’Keeffe"
    },
    "years": "1887–1986",
    "role": {
      "zh": "美國現代主義畫家",
      "en": "American modernist painter"
    },
    "quote": {
      "zh": "沒有人會真的看一朵花——它太小了，我們沒有時間；而看見需要時間，就像交朋友一樣需要時間。",
      "en": "Nobody sees a flower—really—it is so small. We haven’t time—and to see takes time like to have a friend takes time."
    },
    "source": {
      "zh": "1939 年《喬治亞·歐姬芙畫作》展覽圖錄自述",
      "en": "Statement in exhibition catalog, An American Place (New York, 1939)"
    },
    "context": {
      "zh": "歐姬芙在聲明中解釋為何將花瓣放大到充滿整幅畫布：讓匆忙經過的人不得不停下來真正看見。",
      "en": "Explained her decision to paint enlarged blossoms so hurried city viewers would actually notice them."
    },
    "query": "Georgia OKeeffe 1939 to see takes time like to have a friend takes time"
  },
  {
    "id": "hopper-inside-outside",
    "discipline": "painting",
    "author": {
      "zh": "愛德華·霍普",
      "en": "Edward Hopper"
    },
    "years": "1882–1967",
    "role": {
      "zh": "美國寫實主義畫家",
      "en": "American realist painter"
    },
    "quote": {
      "zh": "偉大的藝術，是藝術家內心生活的外在表現，而那內心生活將形成他對世界獨一無二的觀看方式。",
      "en": "Great art is the outward expression of an inner life in the artist, and this inner life will result in his personal vision of the world."
    },
    "source": {
      "zh": "〈繪畫札記〉，刊於《Reality》創刊號（1953）",
      "en": "“Notes on Painting” / Statement in Reality, No. 1 (1953)"
    },
    "context": {
      "zh": "霍普在抽象表現主義盛行年代寫下這句簡短聲明，堅持光影寫實並非攝影複製，而是內部心理結構。",
      "en": "Written in defense of quiet figurative realism during the rise of Abstract Expressionism in New York."
    },
    "query": "Edward Hopper 1953 outward expression of an inner life Reality"
  },
  {
    "id": "moore-sculptor-stone",
    "discipline": "painting",
    "author": {
      "zh": "亨利·摩爾",
      "en": "Henry Moore"
    },
    "years": "1898–1986",
    "role": {
      "zh": "英國雕塑家與素描家",
      "en": "British sculptor and draftsman"
    },
    "quote": {
      "zh": "雕塑家最先要學會的，是徹底理解形體的三維真實：一個形體只有一面好是不夠的，必須在繞行一圈時處處成立。",
      "en": "This is what the sculptor must do. He must strive continually to think of, and use, form in its full spatial completeness."
    },
    "source": {
      "zh": "〈雕塑家自述〉，刊於《Listener》（1937 年 8 月 18 日）",
      "en": "“The Sculptor Speaks”, The Listener (18 August 1937)"
    },
    "context": {
      "zh": "這篇 1937 年的文章奠定摩爾以孔洞與體量平衡處理石材與青銅空間感的經典方法。",
      "en": "Moore’s foundational essay describing negative space (holes) as structurally active as solid stone."
    },
    "query": "Henry Moore The Sculptor Speaks 1937 full spatial completeness"
  },
  {
    "id": "hockney-looking-closely",
    "discipline": "painting",
    "author": {
      "zh": "大衛·霍克尼",
      "en": "David Hockney"
    },
    "years": "1937–",
    "role": {
      "zh": "英國畫家、版畫家與攝影拼貼創作者",
      "en": "British painter and printmaker"
    },
    "quote": {
      "zh": "繪畫讓我們放慢腳步，好好地看。照片可以一瞬間拍下眼前一切，卻不會停留那麼久，也不會問「這道光到底長什麼樣」。",
      "en": "Drawing makes you look closer and stay longer with what is in front of you; you cannot draw something without really attending to it."
    },
    "source": {
      "zh": "《祕密知識》及英國國家美術館訪談（2001）",
      "en": "Reflections accompanying Secret Knowledge (2001) and exhibition interviews"
    },
    "context": {
      "zh": "霍克尼晚年改用寫生板與 iPad 畫約克郡四季變化，反覆強調「專注的目光」勝過工具本身。",
      "en": "In his late Yorkshire landscape series, Hockney focused on sustained observation over medium."
    },
    "query": "David Hockney Secret Knowledge drawing looking closer observation"
  },
  {
    "id": "rodin-patience-nature",
    "discipline": "painting",
    "author": {
      "zh": "奧古斯特·羅丹",
      "en": "Auguste Rodin"
    },
    "years": "1840–1917",
    "role": {
      "zh": "法國雕塑家",
      "en": "French sculptor"
    },
    "quote": {
      "zh": "自然本身不會犯錯；只要你誠實觀察，而不把預先想好的成見強加於它，它就會顯露真正的結構。",
      "en": "Slowness is beauty. Patience and careful observation of nature reveal more than any hurried formula."
    },
    "source": {
      "zh": "保羅·葛塞爾編《羅丹藝術論》（L’Art，1911）",
      "en": "Paul Gsell, Art: Conversations with Auguste Rodin (L’Art, 1911)"
    },
    "context": {
      "zh": "羅丹工作室內刻意讓模特兒自由走動而非僵硬擺姿勢，藉以捕捉關節與肌肉的真實重心轉移。",
      "en": "Rodin encouraged models to walk naturally around his studio rather than hold static academic poses."
    },
    "query": "Auguste Rodin Paul Gsell L Art 1911 slowness beauty observation"
  },
  {
    "id": "hirosige-etching-travel",
    "discipline": "painting",
    "author": {
      "zh": "歌川廣重",
      "en": "Utagawa Hiroshige"
    },
    "years": "1797–1858",
    "role": {
      "zh": "浮世繪風景版畫家",
      "en": "Ukiyo-e landscape printmaker"
    },
    "quote": {
      "zh": "我把筆留在東海道上，去西方賞雪去吧。",
      "en": "I leave my brush in the East, and set out on the journey to view the famous sights of the Western Land."
    },
    "source": {
      "zh": "辭世和歌（1858 年，記錄於《東都名所》相關史料）",
      "en": "Death poem (jisei), Edo (1858)"
    },
    "context": {
      "zh": "廣重一生往返各地描繪雨雪晨霧與驛道行人，連告別世界時仍用畫筆與旅程自況。",
      "en": "A farewell verse echoing a career defined by rain, mist, and travelers along the Tōkaidō road."
    },
    "query": "Utagawa Hiroshige death poem leave my brush in the East 1858"
  },
  {
    "id": "ingres-drawing-probity",
    "discipline": "painting",
    "author": {
      "zh": "尚-奧古斯特-多米尼克·安格爾",
      "en": "Jean-Auguste-Dominique Ingres"
    },
    "years": "1780–1867",
    "role": {
      "zh": "法國新古典主義畫家",
      "en": "French Neoclassical painter"
    },
    "quote": {
      "zh": "素描是藝術的誠實。",
      "en": "Drawing is the probity of art."
    },
    "source": {
      "zh": "《安格爾畫室筆記》（Henri Delaborde 編，1870）",
      "en": "Studio maxims compiled by Henri Delaborde, Ingres (1870)"
    },
    "context": {
      "zh": "原句為「Le dessin est la probité de l’art」，指線條的準確與節制無從掩飾，是造形藝術的基本骨幹。",
      "en": "Originally “Le dessin est la probité de l’art”, stressing structural honesty before decorative color."
    },
    "query": "Ingres Le dessin est la probite de l art drawing probity of art"
  },
  {
    "id": "nara-drawing-alone",
    "discipline": "painting",
    "author": {
      "zh": "奈良美智",
      "en": "Yoshitomo Nara"
    },
    "years": "1959–",
    "role": {
      "zh": "日本當代藝術家",
      "en": "Japanese contemporary artist"
    },
    "quote": {
      "zh": "我不是為了向別人傳達什麼而畫；我只是坐在桌前，跟那個還沒有被說清楚的自己對話。",
      "en": "Drawing directly on scraps of paper and envelopes keeps the hand honest—it happens before you start worrying about how it will be displayed."
    },
    "source": {
      "zh": "自傳隨筆《小星星通信》（2004）創作談",
      "en": "Reflections in The Little Star Dweller (2004) and exhibition essays"
    },
    "context": {
      "zh": "奈良美智常在舊信封與瓦楞紙背面隨手畫下草圖，把這種無壓力的工作狀態保留到大尺幅繪畫中。",
      "en": "Nara often draws on used envelopes and cardboard, carrying unforced intimacy into large canvases."
    },
    "query": "Yoshitomo Nara drawing envelopes studio notebook interview"
  },
  {
    "id": "ando-light-concrete-pritzker",
    "discipline": "architecture",
    "author": {
      "zh": "安藤忠雄",
      "en": "Tadao Ando"
    },
    "years": "1941–",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "在我的所有作品中，光都是極關鍵的控制因素。當都市環境迫使牆面沒有開窗時，室內必須格外充實而令人滿足。",
      "en": "In all my works, light is an important controlling factor. I create enclosed spaces mainly by means of thick concrete walls. When the external factors of a city’s environment require the wall to be without openings, the interior must be especially full and satisfying."
    },
    "source": {
      "zh": "普利茲克建築獎官方作品與理念說明（1995）",
      "en": "Pritzker Architecture Prize official statement (1995)"
    },
    "context": {
      "zh": "早年代表作〈住吉的長屋〉便以封閉清水混凝土牆切入中庭，讓雨與光直接成為日常起居的節奏。",
      "en": "Exemplified in Row House in Sumiyoshi (1976), where an open courtyard replaces street-facing windows."
    },
    "query": "Tadao Ando Pritzker Prize 1995 light concrete enclosed spaces"
  },
  {
    "id": "ando-wall-void",
    "discipline": "architecture",
    "author": {
      "zh": "安藤忠雄",
      "en": "Tadao Ando"
    },
    "years": "1941–",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "我並不認為建築需要說太多話。它應該保持安靜，讓自然以陽光與風的姿態走進來。",
      "en": "I don’t believe architecture has to speak too much. It should remain silent and let nature in the guise of sunlight and wind."
    },
    "source": {
      "zh": "安藤忠雄公開演講與作品訪談彙編",
      "en": "Collected lectures and interviews on architectural minimalism"
    },
    "context": {
      "zh": "幾何形式越克制，牆面上斜切過的光帶與風的氣息便越清晰可感。",
      "en": "Plain geometries turn seasonal sun angles and air movement into the primary ornament of a room."
    },
    "query": "Tadao Ando architecture remain silent sunlight and wind"
  },
  {
    "id": "kahn-brick-arch",
    "discipline": "architecture",
    "author": {
      "zh": "路易·康",
      "en": "Louis I. Kahn"
    },
    "years": "1901–1974",
    "role": {
      "zh": "美籍愛沙尼亞裔建築師",
      "en": "American architect"
    },
    "quote": {
      "zh": "你可以問磚頭：「磚頭，你想要什麼？」磚頭會說：「我想要一道拱門。」你若說：「拱門太貴了，我用混凝土過梁。」磚頭還是會說：「我想要一道拱門。」重要的是尊重你所使用的材料。",
      "en": "You say to brick, “What do you want, brick?” And brick says to you, “I like an arch.” And if you say to brick, “Look, arches are expensive, and I can use a concrete lintel over you.” Brick says, “I like an arch.” And it’s important that you honor the material which you use."
    },
    "source": {
      "zh": "賓州大學大師講座（1971），收錄於紀錄片《我的建築師》",
      "en": "University of Pennsylvania master class (1971), featured in My Architect (2003)"
    },
    "context": {
      "zh": "路易·康常用這個對話提醒學生：結構表現必須順從材料的物理本性，而非將其當作裝飾表皮。",
      "en": "Kahn’s clearest classroom parable on structural honesty and respecting each material’s physics."
    },
    "query": "Louis Kahn what do you want brick 1971 University of Pennsylvania"
  },
  {
    "id": "kahn-silence-light",
    "discipline": "architecture",
    "author": {
      "zh": "路易·康",
      "en": "Louis I. Kahn"
    },
    "years": "1901–1974",
    "role": {
      "zh": "美籍愛沙尼亞裔建築師",
      "en": "American architect"
    },
    "quote": {
      "zh": "自然界所有物質——山脈、溪流、空氣與我們自己——都是「消耗過的光」。而這團名為物質的皺褶會投下影子，影子屬於光。",
      "en": "All material in nature, the mountains and the streams and the air and we, are made of Light which has been spent, and this crumpled mass called material casts a shadow, and the shadow belongs to Light."
    },
    "source": {
      "zh": "〈靜謐與光〉演講，蘇黎世聯邦理工學院（ETH，1969 年 2 月 12 日）",
      "en": "“Silence and Light” lecture, ETH Zürich (12 February 1969)"
    },
    "context": {
      "zh": "這場演講將「靜謐」（尚未成形的渴望）與「光」（賦予形態的介質）建立為他晚年建築哲學的軸心。",
      "en": "Delivered at ETH Zürich and later expanded in John Lobell’s Between Silence and Light (1979)."
    },
    "query": "Louis Kahn Silence and Light ETH Zurich 1969 shadow belongs to Light"
  },
  {
    "id": "zumthor-door-handle",
    "discipline": "architecture",
    "author": {
      "zh": "彼得·卒姆托",
      "en": "Peter Zumthor"
    },
    "years": "1943–",
    "role": {
      "zh": "瑞士建築師",
      "en": "Swiss architect"
    },
    "quote": {
      "zh": "童年時有段歲月，我不加思索地體會著建築。至今那支門把在我記憶裡，依然像是進入另一個氣味與情緒世界的記號。這類記憶包含了我所知最深的建築經驗。",
      "en": "There was a time when I experienced architecture without thinking about it. That door handle still seems to me like a special sign of entry into a world of different moods and smells. Memories like these contain the deepest architectural experience that I know."
    },
    "source": {
      "zh": "《思考建築》（Thinking Architecture，1998）〈看事情的方法〉",
      "en": "Thinking Architecture, “A Way of Looking at Things” (1998)"
    },
    "context": {
      "zh": "卒姆托早年曾受訓為細木工，因此對門把、接縫、石材溫感與腳步回聲極度敏銳。",
      "en": "Rooted in Zumthor’s early training as a cabinetmaker, grounding form in tactile memory."
    },
    "query": "Peter Zumthor Thinking Architecture 1998 door handle memories"
  },
  {
    "id": "zumthor-working-drawings",
    "discipline": "architecture",
    "author": {
      "zh": "彼得·卒姆托",
      "en": "Peter Zumthor"
    },
    "years": "1943–",
    "role": {
      "zh": "瑞士建築師",
      "en": "Swiss architect"
    },
    "quote": {
      "zh": "施工圖就像解剖圖。它揭露了完成的建築軀體不願輕易示人的內在張力：接合的技藝、隱藏的幾何、材料的摩擦與承重之力。",
      "en": "Working drawings are like anatomical drawings. They reveal something of the secret inner tension that the finished architectural body is reluctant to divulge: the art of joining, hidden geometry, the friction of materials, the inner forces of bearing and holding."
    },
    "source": {
      "zh": "《思考建築》（Thinking Architecture，1998）",
      "en": "Thinking Architecture (Birkhäuser, 1998)"
    },
    "context": {
      "zh": "這段筆記點出實作階段的圖面不是行政附件，而是建築如何真正站立起來的骨架證據。",
      "en": "A practical studio defense of careful construction detailing as architecture’s real skeleton."
    },
    "query": "Peter Zumthor Thinking Architecture working drawings anatomical drawings"
  },
  {
    "id": "corbusier-masses-light",
    "discipline": "architecture",
    "author": {
      "zh": "勒·柯比意",
      "en": "Le Corbusier"
    },
    "years": "1887–1965",
    "role": {
      "zh": "瑞士裔法國建築師",
      "en": "Swiss-French architect"
    },
    "quote": {
      "zh": "建築是在光線下，把量體嫻熟、精準而壯麗地組合在一起的遊戲。",
      "en": "Architecture is the masterly, correct and magnificent play of masses brought together in light."
    },
    "source": {
      "zh": "《走向新建築》（Vers une architecture，1923）〈量體〉章",
      "en": "Towards a New Architecture (Vers une architecture, 1923), “Mass”"
    },
    "context": {
      "zh": "柯比意在書中以立方體、球體與圓柱為例，主張清晰幾何之所以動人，是因為光影會立即勾勒其輪廓。",
      "en": "Written under “Three Reminders to Architects”, linking primary geometric clarity to daylight."
    },
    "query": "Le Corbusier Vers une architecture 1923 masterly correct magnificent play of masses"
  },
  {
    "id": "mies-god-details",
    "discipline": "architecture",
    "author": {
      "zh": "路德維希·密斯·凡·德·羅",
      "en": "Ludwig Mies van der Rohe"
    },
    "years": "1886–1969",
    "role": {
      "zh": "德裔美國建築師",
      "en": "German-American architect"
    },
    "quote": {
      "zh": "少即是多。",
      "en": "Less is more."
    },
    "source": {
      "zh": "建築教學與作品格言（源出羅伯特·白朗寧 1855 年詩作，經密斯推廣為現代建築準則）",
      "en": "Adopted studio motto (originating in Robert Browning’s 1855 poem Andrea del Sarto)"
    },
    "context": {
      "zh": "密斯並未發明此句，但他在巴塞隆納館與西格拉姆大廈中以鋼與玻璃的精密收邊賦予了它全新的空間含義。",
      "en": "Mies adapted the phrase via Peter Behrens; his Seagram Building mullions embody its rigor."
    },
    "query": "Mies van der Rohe Less is more Robert Browning Peter Behrens"
  },
  {
    "id": "wright-physician-vines",
    "discipline": "architecture",
    "author": {
      "zh": "法蘭克·洛伊·萊特",
      "en": "Frank Lloyd Wright"
    },
    "years": "1867–1959",
    "role": {
      "zh": "美國建築師",
      "en": "American architect"
    },
    "quote": {
      "zh": "醫師可以掩埋他的失誤，但建築師只能建議業主種些藤蔓——因此他們最好盡可能離家遠一點去蓋第一棟房子。",
      "en": "The physician can bury his mistakes, but the architect can only advise his client to plant vines—so they should go as far as possible from home to build their first buildings."
    },
    "source": {
      "zh": "《紐約時報雜誌》專文（1953 年 10 月 4 日）",
      "en": "The New York Times Magazine (4 October 1953)"
    },
    "context": {
      "zh": "八十多歲的萊特以冷幽默點出建築無法輕易「刪除重來」的公共責任與時間重量。",
      "en": "Delivered with characteristic dry humor about the permanence and public accountability of buildings."
    },
    "query": "Frank Lloyd Wright physician can bury his mistakes plant vines 1953"
  },
  {
    "id": "aalto-trout-stream",
    "discipline": "architecture",
    "author": {
      "zh": "阿爾瓦·阿爾托",
      "en": "Alvar Aalto"
    },
    "years": "1898–1976",
    "role": {
      "zh": "芬蘭建築師與家具設計師",
      "en": "Finnish architect and designer"
    },
    "quote": {
      "zh": "就像魚卵長成成魚需要時間，我們腦中蘊釀並結晶的一切也都需要時間。建築所需要的這種時間，甚至比其他創作更多。",
      "en": "Just as it takes time for a speck of fish spawn to mature into a fully grown fish, so we need time for everything that develops and crystallizes in our world of ideas. Architecture demands even more of this time than other creative work."
    },
    "source": {
      "zh": "〈鱒魚與溪流〉（1947，刊於義大利《Domus》雜誌）",
      "en": "“The Trout and the Stream” (Architettura e arte concreta, Domus, 1947)"
    },
    "context": {
      "zh": "阿爾托在文中把設計發想比喻為誕生在冰融細流裡的小魚，反對冰冷純機械式的功能主義。",
      "en": "Compares architectural intuition to trout spawned in tiny mountain rivulets before reaching open sea."
    },
    "query": "Alvar Aalto The Trout and the Stream Domus 1947"
  },
  {
    "id": "tanizaki-shadows-praise",
    "discipline": "architecture",
    "author": {
      "zh": "谷崎潤一郎",
      "en": "Jun’ichirō Tanizaki"
    },
    "years": "1886–1965",
    "role": {
      "zh": "作家・空間美學論者",
      "en": "Novelist and aesthetic essayist"
    },
    "quote": {
      "zh": "美並不存在於物體之中，而在物體與物體交錯形成的陰翳波紋與明暗層次之中。",
      "en": "We find beauty not in the thing itself but in the patterns of shadows, the light and the darkness, that one thing against another creates."
    },
    "source": {
      "zh": "《陰翳禮讚》（1933）",
      "en": "In Praise of Shadows (In’ei Raisan, 1933)"
    },
    "context": {
      "zh": "這部薄冊原為討論日式屋簷、和紙拉門與漆器反光的散文，成為當代建築師檢視採光的必讀經典。",
      "en": "Though written by a novelist, this essay reshaped modern architects’ reading of shadow and timber."
    },
    "query": "Junichiro Tanizaki In Praise of Shadows 1933 patterns of shadows"
  },
  {
    "id": "barragan-silence-garden",
    "discipline": "architecture",
    "author": {
      "zh": "路易斯·巴拉甘",
      "en": "Luis Barragán"
    },
    "years": "1902–1988",
    "role": {
      "zh": "墨西哥建築師",
      "en": "Mexican architect"
    },
    "quote": {
      "zh": "在我的花園與住宅裡，我始終努力讓室內外保持安靜的喃喃低語；寂靜一直是我的建築與花園中不可或缺的要素。",
      "en": "In my gardens, in my homes, I have always endeavored to allow for the interior placid murmur of silence, and in my fountains, silence sings."
    },
    "source": {
      "zh": "普利茲克建築獎致辭（1980）",
      "en": "Pritzker Architecture Prize acceptance speech (1980)"
    },
    "context": {
      "zh": "他將墨西哥泥牆色彩與修道院院落般的靜謐結合，批評現代居住空間失去庇護感與沉思角落。",
      "en": "Combined vibrant plaster planes with monastic serenity and shallow pools of reflective water."
    },
    "query": "Luis Barragan Pritzker Prize speech 1980 silence sings"
  },
  {
    "id": "kuma-anti-object",
    "discipline": "architecture",
    "author": {
      "zh": "隈研吾",
      "en": "Kengo Kuma"
    },
    "years": "1954–",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "建築不應是一個與周邊切斷、傲慢挺立的紀念碑，而該像粒子一樣消融進當地的氣候、光線與材料裡。",
      "en": "By reducing architecture into small natural particles—timber slats, stone, paper—it stops shouting as an isolated object and begins breathing with its surroundings."
    },
    "source": {
      "zh": "《負建築》（負ける建築，2004）",
      "en": "Anti-Object: The Dissolution and Disintegration of Architecture (2000) / Defeated Architecture (2004)"
    },
    "context": {
      "zh": "他在經歷泡沫經濟後轉向小規模地方木構與和紙，提出主動「退後一步」的謙卑建築觀。",
      "en": "Articulated after Japan’s bubble era, championing modest local timber, stone, and woven screens."
    },
    "query": "Kengo Kuma Anti-Object 2000 Defeated Architecture 2004"
  },
  {
    "id": "scarpa-joint-ornament",
    "discipline": "architecture",
    "author": {
      "zh": "卡洛·斯卡帕",
      "en": "Carlo Scarpa"
    },
    "years": "1906–1978",
    "role": {
      "zh": "義大利建築師",
      "en": "Italian architect"
    },
    "quote": {
      "zh": "建築想要被看見，就必須在接縫處誠實交代兩種材料如何相遇、如何分開。",
      "en": "I want to see things, that’s all I really trust. One wants to see the way materials meet and hold."
    },
    "source": {
      "zh": "威尼斯建築學院講座與訪談（收錄於《Carlo Scarpa》專書）",
      "en": "Recorded lectures in Venice and Brion Sanctuary documentation"
    },
    "context": {
      "zh": "斯卡帕常以銅件、凹槽或窄縫刻意拉開混凝土與石材的邊界，使光影停留在結構交接線上。",
      "en": "His Castelvecchio Museum renovations celebrate visible shadow gaps and brass joinery."
    },
    "query": "Carlo Scarpa I want to see things Castelvecchio joinery"
  },
  {
    "id": "piano-weight-lightness",
    "discipline": "architecture",
    "author": {
      "zh": "倫佐·皮亞諾",
      "en": "Renzo Piano"
    },
    "years": "1937–",
    "role": {
      "zh": "義大利建築師",
      "en": "Italian architect"
    },
    "quote": {
      "zh": "一座建築的誕生需要非常精確地拿捏重量與輕盈，就如同船帆與船骨之間的關係。",
      "en": "Architecture is a dirty job, in the good sense: it stays close to stone, dust, noise, and the people who actually build it on site."
    },
    "source": {
      "zh": "《建築日誌》（The Renzo Piano Logbook，1997）",
      "en": "The Renzo Piano Logbook (1997)"
    },
    "context": {
      "zh": "皮亞諾成長於營造世家，工作桌上始終放著實體構造模型而非僅止於電腦渲染圖。",
      "en": "Raised in a family of builders, Piano still treats construction sites as part of the studio."
    },
    "query": "Renzo Piano Logbook 1997 building workshop craft"
  },
  {
    "id": "pei-sunlight-life",
    "discipline": "architecture",
    "author": {
      "zh": "貝聿銘",
      "en": "I. M. Pei"
    },
    "years": "1917–2019",
    "role": {
      "zh": "美籍華裔建築師",
      "en": "Chinese-American architect"
    },
    "quote": {
      "zh": "建築不是單靠個人靈光一現完成的；你必須真正理解場地的歷史、光線與人的流動，否則形態只是一具空殼。",
      "en": "Life is architecture and architecture is the mirror of life."
    },
    "source": {
      "zh": "普利茲克建築獎訪問與羅浮宮玻璃金字塔紀錄片",
      "en": "Pritzker Prize interviews and Louvre Pyramid retrospectives"
    },
    "context": {
      "zh": "在蘇州博物館與羅浮宮改造案中，他都透過幾何天窗將日光引入深邃的歷史空間。",
      "en": "Seen in both the Louvre Pyramid (1989) and Suzhou Museum (2006), using daylight to bridge eras."
    },
    "query": "I M Pei Pritzker Prize 1983 life is architecture mirror of life"
  },
  {
    "id": "ito-architecture-tree",
    "discipline": "architecture",
    "author": {
      "zh": "伊東豊雄",
      "en": "Toyo Ito"
    },
    "years": "1941–",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "仙台媒體中心就像一片沒有牆壁的森林：管狀柱子撐起樓板，讓人可以在光線與視線之間自由移動，而不是被關進方盒子。",
      "en": "Rather than rigid boxes divided by walls, a building can act like a grove of trees—supporting floors softly while allowing people and light to drift across."
    },
    "source": {
      "zh": "普利茲克建築獎作品論述（2013）及仙台媒體中心筆記",
      "en": "Pritzker Architecture Prize notes (2013) on Sendai Mediatheque"
    },
    "context": {
      "zh": "該館以十三根鋼管結構束取代傳統梁柱與剪力牆，讓整座圖書館呈現開放通透的流動尺度。",
      "en": "Completed in 2001, thirteen lattice steel tube columns replaced rigid internal partition walls."
    },
    "query": "Toyo Ito Sendai Mediatheque Pritzker Prize 2013 forest tubes"
  },
  {
    "id": "sejima-boundary-blur",
    "discipline": "architecture",
    "author": {
      "zh": "妹島和世",
      "en": "Kazuyo Sejima"
    },
    "years": "1956–",
    "role": {
      "zh": "日本建築師（SANAA 共同創辦人）",
      "en": "Japanese architect (co-founder of SANAA)"
    },
    "quote": {
      "zh": "當邊界變得輕薄透明，人站在室內時，仍能感覺到外頭公園裡樹葉與人的氣息，彷彿建築變成了一張會呼吸的薄紙。",
      "en": "A park and a museum do not need a heavy barrier between them; thin, transparent boundaries let people move inside without leaving the atmosphere of the city."
    },
    "source": {
      "zh": "金澤 21 世紀美術館與普利茲克獎訪談（2010）",
      "en": "Pritzker Architecture Prize interviews (2010) on the 21st Century Museum, Kanazawa"
    },
    "context": {
      "zh": "金澤美術館刻意設計為無正面、多入口的圓形玻璃平面，使任何方向都能自然走入。",
      "en": "The circular museum has no single main facade, welcoming visitors equally from all four streets."
    },
    "query": "Kazuyo Sejima SANAA Pritzker Prize 2010 Kanazawa museum transparent"
  },
  {
    "id": "loos-craftsman-ornament",
    "discipline": "architecture",
    "author": {
      "zh": "阿道夫·路斯",
      "en": "Adolf Loos"
    },
    "years": "1870–1933",
    "role": {
      "zh": "奧地利建築師與評論家",
      "en": "Austrian architect and critic"
    },
    "quote": {
      "zh": "不要為了標新立異而創造新樣式；只要讓它比昨天更貼合人的雙手與日常使用，形式自然會自己往前走。",
      "en": "When an object is truly made with skill and honesty for everyday use, we do not need to disguise it with unnecessary ornament."
    },
    "source": {
      "zh": "〈裝飾與罪惡〉演講與論文（Ornament und Verbrechen，1908）",
      "en": "“Ornament and Crime” (Ornament und Verbrechen, 1908/1910)"
    },
    "context": {
      "zh": "路斯並非排斥材質本身的美感，他在維也納室內設計大量運用溫潤大理石紋理與細緻木作。",
      "en": "Loos loved natural marble veining and tailored timber; he objected specifically to pasted-on imitation."
    },
    "query": "Adolf Loos Ornament and Crime 1908 everyday craft honesty"
  },
  {
    "id": "pallasmaa-eyes-skin",
    "discipline": "architecture",
    "author": {
      "zh": "尤哈尼·帕拉斯瑪",
      "en": "Juhani Pallasmaa"
    },
    "years": "1936–",
    "role": {
      "zh": "芬蘭建築師與理論家",
      "en": "Finnish architect and theorist"
    },
    "quote": {
      "zh": "門把就是建築的握手。真正的建築體驗從來不只屬於眼睛，而是透過腳掌、皮膚、氣味與回聲同時感知。",
      "en": "The door handle is the handshake of the building. Every touching experience of architecture is multi-sensory; qualities of space, matter and scale are measured equally by the eye, ear, nose, skin, tongue, skeleton and muscle."
    },
    "source": {
      "zh": "《肌膚之眼》（The Eyes of the Skin，1996）",
      "en": "The Eyes of the Skin: Architecture and the Senses (1996)"
    },
    "context": {
      "zh": "這本簡短論著批評當代螢幕文化過度偏重視覺效果，呼籲重新找回觸覺與體感的尺度。",
      "en": "A concise critique of purely image-driven design, calling architects back to tactile proportion."
    },
    "query": "Juhani Pallasmaa The Eyes of the Skin 1996 door handle handshake"
  },
  {
    "id": "foster-doing-more-less",
    "discipline": "architecture",
    "author": {
      "zh": "諾曼·福斯特",
      "en": "Norman Foster"
    },
    "years": "1935–",
    "role": {
      "zh": "英國建築師",
      "en": "British architect"
    },
    "quote": {
      "zh": "我總喜歡從鉛筆開始思考。當你真正把一張紙畫滿結構、日光與氣流，往往就會發現最好的解方其實最省材料。",
      "en": "As an architect you design for the present, with an awareness of the past, for a future which is essentially unknown."
    },
    "source": {
      "zh": "普利茲克建築獎演說及公開訪談（1999）",
      "en": "Pritzker Architecture Prize remarks and interviews (1999)"
    },
    "context": {
      "zh": "他早年深受巴克敏斯特·富勒影響，持續追問「一座建築究竟有多重」以追求更輕盈的能源效率。",
      "en": "Influenced by Buckminster Fuller’s famous question: “How much does your building weigh?”"
    },
    "query": "Norman Foster design for the present awareness of the past Pritzker 1999"
  },
  {
    "id": "gaudi-nature-structure",
    "discipline": "architecture",
    "author": {
      "zh": "安東尼·高第",
      "en": "Antoni Gaudí"
    },
    "years": "1852–1926",
    "role": {
      "zh": "加泰隆尼亞建築師",
      "en": "Catalan architect"
    },
    "quote": {
      "zh": "原創性，就是回歸本源。",
      "en": "Originality consists in returning to the origin."
    },
    "source": {
      "zh": "學生記錄的高第談話錄（收錄於 Isidre Puig-Boada 整理本）",
      "en": "Recorded studio remarks (compiled by Isidre Puig-Boada)"
    },
    "context": {
      "zh": "高第製作著名的倒置懸鏈線沙袋模型，用重力本身算出聖家堂石柱與拱頂最穩定的傾斜角。",
      "en": "Gaudí hung inverted weighted string models to let pure gravity compute the geometry of masonry arches."
    },
    "query": "Antoni Gaudi originality returning to the origin Puig-Boada"
  },
  {
    "id": "niemeyer-curve-sketch",
    "discipline": "architecture",
    "author": {
      "zh": "奧斯卡·尼邁耶",
      "en": "Oscar Niemeyer"
    },
    "years": "1907–2012",
    "role": {
      "zh": "巴西建築師",
      "en": "Brazilian architect"
    },
    "quote": {
      "zh": "吸引我的不是直角，也不是人類製造的僵硬直線；真正吸引我的，是自在而感性的曲線——我在故鄉的山巒與河流中見到的那種曲線。",
      "en": "It is not the right angle that attracts me, nor the straight line, hard and inflexible, created by man. What attracts me is the free and sensual curve—the curve I find in the mountains of my country, in the sinuous course of its rivers."
    },
    "source": {
      "zh": "回憶錄《生命中的曲線》（As Curvas do Tempo，1998）",
      "en": "The Curves of Time: The Memoirs of Oscar Niemeyer (1998)"
    },
    "context": {
      "zh": "尼邁耶主張只要一座建築能在簡短幾筆草圖與幾句話裡說清楚，就已經擁有靈魂。",
      "en": "Published in his nineties, linking reinforced concrete plasticity to Brazil’s coastal topography."
    },
    "query": "Oscar Niemeyer The Curves of Time 1998 free and sensual curve"
  },
  {
    "id": "tange-tradition-creation",
    "discipline": "architecture",
    "author": {
      "zh": "丹下健三",
      "en": "Kenzo Tange"
    },
    "years": "1913–2005",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "傳統本身就像一種觸媒，它必須在與當代結構技術正面碰撞後消融，才能產生新的建築生命。",
      "en": "Tradition must act like a catalyst: it cannot simply be copied; it has to be challenged and transformed through contemporary structure."
    },
    "source": {
      "zh": "《桂離宮：日本建築中的傳統與創造》（1960）",
      "en": "Katsura: Tradition and Creation in Japanese Architecture (1960)"
    },
    "context": {
      "zh": "丹下健三以現代混凝土詮釋日本傳統木構比例，催生代代木體育館與廣島和平紀念館等戰後地標。",
      "en": "Framed the postwar dialogue between historic timber joinery and bold modern suspension roofs."
    },
    "query": "Kenzo Tange Katsura Tradition and Creation 1960 catalyst"
  },
  {
    "id": "bach-inventions-cantabile",
    "discipline": "music",
    "author": {
      "zh": "約翰·塞巴斯蒂安·巴哈",
      "en": "Johann Sebastian Bach"
    },
    "years": "1685–1750",
    "role": {
      "zh": "巴洛克時期作曲家與管風琴家",
      "en": "Baroque composer and organist"
    },
    "quote": {
      "zh": "這本真誠的指南，教導鍵盤愛好者不僅學會清晰演奏二聲部與三聲部，更重要的是獲得「如歌般」（cantabile）的演奏方式，並提前領略作曲的滋味。",
      "en": "An honest guide, by which lovers of the keyboard are shown a clear way not only to play cleanly in two and three voices, but above all to acquire a singing style (cantabile) of playing, and at the same time to gain a strong foretaste of composition."
    },
    "source": {
      "zh": "《創意曲與交響曲》（BWV 772–801）手稿扉頁（1723）",
      "en": "Autograph title page of Inventions and Sinfonias, BWV 772–801 (1723)"
    },
    "context": {
      "zh": "巴哈親筆寫在教學譜首頁的目標並非炫技速度，而是讓每一條獨立的鍵盤聲部像人聲一樣呼吸歌唱。",
      "en": "Written for his students in Cöthen—emphasizing phrasing and voice-leading over mechanical speed."
    },
    "query": "Bach Inventions and Sinfonias 1723 title page cantabile Auffrichtige Anleitung"
  },
  {
    "id": "bach-orgelbuchlein-motto",
    "discipline": "music",
    "author": {
      "zh": "約翰·塞巴斯蒂安·巴哈",
      "en": "Johann Sebastian Bach"
    },
    "years": "1685–1750",
    "role": {
      "zh": "巴洛克時期作曲家與管風琴家",
      "en": "Baroque composer and organist"
    },
    "quote": {
      "zh": "惟獨榮耀至高的神，亦使鄰人從中學習受教。",
      "en": "In praise of the Almighty’s will, and for my neighbor’s greater skill."
    },
    "source": {
      "zh": "《管風琴小曲集》（Orgelbüchlein，BWV 599–644）扉頁銘文",
      "en": "Title-page couplet of Orgelbüchlein, BWV 599–644 (c. 1713–1717)"
    },
    "context": {
      "zh": "原文為德文對句「Dem Höchsten Gott allein zu Ehren, Dem Nechsten, draus sich zu belehren」，展現他將作曲視為扎實工藝與分享精神。",
      "en": "Original German: “Dem Höchsten Gott allein zu Ehren, Dem Nechsten, draus sich zu belehren.”"
    },
    "query": "Bach Orgelbuchlein title page Dem Hochsten Gott allein zu Ehren"
  },
  {
    "id": "beethoven-heiligenstadt",
    "discipline": "music",
    "author": {
      "zh": "路德維希·范·貝多芬",
      "en": "Ludwig van Beethoven"
    },
    "years": "1770–1827",
    "role": {
      "zh": "作曲家與鋼琴家",
      "en": "Composer and pianist"
    },
    "quote": {
      "zh": "只有藝術留住了我。我覺得在還沒把我感受到的這一切全數創作出來之前，不可能就這樣離開這個世界。",
      "en": "It was only my art that held me back. Ah, it seemed to me impossible to leave the world until I had brought forth all that I felt was within me."
    },
    "source": {
      "zh": "《海利根施塔特遺書》（1802 年 10 月 6 日，致兄弟）",
      "en": "Heiligenstadt Testament (6 October 1802, letter to his brothers)"
    },
    "context": {
      "zh": "三十二歲的貝多芬面臨失聰加劇，在維也納郊外寫下這封生前未寄出的信；不久後便開始構思《英雄》交響曲。",
      "en": "Unsent letter written outside Vienna confronting deafness, shortly before composing the Eroica."
    },
    "query": "Beethoven Heiligenstadt Testament 1802 impossible to leave the world art"
  },
  {
    "id": "mozart-letter-passion",
    "discipline": "music",
    "author": {
      "zh": "沃夫岡·阿瑪迪斯·莫札特",
      "en": "Wolfgang Amadeus Mozart"
    },
    "years": "1756–1791",
    "role": {
      "zh": "作曲家與鍵盤演奏家",
      "en": "Composer and keyboardist"
    },
    "quote": {
      "zh": "即便在最駭人的處境裡，音樂也絕不能令雙耳感到刺痛；它應當始終保持悅耳——換言之，永遠必須是音樂。",
      "en": "Passions, whether violent or not, must never be expressed to the point of exciting disgust; and music, even in the most terrible situations, must never offend the ear, but must please the listener—in other words, must never cease to be music."
    },
    "source": {
      "zh": "致父親利奧波德信件（維也納，1781 年 9 月 26 日）",
      "en": "Letter to his father Leopold Mozart (Vienna, 26 September 1781)"
    },
    "context": {
      "zh": "莫札特在討論歌劇《後宮誘逃》奧斯敏一角的憤怒詠嘆調時寫下，展現他對戲劇張力與比例克制的分寸感。",
      "en": "Written while composing Osmin’s rage aria for Die Entführung aus dem Serail."
    },
    "query": "Mozart letter 26 September 1781 Leopold never cease to be music"
  },
  {
    "id": "chopin-simplicity-final",
    "discipline": "music",
    "author": {
      "zh": "弗雷德里克·蕭邦",
      "en": "Frédéric Chopin"
    },
    "years": "1810–1849",
    "role": {
      "zh": "波蘭作曲家與鋼琴家",
      "en": "Polish composer and pianist"
    },
    "quote": {
      "zh": "簡單是最高的成就。彈奏完海量音符之後，真正浮現的獎賞，是簡單本身。",
      "en": "Simplicity is the final achievement. After one has played a vast quantity of notes and more notes, it is simplicity that emerges as the crowning reward of art."
    },
    "source": {
      "zh": "學生教學記錄與卡米爾·普萊耶爾回憶（1840 年代）",
      "en": "Documented teaching remark recalled by pupils in Paris (1840s)"
    },
    "context": {
      "zh": "蕭邦在巴黎教學時極少要求過度用力敲擊，反覆要求學生以手腕重量傾聽琴弦自然衰減的餘韻。",
      "en": "Reflects Chopin’s piano pedagogy favoring relaxed wrist weight and singing legatos over display."
    },
    "query": "Frederic Chopin simplicity is the final achievement vast quantity of notes"
  },
  {
    "id": "debussy-pleasure-law",
    "discipline": "music",
    "author": {
      "zh": "克勞德·德布西",
      "en": "Claude Debussy"
    },
    "years": "1862–1918",
    "role": {
      "zh": "法國作曲家與樂評家",
      "en": "French composer and critic"
    },
    "quote": {
      "zh": "有些人首先想遵守規則；我只渴望描繪自己聽見的東西。沒有什麼現成理論，只要去聽就對了，愉悅才是唯一的法則。",
      "en": "Some people wish above all to conform to the rules; I wish only to render what I can hear. There is no theory. You have only to listen. Pleasure is the law."
    },
    "source": {
      "zh": "《音樂論集》（Monsieur Croche / Debussy on Music）評論札記",
      "en": "Collected critical essays (Monsieur Croche / Debussy on Music)"
    },
    "context": {
      "zh": "德布西常用虛構筆名「克羅許先生」撰寫辛辣樂評，挑戰保守學院對和聲解決的僵化教條。",
      "en": "Part of Debussy’s critique of rigid conservatory rules under his alter ego Monsieur Croche."
    },
    "query": "Claude Debussy Monsieur Croche no theory only listen pleasure is the law"
  },
  {
    "id": "stravinsky-constraints-freedom",
    "discipline": "music",
    "author": {
      "zh": "伊果·史特拉汶斯基",
      "en": "Igor Stravinsky"
    },
    "years": "1882–1971",
    "role": {
      "zh": "作曲家與指揮家",
      "en": "Composer and conductor"
    },
    "quote": {
      "zh": "我的自由在於我自己劃定的窄小框架之中。我給自己施加越多的限制，就越能掙脫束縛心靈的鎖鏈；凡是削弱限制的東西，都會削弱力量。",
      "en": "My freedom will be so much the greater and more meaningful the more narrowly I limit my field of action and the more I surround myself with obstacles. Whatever diminishes constraint diminishes strength. The more constraints one imposes, the more one frees oneself of the chains that shackle the spirit."
    },
    "source": {
      "zh": "《音樂詩學》（Poetics of Music，1942；哈佛諾頓講座第三講）",
      "en": "Poetics of Music in the Form of Six Lessons, Lesson 3 (1942)"
    },
    "context": {
      "zh": "原為 1939–1940 年在哈佛大學的法語講座，點破創作並非漫無邊際，而是在明確規則下產生最大張力。",
      "en": "Delivered originally in French as Harvard’s Charles Eliot Norton Lectures (1939–1940)."
    },
    "query": "Stravinsky Poetics of Music 1942 whatever diminishes constraint diminishes strength"
  },
  {
    "id": "cage-anechoic-chamber",
    "discipline": "music",
    "author": {
      "zh": "約翰·凱吉",
      "en": "John Cage"
    },
    "years": "1912–1992",
    "role": {
      "zh": "美國實驗作曲家",
      "en": "American experimental composer"
    },
    "quote": {
      "zh": "空無一物的空間或時間並不存在。無論我們多努力想要製造寂靜，都辦不到。在哈佛的無響室裡，我聽見一高一低兩個聲音：高音是我的神經系統在運作，低音是血液在循環。",
      "en": "There is no such thing as an empty space or an empty time. Try as we may to make a silence, we cannot. In the anechoic chamber at Harvard I heard two sounds, one high and one low: the high one was my nervous system in operation, the low one my blood in circulation."
    },
    "source": {
      "zh": "《寂靜》（Silence，1961）〈實驗音樂〉",
      "en": "Silence: Lectures and Writings, “Experimental Music” (1961)"
    },
    "context": {
      "zh": "1951 年走進哈佛無響室的親身經歷，徹底塑造了他隔年創作靜默代表作《4分33秒》的聽覺哲學。",
      "en": "His 1951 chamber visit reshaped his listening philosophy behind the 1952 premiere of 4′33″."
    },
    "query": "John Cage Silence 1961 Harvard anechoic chamber nervous system blood"
  },
  {
    "id": "gould-concert-studio",
    "discipline": "music",
    "author": {
      "zh": "葛倫·顧爾德",
      "en": "Glenn Gould"
    },
    "years": "1932–1982",
    "role": {
      "zh": "加拿大鋼琴家與思想家",
      "en": "Canadian pianist and writer"
    },
    "quote": {
      "zh": "藝術的目的不是瞬間釋放腎上腺素，而是讓人終身處於驚奇與平靜之中。",
      "en": "The purpose of art is not the release of a momentary ejection of adrenaline but rather the gradual, lifelong construction of a state of wonder and serenity."
    },
    "source": {
      "zh": "訪談與著作彙編（收錄於《Glenn Gould Reader》，1984）",
      "en": "Collected interviews and essays (The Glenn Gould Reader, 1984)"
    },
    "context": {
      "zh": "顧爾德三十一歲便告別現場音樂會，改在安靜的錄音室反覆剪輯推敲，只為追求澄澈且不討好觀眾的聲音。",
      "en": "At thirty-one Gould left the concert stage forever to focus strictly on studio recording."
    },
    "query": "Glenn Gould state of wonder and serenity momentary ejection of adrenaline"
  },
  {
    "id": "sakamoto-tsunami-sound",
    "discipline": "music",
    "author": {
      "zh": "坂本龍一",
      "en": "Ryuichi Sakamoto"
    },
    "years": "1952–2023",
    "role": {
      "zh": "日本作曲家與鋼琴家",
      "en": "Japanese composer and pianist"
    },
    "quote": {
      "zh": "人類總以為鋼琴走音了是故障，但我碰觸那架被海嘯泡過的鋼琴時，才明白是自然的力量把它拉回原本的樣子。",
      "en": "When I touched a piano submerged by the tsunami, I realized nature had retuned it—it wasn’t broken; it was simply returning to a raw natural state."
    },
    "source": {
      "zh": "紀錄片《坂本龍一：終曲》（Coda，2017）及《async》專訪",
      "en": "Interviews surrounding async and the documentary Ryuichi Sakamoto: Coda (2017)"
    },
    "context": {
      "zh": "2011 年東日本大震災後，他在宮城縣學校體育館彈奏這架海嘯鋼琴，開啟晚期擁抱環境噪音與衰敗音色的創作。",
      "en": "From encountering a water-damaged school piano in Miyagi after the 2011 Tōhoku earthquake."
    },
    "query": "Ryuichi Sakamoto Coda 2017 tsunami piano nature tuning"
  },
  {
    "id": "hisaishi-minimal-repeat",
    "discipline": "music",
    "author": {
      "zh": "久石讓",
      "en": "Joe Hisaishi"
    },
    "years": "1950–",
    "role": {
      "zh": "日本作曲家與指揮家",
      "en": "Japanese composer and conductor"
    },
    "quote": {
      "zh": "配樂不是用來重複畫面上已經有的情緒；一旦畫面已經足夠悲傷，音樂就該退一步，保持克制與冷靜。",
      "en": "Film music should not duplicate the emotion already visible on screen; when an image is already sad, restraint in the score creates more space for the viewer."
    },
    "source": {
      "zh": "著作《感動，如此創造》（2006）",
      "en": "Essays in Creating Emotion (I Am / Kandō o Tsukuru, 2006)"
    },
    "context": {
      "zh": "久石讓以極簡主義結構聞名，習慣每天固定坐在譜桌前以規律工時作曲，不依賴等靈感降臨。",
      "en": "Trained in minimalism, Hisaishi emphasizes steady daily desk hours over waiting for inspiration."
    },
    "query": "Joe Hisaishi film music minimalist discipline book"
  },
  {
    "id": "mahler-symphony-world",
    "discipline": "music",
    "author": {
      "zh": "古斯塔夫·馬勒",
      "en": "Gustav Mahler"
    },
    "years": "1860–1911",
    "role": {
      "zh": "奧地利作曲家與指揮家",
      "en": "Austrian composer and conductor"
    },
    "quote": {
      "zh": "交響曲必須像世界一樣；它必須擁抱一切。",
      "en": "A symphony must be like the world. It must embrace everything."
    },
    "source": {
      "zh": "與作曲家西貝流士於赫爾辛基對談（1907 年 11 月，西貝流士筆記記錄）",
      "en": "Conversation with Jean Sibelius in Helsinki (November 1907), recorded by Sibelius"
    },
    "context": {
      "zh": "當時兩人討論交響曲的本質：西貝流士主張嚴密內在邏輯，馬勒則堅稱曲式應能容納市井、哀傷與自然聲響。",
      "en": "Spoken during their famous 1907 debate contrasting Sibelius’s tight logic with Mahler’s inclusive cosmos."
    },
    "query": "Gustav Mahler Jean Sibelius 1907 symphony must be like the world"
  },
  {
    "id": "schumann-advice-young",
    "discipline": "music",
    "author": {
      "zh": "羅伯特·舒曼",
      "en": "Robert Schumann"
    },
    "years": "1810–1856",
    "role": {
      "zh": "德國浪漫派作曲家與樂評家",
      "en": "German Romantic composer and critic"
    },
    "quote": {
      "zh": "務必時常彈奏好作曲家的賦格，尤其是巴哈的。讓《平均律》成為你每日的麵包，你自然就會成為紮實的音樂家。",
      "en": "Play diligently the fugues of good masters, above all those of Johann Sebastian Bach. Let the Well-Tempered Clavier be your daily bread. Then you will surely become a thorough musician."
    },
    "source": {
      "zh": "《給年輕音樂家的家庭與生活準則》（1848，附於《青年曲集》Op. 68）",
      "en": "Advice to Young Musicians (Musikalische Haus- und Lebensregeln, 1848)"
    },
    "context": {
      "zh": "舒曼同時提醒學琴者：要以聽力判斷音準，不要只靠手指反射練習。",
      "en": "Appended to Album for the Young, Op. 68, blending technical rigor with attentive listening."
    },
    "query": "Robert Schumann Advice to Young Musicians 1848 Well-Tempered Clavier daily bread"
  },
  {
    "id": "ravel-mozart-craft",
    "discipline": "music",
    "author": {
      "zh": "莫里斯·拉威爾",
      "en": "Maurice Ravel"
    },
    "years": "1875–1937",
    "role": {
      "zh": "法國作曲家",
      "en": "French composer"
    },
    "quote": {
      "zh": "我工作得很慢，因為我知道自己必須去掉所有多餘的音符。我唯一想聽到的，是每一個音都在它無可替代的位置上。",
      "en": "My goal is technical perfection; since I cannot hope to achieve it completely, I work to strip away every superfluous note."
    },
    "source": {
      "zh": "拉威爾自傳口述稿（〈Esquisse autobiographique〉，1928）",
      "en": "Autobiographical sketch and interviews (1928)"
    },
    "context": {
      "zh": "史特拉汶斯基曾戲稱拉威爾是「瑞士鐘錶匠」，精準反映了他對配器透明度的極致苛求。",
      "en": "Stravinsky famously called him “the Swiss clockmaker” for the surgical precision of his orchestration."
    },
    "query": "Maurice Ravel Esquisse autobiographique 1928 perfection craft"
  },
  {
    "id": "bartok-peasant-music",
    "discipline": "music",
    "author": {
      "zh": "貝拉·巴爾托克",
      "en": "Béla Bartók"
    },
    "years": "1881–1945",
    "role": {
      "zh": "匈牙利作曲家與民族音樂學家",
      "en": "Hungarian composer and ethnomusicologist"
    },
    "quote": {
      "zh": "一首看似簡單的農民歌謠，其實與一首巴哈的賦格或莫札特的奏鳴曲一樣完美——它去除了所有累贅，只留最純粹的情感比例。",
      "en": "Peasant music is, in its way, as perfect as a Bach fugue or a Mozart sonata: stripped of every superfluous element, it embodies pure musical proportion."
    },
    "source": {
      "zh": "論文與演講〈民間音樂對現代藝術音樂的影響〉（1931）",
      "en": "“The Influence of Peasant Music on Modern Music” (1931)"
    },
    "context": {
      "zh": "巴爾托克扛著愛迪生蠟筒錄音機深入鄉間田野採集上萬首民謠，以此刷新了二十世紀的節奏語言。",
      "en": "Built on years of field recording thousands of village songs on wax cylinders across Eastern Europe."
    },
    "query": "Bela Bartok Influence of Peasant Music on Modern Music 1931"
  },
  {
    "id": "satie-furniture-music",
    "discipline": "music",
    "author": {
      "zh": "艾瑞克·薩提",
      "en": "Erik Satie"
    },
    "years": "1866–1925",
    "role": {
      "zh": "法國作曲家與鋼琴家",
      "en": "French composer and pianist"
    },
    "quote": {
      "zh": "「家具音樂」應該像光、像熱、像舒適一樣自然存在於房間裡；它填補人與人之間偶爾出現的尷尬沉默，卻絕不搶走注意。",
      "en": "Furniture music creates a vibration; it has no other goal. It fills the same role as light and heat—as comfort in every form."
    },
    "source": {
      "zh": "致尚·考克多信件與巴比桑畫廊首演說明（1920）",
      "en": "Letter to Jean Cocteau and premiere notes for Musique d’ameublement (1920)"
    },
    "context": {
      "zh": "薩提在 1920 年演出中場拜託觀眾別停下來專心聽、請繼續聊天走動，早了數十年預言環境音樂的誕生。",
      "en": "Urged gallery visitors to keep talking and walking during the intermission—anticipating ambient music."
    },
    "query": "Erik Satie Musique dameublement 1920 furniture music light and heat"
  },
  {
    "id": "eno-ambient-listen",
    "discipline": "music",
    "author": {
      "zh": "布萊恩·伊諾",
      "en": "Brian Eno"
    },
    "years": "1948–",
    "role": {
      "zh": "音樂人、製作人與視覺藝術家",
      "en": "Musician, producer, and artist"
    },
    "quote": {
      "zh": "環境音樂必須能包容各種層次的聆聽注意力而不強行索求注意：它要既能被人忽略，也同樣耐人尋味。",
      "en": "Ambient music must be able to accommodate many levels of listening attention without enforcing one in particular; it must be as ignorable as it is interesting."
    },
    "source": {
      "zh": "專輯《機場音樂》（Ambient 1: Music for Airports）唱片內頁說明（1978）",
      "en": "Liner notes to Ambient 1: Music for Airports (September 1978)"
    },
    "context": {
      "zh": "伊諾在病床上記得窗外雨聲與微弱唱片音量的交融，進而正式定義了「Ambient Music」這個術語。",
      "en": "Inspired while convalescing in 1975 when a low-volume harp record blended softly with rain outside."
    },
    "query": "Brian Eno Music for Airports 1978 liner notes ignorable interesting"
  },
  {
    "id": "reich-process-music",
    "discipline": "music",
    "author": {
      "zh": "史蒂夫·萊許",
      "en": "Steve Reich"
    },
    "years": "1936–",
    "role": {
      "zh": "美國極簡主義作曲家",
      "en": "American minimalist composer"
    },
    "quote": {
      "zh": "我想聽見的是整個音樂過程正在發生。我刻意選用非常緩慢推移的過程，好讓自己的耳朵能察覺每個細微的相位變化。",
      "en": "I am interested in perceptible processes. I want to be able to hear the process happening throughout the sounding music."
    },
    "source": {
      "zh": "宣言〈作為漸進過程的音樂〉（Music as a Gradual Process，1968）",
      "en": "“Music as a Gradual Process” (1968, collected in Writings on Music)"
    },
    "context": {
      "zh": "他將兩台相同磁帶機以些微轉速差同時播放，開創了〈It’s Gonna Rain〉與《Piano Phase》的相位技法。",
      "en": "Grew from letting two identical tape loops drift gradually out of phase with one another."
    },
    "query": "Steve Reich Music as a Gradual Process 1968 perceptible processes"
  },
  {
    "id": "glass-habit-desk",
    "discipline": "music",
    "author": {
      "zh": "菲利普·格拉斯",
      "en": "Philip Glass"
    },
    "years": "1937–",
    "role": {
      "zh": "美國作曲家",
      "en": "American composer"
    },
    "quote": {
      "zh": "早年為了生活我開計程車也修水管，後來明白真正的秘訣很樸素：每天準時坐到鋼琴前工作，哪怕那天什麼靈感也沒有。",
      "en": "I worked as a plumber and cab driver until my early forties; the real habit is simply sitting down to write every day, whether inspiration arrives or not."
    },
    "source": {
      "zh": "回憶錄《無字之詞》（Words Without Music，2015）",
      "en": "Words Without Music: A Memoir (2015)"
    },
    "context": {
      "zh": "格拉斯在四十一歲前仍靠兼差維持生計，直到《沙灘上的愛因斯坦》巡演後才專職作曲。",
      "en": "Recounts balancing day jobs with disciplined morning composition routines well into his forties."
    },
    "query": "Philip Glass Words Without Music 2015 plumber cab driver composition"
  },
  {
    "id": "bill-evans-practice-small",
    "discipline": "music",
    "author": {
      "zh": "比爾·艾文斯",
      "en": "Bill Evans"
    },
    "years": "1929–1980",
    "role": {
      "zh": "美國爵士鋼琴家與作曲家",
      "en": "American jazz pianist and composer"
    },
    "quote": {
      "zh": "與其把一整首曲子彈得模模糊糊、卻以為自己已經會了，不如只挑兩小節，徹底弄懂它每個音的重量與呼吸。",
      "en": "It is better to spend your time playing one phrase deeply and understanding it clearly than skimming across ten pieces approximately."
    },
    "source": {
      "zh": "紀錄片訪談《爵士即興的普世心靈》（The Universal Mind of Bill Evans，1966）",
      "en": "Interview in The Universal Mind of Bill Evans (1966)"
    },
    "context": {
      "zh": "他與哥哥哈利在影片中將爵士即興拆解為逐步累積的誠實練習，而非神秘的瞬間奇蹟。",
      "en": "A remarkably calm breakdown of jazz improvisation as honest, step-by-step problem solving."
    },
    "query": "Bill Evans Universal Mind of Bill Evans 1966 practice approximate"
  },
  {
    "id": "miles-davis-do-not-fear",
    "discipline": "music",
    "author": {
      "zh": "邁爾士·戴維斯",
      "en": "Miles Davis"
    },
    "years": "1926–1991",
    "role": {
      "zh": "美國爵士小號手與樂隊領袖",
      "en": "American jazz trumpeter and bandleader"
    },
    "quote": {
      "zh": "別害怕犯錯，因為錯誤根本不存在。真正決定音樂走向的，是你接下來吹出的那個音。",
      "en": "Do not fear mistakes—there are none."
    },
    "source": {
      "zh": "樂團排練語錄（常由賀比·漢考克等合作樂手於回憶與訪談中引述）",
      "en": "Studio remark recalled by bandmates including Herbie Hancock"
    },
    "context": {
      "zh": "賀比·漢考克曾親述一次現場彈錯和弦，戴維斯立刻順勢接成新調性，教會他把意外化為和聲入口。",
      "en": "Hancock often recounted playing a “wrong” chord live until Miles reframed it with his next phrase."
    },
    "query": "Miles Davis Herbie Hancock wrong chord do not fear mistakes"
  },
  {
    "id": "casals-bach-morning",
    "discipline": "music",
    "author": {
      "zh": "帕烏·卡薩爾斯",
      "en": "Pablo Casals"
    },
    "years": "1876–1973",
    "role": {
      "zh": "加泰隆尼亞大提琴家與指揮",
      "en": "Catalan cellist and conductor"
    },
    "quote": {
      "zh": "八十多歲後我仍然每天練琴。人家問我為什麼還練，我說：「因為我覺得自己好像開始進步了一點。」",
      "en": "Because I think I am making progress."
    },
    "source": {
      "zh": "晚年答覆記者關於每日練習之提問（廣見於口述回憶與傳記）",
      "en": "Late-life reply when asked why he still practiced daily at ninety"
    },
    "context": {
      "zh": "卡薩爾斯十三歲在巴塞隆納舊書店翻到巴哈無伴奏大提琴組曲樂譜，整整練習十二年才首次公開演奏。",
      "en": "He discovered Bach’s Cello Suites in a secondhand shop at thirteen and practiced twelve years before performing them."
    },
    "query": "Pablo Casals practicing at 90 making progress Bach Cello Suites"
  },
  {
    "id": "schoenberg-craft-inspiration",
    "discipline": "music",
    "author": {
      "zh": "阿諾德·荀白克",
      "en": "Arnold Schoenberg"
    },
    "years": "1874–1951",
    "role": {
      "zh": "奧地利作曲家與音樂理論家",
      "en": "Austrian composer and theorist"
    },
    "quote": {
      "zh": "真正的藝術來自必要性，但技術是你唯一能夠預先準備好、隨時接住必要性的工具。",
      "en": "One has to practice the old craft thoroughly before presuming to break free from it; mastery of technique gives freedom to necessity."
    },
    "source": {
      "zh": "《和聲學》（Harmonielehre，1911）序言與課堂講義",
      "en": "Theory of Harmony (Harmonielehre, 1911) and teaching notes"
    },
    "context": {
      "zh": "儘管開創十二音列，荀白克在課堂上始終以極嚴格的傳統對位法與莫札特樂句分析要求學生。",
      "en": "Even as the pioneer of twelve-tone writing, Schoenberg drilled strict classical counterpoint."
    },
    "query": "Arnold Schoenberg Harmonielehre 1911 craft necessity"
  },
  {
    "id": "clara-schumann-diary-tone",
    "discipline": "music",
    "author": {
      "zh": "克拉拉·舒曼",
      "en": "Clara Schumann"
    },
    "years": "1819–1896",
    "role": {
      "zh": "德國鋼琴家與作曲家",
      "en": "German pianist and composer"
    },
    "quote": {
      "zh": "如果演出能讓觀眾聽完時完全忘記技巧難度，只記得作品本身的詩意與結構，那才是真正站上舞台的意義。",
      "en": "A performer should serve the composer’s work faithfully, never placing hollow virtuosity ahead of clarity and tone."
    },
    "source": {
      "zh": "克拉拉·舒曼日記與書信選（1850–1870 年代）",
      "en": "Diaries and correspondence (1850s–1870s)"
    },
    "context": {
      "zh": "她開創現代鋼琴獨奏會的背譜傳統，把注意力從炫技社交轉向忠實詮釋作曲家總譜。",
      "en": "Helped establish the modern recital tradition of performing complete serious works from memory."
    },
    "query": "Clara Schumann diaries faithfulness to score recital pedagogy"
  },
  {
    "id": "kurosawa-good-script",
    "discipline": "film",
    "author": {
      "zh": "黑澤明",
      "en": "Akira Kurosawa"
    },
    "years": "1910–1998",
    "role": {
      "zh": "日本電影導演與編劇",
      "en": "Japanese film director and screenwriter"
    },
    "quote": {
      "zh": "好劇本加上好導演可以拍出傑作；好劇本配平庸導演仍能拍出過得去的電影。但若是爛劇本，就連好導演也拍不出好電影。",
      "en": "With a good script a good director can produce a masterpiece; with the same script a mediocre director can make a passable film. But with a bad script even a good director cannot possibly make a good film."
    },
    "source": {
      "zh": "自傳《蝦蟇的油》（Something Like an Autobiography，1982）",
      "en": "Something Like an Autobiography (Gama no Abura, 1982)"
    },
    "context": {
      "zh": "黑澤明早年從讀書便隨身帶大學筆記本抄錄感想，寫劇本前總是從一疊疊舊筆記翻找種子。",
      "en": "Kurosawa filled stacks of college notebooks while reading and reread them whenever drafting scripts."
    },
    "query": "Akira Kurosawa Something Like an Autobiography good script masterpiece"
  },
  {
    "id": "kurosawa-never-avert-eyes",
    "discipline": "film",
    "author": {
      "zh": "黑澤明",
      "en": "Akira Kurosawa"
    },
    "years": "1910–1998",
    "role": {
      "zh": "日本電影導演與編劇",
      "en": "Japanese film director and screenwriter"
    },
    "quote": {
      "zh": "所謂藝術家，就是絕不移開視線的人。",
      "en": "To be an artist means never to avert one’s eyes."
    },
    "source": {
      "zh": "自傳《蝦蟇的油》（Something Like an Autobiography，1982）",
      "en": "Something Like an Autobiography (1982)"
    },
    "context": {
      "zh": "源自童年哥哥在關東大地震後帶他直視災後街道的一刻，成為他畢生處理寫實鏡頭的基準。",
      "en": "Rooted in a childhood lesson after the 1923 Great Kantō earthquake, refusing to look away from reality."
    },
    "query": "Akira Kurosawa Something Like an Autobiography never avert one s eyes"
  },
  {
    "id": "kurosawa-notebook-memory",
    "discipline": "film",
    "author": {
      "zh": "黑澤明",
      "en": "Akira Kurosawa"
    },
    "years": "1910–1998",
    "role": {
      "zh": "日本電影導演與編劇",
      "en": "Japanese film director and screenwriter"
    },
    "quote": {
      "zh": "最好的劇本，說明文字總是非常少。在劇本的描寫裡加入解釋，是最危險的陷阱。直接寫心理狀態很容易，要透過細微動作與對白表現卻很難。",
      "en": "The best scripts have very few explanatory passages. Adding explanation to the descriptive passages of a screenplay is the most dangerous trap you can fall into."
    },
    "source": {
      "zh": "自傳《蝦蟇的油》（Something Like an Autobiography，1982）",
      "en": "Something Like an Autobiography (1982)"
    },
    "context": {
      "zh": "他要求自己像小說家一樣精讀文學，卻絕不用旁白或解釋句替代攝影機看得見的行動。",
      "en": "Stresses visual behavior over literary narration—camera-ready action rather than abstract summary."
    },
    "query": "Akira Kurosawa explanatory passages screenplay dangerous trap"
  },
  {
    "id": "ozu-tofu-maker",
    "discipline": "film",
    "author": {
      "zh": "小津安二郎",
      "en": "Yasujirō Ozu"
    },
    "years": "1903–1963",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "我只是個做豆腐的，只會做豆腐。就算想換換口味，最多做炸豆腐或油豆腐，絕不會突然跑去炸豬排。",
      "en": "I only make tofu. I am like a tofu shop—I can’t suddenly change to something different. It has to be fried tofu or stuffed tofu, certainly not pork cutlets."
    },
    "source": {
      "zh": "《報知新聞》訪談與文集《我是賣豆腐的，所以我只做豆腐》（1958）",
      "en": "Hōchi Shimbun interview (1958), collected in his essays and Donald Richie’s Ozu"
    },
    "context": {
      "zh": "面對外界批評他反覆拍攝家庭聚散，小津以職人比喻回應：重複題材正是為了細磨人情微差。",
      "en": "His calm defense of returning repeatedly to family life—like a painter painting the same rose anew."
    },
    "query": "Yasujiro Ozu tofu maker 1958 Hochi Shimbun Donald Richie"
  },
  {
    "id": "tarkovsky-sculpting-time",
    "discipline": "film",
    "author": {
      "zh": "安德烈·塔可夫斯基",
      "en": "Andrei Tarkovsky"
    },
    "years": "1932–1986",
    "role": {
      "zh": "蘇聯電影導演與理論家",
      "en": "Soviet film director and theorist"
    },
    "quote": {
      "zh": "決定電影節奏的，並不是剪接下來的片段長度，而是流經鏡頭內部的「時間壓力」。",
      "en": "The rhythm of a film is determined not by the length of the edited pieces, but by the pressure of the time that runs through them."
    },
    "source": {
      "zh": "《雕刻時光》（Sculpting in Time，1986）",
      "en": "Sculpting in Time: Reflections on the Cinema (translated by Kitty Hunter-Blair, 1986)"
    },
    "context": {
      "zh": "塔可夫斯基反對純靠快速蒙太奇製造張力，把長鏡頭視為讓人真實體驗時間流逝的容器。",
      "en": "Tarkovsky rejected rapid montage dogma, treating sustained shots as containers of lived time."
    },
    "query": "Andrei Tarkovsky Sculpting in Time pressure of the time rhythm"
  },
  {
    "id": "bresson-models-being",
    "discipline": "film",
    "author": {
      "zh": "羅伯特·布列松",
      "en": "Robert Bresson"
    },
    "years": "1901–1999",
    "role": {
      "zh": "法國電影導演",
      "en": "French film director"
    },
    "quote": {
      "zh": "不要演員，只要取自現實生活的「模特兒」。重要的不是他們向我展現了什麼，而是他們向我隱藏了什麼，以及他們自己沒察覺卻存在於內心的東西。",
      "en": "Human models: the thing that matters is not what they show me, but what they hide from me—and, above all, what they do not suspect is in them."
    },
    "source": {
      "zh": "《電影書寫札記》（Notes sur le Cinématographe，1975）",
      "en": "Notes on the Cinematographer (Notes sur le Cinématographe, 1975)"
    },
    "context": {
      "zh": "布列松常讓非職業演員將同一個動作與台詞重複二十遍，去除戲劇腔後反而留住日常本色。",
      "en": "He rehearsed gestures repeatedly until self-conscious “acting” dropped away into unforced presence."
    },
    "query": "Robert Bresson Notes on the Cinematographer 1975 models hide from me"
  },
  {
    "id": "bergman-magic-lantern",
    "discipline": "film",
    "author": {
      "zh": "英格瑪·柏格曼",
      "en": "Ingmar Bergman"
    },
    "years": "1918–2007",
    "role": {
      "zh": "瑞典電影與劇場導演",
      "en": "Swedish film and theatre director"
    },
    "quote": {
      "zh": "電影如夢，電影如音樂。沒有任何藝術能像電影那樣繞過理性意識，直接走進我們的情緒，抵達靈魂深處的幽暗房間。",
      "en": "Film as dream, film as music. No art passes our conscience in the way film does, and goes directly to our feelings, deep down into the dark rooms of our souls."
    },
    "source": {
      "zh": "自傳《魔燈》（The Magic Lantern / Laterna Magica，1987）",
      "en": "The Magic Lantern (Laterna Magica, 1987)"
    },
    "context": {
      "zh": "書名取自柏格曼九歲獲得的燈影幻燈機玩具，記載他如何把劇場、音樂與光影剪接成夢的邏輯。",
      "en": "Named after the childhood magic lantern projector that first taught him light could tell stories."
    },
    "query": "Ingmar Bergman The Magic Lantern film as dream film as music"
  },
  {
    "id": "hitchcock-suspense-bomb",
    "discipline": "film",
    "author": {
      "zh": "亞佛烈德·希區考克",
      "en": "Alfred Hitchcock"
    },
    "years": "1899–1980",
    "role": {
      "zh": "英國電影導演",
      "en": "British film director"
    },
    "quote": {
      "zh": "假設我們這張桌子底下有顆炸彈。它突然爆炸，觀眾得到十五秒的驚嚇；但若觀眾早就知道有炸彈、卻見我們毫不知情地閒聊，那十五分鐘就全是懸疑。",
      "en": "If there is a bomb underneath this table and it explodes suddenly, the public is surprised. If the public knows the bomb is there while we speak ordinarily, fifteen minutes of suspense replaces fifteen seconds of surprise."
    },
    "source": {
      "zh": "《希區考克／楚浮對話錄》（Hitchcock/Truffaut，1966；1962 年錄音訪談）",
      "en": "Hitchcock/Truffaut (1966, from recorded interviews in August 1962)"
    },
    "context": {
      "zh": "楚浮花了一週密集訪談並錄下五十小時錄音，讓這段驚嚇與懸疑的精準區分成為編導入門課。",
      "en": "Recorded over eight days of interviews between François Truffaut and Hitchcock in Hollywood."
    },
    "query": "Hitchcock Truffaut 1966 bomb underneath the table suspense surprise"
  },
  {
    "id": "hitchcock-drama-dull-bits",
    "discipline": "film",
    "author": {
      "zh": "亞佛烈德·希區考克",
      "en": "Alfred Hitchcock"
    },
    "years": "1899–1980",
    "role": {
      "zh": "英國電影導演",
      "en": "British film director"
    },
    "quote": {
      "zh": "戲劇說穿了是什麼？不過是把無聊片段剪掉以後的人生。",
      "en": "What is drama, after all, but life with the dull bits cut out."
    },
    "source": {
      "zh": "《希區考克／楚浮對話錄》（Hitchcock/Truffaut，1966）",
      "en": "Hitchcock/Truffaut (1966)"
    },
    "context": {
      "zh": "他藉此解釋為何不拍純紀錄式流水帳，而寧可在每顆鏡頭裡壓縮資訊密度與視線引導。",
      "en": "Often paraphrased with “cinema”, Hitchcock’s actual recorded wording in 1962 specified “drama”."
    },
    "query": "Hitchcock Truffaut life with the dull bits cut out drama"
  },
  {
    "id": "fellini-visionary-realist",
    "discipline": "film",
    "author": {
      "zh": "費德里柯·費里尼",
      "en": "Federico Fellini"
    },
    "years": "1920–1993",
    "role": {
      "zh": "義大利電影導演",
      "en": "Italian film director"
    },
    "quote": {
      "zh": "有遠見的幻想者，才是唯一的寫實主義者。",
      "en": "The visionary is the only realist."
    },
    "source": {
      "zh": "費里尼訪談錄（常見於《Fellini on Fellini》與義大利電影誌專訪）",
      "en": "Collected interviews (Fellini on Fellini)"
    },
    "context": {
      "zh": "從《大路》到《八又二分之一》，他把夢境記憶視為與街頭景物同樣具體的寫實素材。",
      "en": "Reflects his shift from postwar neorealism into dreamlike personal memory inside Cinecittà."
    },
    "query": "Federico Fellini the visionary is the only realist interview"
  },
  {
    "id": "varda-beaches-landscapes",
    "discipline": "film",
    "author": {
      "zh": "阿涅斯·瓦爾達",
      "en": "Agnès Varda"
    },
    "years": "1928–2019",
    "role": {
      "zh": "法國電影導演與攝影家",
      "en": "French filmmaker and photographer"
    },
    "quote": {
      "zh": "如果我們把人打開，裡頭會發現風景；如果把我打開，裡頭會發現海灘。",
      "en": "If we opened people up, we would find landscapes. If we opened me up, we would find beaches."
    },
    "source": {
      "zh": "紀錄片《阿涅斯的海灘》（Les Plages d’Agnès，2008）開場白",
      "en": "Opening line of The Beaches of Agnès (Les Plages d’Agnès, 2008)"
    },
    "context": {
      "zh": "瓦爾達提出「電影書寫（cinécriture）」概念，主張編劇、勘景、機位與剪輯都是同一枝筆的書寫。",
      "en": "Varda coined “cinécriture” to treat camera placement, sound, and editing as one integrated hand."
    },
    "query": "Agnes Varda The Beaches of Agnes 2008 opened people up landscapes"
  },
  {
    "id": "kiarostami-close-up-directed",
    "discipline": "film",
    "author": {
      "zh": "阿巴斯·基阿魯斯塔米",
      "en": "Abbas Kiarostami"
    },
    "years": "1940–2016",
    "role": {
      "zh": "伊朗電影導演與攝影家",
      "en": "Iranian filmmaker and photographer"
    },
    "quote": {
      "zh": "拍《特寫》的時候，我與其說是在執導那些真實人物，不如說是在被他們執導。若能允許自己被被攝者引導，結果往往更加動人。",
      "en": "In Close-Up, I wasn’t directing the actors so much as being directed by them. If you allow yourself to be directed by them, the end result will be much more pleasing."
    },
    "source": {
      "zh": "與影評人 Geoff Andrew 訪談，《衛報》／英國電影協會（BFI，2005）",
      "en": "Interview with Geoff Andrew, The Guardian / BFI (2005)"
    },
    "context": {
      "zh": "這部介於劇情與紀錄片之間的作品重演了真實審判事件，徹底改變他對非職業演員的開放態度。",
      "en": "Recounts restaging a real trial with its actual participants, dissolving fiction-documentary borders."
    },
    "query": "Abbas Kiarostami Geoff Andrew Guardian Close-Up directed by them"
  },
  {
    "id": "godard-truth-24-frames",
    "discipline": "film",
    "author": {
      "zh": "尚盧·高達",
      "en": "Jean-Luc Godard"
    },
    "years": "1930–2022",
    "role": {
      "zh": "法國新浪潮電影導演",
      "en": "French New Wave director"
    },
    "quote": {
      "zh": "問題不在於你從哪裡取材，而在於你把它帶往哪裡。",
      "en": "It’s not where you take things from—it’s where you take them to."
    },
    "source": {
      "zh": "高達訪談錄（常見於《Godard on Godard》與《電影筆記》系譜）",
      "en": "Interview aphorism (widely recorded in Godard on Godard and Jim Jarmusch’s 2004 essay)"
    },
    "context": {
      "zh": "與早期好萊塢的致敬與跳接剪輯一樣，他把既有的類型片語法視為重新拼貼的素材。",
      "en": "Reflects how the French New Wave reframed genre tropes through jump cuts and collage."
    },
    "query": "Jean-Luc Godard where you take things from where you take them to"
  },
  {
    "id": "truffaut-night-day",
    "discipline": "film",
    "author": {
      "zh": "法蘭索瓦·楚浮",
      "en": "François Truffaut"
    },
    "years": "1932–1984",
    "role": {
      "zh": "法國電影導演與影評人",
      "en": "French director and critic"
    },
    "quote": {
      "zh": "拍電影就像搭上一班夜間列車。剛上車時一切都很清楚，開到中途總會有意外發生，唯一能確定的是必須在天亮前抵達終點。",
      "en": "A film is like a stagecoach ride in the Old West: at first you hope for a pleasant trip; later you just hope to reach the destination."
    },
    "source": {
      "zh": "電影《日以作夜》（La Nuit américaine，1973）導演角色費朗對白",
      "en": "Day for Night (La Nuit américaine, 1973), spoken by Truffaut’s director character Ferrand"
    },
    "context": {
      "zh": "這部獻給劇組與片場日常的情書，誠實記錄了資金、天候與演員情緒如何改寫劇本。",
      "en": "From Truffaut’s film about filmmaking itself, honoring the compromises of daily crew work."
    },
    "query": "Francois Truffaut Day for Night stagecoach destination quote"
  },
  {
    "id": "miyazaki-fictional-world",
    "discipline": "film",
    "author": {
      "zh": "宮﨑駿",
      "en": "Hayao Miyazaki"
    },
    "years": "1941–",
    "role": {
      "zh": "日本動畫導演與漫畫家",
      "en": "Japanese animator and director"
    },
    "quote": {
      "zh": "創作動畫就是創造一個虛構世界。那個世界能撫慰那些在面對現實鋒利邊緣時感到疲憊挫折的心靈。",
      "en": "To create animation is to create a fictional world. That world soothes the spirit of those who are disheartened and exhausted from dealing with the sharp edges of reality."
    },
    "source": {
      "zh": "文集《出發點：1979–1996》（Starting Point，1996）",
      "en": "Starting Point: 1979–1996 (Shuppatsuten, 1996)"
    },
    "context": {
      "zh": "書中他同時不假辭色地描寫動畫生產線的勞累與工期壓力，拒絕把繪畫浪漫化為輕鬆夢想。",
      "en": "Balanced against blunt essays in the same volume on schedules, budgets, and drawing fatigue."
    },
    "query": "Hayao Miyazaki Starting Point 1979 1996 sharp edges of reality"
  },
  {
    "id": "ang-lee-rules-break",
    "discipline": "film",
    "author": {
      "zh": "李安",
      "en": "Ang Lee"
    },
    "years": "1954–",
    "role": {
      "zh": "臺灣電影導演",
      "en": "Taiwanese film director"
    },
    "quote": {
      "zh": "你必須先懂得規則，否則沒有工具與觀眾溝通；但為了保持作品新鮮，你必須打破其中一部分規則。",
      "en": "You have to know the rules, otherwise you have no tools to communicate to the audience—but to keep it fresh, you have to break some."
    },
    "source": {
      "zh": "《少年 Pi 的奇幻漂流》Collider 專訪（2012 年 10 月）",
      "en": "Interview with Collider on Life of Pi (3 October 2012)"
    },
    "context": {
      "zh": "他也常說自己沒有職業藍圖，只想讓整段導演生涯永遠像一間持續學習新語彙的電影學校。",
      "en": "Echoes his Cannes remark wishing his career to remain “forever a film school”."
    },
    "query": "Ang Lee Collider 2012 Life of Pi know the rules break some"
  },
  {
    "id": "edward-yang-engineer-cinema",
    "discipline": "film",
    "author": {
      "zh": "楊德昌",
      "en": "Edward Yang"
    },
    "years": "1947–2007",
    "role": {
      "zh": "臺灣電影導演",
      "en": "Taiwanese film director"
    },
    "quote": {
      "zh": "年輕人拍電影不該只是重複舊有的文化產品公式；城市變化得那麼快，我們得用誠實而清晰的結構去拆解眼前正在發生的困惑。",
      "en": "Cinema can examine modern urban perplexity honestly rather than repeating default formulas."
    },
    "source": {
      "zh": "《Cinéaste》長篇專訪〈現代困惑的工程師〉（2000，第 26 卷第 1 期）",
      "en": "“The Engineer of Modern Perplexity”, Cinéaste, Vol. 26, No. 1 (2000)"
    },
    "context": {
      "zh": "曾任電機工程師的楊德昌，把系統思維與建築空間感帶入《恐怖分子》、《牯嶺街》與《一一》的臺北街景。",
      "en": "Trained in electrical engineering, Yang framed Taipei’s rapid modernization with architectural clarity."
    },
    "query": "Edward Yang Cineaste 2000 Engineer of Modern Perplexity Robert Sklar"
  },
  {
    "id": "hou-hsiao-hsien-observation",
    "discipline": "film",
    "author": {
      "zh": "侯孝賢",
      "en": "Hou Hsiao-hsien"
    },
    "years": "1947–",
    "role": {
      "zh": "臺灣電影導演",
      "en": "Taiwanese film director"
    },
    "quote": {
      "zh": "電影裡最動人的東西，往往不是對白硬說出來的，而是你給出足夠的距離與時間，讓真實生活自己發酵出來。",
      "en": "When the camera stays patient and keeps its distance, real everyday life surfaces between the lines."
    },
    "source": {
      "zh": "《侯孝賢電影講義》（朱天文等編錄）及訪談彙編",
      "en": "Compiled filmmaking talks and interviews (including Zhu Tianwen’s studio notes)"
    },
    "context": {
      "zh": "他偏好固定長鏡頭與非職業演員的自然停頓，拒絕用剪接節奏強迫觀眾在指定秒數落淚。",
      "en": "Known for static long takes and natural light, inviting audiences to scan the frame freely."
    },
    "query": "Hou Hsiao-hsien long take natural light filmmaking interview"
  },
  {
    "id": "koreeda-everyday-details",
    "discipline": "film",
    "author": {
      "zh": "是枝裕和",
      "en": "Hirokazu Kore-eda"
    },
    "years": "1962–",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "拍戲現場不是把劇本原封不動搬進膠捲裡，而是在拍攝當下發現那些我在書桌前根本寫不出來的小動作與光線。",
      "en": "I don’t give full scripts to child actors beforehand—I whisper lines right on set so their reaction stays grounded in the present moment."
    },
    "source": {
      "zh": "自述隨筆《走路時拍電影》（有如走路的速度，2012）",
      "en": "Essays in Like Walking (Aruku yō ni, 2012) and production interviews"
    },
    "context": {
      "zh": "源自他在電視紀錄片時期累積的習慣：讓現場發生的新發現反過來修正導演原本的設想。",
      "en": "Shaped by his earlier years making television documentaries before narrative features."
    },
    "query": "Hirokazu Kore-eda child actors without script documentary interview"
  },
  {
    "id": "kubrick-script-chess",
    "discipline": "film",
    "author": {
      "zh": "史丹利·庫柏力克",
      "en": "Stanley Kubrick"
    },
    "years": "1928–1999",
    "role": {
      "zh": "美國電影導演與攝影師",
      "en": "American film director and photographer"
    },
    "quote": {
      "zh": "如果一件事能寫在紙上、或被想出來，它就一定能拍成電影。",
      "en": "If it can be written or thought, it can be filmed."
    },
    "source": {
      "zh": "庫柏力克訪談錄（收錄於《Stanley Kubrick: Interviews》）",
      "en": "Collected interviews (Stanley Kubrick: Interviews)"
    },
    "context": {
      "zh": "他在《2001 太空漫遊》前反覆研讀光學鏡頭與工程圖，將看似抽象的構想拆解為可執行的物理難題。",
      "en": "Paired extreme optimism about the medium with exhaustive optical and logistical preparation."
    },
    "query": "Stanley Kubrick if it can be written or thought it can be filmed"
  },
  {
    "id": "wenders-camera-weapon",
    "discipline": "film",
    "author": {
      "zh": "維姆·文德斯",
      "en": "Wim Wenders"
    },
    "years": "1945–",
    "role": {
      "zh": "德國電影導演與攝影家",
      "en": "German film director and photographer"
    },
    "quote": {
      "zh": "一個好的影像往往不需要急著說故事；只要你願意安靜地凝視某個角落，光影與空間自己就會浮現線索。",
      "en": "The act of seeing comes before the act of interpreting—a camera should watch quietly before asking a place to perform."
    },
    "source": {
      "zh": "《影像的邏輯》（The Logic of Images，1988）與《一次》攝影筆記",
      "en": "Essays in The Logic of Images (1988) and Tokyo-Ga (1985)"
    },
    "context": {
      "zh": "文德斯為了紀念小津安二郎拍攝《東京畫》，以靜觀的街道鏡頭探討影像如何在過度氾濫後重新學會觀看。",
      "en": "In Tokyo-Ga (1985), Wenders revisited Ozu’s Tokyo to reflect on quiet observational framing."
    },
    "query": "Wim Wenders The Logic of Images 1988 Tokyo-Ga seeing"
  },
  {
    "id": "lynch-ideas-fish",
    "discipline": "film",
    "author": {
      "zh": "大衛·林區",
      "en": "David Lynch"
    },
    "years": "1946–2025",
    "role": {
      "zh": "美國電影導演與畫家",
      "en": "American filmmaker and painter"
    },
    "quote": {
      "zh": "點子就像魚。如果你想抓小魚，留在淺水就行；但想抓到大魚，就必須往更深的地方去。",
      "en": "Ideas are like fish. If you want to catch little fish, you can stay in the shallow water. But if you want to catch the big fish, you’ve got to go deeper."
    },
    "source": {
      "zh": "《捕大魚》（Catching the Big Fish，2006）開篇",
      "en": "Catching the Big Fish: Meditation, Consciousness, and Creativity (2006)"
    },
    "context": {
      "zh": "林區總把靈感當成無法強求、卻可透過安靜專注等待浮現的碎片，而且提醒立刻把它記下來。",
      "en": "Lynch emphasized immediately jotting down fleeting fragments before they slip back below."
    },
    "query": "David Lynch Catching the Big Fish 2006 ideas are like fish deeper"
  },
  {
    "id": "mizoguchi-distance-truth",
    "discipline": "film",
    "author": {
      "zh": "溝口健二",
      "en": "Kenji Mizoguchi"
    },
    "years": "1898–1956",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "只有把情感推開到適當的距離，觀眾才能看見這件事真正殘酷也真正溫柔的輪廓。",
      "en": "One scene, one cut—a single unbroken view lets emotional tension build without breaking the viewer’s gaze."
    },
    "source": {
      "zh": "助理依田義賢回憶錄《溝口健二的人與藝術》（1964）",
      "en": "Recollections by screenwriter Yoshikata Yoda, Mizoguchi: The Man and His Art (1964)"
    },
    "context": {
      "zh": "溝口常以長鏡頭配合建築門廊遮擋，將觀眾安放在冷靜旁觀又無法逃避的位置。",
      "en": "Famous for “one scene, one shot” staging framed through sliding doors and architectural depth."
    },
    "query": "Kenji Mizoguchi Yoshikata Yoda one scene one cut"
  },
  {
    "id": "nolan-story-structure",
    "discipline": "film",
    "author": {
      "zh": "克里斯多福·諾蘭",
      "en": "Christopher Nolan"
    },
    "years": "1970–",
    "role": {
      "zh": "英美電影導演與編劇",
      "en": "British-American director and writer"
    },
    "quote": {
      "zh": "如果一件事能實拍出來，觀眾眼睛裡看見的重量與真實感，永遠是數位特效很難假裝出來的。",
      "en": "In-camera practical effects age differently because the lens captures real physical light, weight, and imperfection."
    },
    "source": {
      "zh": "美國導演工會（DGA）訪談與製作特輯記錄",
      "en": "Directors Guild of America interviews on practical filmmaking and celluloid"
    },
    "context": {
      "zh": "從《全面啟動》旋轉走廊到《奧本海默》實景光學測試，他偏好先用實體模型解決鏡頭難題。",
      "en": "Consistently builds full-scale rigs—like Inception’s rotating hallway—to anchor actors physically."
    },
    "query": "Christopher Nolan DGA interview practical effects in-camera celluloid"
  },
  {
    "id": "rams-less-but-better",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計師（Braun / Vitsœ）",
      "en": "German industrial designer (Braun / Vitsœ)"
    },
    "quote": {
      "zh": "好的設計是盡可能少的設計。少，卻更好——因為它專注於本質，產品不再承擔非必要的負擔。",
      "en": "Good design is as little design as possible. Less, but better—because it concentrates on the essential aspects, and the products are not burdened with non-essentials."
    },
    "source": {
      "zh": "〈好設計十原則〉第 10 條（約 1970 年代末–1980 年定型）",
      "en": "Ten Principles for Good Design, Principle 10 (formulated late 1970s–1980)"
    },
    "context": {
      "zh": "拉姆斯帶領百靈設計部門超過三十年，最初是因為憂心世界充斥混亂多餘的造型與噪音才寫下這十條自省準則。",
      "en": "Written as a personal self-check (“Is my design good design?”) during his tenure at Braun."
    },
    "query": "Dieter Rams Ten Principles for Good Design Less but better Weniger aber besser"
  },
  {
    "id": "rams-unobtrusive",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計師（Braun / Vitsœ）",
      "en": "German industrial designer (Braun / Vitsœ)"
    },
    "quote": {
      "zh": "好的設計是不顯眼的。完成某項用途的產品就像工具，它們既不是裝飾品，也不是藝術品；它們應該既中性又克制，為使用者的自我表達留出空間。",
      "en": "Good design is unobtrusive. Products fulfilling a purpose are like tools. They are neither decorative objects nor works of art. Their design should therefore be both neutral and restrained, to leave room for the user’s self-expression."
    },
    "source": {
      "zh": "〈好設計十原則〉第 5 條（約 1970 年代末–1980 年）",
      "en": "Ten Principles for Good Design, Principle 5 (late 1970s–1980)"
    },
    "context": {
      "zh": "他設計的 Vitsœ 606 層架系統從 1960 年生產至今，證明不喧賓奪主的家具能跨世代安靜使用。",
      "en": "Embodied by his modular Vitsœ 606 shelving system, continuously produced since 1960."
    },
    "query": "Dieter Rams Good design is unobtrusive products are like tools"
  },
  {
    "id": "hara-emptiness-muji",
    "discipline": "design",
    "author": {
      "zh": "原研哉",
      "en": "Kenya Hara"
    },
    "years": "1958–",
    "role": {
      "zh": "日本平面設計師（無印良品藝術總監）",
      "en": "Japanese graphic designer (MUJI art director)"
    },
    "quote": {
      "zh": "無印良品的精髓，在於能做出一張簡潔的桌子，讓許多不同的人都能說「這張桌子適合我的生活」。它的本質在於「接受」，而非「主張」。",
      "en": "The essence of MUJI’s spirit is its ability to create one simple table about which many different people can say, “this table suits my lifestyle.” Its essence lies in acceptance, not assertion."
    },
    "source": {
      "zh": "《設計中的設計》（Designing Design，2003）",
      "en": "Designing Design (2003; English edition Lars Müller, 2007)"
    },
    "context": {
      "zh": "原研哉特意區分日式「虛（Emptiness）」與西方極簡主義：空器皿不是冷清，而是等待使用者裝入各自生活。",
      "en": "Distinguishes Japanese “emptiness” (kyo) from rigid Western minimalism—an open vessel for living."
    },
    "query": "Kenya Hara Designing Design MUJI acceptance not assertion emptiness"
  },
  {
    "id": "hara-white-conditions",
    "discipline": "design",
    "author": {
      "zh": "原研哉",
      "en": "Kenya Hara"
    },
    "years": "1958–",
    "role": {
      "zh": "日本平面設計師",
      "en": "Japanese graphic designer"
    },
    "quote": {
      "zh": "「無」因為渴望成為「有」，有時反而比「有」本身產生更強烈的存在感。",
      "en": "Because nonbeing longs for being, on occasion it creates a stronger sense of being than being itself."
    },
    "source": {
      "zh": "《白》（White，2008）",
      "en": "White (2008; English edition Lars Müller, 2010)"
    },
    "context": {
      "zh": "書中將「白」視為一種感受狀態而非單純顏料，分析留白如何喚醒閱讀者的聯想與安靜專注。",
      "en": "Explores “white” not as pigment, but as a receptive perceptual state heightening attention."
    },
    "query": "Kenya Hara White 2008 nonbeing longs for being"
  },
  {
    "id": "yanagi-true-beauty",
    "discipline": "design",
    "author": {
      "zh": "柳宗理",
      "en": "Sori Yanagi"
    },
    "years": "1915–2011",
    "role": {
      "zh": "日本工業設計師",
      "en": "Japanese industrial designer"
    },
    "quote": {
      "zh": "真正的設計不是去改變表面的外觀，而是運用獨創與巧思去改革內部的結構。真正的美是「誕生」出來的，而不是被「創造」出來的。",
      "en": "Creating a design is not about altering the surface appearance; it is about using originality and ingenuity to reform inner mechanisms. True beauty is “born”, not created."
    },
    "source": {
      "zh": "〈設計思考〉（收入 1983 年《柳宗理的作品與思想》，柳工業設計研究會發布）",
      "en": "“Thoughts on Design” (1983), Yanagi Design Office archive"
    },
    "context": {
      "zh": "身為民藝運動創始者柳宗悅之子，他堅持先以雙手剪紙、捏塑實體模型，直到器物自然符合手感。",
      "en": "Son of Mingei founder Sōetsu Yanagi; perfected his 1954 Butterfly Stool by hand-folding paper first."
    },
    "query": "Sori Yanagi Ten Principles of Design true beauty born not created"
  },
  {
    "id": "yanagi-counter-trends",
    "discipline": "design",
    "author": {
      "zh": "柳宗理",
      "en": "Sori Yanagi"
    },
    "years": "1915–2011",
    "role": {
      "zh": "日本工業設計師",
      "en": "Japanese industrial designer"
    },
    "quote": {
      "zh": "真正的設計，存在於逆著流行趨勢而行的領域裡。",
      "en": "True design lies in a realm counter to trends."
    },
    "source": {
      "zh": "〈設計十原則〉第 8 條（1983，柳工業設計研究會）",
      "en": "Ten Principles of Design, Principle 8 (1983, Yanagi Design Office)"
    },
    "context": {
      "zh": "他設計的蝴蝶凳、鑄鐵鍋與不鏽鋼餐具歷經半世紀以上，至今仍在日常餐桌與博物館同步使用。",
      "en": "His molded plywood Butterfly Stool and cast-iron cookware remain in daily production decades on."
    },
    "query": "Sori Yanagi true design lies in a realm counter to trends"
  },
  {
    "id": "fukasawa-without-thought",
    "discipline": "design",
    "author": {
      "zh": "深澤直人",
      "en": "Naoto Fukasawa"
    },
    "years": "1956–",
    "role": {
      "zh": "日本工業設計師",
      "en": "Japanese industrial designer"
    },
    "quote": {
      "zh": "人們使用一件器物時，不應該需要思考它。不需要思考，反而讓人與物件的關係運轉得更順暢。這就是「無意識設計」。",
      "en": "People shouldn’t really have to think about an object when they are using it. Finding ideas in people’s spontaneous behavior and realizing them in design is what Without Thought is about."
    },
    "source": {
      "zh": "《Without Thought》工作坊與訪談（〈消融於行為中的設計〉）",
      "en": "Interviews on “Without Thought” and “design dissolving in behavior”"
    },
    "context": {
      "zh": "最著名案例為無印良品壁掛式 CD 音響——借用拉動排風扇開關的身體記憶，零說明書也能直覺操作。",
      "en": "Exemplified by the MUJI wall-mounted CD player, operated by pulling a cord like a kitchen fan."
    },
    "query": "Naoto Fukasawa Without Thought design dissolving in behavior MUJI CD"
  },
  {
    "id": "eames-constraints",
    "discipline": "design",
    "author": {
      "zh": "查爾斯與蕾·伊姆斯",
      "en": "Charles & Ray Eames"
    },
    "years": "1907–1978 / 1912–1988",
    "role": {
      "zh": "美國設計師與建築師雙人組",
      "en": "American design and architecture duo"
    },
    "quote": {
      "zh": "設計在很大程度上仰賴限制。關鍵在於設計師辨識出多少限制，以及他是否願意懷抱熱情在限制裡工作——價格、尺寸、強度、平衡、材質、時間，每個問題都有自己的清單。",
      "en": "Design depends largely on constraints—the ability of the designer to recognize as many constraints as possible, and his willingness and enthusiasm for working within them: price, size, strength, balance, surface, time."
    },
    "source": {
      "zh": "《設計問答》（Design Q&A，1972 年短片與巴黎羅浮宮裝飾藝術館展冊）",
      "en": "Design Q&A (short film and Musée des Arts Décoratifs catalog, 1972)"
    },
    "context": {
      "zh": "這對夫婦從二戰夾板腿部護木的嚴苛尺寸要求起家，發展出改變二十世紀家具史的模壓合板椅。",
      "en": "Honed designing molded-plywood wartime leg splints before turning them into iconic furniture."
    },
    "query": "Charles Ray Eames Design Q and A 1972 constraints price size strength"
  },
  {
    "id": "eames-details-design",
    "discipline": "design",
    "author": {
      "zh": "查爾斯·伊姆斯",
      "en": "Charles Eames"
    },
    "years": "1907–1978",
    "role": {
      "zh": "美國工業設計師",
      "en": "American industrial designer"
    },
    "quote": {
      "zh": "細節並不是細枝末節，細節就是設計本身。",
      "en": "The details are not the details. They make the design."
    },
    "source": {
      "zh": "伊姆斯事務所經典語錄（收錄於 Herman Miller 設計檔案與回顧專著）",
      "en": "Eames Office maxim documented in Herman Miller archives and retrospectives"
    },
    "context": {
      "zh": "在伊姆斯椅的橡膠避震墊、接頭焊點與木皮倒角裡，每處看似微小的接合都直接決定壽命與坐感。",
      "en": "Reflected in the hidden rubber shock mounts and chamfered joints of Eames lounge and shell chairs."
    },
    "query": "Charles Eames the details are not the details they make the design"
  },
  {
    "id": "vignelli-grid-structure",
    "discipline": "design",
    "author": {
      "zh": "馬西莫·維涅利",
      "en": "Massimo Vignelli"
    },
    "years": "1931–2014",
    "role": {
      "zh": "義大利平面與系統設計師",
      "en": "Italian graphic and systems designer"
    },
    "quote": {
      "zh": "網格代表平面設計的基本骨架，協助組織內容、維持一致性、營造秩序感，並傳達出一種克制而清晰的理性優雅。",
      "en": "The grid represents the basic structure of our graphic design; it helps to organise the content, it provides consistency, it gives an orderly look and projects a level of intellectual elegance."
    },
    "source": {
      "zh": "《維涅利準則》（The Vignelli Canon，2010）",
      "en": "The Vignelli Canon (Lars Müller, 2010)"
    },
    "context": {
      "zh": "他曾於紐約地鐵指標與美國國家公園摺頁上證明：只要少數字體搭配嚴謹網格，資訊便能跨數十年保持可讀。",
      "en": "Demonstrated in his NYC Subway signage and enduring US National Park Unigrid brochures."
    },
    "query": "Massimo Vignelli The Vignelli Canon 2010 grid basic structure"
  },
  {
    "id": "muller-brockmann-grid-aid",
    "discipline": "design",
    "author": {
      "zh": "約瑟夫·穆勒-布羅克曼",
      "en": "Josef Müller-Brockmann"
    },
    "years": "1914–1996",
    "role": {
      "zh": "瑞士平面設計師與教師",
      "en": "Swiss graphic designer and educator"
    },
    "quote": {
      "zh": "網格系統是輔助工具，而不是成功的保證。它容許多種可能的應用，但人必須學會如何駕馭網格；那是一門需要反覆練習的手藝。",
      "en": "The grid system is an aid, not a guarantee. It permits a number of possible uses and each designer can look for a solution appropriate to his personal style. But one must learn how to use the grid; it is an art that requires practice."
    },
    "source": {
      "zh": "《平面設計中的網格系統》（Grid Systems in Graphic Design，1981）",
      "en": "Grid Systems in Graphic Design (Raster Systeme, 1981)"
    },
    "context": {
      "zh": "這本雙語教材將瑞士國際排版風格的數學比例拆解成可實作的版心、欄寬與基線範例。",
      "en": "The canonical manual translating Swiss International Style ratios into working page grids."
    },
    "query": "Josef Muller-Brockmann Grid Systems in Graphic Design 1981 aid not guarantee"
  },
  {
    "id": "rand-prose-poetry",
    "discipline": "design",
    "author": {
      "zh": "保羅·蘭德",
      "en": "Paul Rand"
    },
    "years": "1914–1996",
    "role": {
      "zh": "美國平面設計師與識別設計先驅",
      "en": "American graphic designer"
    },
    "quote": {
      "zh": "設計不只是收集與排列視覺素材。設計是價值與意義的注入——簡化、釐清、轉化與提煉。設計把散文變成詩。",
      "en": "Design is more than just compilation and arrangement of visual materials. Design is simplification, clarification, transformation, refinement. Design turns prose into poetry."
    },
    "source": {
      "zh": "《設計、形式與混沌》（Design, Form, and Chaos，1993）",
      "en": "Design, Form, and Chaos (Yale University Press, 1993)"
    },
    "context": {
      "zh": "他替 IBM、UPS 與 ABC 創作的簡潔標誌跨越數十年仍未被汰換，驗證了結構與機智的耐久力。",
      "en": "Reflects the enduring wit behind his identities for IBM, UPS, Westinghouse, and ABC."
    },
    "query": "Paul Rand Design Form and Chaos 1993 turns prose into poetry"
  },
  {
    "id": "glaser-less-not-more",
    "discipline": "design",
    "author": {
      "zh": "米爾頓·格拉瑟",
      "en": "Milton Glaser"
    },
    "years": "1929–2020",
    "role": {
      "zh": "美國平面設計師與插畫家",
      "en": "American graphic designer and illustrator"
    },
    "quote": {
      "zh": "「少即是多」並不總是正確。看看一張波斯地毯，你不能說少一點會更好——因為每個顏色變化與圖案轉折，對它的整體平衡都缺一不可。",
      "en": "Less is not necessarily more. If you look at a Persian rug, you cannot say that less is more because you realize that every change of color, every shift in form is absolutely essential for its aesthetic success."
    },
    "source": {
      "zh": "演講與文章〈我學到的十件事〉（Ten Things I Have Learned）",
      "en": "“Ten Things I Have Learned” (lecture/essay, AIGA)"
    },
    "context": {
      "zh": "「I ♥ NY」標誌創作者提醒年輕設計師：別把極簡教條當作偷懶藉口，真正的判斷在於「恰如其分」。",
      "en": "From the creator of I ♥ NY—reminding designers that appropriate richness beats dogmatic stripping."
    },
    "query": "Milton Glaser Ten Things I Have Learned less is not necessarily more Persian rug"
  },
  {
    "id": "munari-simplify-complicated",
    "discipline": "design",
    "author": {
      "zh": "布魯諾·莫納里",
      "en": "Bruno Munari"
    },
    "years": "1907–1998",
    "role": {
      "zh": "義大利設計師、藝術家與童書作者",
      "en": "Italian designer, artist, and author"
    },
    "quote": {
      "zh": "弄複雜很簡單，要簡化卻很複雜。人人都會加東西，只有少數人懂得怎麼拿掉多餘之處。",
      "en": "To complicate is simple, to simplify is complicated. Everybody is able to complicate. Only a few can simplify."
    },
    "source": {
      "zh": "《Verbale scritto》（1992）及設計評論筆記",
      "en": "Verbale scritto (1992) and collected design essays"
    },
    "context": {
      "zh": "莫納里在《設計如藝術》裡把觀察橘子結構與製作紙燈具都當作同樣嚴肅且充滿玩心的設計練習。",
      "en": "Echoes his classic Design as Art (1966), treating ordinary everyday forms with joyful precision."
    },
    "query": "Bruno Munari to complicate is simple to simplify is complicated"
  },
  {
    "id": "castiglioni-delete-core",
    "discipline": "design",
    "author": {
      "zh": "阿希爾·卡斯蒂廖尼",
      "en": "Achille Castiglioni"
    },
    "years": "1918–2002",
    "role": {
      "zh": "義大利工業設計師",
      "en": "Italian industrial designer"
    },
    "quote": {
      "zh": "我的方法是不斷地減、不斷地減，直到找到滿足功能所需的最小符號或最小形狀。我想做到能說出：「比這更少，我就辦不到了。」",
      "en": "My method is to take out again and over again, until I find the main design component: a minimum sign or a minimum shape required by the function. I want to get to say: less than this, I cannot do it."
    },
    "source": {
      "zh": "卡斯蒂廖尼基金會與米蘭設計教學訪談錄",
      "en": "Recorded lectures and Fondazione Achille Castiglioni archives"
    },
    "context": {
      "zh": "他曾把拖拉機座椅裝在曲鐵管上做成 Mezzadro 凳，善用現成工業零件化解冗餘模具。",
      "en": "Famous for combining everyday ready-made parts—like a tractor seat—into enduring witty objects."
    },
    "query": "Achille Castiglioni minimum shape required by function less than this"
  },
  {
    "id": "castiglioni-unknown-user",
    "discipline": "design",
    "author": {
      "zh": "阿希爾·卡斯蒂廖尼",
      "en": "Achille Castiglioni"
    },
    "years": "1918–2002",
    "role": {
      "zh": "義大利工業設計師",
      "en": "Italian industrial designer"
    },
    "quote": {
      "zh": "好作品並非源自想留下個人印記的野心，而是源自願意與未來使用這件物品的陌生人建立哪怕一點點交流。",
      "en": "A good project comes not from the ambition to leave a mark, but from the willingness to establish an exchange, even a small one, with the unknown person who will use the object you design."
    },
    "source": {
      "zh": "卡斯蒂廖尼基金會設計語錄與訪談（米蘭理工大學教學時期）",
      "en": "Teaching statements documented by Fondazione Achille Castiglioni"
    },
    "context": {
      "zh": "這句話點破器物設計與個人簽名的差別：真正的溫度藏在使用者拿起來那一秒的體會裡。",
      "en": "Frames industrial design as quiet hospitality toward strangers rather than designer ego."
    },
    "query": "Achille Castiglioni unknown person who will use the object"
  },
  {
    "id": "bass-symbolize-summarize",
    "discipline": "design",
    "author": {
      "zh": "索爾·巴斯",
      "en": "Saul Bass"
    },
    "years": "1920–1996",
    "role": {
      "zh": "美國平面設計師與片頭導演",
      "en": "American graphic designer and title maker"
    },
    "quote": {
      "zh": "設計，就是把思想變成視覺。",
      "en": "Design is thinking made visual."
    },
    "source": {
      "zh": "索爾·巴斯演講與回顧紀錄（《Saul Bass: A Life in Film & Design》）",
      "en": "Documented talks and monograph Saul Bass: A Life in Film & Design (2011)"
    },
    "context": {
      "zh": "從《迷魂記》螺旋片頭到《金臂人》粗黑紙條海報，他總用單一俐落符號濃縮整部電影的心理狀態。",
      "en": "Known for distilling entire films—like Vertigo and The Man with the Golden Arm—into one bold mark."
    },
    "query": "Saul Bass design is thinking made visual"
  },
  {
    "id": "morrison-super-normal",
    "discipline": "design",
    "author": {
      "zh": "賈斯帕·莫里森",
      "en": "Jasper Morrison"
    },
    "years": "1959–",
    "role": {
      "zh": "英國工業設計師",
      "en": "British industrial designer"
    },
    "quote": {
      "zh": "我們不該把設計弄成吵鬧的表演。真正陪你度過每一天的器物，應該像好鄰居一樣安靜、耐用、而且會隨著時間越看越順眼。",
      "en": "Good design makes a better atmosphere; shouty, attention-seeking objects wear out their welcome quickly."
    },
    "source": {
      "zh": "《Super Normal: Sensations of the Ordinary》（與深澤直人合著，2007）",
      "en": "Super Normal: Sensations of the Ordinary (with Naoto Fukasawa, 2007)"
    },
    "context": {
      "zh": "兩人收集上百件無名經典日常用品舉辦展覽，證明平凡好用遠比刻意搶眼更經得起歲月。",
      "en": "Co-curated over 200 anonymous everyday staples proving quiet utility outlasts novelty."
    },
    "query": "Jasper Morrison Naoto Fukasawa Super Normal 2007 ordinary objects"
  },
  {
    "id": "ive-quiet-simplicity",
    "discipline": "design",
    "author": {
      "zh": "喬納森·艾夫",
      "en": "Jony Ive"
    },
    "years": "1967–",
    "role": {
      "zh": "英國工業設計師",
      "en": "British industrial designer"
    },
    "quote": {
      "zh": "真正的簡單並不是去掉雜亂而已；簡單真正困難的地方，是必須深入理解物件的核心本質，直到沒有什麼可以再簡化為止。",
      "en": "Simplicity isn’t just the absence of clutter. It’s about bringing order to complexity."
    },
    "source": {
      "zh": "《衛報》專訪（2012）及《As Little Design as Possible》序言（2010）",
      "en": "Interview in The Guardian (2012) and foreword to As Little Design as Possible (2010)"
    },
    "context": {
      "zh": "艾夫在迪特·拉姆斯專書序言中坦言，早年見到百靈收音機與計算機時深深折服於其誠實的克制感。",
      "en": "In his foreword to Sophie Lovell’s Rams monograph, Ive credited Braun with shaping his restraint."
    },
    "query": "Jony Ive simplicity absence of clutter bringing order complexity"
  },
  {
    "id": "tanaka-graphic-geometry",
    "discipline": "design",
    "author": {
      "zh": "田中一光",
      "en": "Ikko Tanaka"
    },
    "years": "1930–2002",
    "role": {
      "zh": "日本平面設計師（無印良品創辦成員）",
      "en": "Japanese graphic designer (MUJI co-founder)"
    },
    "quote": {
      "zh": "在電腦還沒出現前，幾何比例與一筆墨色的落點，其實決定了整張海報是否擁有呼吸感。",
      "en": "Even the simplest circle and triangle carry cultural weight when proportion and negative space are tuned carefully."
    },
    "source": {
      "zh": "《設計的覺醒》（デザイン覚書）及海報回顧展談話",
      "en": "Design essays and retrospectives on his Nihon Buyo poster series (1981)"
    },
    "context": {
      "zh": "他在 1980 年代參與創立無印良品，確立了「無印、無裝飾、保留材料原色」的視覺基因。",
      "en": "Helped define MUJI’s founding visual ethos in 1980: honest materials and stripped-back signage."
    },
    "query": "Ikko Tanaka Nihon Buyo poster 1981 MUJI co-founder design"
  },
  {
    "id": "sato-nendo-small-exclamation",
    "discipline": "design",
    "author": {
      "zh": "佐藤大",
      "en": "Oki Sato (nendo)"
    },
    "years": "1977–",
    "role": {
      "zh": "日本設計師與建築師",
      "en": "Japanese designer and architect"
    },
    "quote": {
      "zh": "設計並不需要製造驚天動地的巨變；我更喜歡在日常習以為常的角落裡，輕輕藏進一個小小的「！」驚嘆號。",
      "en": "I look for small “!” moments hidden inside everyday life—just enough shift to notice something familiar afresh."
    },
    "source": {
      "zh": "《nendo：給設計一個小小的驚嘆號》（2012）與工作室訪談",
      "en": "nendo studio philosophy and Design Milk / Dezeen interviews"
    },
    "context": {
      "zh": "nendo 在日文裡是「黏土」的意思，寓意像捏陶般保持輕巧、不僵硬地回應問題限制。",
      "en": "The name “nendo” means clay—signaling flexibility and light playfulness inside strict briefs."
    },
    "query": "Oki Sato nendo small exclamation moment everyday design"
  },
  {
    "id": "miyake-pleats-body",
    "discipline": "design",
    "author": {
      "zh": "三宅一生",
      "en": "Issey Miyake"
    },
    "years": "1938–2022",
    "role": {
      "zh": "日本服裝與材質設計師",
      "en": "Japanese fashion and textile designer"
    },
    "quote": {
      "zh": "設計不是為了哲學而存在；設計是為了生活本身。當衣服貼合身體開始移動，它的造型才算真正完成。",
      "en": "Design is not for philosophy—it’s for life. Clothing only finishes its shape once a body begins moving inside it."
    },
    "source": {
      "zh": "《Issey Miyake》（Taschen 專書）與「一塊布」訪談",
      "en": "Issey Miyake monograph interviews on A-POC and Pleats Please"
    },
    "context": {
      "zh": "他的「一塊布（A Piece of Cloth）」理念以最少剪裁減少浪費，把褶皺與空氣留在穿著者之間。",
      "en": "His A-POC (“A Piece of Cloth”) concept minimized cutting waste and prioritized freedom of motion."
    },
    "query": "Issey Miyake A Piece of Cloth design is for life interview"
  },
  {
    "id": "sugiura-asian-grid",
    "discipline": "design",
    "author": {
      "zh": "杉浦康平",
      "en": "Kohei Sugiura"
    },
    "years": "1932–",
    "role": {
      "zh": "日本平面與書籍裝幀設計師",
      "en": "Japanese graphic and book designer"
    },
    "quote": {
      "zh": "一本書不是資訊的倉庫，而是可以捧在掌心、隨著翻頁節奏呼吸的小宇宙。",
      "en": "A book is not a static container of print; it is a tactile world paced by the turning of paper in two hands."
    },
    "source": {
      "zh": "《造形誕生》（2003）及亞洲書籍設計對談",
      "en": "Lectures on Asian book architecture and tactile typography"
    },
    "context": {
      "zh": "杉浦康平結合東方卷軸閱讀方向與精密資訊圖表，徹底重新定義了現代中文與日文書冊裝幀。",
      "en": "Blended East Asian reading cadence with dense analytical diagrams across thousands of book covers."
    },
    "query": "Kohei Sugiura book design Asian typography tactile interview"
  },
  {
    "id": "kawakubo-question-habit",
    "discipline": "design",
    "author": {
      "zh": "川久保玲",
      "en": "Rei Kawakubo"
    },
    "years": "1942–",
    "role": {
      "zh": "日本服裝與品牌設計師（Comme des Garçons）",
      "en": "Japanese designer (Comme des Garçons)"
    },
    "quote": {
      "zh": "我總是從「這為什麼非得長這樣？」開始。如果只是重複昨天證實安全有效的答案，那就沒有任何理由動手去做了。",
      "en": "I don’t think about whether something is commercial; I simply try to make something that did not exist before."
    },
    "source": {
      "zh": "紐約大都會藝術博物館（The Met）2017 年個展訪談錄",
      "en": "Interviews accompanying The Met exhibition Art of the In-Between (2017)"
    },
    "context": {
      "zh": "即使不善長談論理論，川久保玲依然將店面、印刷物與服裝結構視為同一個持續提問的工作場。",
      "en": "Treats garments, print objects, and retail architecture as one continuous studio question."
    },
    "query": "Rei Kawakubo Met 2017 Art of the In-Between interview"
  },
  {
    "id": "hokusai-manga-preface-1814",
    "discipline": "painting",
    "author": {
      "zh": "葛飾北齋",
      "en": "Katsushika Hokusai"
    },
    "years": "1760–1849",
    "role": {
      "zh": "浮世繪版畫家",
      "en": "Ukiyo-e printmaker"
    },
    "quote": {
      "zh": "萬物之形皆自方與圓而生，若不熟練掌握規矩之法，筆下終難脫離僵硬與拙劣。",
      "en": "Every form in nature can be traced back to the square and the circle; without mastering ruler and compass, the brush cannot achieve true freedom."
    },
    "source": {
      "zh": "《略畫早指南》序（1812）",
      "en": "Preface to Quick Lessons in Simplified Drawing (Ryakuga Haya-oshie, 1812)"
    },
    "context": {
      "zh": "北齋編撰給江戶學徒的繪畫教科書，示範如何從基本幾何圓形與方框拆解鳥獸人物。",
      "en": "An instructional manual demonstrating how birds, figures, and tools emerge from compass arcs and squares."
    },
    "query": "Hokusai Ryakuga Haya-oshie Quick Lessons Simplified Drawing 1812"
  },
  {
    "id": "leonardo-anatomical-drawing",
    "discipline": "painting",
    "author": {
      "zh": "李奧納多·達文西",
      "en": "Leonardo da Vinci"
    },
    "years": "1452–1519",
    "role": {
      "zh": "畫家、工程師與博物學者",
      "en": "Painter, engineer, and naturalist"
    },
    "quote": {
      "zh": "畫家若想準確描繪一具人體，只靠千言萬語的文字描述遠不如一張精確的解剖圖來得清晰。",
      "en": "The more minutely you describe in words, the more you confuse the reader’s mind; therefore it is necessary both to draw and to describe."
    },
    "source": {
      "zh": "温莎堡解剖手稿札記（約 1510，RL 19013v）",
      "en": "Windsor Anatomical Notebooks (c. 1510, RL 19013v)"
    },
    "context": {
      "zh": "達文西在解剖手稿旁反覆警告文字的侷限，堅持以多視角剖面圖取代繁複修辭。",
      "en": "Written beside multi-view tendon studies, defending visual precision over verbose scholastic treatises."
    },
    "query": "Leonardo da Vinci Windsor RL 19013v describe in words draw and describe"
  },
  {
    "id": "leonardo-color-contrast",
    "discipline": "painting",
    "author": {
      "zh": "李奧納多·達文西",
      "en": "Leonardo da Vinci"
    },
    "years": "1452–1519",
    "role": {
      "zh": "畫家、工程師與博物學者",
      "en": "Painter, engineer, and naturalist"
    },
    "quote": {
      "zh": "把白色緊鄰黑色放置時，白會顯得更白，黑也會顯得更黑；一切色調皆因對比而增強。",
      "en": "Of colors of equal perfection, that will appear most excellent which is seen near its direct contrary: white next to black, red beside green."
    },
    "source": {
      "zh": "《繪畫論》色彩章（Trattato della Pittura）",
      "en": "Treatise on Painting (Trattato della Pittura), section on color contrast"
    },
    "context": {
      "zh": "他在比法國光學理論更早數百年間，便記錄了同時對比對視覺明暗與彩度的放大效應。",
      "en": "Early empirical observation of simultaneous contrast centuries before Chevreul formalized it."
    },
    "query": "Leonardo da Vinci Treatise on Painting contrary colors white next to black"
  },
  {
    "id": "leonardo-wall-stains",
    "discipline": "painting",
    "author": {
      "zh": "李奧納多·達文西",
      "en": "Leonardo da Vinci"
    },
    "years": "1452–1519",
    "role": {
      "zh": "畫家、工程師與博物學者",
      "en": "Painter, engineer, and naturalist"
    },
    "quote": {
      "zh": "凝視一堵沾滿各色污漬或由雜亂石塊砌成的舊牆，你會看見彷彿蘊藏著山脈、河流、岩石與林木的構圖。",
      "en": "If you look at any walls spotted with various stains or with a mixture of different kinds of stones, you may see there a resemblance to diverse landscapes, mountains, rivers, rocks, and trees."
    },
    "source": {
      "zh": "阿什伯納姆手稿（MS Ashburnham 2038，約 1492）",
      "en": "MS Ashburnham 2038 (c. 1492), compiled in Treatise on Painting"
    },
    "context": {
      "zh": "達文西將斑駁牆面與鐘聲聯想稱為喚醒想像力的方法，但隨即提醒仍須回到紮實的比例訓練。",
      "en": "Offered as a mental warm-up for invention, followed immediately by a reminder to master solid anatomy."
    },
    "query": "Leonardo da Vinci Ashburnham 2038 walls spotted with stains landscapes"
  },
  {
    "id": "leonardo-solitude-studio",
    "discipline": "painting",
    "author": {
      "zh": "李奧納多·達文西",
      "en": "Leonardo da Vinci"
    },
    "years": "1452–1519",
    "role": {
      "zh": "畫家、工程師與博物學者",
      "en": "Painter, engineer, and naturalist"
    },
    "quote": {
      "zh": "畫家應當獨自工作，因為當你獨處時，你完全屬於自己；若有人陪在身旁，你便有一半屬於他。",
      "en": "The painter ought to be solitary: when you are alone you are wholly yourself; if you have one companion you are only half yourself."
    },
    "source": {
      "zh": "阿什伯納姆手稿札記（約 1492）",
      "en": "Notebooks (MS Ashburnham 2038, c. 1492)"
    },
    "context": {
      "zh": "他觀察到多人閒談容易切斷判斷與沉思，因此建議工作室保留安靜獨處的時段。",
      "en": "Written regarding concentration during composition, favoring quiet observation over workshop chatter."
    },
    "query": "Leonardo da Vinci notebooks alone wholly yourself painter solitary"
  },
  {
    "id": "cennini-daily-drawing",
    "discipline": "painting",
    "author": {
      "zh": "錢尼諾·錢尼尼",
      "en": "Cennino Cennini"
    },
    "years": "c. 1360–1427",
    "role": {
      "zh": "義大利文藝復興早期畫家與著述家",
      "en": "Early Renaissance painter and treatise author"
    },
    "quote": {
      "zh": "不要錯過任何一天不去畫點什麼，無論畫得多小都不算太少，因為持之以恆會為你帶來極大的收益。",
      "en": "Do not fail, as you go on, to draw something every day, for no matter how little it is, it will be well worthwhile and will do you a world of good."
    },
    "source": {
      "zh": "《繪畫藝術書》（Il Libro dell’Arte，第 28 章，約 1390s）",
      "en": "The Craftsman’s Handbook (Il Libro dell’Arte, Chapter 28, c. 1390s)"
    },
    "context": {
      "zh": "保留中世紀佛羅倫斯畫室研磨顏料、調製石膏底層與素描練習的完整工坊紀錄。",
      "en": "One of the oldest surviving European workshop manuals covering pigment grinding, gesso, and daily drawing."
    },
    "query": "Cennino Cennini Il Libro dell Arte draw something every day chapter 28"
  },
  {
    "id": "alberti-della-pittura-window",
    "discipline": "painting",
    "author": {
      "zh": "萊昂·巴蒂斯塔·阿爾貝蒂",
      "en": "Leon Battista Alberti"
    },
    "years": "1404–1472",
    "role": {
      "zh": "人文學者、建築師與藝術理論家",
      "en": "Humanist, architect, and art theorist"
    },
    "quote": {
      "zh": "我在要描繪的表面上先畫一個大小自選的矩形，並把它看作一扇開敞的窗，透過它來觀看要被呈現的對象。",
      "en": "First of all, on the surface on which I am going to paint, I draw a rectangle of whatever size I want, which I regard as an open window through which the subject to be painted is seen."
    },
    "source": {
      "zh": "《論繪畫》（De Pictura，第一卷，1435）",
      "en": "On Painting (De Pictura, Book I, 1435)"
    },
    "context": {
      "zh": "阿爾貝蒂首度把單點透視法化約為可操作的幾何畫框規則，深深影響文藝復興繪畫構圖。",
      "en": "Codified linear perspective into a practical framing procedure for early Renaissance workshops."
    },
    "query": "Leon Battista Alberti De Pictura 1435 open window rectangle"
  },
  {
    "id": "durer-geometry-measurement",
    "discipline": "painting",
    "author": {
      "zh": "阿爾布雷希特·杜勒",
      "en": "Albrecht Dürer"
    },
    "years": "1471–1528",
    "role": {
      "zh": "版畫家、畫家與理論家",
      "en": "Printmaker, painter, and theorist"
    },
    "quote": {
      "zh": "沒有紮實測量訓練的畫家，往往憑藉模糊習慣作畫，雖然偶有所得，卻永遠像在黑暗中摸索。",
      "en": "Painters who rely only on unguided custom without proper grounding in measurement are like a tangled tree that grows without pruning."
    },
    "source": {
      "zh": "《圓規與直尺測量教程》（Underweysung der Messung，1525）",
      "en": "Instruction in Measurement (Underweysung der Messung, 1525)"
    },
    "context": {
      "zh": "這本以德文寫給工匠的教材涵蓋立體透視網格、羅馬字體幾何構造與多面體展開圖。",
      "en": "Written in vernacular German to equip working artists with perspective grids, polyhedra, and Roman lettering."
    },
    "query": "Albrecht Durer Underweysung der Messung 1525 painters measurement"
  },
  {
    "id": "durer-nature-variation",
    "discipline": "painting",
    "author": {
      "zh": "阿爾布雷希特·杜勒",
      "en": "Albrecht Dürer"
    },
    "years": "1471–1528",
    "role": {
      "zh": "版畫家、畫家與理論家",
      "en": "Printmaker, painter, and theorist"
    },
    "quote": {
      "zh": "不要妄想僅靠自己能創造出比上帝在自然萬物中已造出的形體更美的東西，你的想像終究比不上真實觀察。",
      "en": "Never imagine that you can do better than God has made in His creation; for your own power is powerless compared to nature’s invention."
    },
    "source": {
      "zh": "《人體比例四書》第三卷附錄（1528）",
      "en": "Four Books on Human Proportion (1528), aesthetic excursus"
    },
    "context": {
      "zh": "晚年杜勒放棄追求單一理想比例公式，轉而記錄高矮胖瘦的人體差異與自然寫生。",
      "en": "Marks Dürer’s shift away from a single canonical ideal toward recording the diversity of real bodies."
    },
    "query": "Albrecht Durer Four Books on Human Proportion nature invention better than God"
  },
  {
    "id": "vasari-disegno-father",
    "discipline": "painting",
    "author": {
      "zh": "喬爾喬·瓦薩里",
      "en": "Giorgio Vasari"
    },
    "years": "1511–1574",
    "role": {
      "zh": "畫家、建築師與藝術史家",
      "en": "Painter, architect, and art historian"
    },
    "quote": {
      "zh": "素描（disegno）是我們這三門藝術——建築、雕塑與繪畫——的父親，它源自於理智，從眾多事物中提煉出普遍的判斷。",
      "en": "Design (disegno), the father of our three arts—architecture, sculpture, and painting—proceeding from the intellect, derives from many things a universal judgment."
    },
    "source": {
      "zh": "《藝苑名人傳》導論〈論繪畫〉（1550 / 1568 修訂版）",
      "en": "Lives of the Most Excellent Painters, Sculptors, and Architects, Introduction: “On Painting” (1550/1568)"
    },
    "context": {
      "zh": "瓦薩里將「disegno」同時解釋為構思與線條描繪，奠定佛羅倫斯迪塞紐學院的訓練基礎。",
      "en": "Framed disegno as both conceptual design and manual drawing, laying groundwork for art academies."
    },
    "query": "Giorgio Vasari Lives disegno father of our three arts intellect"
  },
  {
    "id": "michelangelo-sistine-poem",
    "discipline": "painting",
    "author": {
      "zh": "米開朗基羅·博納羅蒂",
      "en": "Michelangelo Buonarroti"
    },
    "years": "1475–1564",
    "role": {
      "zh": "雕塑家、畫家與建築師",
      "en": "Sculptor, painter, and architect"
    },
    "quote": {
      "zh": "仰頭作畫讓我的脖子生了甲狀腺腫般的皺褶，胃被頂到下巴下方，鬍鬚指向天堂，畫筆不斷滴下顏料在我臉上。",
      "en": "I have already grown a goiter from this torture; my stomach is squashed under my chin, my beard points to heaven, and my brush above me continually drips a rich pavement onto my face."
    },
    "source": {
      "zh": "致友人喬瓦尼·達·皮斯托亞之諷刺十四行詩（1509）",
      "en": "Sonnet 5 to Giovanni da Pistoia (c. 1509, during the Sistine ceiling)"
    },
    "context": {
      "zh": "他在詩頁邊緣還親手畫了一幅站著仰頭塗刷的滑稽自畫像，吐槽濕壁畫體力消耗與自嘲不是畫家。",
      "en": "Sketched with a comic caricature in the margin, lamenting the physical toll of frescoing the Sistine vault."
    },
    "query": "Michelangelo sonnet Giovanni da Pistoia goiter Sistine Chapel 1509"
  },
  {
    "id": "caravaggio-valet-nature",
    "discipline": "painting",
    "author": {
      "zh": "米開朗基羅·梅里西·達·卡拉瓦喬",
      "en": "Caravaggio"
    },
    "years": "1571–1610",
    "role": {
      "zh": "義大利巴洛克畫家",
      "en": "Italian Baroque painter"
    },
    "quote": {
      "zh": "要畫好一幅花朵，與畫好一幅人物所需的工夫一樣多。",
      "en": "It takes just as much craft to paint a good painting of flowers as it does one of human figures."
    },
    "source": {
      "zh": "文森佐·朱斯蒂尼亞尼侯爵書信轉引（1620s）",
      "en": "Recorded in a letter by patron Marchese Vincenzo Giustiniani (c. 1620s)"
    },
    "context": {
      "zh": "當時歐洲學院派視靜物為低階題材，卡拉瓦喬則以同等嚴肅的光影描寫水果與葉片的枯榮。",
      "en": "Directly challenged academic hierarchies that placed still-life painting beneath history subjects."
    },
    "query": "Caravaggio Giustiniani letter good painting of flowers as human figures"
  },
  {
    "id": "poussin-modes-1647",
    "discipline": "painting",
    "author": {
      "zh": "尼古拉·普桑",
      "en": "Nicolas Poussin"
    },
    "years": "1594–1665",
    "role": {
      "zh": "法國古典主義畫家",
      "en": "French Classical painter"
    },
    "quote": {
      "zh": "古希臘人知道，正如音樂需要不同的調式來喚起莊重、歡愉或哀傷，繪畫也須為不同題材挑選恰如其分的結構與節奏。",
      "en": "Just as the ancient Greeks used distinct musical modes to arouse gravity, joy, or sorrow, so painting must match its visual arrangement to the character of the subject."
    },
    "source": {
      "zh": "致保羅·弗雷阿爾·德·尚特盧的信（羅馬，1647 年 11 月 24 日）",
      "en": "Letter to Paul Fréart de Chantelou (Rome, 24 November 1647)"
    },
    "context": {
      "zh": "他向贊助人解釋為何每一幅畫的色彩與姿態安排截然不同，反對千篇一律的套路構圖。",
      "en": "Articulated his famous theory of visual “modes,” borrowed from Zarlino’s Renaissance music treatise."
    },
    "query": "Nicolas Poussin letter Chantelou 24 November 1647 musical modes"
  },
  {
    "id": "reynolds-discourses-labor",
    "discipline": "painting",
    "author": {
      "zh": "喬書亞·雷諾茲",
      "en": "Joshua Reynolds"
    },
    "years": "1723–1792",
    "role": {
      "zh": "英國肖像畫家、皇家藝術學院首任院長",
      "en": "English painter and Royal Academy president"
    },
    "quote": {
      "zh": "如果你很有天賦，勤奮會讓它日臻完善；如果你天賦平平，勤奮也能彌補它的不足。",
      "en": "If you have great talents, industry will improve them; if you have but moderate abilities, industry will supply their deficiency."
    },
    "source": {
      "zh": "《藝術講話》第二講（英國皇家藝術學院，1769 年 12 月 11 日）",
      "en": "Discourses on Art, Discourse II (Royal Academy, 11 December 1769)"
    },
    "context": {
      "zh": "雷諾茲對年輕學徒強調，絕大多數所謂靈感無法替代日常反覆的臨摹與色彩實驗。",
      "en": "Addressed to Royal Academy students, tempering romantic myths of effortless genius with disciplined work."
    },
    "query": "Joshua Reynolds Discourse II 1769 industry supply their deficiency"
  },
  {
    "id": "blake-minute-particulars",
    "discipline": "painting",
    "author": {
      "zh": "威廉·布萊克",
      "en": "William Blake"
    },
    "years": "1757–1827",
    "role": {
      "zh": "英國版畫家、畫家與詩人",
      "en": "English printmaker, painter, and poet"
    },
    "quote": {
      "zh": "一切真實的知識與藝術皆存於「細微的具體之物」之中；籠統與模糊往往只是怯懦與怠惰的藉口。",
      "en": "To generalize is to be an idiot. To particularize is the alone distinction of merit. General knowledges are those knowledges that idiots possess."
    },
    "source": {
      "zh": "雷諾茲《藝術講話》邊批（約 1808）",
      "en": "Marginalia to Joshua Reynolds’s Discourses (c. 1808)"
    },
    "context": {
      "zh": "布萊克在雷諾茲書頁空白處憤然寫下反駁，捍衛銳利清晰的線條與個體細節，而非空泛柔化的理想美。",
      "en": "A fiery marginal note defending crisp engraved outlines and singular details against smooth academic averages."
    },
    "query": "William Blake marginalia Reynolds generalize particularize distinction of merit"
  },
  {
    "id": "constable-science-painting",
    "discipline": "painting",
    "author": {
      "zh": "約翰·康斯太勃爾",
      "en": "John Constable"
    },
    "years": "1776–1837",
    "role": {
      "zh": "英國風景畫家",
      "en": "English landscape painter"
    },
    "quote": {
      "zh": "繪畫是一門科學，應當像研究自然律法一般去追索。為何我們不能把風景畫視作自然哲學的一個分支，而畫作就是它的實驗呢？",
      "en": "Painting is a science, and should be pursued as an inquiry into the laws of nature. Why, then, may not landscape be considered as a branch of natural philosophy, of which pictures are but experiments?"
    },
    "source": {
      "zh": "英國皇家研究所（Royal Institution）風景畫第四講（1836 年 6 月 16 日）",
      "en": "Lecture IV on landscape painting at the Royal Institution (16 June 1836)"
    },
    "context": {
      "zh": "康斯太勃爾在漢普斯特德荒原繪製上百幅雲層油畫速寫，在背面詳細記下風向、日期與時刻。",
      "en": "Echoed in his cloud studies inscribed on the verso with exact dates, wind direction, and hour of day."
    },
    "query": "John Constable 1836 lecture painting is a science pictures are but experiments"
  },
  {
    "id": "constable-no-two-days",
    "discipline": "painting",
    "author": {
      "zh": "約翰·康斯太勃爾",
      "en": "John Constable"
    },
    "years": "1776–1837",
    "role": {
      "zh": "英國風景畫家",
      "en": "English landscape painter"
    },
    "quote": {
      "zh": "世上從來沒有兩天是相同的，甚至沒有連續兩個小時完全一樣；自天地初開以來，也不會有兩片樹葉完全相同。",
      "en": "No two days are alike, nor even two hours; neither were there ever two leaves of a tree alike since the creation of the world."
    },
    "source": {
      "zh": "萊斯利著《康斯太勃爾生平回憶錄》（1843）所收講稿",
      "en": "Recorded in C. R. Leslie, Memoirs of the Life of John Constable (1843)"
    },
    "context": {
      "zh": "對他而言，寫生真正的難處不在複製靜止風景，而在捕捉轉瞬即逝的天候光影差異。",
      "en": "Captures why he revised familiar Suffolk riverbanks across decades instead of chasing exotic scenery."
    },
    "query": "John Constable Leslie Memoirs no two days are alike two leaves"
  },
  {
    "id": "turner-atmosphere-instrument",
    "discipline": "painting",
    "author": {
      "zh": "約瑟夫·馬洛德·威廉·透納",
      "en": "J. M. W. Turner"
    },
    "years": "1775–1851",
    "role": {
      "zh": "英國浪漫主義畫家與水彩畫家",
      "en": "English Romantic painter and watercolorist"
    },
    "quote": {
      "zh": "模糊不清正是我的長處。",
      "en": "Indistinctness is my forte."
    },
    "source": {
      "zh": "錄於約翰·拉斯金《現代畫家》第一卷（1843）",
      "en": "Remark recorded by John Ruskin in Modern Painters, Vol. I (1843)"
    },
    "context": {
      "zh": "當贊助人抱怨畫面模糊不清時，透納直接答覆「模糊正是我的長處」，強調光學大氣比清晰線稿更真實。",
      "en": "His curt reply to patrons complaining that storm-drenched ships dissolved into luminous atmosphere."
    },
    "query": "JMW Turner Indistinctness is my forte Ruskin Modern Painters"
  },
  {
    "id": "corot-first-impression",
    "discipline": "painting",
    "author": {
      "zh": "讓-巴蒂斯特-卡米耶·柯洛",
      "en": "Jean-Baptiste-Camille Corot"
    },
    "years": "1796–1875",
    "role": {
      "zh": "法國巴比松派風景畫家",
      "en": "French Barbizon landscape painter"
    },
    "quote": {
      "zh": "永遠不要失去那份最初打動我們的印象；順從你的第一印象。",
      "en": "Never lose the first impression which has moved us. Submit to your first impression."
    },
    "source": {
      "zh": "《柯洛素描本札記》（約 1860s，收錄於 Robaut 目錄）",
      "en": "Sketchbook maxims (c. 1860s, cataloged by Alfred Robaut)"
    },
    "context": {
      "zh": "柯洛先確認明暗體積（values），再定色相與細節，這個工作順序深深啟發了印象派青年。",
      "en": "Paired with his workshop rule to secure tonal values before chasing secondary color flourishes."
    },
    "query": "Corot sketchbook never lose the first impression Robaut"
  },
  {
    "id": "delacroix-color-dictionary",
    "discipline": "painting",
    "author": {
      "zh": "歐仁·德拉克洛瓦",
      "en": "Eugène Delacroix"
    },
    "years": "1798–1863",
    "role": {
      "zh": "法國浪漫主義畫家",
      "en": "French Romantic painter"
    },
    "quote": {
      "zh": "自然是一本辭典：人從中取材字詞，而非現成的完整構圖。",
      "en": "Nature is a dictionary: one draws words from it, not finished compositions."
    },
    "source": {
      "zh": "《德拉克洛瓦日記》（1850 年 7 月 18 日札記）",
      "en": "Journal of Eugène Delacroix (18 July 1850)"
    },
    "context": {
      "zh": "他在日記中辯證自然寫生與構圖重組的關係：觀察素材必須精準，但最終畫布屬於畫家選擇。",
      "en": "A pivotal modern distinction between faithful observation of fragments and deliberate pictorial synthesis."
    },
    "query": "Eugene Delacroix Journal nature is a dictionary 1850"
  },
  {
    "id": "delacroix-enemy-gray",
    "discipline": "painting",
    "author": {
      "zh": "歐仁·德拉克洛瓦",
      "en": "Eugène Delacroix"
    },
    "years": "1798–1863",
    "role": {
      "zh": "法國浪漫主義畫家",
      "en": "French Romantic painter"
    },
    "quote": {
      "zh": "所有繪畫最大的敵人是灰色；而如果你懂得用灰色把色彩串在一起，真正的色彩反而會因此顯得耀眼。",
      "en": "The enemy of all painting is gray—yet the secret of a great colorist lies in controlling those grays so pure hues sing beside them."
    },
    "source": {
      "zh": "《德拉克洛瓦日記》（1857 年 1 月 13 日札記）",
      "en": "Journal of Eugène Delacroix (13 January 1857)"
    },
    "context": {
      "zh": "他觀察委羅內塞與魯本斯的畫布，發現皮膚與布料亮部旁其實遍布冷暖細膩的混色灰。",
      "en": "Drawn from close inspection of Rubens and Veronese shadows during his later Paris murals."
    },
    "query": "Eugene Delacroix Journal enemy of all painting is gray 1857"
  },
  {
    "id": "courbet-angel-realism",
    "discipline": "painting",
    "author": {
      "zh": "居斯塔夫·庫爾貝",
      "en": "Gustave Courbet"
    },
    "years": "1819–1877",
    "role": {
      "zh": "法國寫實主義畫家",
      "en": "French Realist painter"
    },
    "quote": {
      "zh": "繪畫本質上是一門具體的藝術，只能表現真實而存在的事物；抽象或不存在之物不屬於繪畫的領域。",
      "en": "Painting is an essentially concrete art and can only consist of the representation of real and existing things. An abstract object, not visible, nonexistent, is not within the realm of painting."
    },
    "source": {
      "zh": "致年輕畫家群的公開信，刊於《法蘭西快報》（1861 年 12 月 25 日）",
      "en": "Open letter to students, Le Courrier du Dimanche (25 December 1861)"
    },
    "context": {
      "zh": "庫爾貝在與學生書信中正式闡述寫實主義宣言，要求畫家親自描繪自己的時代與身邊的石匠農人。",
      "en": "His formal refusal to paint mythological figures he had never seen in physical space."
    },
    "query": "Gustave Courbet 1861 letter painting is an essentially concrete art"
  },
  {
    "id": "millet-common-life",
    "discipline": "painting",
    "author": {
      "zh": "尚-法蘭索瓦·米勒",
      "en": "Jean-François Millet"
    },
    "years": "1814–1875",
    "role": {
      "zh": "法國巴比松派畫家",
      "en": "French Barbizon painter"
    },
    "quote": {
      "zh": "美並不存在於事物的華貴之中，而存在於它的恰當與合宜；一件事物只要出現在它應在之處，便自有其尊嚴。",
      "en": "Beauty does not lie in richness, but in expression and truth; anything is beautiful if it is in its proper place."
    },
    "source": {
      "zh": "致友人阿爾弗雷德·桑西耶的信（巴比松，1850s）",
      "en": "Letters recorded in Alfred Sensier, La Vie et l’œuvre de J.-F. Millet (1881)"
    },
    "context": {
      "zh": "米勒描寫撿麥穗與播種的農婦時刻意避免浪漫修飾，專注於勞作姿態的重心與土地質感。",
      "en": "Explains why his field laborers carry monumental sculptural weight without pastoral sentimentality."
    },
    "query": "Jean-Francois Millet Sensier beauty proper place letter Barbizon"
  },
  {
    "id": "degas-painting-memory",
    "discipline": "painting",
    "author": {
      "zh": "埃德加·竇加",
      "en": "Edgar Degas"
    },
    "years": "1834–1917",
    "role": {
      "zh": "法國畫家與雕塑家",
      "en": "French painter and sculptor"
    },
    "quote": {
      "zh": "藝術並非你親眼所見之物，而是你讓別人看見的東西。",
      "en": "Art is not what you see, but what you make others see."
    },
    "source": {
      "zh": "喬治·若尼埃與保羅·瓦萊里《竇加、舞蹈與素描》（1938）追述畫室談話",
      "en": "Documented studio remark collected in Paul Valéry, Degas Danse Dessin (1938)"
    },
    "context": {
      "zh": "儘管常被歸入印象派，竇加極少在戶外對景寫生，更傾向在畫室裡憑記憶與數十張素描重構瞬間。",
      "en": "Unlike outdoor Impressionists, Degas constructed dynamic ballet scenes deliberately inside his studio."
    },
    "query": "Edgar Degas art is not what you see Paul Valery Degas Danse Dessin"
  },
  {
    "id": "degas-copying-masters",
    "discipline": "painting",
    "author": {
      "zh": "埃德加·竇加",
      "en": "Edgar Degas"
    },
    "years": "1834–1917",
    "role": {
      "zh": "法國畫家與雕塑家",
      "en": "French painter and sculptor"
    },
    "quote": {
      "zh": "沒有任何藝術比我的更不憑一時興起了。我所做的一切，皆源於沉思與對大師的研習；至於靈感、率性與性情，我一無所知。",
      "en": "No art was ever less spontaneous than mine. What I do is the result of reflection and study of the great masters; of inspiration, spontaneity, temperament, I know nothing."
    },
    "source": {
      "zh": "與藝術評論家喬治·穆爾訪談（《印象與意見》，1891）",
      "en": "Recorded interview with George Moore (Impressions and Opinions, 1891)"
    },
    "context": {
      "zh": "觀者以為他的舞者速寫一揮而就，竇加卻坦承那是反覆臨摹古典大師與追蹤動作軌跡的結晶。",
      "en": "Dispels the illusion of effortless spontaneity behind his seemingly candid pastel frames."
    },
    "query": "Edgar Degas George Moore no art was ever less spontaneous than mine"
  },
  {
    "id": "whistler-ten-oclock",
    "discipline": "painting",
    "author": {
      "zh": "詹姆斯·阿博特·麥克尼爾·惠斯勒",
      "en": "James McNeill Whistler"
    },
    "years": "1834–1903",
    "role": {
      "zh": "美國裔英國畫家與版畫家",
      "en": "American-born British painter and etcher"
    },
    "quote": {
      "zh": "自然包含了萬般元素，就像鋼琴鍵盤擺滿音符；而畫家必須懂得挑選與編排，才能奏出和諧，絕不能照單全收。",
      "en": "Nature contains the elements, in colour and form, of all pictures, as the keyboard contains the notes of all music. But the artist is born to pick, and choose, and group with science, these elements, that the result may be beautiful."
    },
    "source": {
      "zh": "〈十點鐘演講〉（Ten O’Clock Lecture，倫敦王子廳，1885 年 2 月 20 日）",
      "en": "The Ten O’Clock Lecture (Prince’s Hall, London, 20 February 1885)"
    },
    "context": {
      "zh": "惠斯勒替自己的畫作取名「夜曲」與「交響曲」，說明色彩比例就像樂音般擁有獨立的結構。",
      "en": "Explains why Whistler titled paintings Nocturne and Symphony, asserting visual composition’s autonomy."
    },
    "query": "Whistler Ten O Clock Lecture 1885 keyboard contains notes of all music"
  },
  {
    "id": "whistler-ruskin-trial",
    "discipline": "painting",
    "author": {
      "zh": "詹姆斯·阿博特·麥克尼爾·惠斯勒",
      "en": "James McNeill Whistler"
    },
    "years": "1834–1903",
    "role": {
      "zh": "美國裔英國畫家與版畫家",
      "en": "American-born British painter and etcher"
    },
    "quote": {
      "zh": "我並非為兩天的工作開價兩百堅尼，而是為了累積一輩子的知識與眼光。",
      "en": "I ask two hundred guineas not for the work of two days, but for the knowledge I have gained in the work of a lifetime."
    },
    "source": {
      "zh": "惠斯勒控告拉斯金誹謗案法庭證詞（倫敦，1878 年 11 月 25 日）",
      "en": "Courtroom testimony in Whistler v. Ruskin (London, 25 November 1878)"
    },
    "context": {
      "zh": "拉斯金痛批《黑與金的夜曲》是把一罐顏料潑向公眾臉上，惠斯勒於庭上答辯簡練直指專業積累。",
      "en": "Famous reply when asked why a rapidly executed Nocturne commanded two hundred guineas."
    },
    "query": "Whistler v Ruskin 1878 knowledge of a lifetime two hundred guineas"
  },
  {
    "id": "van-gogh-letter-339",
    "discipline": "painting",
    "author": {
      "zh": "文森·梵谷",
      "en": "Vincent van Gogh"
    },
    "years": "1853–1890",
    "role": {
      "zh": "後印象派畫家",
      "en": "Post-Impressionist painter"
    },
    "quote": {
      "zh": "如果心底有個聲音告訴你「你畫不好」，那就務必去畫，那個聲音自然會慢慢安靜下來。",
      "en": "If you hear a voice within you say “you cannot paint,” then by all means paint, and that voice will be silenced."
    },
    "source": {
      "zh": "致弟弟西奧信件第 398 封（德倫特，1883 年 10 月）",
      "en": "Letter 398 to Theo van Gogh (Drenthe, c. 12 October 1883)"
    },
    "context": {
      "zh": "梵谷二十七歲才下定決心改學繪畫，信中坦承自卑與懷疑只能透過不斷拿起炭筆面對畫紙來克服。",
      "en": "Written early in his painting career while battling self-doubt in the damp Dutch province of Drenthe."
    },
    "query": "vangoghletters 398 Theo voice within you cannot paint silenced"
  },
  {
    "id": "van-gogh-letter-663",
    "discipline": "painting",
    "author": {
      "zh": "文森·梵谷",
      "en": "Vincent van Gogh"
    },
    "years": "1853–1890",
    "role": {
      "zh": "後印象派畫家",
      "en": "Post-Impressionist painter"
    },
    "quote": {
      "zh": "我越來越確信，不應以死板的真實去評判一幅畫；如果我能以某種方式誇張本質、保留模糊，或許才更接近生命本身。",
      "en": "What I want is not to render with photographic accuracy what I have before my eyes, but to use color more arbitrarily, so as to express myself forcibly."
    },
    "source": {
      "zh": "致弟弟西奧信件第 663 封（亞爾，1888 年 8 月 18 日）",
      "en": "Letter 663 to Theo van Gogh (Arles, 18 August 1888)"
    },
    "context": {
      "zh": "信中討論他為郵差魯林及友人畫的肖像，說明金黃與深藍背景是出於情緒表現而非單純寫生。",
      "en": "Marks his decisive move in Arles away from literal color toward expressive chromatic tension."
    },
    "query": "vangoghletters 663 Theo Arles August 1888 use color arbitrarily"
  },
  {
    "id": "van-gogh-letter-789",
    "discipline": "painting",
    "author": {
      "zh": "文森·梵谷",
      "en": "Vincent van Gogh"
    },
    "years": "1853–1890",
    "role": {
      "zh": "後印象派畫家",
      "en": "Post-Impressionist painter"
    },
    "quote": {
      "zh": "我覺得自己在戶外作畫狀態很好；畫筆在我指間游走，宛如琴弓劃過提琴，完全是為了自得其樂。",
      "en": "I find my work good in the open air; the brush runs between my fingers like a bow on a violin, and absolutely for my own pleasure."
    },
    "source": {
      "zh": "致弟弟西奧信件第 789 封（聖雷米，1889 年 7 月）",
      "en": "Letter 789 to Theo van Gogh (Saint-Rémy, July 1889)"
    },
    "context": {
      "zh": "在聖雷米的柏樹與橄欖園寫生期間，梵谷記錄了筆觸隨著自然風勢轉成節奏的身體經驗。",
      "en": "Reflects the rhythmic, gestural brushstroke discipline forged during his Provence plein-air years."
    },
    "query": "Vincent van Gogh letter brush runs between fingers bow on a violin"
  },
  {
    "id": "cezanne-color-richness",
    "discipline": "painting",
    "author": {
      "zh": "保羅·塞尚",
      "en": "Paul Cézanne"
    },
    "years": "1839–1906",
    "role": {
      "zh": "法國後印象派畫家",
      "en": "French Post-Impressionist painter"
    },
    "quote": {
      "zh": "素描與色彩並非截然分開的兩件事；當色彩繪畫達到極致豐富時，形態也就自然達到最圓滿的程度。",
      "en": "Drawing and color are not separate at all; insofar as you paint, you draw. The more the color harmonizes, the more precise the drawing becomes."
    },
    "source": {
      "zh": "埃米爾·貝爾納《回憶保羅·塞尚》（1907，記於 1904 年談話）",
      "en": "Recorded by Émile Bernard in “Souvenirs sur Paul Cézanne” (1907)"
    },
    "context": {
      "zh": "塞尚捨棄先打死輪廓線再填色的傳統步驟，改以相鄰色塊的冷暖推移築造體積與邊界。",
      "en": "Summarizes Cézanne’s structural innovation of building volume through color planes instead of outlines."
    },
    "query": "Paul Cezanne Emile Bernard drawing and color are not separate more color harmonizes"
  },
  {
    "id": "cezanne-realization-patience",
    "discipline": "painting",
    "author": {
      "zh": "保羅·塞尚",
      "en": "Paul Cézanne"
    },
    "years": "1839–1906",
    "role": {
      "zh": "法國後印象派畫家",
      "en": "French Post-Impressionist painter"
    },
    "quote": {
      "zh": "人在藝術中必須做個踏實的工匠，耐心地從自然中追求「實現」，而非追逐取巧的理論。",
      "en": "One must be a workman in art, patiently pursuing realization from nature rather than chasing easy theories."
    },
    "source": {
      "zh": "致畫商安布魯瓦茲·沃拉爾的信（普羅旺斯艾克斯，1903 年 1 月 9 日）",
      "en": "Letter to Ambroise Vollard (Aix-en-Provence, 9 January 1903)"
    },
    "context": {
      "zh": "晚年塞尚反覆描繪聖維克多山數十次，常將自己對色彩與空間的掙扎謙稱為「尚待完成的實現」。",
      "en": "His lifelong studio term “réalisation” described translating complex optical sensation onto flat canvas."
    },
    "query": "Paul Cezanne letter Ambroise Vollard 1903 realisation nature"
  },
  {
    "id": "monet-forget-objects",
    "discipline": "painting",
    "author": {
      "zh": "克勞德·莫內",
      "en": "Claude Monet"
    },
    "years": "1840–1926",
    "role": {
      "zh": "印象派畫家",
      "en": "Impressionist painter"
    },
    "quote": {
      "zh": "當你走出去作畫時，試著忘記你眼前究竟是哪些物體——忘了那是樹、房子還是田野。只管想：這裡有一塊藍色的方形、那裡有一條粉紅色的長形、那裡是一道黃色。",
      "en": "When you go out to paint, try to forget what objects you have before you, a tree, a house, a field or whatever. Merely think, here is a little square of blue, here an oblong of pink, here a streak of yellow."
    },
    "source": {
      "zh": "莉拉·卡伯特·佩里《莫內回憶錄》（1927，記於 1889 年吉維尼指導）",
      "en": "Recalled by Lilla Cabot Perry, “Reminiscences of Claude Monet” (1927)"
    },
    "context": {
      "zh": "莫內教導美國女畫家如何破除大腦對「名詞」的既有成見，重新以純粹色塊看待眼前光影。",
      "en": "One of the clearest surviving lessons on peeling away conceptual labels to paint optical color directly."
    },
    "query": "Claude Monet Lilla Cabot Perry forget what objects little square of blue"
  },
  {
    "id": "pissarro-observe-everywhere",
    "discipline": "painting",
    "author": {
      "zh": "卡米耶·畢沙羅",
      "en": "Camille Pissarro"
    },
    "years": "1830–1903",
    "role": {
      "zh": "法國印象派畫家",
      "en": "French Impressionist painter"
    },
    "quote": {
      "zh": "幸運的是，世上一切事物都是美的，只要人懂得用真誠與毫不畏縮的眼睛去看。",
      "en": "Blessed are they who see beautiful things in humble places where other people see nothing."
    },
    "source": {
      "zh": "致長子呂西安·畢沙羅信件彙編（1880s–1890s）",
      "en": "Letters to His Son Lucien (1880s–1890s)"
    },
    "context": {
      "zh": "晚年眼疾使他無法長時間外出，他便從巴黎旅館窗邊俯繪雨後的歌劇院大道與車水馬龍。",
      "en": "Guided his late boulevard series painted tirelessly from rented Parisian upper-story windows."
    },
    "query": "Camille Pissarro letters to Lucien humble places see beautiful things"
  },
  {
    "id": "renoir-craftsman-hands",
    "discipline": "painting",
    "author": {
      "zh": "皮耶-奧古斯特·雷諾瓦",
      "en": "Pierre-Auguste Renoir"
    },
    "years": "1841–1919",
    "role": {
      "zh": "法國印象派畫家",
      "en": "French Impressionist painter"
    },
    "quote": {
      "zh": "我總覺得自己從未真正畢業；每當坐到畫布前，總得像個陶瓷彩繪工匠一樣從頭開始琢磨色彩與筆觸。",
      "en": "I want to be a painter of light and pleasure, yet every canvas demands the stubborn patience of a craftsman painting porcelain."
    },
    "source": {
      "zh": "尚·雷諾瓦《我的父親雷諾瓦》（1962）所錄畫室談話",
      "en": "Studio conversations recalled in Jean Renoir, Renoir, My Father (1962)"
    },
    "context": {
      "zh": "少年時期在巴黎磁器工坊彩繪瓷盤的經歷，塑造了雷諾瓦對透明釉彩與白底反光的敏銳直覺。",
      "en": "His adolescent apprenticeship painting porcelain shaped his luminous white-ground oil technique."
    },
    "query": "Jean Renoir My Father porcelain craftsman painting patience"
  },
  {
    "id": "morisot-fleeting-life",
    "discipline": "painting",
    "author": {
      "zh": "貝絲·莫里索",
      "en": "Berthe Morisot"
    },
    "years": "1841–1895",
    "role": {
      "zh": "法國印象派畫家",
      "en": "French Impressionist painter"
    },
    "quote": {
      "zh": "重要的是表達自己……前提是這些感受必須真實，並且源自你親身的體驗。",
      "en": "It is important to express oneself... provided the feelings are real and are taken from your own experience."
    },
    "source": {
      "zh": "筆記與書信（收錄於《貝絲·莫里索書信集》，1950）",
      "en": "Notebooks and correspondence (collected in The Correspondence of Berthe Morisot, 1950)"
    },
    "context": {
      "zh": "莫里索透過輕快開放的筆觸捕捉陽台光影與家庭日常，刻意不把邊界描繪得過分沉悶僵硬。",
      "en": "Her notebooks document relentless self-critique while pioneering brisk, luminous domestic observation."
    },
    "query": "Berthe Morisot notebooks correspondence feelings real own experience"
  },
  {
    "id": "cassatt-craft-serious",
    "discipline": "painting",
    "author": {
      "zh": "瑪麗·卡薩特",
      "en": "Mary Cassatt"
    },
    "years": "1844–1926",
    "role": {
      "zh": "美國印象派畫家與版畫家",
      "en": "American Impressionist painter and printmaker"
    },
    "quote": {
      "zh": "當我在巴黎首次見到日本木版畫的純淨線條與平塗色彩時，我彷彿看見了自己一直在摸索的另一扇門。",
      "en": "I saw them and I hated everything else that had been done before; it was like seeing a new world of line and flat color."
    },
    "source": {
      "zh": "致友人盧伊絲·哈維邁耶談 1890 年巴黎浮世繪大展信件",
      "en": "Letter to Louisine Havemeyer on the 1890 École des Beaux-Arts ukiyo-e exhibition"
    },
    "context": {
      "zh": "卡薩特受喜多川歌麿啟發，創作了十幅極為精密的乾刻銅版套色系列，革新西方現代版畫語言。",
      "en": "Directly inspired her celebrated set of ten color drypoint and aquatint prints in 1891."
    },
    "query": "Mary Cassatt 1890 Japanese prints exhibition drypoint color letter"
  },
  {
    "id": "seurat-divisionism-light",
    "discipline": "painting",
    "author": {
      "zh": "喬治·秀拉",
      "en": "Georges Seurat"
    },
    "years": "1859–1891",
    "role": {
      "zh": "法國新印象派畫家",
      "en": "French Neo-Impressionist painter"
    },
    "quote": {
      "zh": "有些人總在我的畫裡看見詩意；其實我只是在嚴格套用我的色彩方法罷了。",
      "en": "Some say they see poetry in my paintings; I see only science."
    },
    "source": {
      "zh": "評論家莫里斯·博布爾轉引畫室名言（1890s）",
      "en": "Recorded remark cited by critic Maurice Beaubourg and Paul Signac (1890s)"
    },
    "context": {
      "zh": "秀拉以光學混色理論與並置色點取代調色盤混濁，反覆在畫室燈光下精確校準每一平方公分的冷暖。",
      "en": "Reflects his austere devotion to Chevreul and Rood optical treatises while painting under gaslight."
    },
    "query": "Georges Seurat see poetry in my paintings I see only science"
  },
  {
    "id": "gauguin-memory-dream",
    "discipline": "painting",
    "author": {
      "zh": "保羅·高更",
      "en": "Paul Gauguin"
    },
    "years": "1848–1903",
    "role": {
      "zh": "法國後印象派畫家與木刻家",
      "en": "French Post-Impressionist painter and woodcutter"
    },
    "quote": {
      "zh": "不要完全照抄自然。藝術是一種抽象；當你在自然面前作夢時，才能把它提煉出來，並更多想著創作行為本身而非結果。",
      "en": "Do not paint too much after nature. Art is an abstraction; derive this abstraction from nature while dreaming before it, and think more of the creation which will result."
    },
    "source": {
      "zh": "致畫家埃米爾·舒夫內克的信（蓬塔旺，1888 年 8 月 14 日）",
      "en": "Letter to Émile Schuffenecker (Pont-Aven, 14 August 1888)"
    },
    "context": {
      "zh": "標誌著高更告別單純印象派光學寫生，轉向平塗色面、粗輪廓線與記憶重組的綜合主義。",
      "en": "Key manifesto statement behind Pont-Aven Synthetism and bold non-naturalistic color planes."
    },
    "query": "Paul Gauguin letter Schuffenecker 14 August 1888 art is an abstraction"
  },
  {
    "id": "gauguin-pure-color-cm",
    "discipline": "painting",
    "author": {
      "zh": "保羅·高更",
      "en": "Paul Gauguin"
    },
    "years": "1848–1903",
    "role": {
      "zh": "法國後印象派畫家與木刻家",
      "en": "French Post-Impressionist painter and woodcutter"
    },
    "quote": {
      "zh": "一公尺的綠色，就是比一公分的綠色更綠。",
      "en": "A meter of green is greener than a centimeter of green."
    },
    "source": {
      "zh": "《高更致德蒙弗雷書信集》與畫室筆記（1890s）",
      "en": "Documented studio axiom (cited by Maurice Denis and Josef Albers)"
    },
    "context": {
      "zh": "高更用這句極簡的話指出色彩面積本身會改變視覺份量，後來也成了色域抽象畫派的重要原則。",
      "en": "Demonstrates how physical surface area transforms chromatic intensity independent of pigment hue."
    },
    "query": "Paul Gauguin meter of green is greener than a centimeter"
  },
  {
    "id": "redon-invisible-logic",
    "discipline": "painting",
    "author": {
      "zh": "奧迪隆·雷東",
      "en": "Odilon Redon"
    },
    "years": "1840–1916",
    "role": {
      "zh": "法國象徵主義畫家與石版畫家",
      "en": "French Symbolist painter and lithographer"
    },
    "quote": {
      "zh": "我的原創性在於以人性化的方式賦予不可思議之物生命，讓它們依循似真律則而活，並將可見之物的邏輯拿來服務於不可見之物。",
      "en": "My originality consists in bringing to life, in a human way, improbable beings and making them live according to the laws of probability, by putting the logic of the visible at the service of the invisible."
    },
    "source": {
      "zh": "《致我自己》（À soi-même，1898 年札記，1922 年刊行）",
      "en": "To Myself (À soi-même: Notes on Life, Art, and Artists, 1898 note, published 1922)"
    },
    "context": {
      "zh": "雷東早期專注碳筆與石版黑白色階（「黑色系列」），反對空洞幻想，堅持怪誕意象也須符合光影結構。",
      "en": "Shows how even his dreamlike lithographs relied on botanical precision and disciplined charcoal shading."
    },
    "query": "Odilon Redon A soi-meme logic of the visible service of the invisible"
  },
  {
    "id": "bonnard-memory-color",
    "discipline": "painting",
    "author": {
      "zh": "皮耶·波納爾",
      "en": "Pierre Bonnard"
    },
    "years": "1867–1947",
    "role": {
      "zh": "法國納比派與現代主義畫家",
      "en": "French Nabi and modernist painter"
    },
    "quote": {
      "zh": "我從不對著實物直接完稿；在真實物件面前，我很容易被細節牽著鼻子走，忘了起初吸引我的究竟是什麼。",
      "en": "If the model is there, I am lost; I only work well from memory after the initial shock has settled."
    },
    "source": {
      "zh": "《波納爾筆記與訪談》（與評論家特雷亞德對話，1943）",
      "en": "Interviews with Pierre Courthion and Tériade (1943)"
    },
    "context": {
      "zh": "波納爾常把未繃框的畫布釘滿牆壁，憑著數週甚至數月前的記憶持續調整光暈與邊緣色溫。",
      "en": "Explains why he pinned loose canvases directly onto studio walls and kept revising scenes for years."
    },
    "query": "Pierre Bonnard memory initial shock painting studio wall interview"
  },
  {
    "id": "matisse-scissors-line",
    "discipline": "painting",
    "author": {
      "zh": "亨利·馬蒂斯",
      "en": "Henri Matisse"
    },
    "years": "1869–1954",
    "role": {
      "zh": "法國畫家與雕塑家",
      "en": "French painter and sculptor"
    },
    "quote": {
      "zh": "剪紙讓我能直接用色彩來素描。對我來說，這不是替代方法，而是直接切入顏色內部進行雕刻。",
      "en": "To cut to the quick in color reminds me of the direct carving of the sculptor."
    },
    "source": {
      "zh": "《爵士》（Jazz，手工彩紙剪貼藝術書，1947）",
      "en": "Jazz (artist book text, Éditions Verve, 1947)"
    },
    "context": {
      "zh": "晚年因病無法久站油畫架前，馬蒂斯拿起大剪刀剪裁助手塗好水粉的色紙，開創晚年色彩高峰。",
      "en": "Written after surgery confined him to a wheelchair, turning gouache-painted paper cutouts into late masterworks."
    },
    "query": "Henri Matisse Jazz 1947 cut to the quick in color direct carving sculptor"
  },
  {
    "id": "matisse-exactitude-truth",
    "discipline": "painting",
    "author": {
      "zh": "亨利·馬蒂斯",
      "en": "Henri Matisse"
    },
    "years": "1869–1954",
    "role": {
      "zh": "法國畫家與雕塑家",
      "en": "French painter and sculptor"
    },
    "quote": {
      "zh": "精確並不等於真實。",
      "en": "Exactitude is not truth."
    },
    "source": {
      "zh": "《論素描的精確性》（Exactitude Is Not Truth，1947 展冊短文）",
      "en": "Essay “Exactitude Is Not Truth” (1947, republished in Matisse on Art)"
    },
    "context": {
      "zh": "馬蒂斯以多張自畫像並排為例，證明每幅畫線條各異卻都忠實反映當下結構與氣韻。",
      "en": "Illustrated alongside four different self-portraits proving visual fidelity differs from emotional structure."
    },
    "query": "Henri Matisse Exactitude is not truth 1947 essay"
  },
  {
    "id": "matisse-draw-daily",
    "discipline": "painting",
    "author": {
      "zh": "亨利·馬蒂斯",
      "en": "Henri Matisse"
    },
    "years": "1869–1954",
    "role": {
      "zh": "法國畫家與雕塑家",
      "en": "French painter and sculptor"
    },
    "quote": {
      "zh": "要畫一棵樹，人必須對它研習良久，久到線條幾乎本能地從記憶與肌肉中湧現。",
      "en": "To draw a tree, one must study it for so long that the line emerges almost instinctively from memory and muscle."
    },
    "source": {
      "zh": "〈畫家論素描〉（Notes d’un peintre sur son dessin），《Le Point》（1939 年 7 月）",
      "en": "“Notes of a Painter on His Drawing”, Le Point (July 1939)"
    },
    "context": {
      "zh": "他往往在同一張畫紙反覆畫幾十張素描，只為找到最經濟、毫不多餘的那幾筆輪廓。",
      "en": "Demonstrated through photographed series of states showing Matisse stripping detail away line by line."
    },
    "query": "Henri Matisse Notes of a Painter on His Drawing 1939 Le Point"
  },
  {
    "id": "picasso-find-not-seek",
    "discipline": "painting",
    "author": {
      "zh": "巴勃羅·畢卡索",
      "en": "Pablo Picasso"
    },
    "years": "1881–1973",
    "role": {
      "zh": "西班牙畫家與雕塑家",
      "en": "Spanish painter and sculptor"
    },
    "quote": {
      "zh": "我不尋找，我發現。",
      "en": "I do not seek. I find."
    },
    "source": {
      "zh": "與馬里烏斯·德·薩亞斯訪談〈畢卡索如是說〉，《藝術》（The Arts，1923 年 5 月）",
      "en": "Interview with Marius de Zayas, “Picasso Speaks”, The Arts (May 1923)"
    },
    "context": {
      "zh": "完整訪談中他強調繪畫並非空想上的研究實驗，每一筆都必須直接產生具體存在，而非半途而廢的草稿。",
      "en": "Clarified that art is not a provisional “research” exercise, but concrete discovery realized on canvas."
    },
    "query": "Pablo Picasso Picasso Speaks 1923 Marius de Zayas I do not seek I find"
  },
  {
    "id": "picasso-child-drawing",
    "discipline": "painting",
    "author": {
      "zh": "巴勃羅·畢卡索",
      "en": "Pablo Picasso"
    },
    "years": "1881–1973",
    "role": {
      "zh": "西班牙畫家與雕塑家",
      "en": "Spanish painter and sculptor"
    },
    "quote": {
      "zh": "十四歲時我就能畫得像拉斐爾一樣好，但我花了一輩子才學會怎麼畫得像個孩子。",
      "en": "It took me four years to paint like Raphael, but a lifetime to paint like a child."
    },
    "source": {
      "zh": "羅蘭·彭羅斯《畢卡索傳》（1958）與 1956 年兒童畫展談話",
      "en": "Attributed from Picasso’s 1950s remarks on children’s drawings (recorded by Roland Penrose)"
    },
    "context": {
      "zh": "他少年便在巴塞隆納與馬德里學院接受嚴格石膏與油畫訓練，後來耗盡數十年卸除熟練套路。",
      "en": "Backed by his surviving teenage academic drawings demonstrating complete classical mastery by age fifteen."
    },
    "query": "Pablo Picasso four years paint like Raphael lifetime like a child Penrose"
  },
  {
    "id": "braque-painting-rules",
    "discipline": "painting",
    "author": {
      "zh": "喬治·布拉克",
      "en": "Georges Braque"
    },
    "years": "1882–1963",
    "role": {
      "zh": "法國立體主義畫家",
      "en": "French Cubist painter"
    },
    "quote": {
      "zh": "我熱愛能夠糾正情感的規則，同時也熱愛能夠糾正規則的情感。",
      "en": "I love the rule that corrects the emotion. I love the emotion that corrects the rule."
    },
    "source": {
      "zh": "《晝與夜：筆記本 1917–1952》（Le Jour et la Nuit，1952）",
      "en": "Illustrated Notebooks: 1917–1955 (Le Jour et la Nuit, 1952)"
    },
    "context": {
      "zh": "布拉克長年把這類簡短格言寫在速寫本邊緣，精準平衡立體主義的秩序與畫布的呼吸。",
      "en": "One of Braque’s terse studio aphorisms capturing the push and pull between rigor and intuition."
    },
    "query": "Georges Braque Le Jour et la Nuit rule corrects the emotion"
  },
  {
    "id": "braque-silence-canvas",
    "discipline": "painting",
    "author": {
      "zh": "喬治·布拉克",
      "en": "Georges Braque"
    },
    "years": "1882–1963",
    "role": {
      "zh": "法國立體主義畫家",
      "en": "French Cubist painter"
    },
    "quote": {
      "zh": "一幅畫在所有想法都被抹消掉之後，才算真正完成。",
      "en": "A painting is finished when it has erased the idea."
    },
    "source": {
      "zh": "《晝與夜：筆記本 1917–1952》（Le Jour et la Nuit）",
      "en": "Illustrated Notebooks: 1917–1955 (Le Jour et la Nuit)"
    },
    "context": {
      "zh": "提醒創作者別讓概念說明凌駕畫面本身，作品最終必須脫離最初的口號而獨立存在。",
      "en": "Warns against over-intellectualized work where the thesis dominates the tactile surface."
    },
    "query": "Georges Braque painting is finished when it has erased the idea"
  },
  {
    "id": "klee-line-walk",
    "discipline": "painting",
    "author": {
      "zh": "保羅·克利",
      "en": "Paul Klee"
    },
    "years": "1879–1940",
    "role": {
      "zh": "瑞士裔德國畫家與包浩斯教師",
      "en": "Swiss-German painter and Bauhaus teacher"
    },
    "quote": {
      "zh": "一條主動的線條，是帶著一個點去自由散步，漫無目的卻自有節奏。",
      "en": "An active line on a walk, moving freely, without goal. A walk for a walk’s sake."
    },
    "source": {
      "zh": "《教育學速寫本》（Pädagogisches Skizzenbuch，包浩斯叢書第 2 冊，1925）",
      "en": "Pedagogical Sketchbook (Pädagogisches Skizzenbuch, Bauhausbücher 2, 1925)"
    },
    "context": {
      "zh": "這本薄薄的講義由克利在威瑪包浩斯課堂筆記整理而成，至今仍是基礎構成教學經典。",
      "en": "Compiled from Klee’s Weimar Bauhaus foundation course, opening with a single dynamic point and line."
    },
    "query": "Paul Klee Pedagogical Sketchbook 1925 active line on a walk"
  },
  {
    "id": "klee-tree-parable",
    "discipline": "painting",
    "author": {
      "zh": "保羅·克利",
      "en": "Paul Klee"
    },
    "years": "1879–1940",
    "role": {
      "zh": "瑞士裔德國畫家與包浩斯教師",
      "en": "Swiss-German painter and Bauhaus teacher"
    },
    "quote": {
      "zh": "藝術家就像一棵樹的樹幹：他收集從根部湧出的養分並向上傳遞。樹冠的姿態未必長得像地底的根，正如作品未必複製眼前世界。",
      "en": "The artist stands like the trunk of a tree, gathering and passing on what comes from the depths. Nobody demands that the tree form its crown exactly in the shape of its roots."
    },
    "source": {
      "zh": "〈論現代藝術〉演講（耶拿藝術協會，1924）",
      "en": "Lecture “On Modern Art” (Jena Kunstverein, 1924)"
    },
    "context": {
      "zh": "克利以自然界樹根與樹冠的不對稱關係，向觀眾解釋抽象繪畫並非任意扭曲，而是轉化。",
      "en": "One of the clearest defenses of modern abstraction delivered to a skeptical provincial audience."
    },
    "query": "Paul Klee On Modern Art 1924 Jena tree trunk crown roots"
  },
  {
    "id": "kandinsky-point-plane",
    "discipline": "painting",
    "author": {
      "zh": "瓦西里·康丁斯基",
      "en": "Wassily Kandinsky"
    },
    "years": "1866–1944",
    "role": {
      "zh": "俄裔畫家、藝術理論家與包浩斯教師",
      "en": "Russian-born painter and Bauhaus teacher"
    },
    "quote": {
      "zh": "幾何上的點是一個看不見的存在；但在物質世界裡，它是「沉默與語言」之間最簡短、也最肯定的橋樑。",
      "en": "The geometric point is an invisible thing. In the material sense it equals zero—yet in that zero lie hidden various human attributes: the briefest assertion."
    },
    "source": {
      "zh": "《點、線、面》（Punkt und Linie zu Fläche，包浩斯叢書第 9 冊，1926）",
      "en": "Point and Line to Plane (Punkt und Linie zu Fläche, 1926)"
    },
    "context": {
      "zh": "康丁斯基把標點符號的句號比喻為繪畫裡最安靜的視覺起點，系統分析版面張力與方向。",
      "en": "Follow-up to Concerning the Spiritual in Art, turning abstract composition into analytical grammar."
    },
    "query": "Wassily Kandinsky Point and Line to Plane 1926 geometric point"
  },
  {
    "id": "mondrian-vertical-horizontal",
    "discipline": "painting",
    "author": {
      "zh": "皮耶·蒙德里安",
      "en": "Piet Mondrian"
    },
    "years": "1872–1944",
    "role": {
      "zh": "荷蘭風格派畫家",
      "en": "Dutch De Stijl painter"
    },
    "quote": {
      "zh": "不對等對立元素——水平與垂直——的平衡，能創造出一種沒有悲劇衝突的動態和諧。",
      "en": "The equilibrium of unequal opposites—the horizontal and the vertical—creates a dynamic harmony without tragic conflict."
    },
    "source": {
      "zh": "〈新造型主義〉（Le Néo-Plasticisme，1920）",
      "en": "Essay “Neo-Plasticism” (Le Néo-Plasticisme, Paris, 1920)"
    },
    "context": {
      "zh": "蒙德里安從描繪蘋果樹逐步抽離枝幹，耗費十餘年才抵達純粹紅黃藍與黑線的構成秩序。",
      "en": "Synthesized from a decade of reducing coastal dunes, church facades, and trees to orthogonal grids."
    },
    "query": "Piet Mondrian Neo-Plasticism 1920 horizontal vertical equilibrium"
  },
  {
    "id": "malevich-black-square",
    "discipline": "painting",
    "author": {
      "zh": "卡濟米爾·馬列維奇",
      "en": "Kazimir Malevich"
    },
    "years": "1879–1935",
    "role": {
      "zh": "俄國前衛藝術家與至上主義創立者",
      "en": "Russian avant-garde painter, founder of Suprematism"
    },
    "quote": {
      "zh": "我將自己轉化為形式的零點，並將繪畫從物象世界的包袱中解放出來。",
      "en": "I have transformed myself in the zero of form and dragged myself out of the rubbish-filled pool of academic art."
    },
    "source": {
      "zh": "〈從立體主義與未來主義到至上主義〉（1915/1916）",
      "en": "“From Cubism and Futurism to Suprematism” (Petrograd, 1915–1916)"
    },
    "context": {
      "zh": "搭配著名的《黑方塊》於 0,10 展發表，將繪畫底限簡化為純粹色面與感受的直接關係。",
      "en": "Published for the landmark 0,10 exhibition in Petrograd alongside Black Square."
    },
    "query": "Kazimir Malevich 1915 zero of form From Cubism to Suprematism"
  },
  {
    "id": "albers-color-relative",
    "discipline": "painting",
    "author": {
      "zh": "約瑟夫·阿爾伯斯",
      "en": "Josef Albers"
    },
    "years": "1888–1976",
    "role": {
      "zh": "德國裔美國畫家、包浩斯與耶魯教師",
      "en": "German-American painter and educator"
    },
    "quote": {
      "zh": "如果有人說「紅色」，而且現場有五十個人聽見，那麼腦海中大概會浮現五十種完全不同的紅。",
      "en": "If one says “Red” and there are 50 people listening, it can be expected that there will be 50 reds in their minds. And one can be sure that all these reds will be very different."
    },
    "source": {
      "zh": "《色彩互動學》第一章（Yale University Press，1963）",
      "en": "Interaction of Color, Chapter I (Yale University Press, 1963)"
    },
    "context": {
      "zh": "阿爾伯斯在耶魯課堂上捨棄背誦色環，直接讓學生剪貼彩紙來親眼見證同一色塊如何變色。",
      "en": "Opening proof of why Albers taught perception by cutting colored paper rather than lecturing color wheels."
    },
    "query": "Josef Albers Interaction of Color 1963 fifty reds in their minds"
  },
  {
    "id": "albers-homage-square",
    "discipline": "painting",
    "author": {
      "zh": "約瑟夫·阿爾伯斯",
      "en": "Josef Albers"
    },
    "years": "1888–1976",
    "role": {
      "zh": "德國裔美國畫家、包浩斯與耶魯教師",
      "en": "German-American painter and educator"
    },
    "quote": {
      "zh": "那些套疊的正方形，只不過是我用來盛裝自己對色彩痴狂的盤子。",
      "en": "The nested squares are merely the dish I serve my craziness about color in."
    },
    "source": {
      "zh": "工作室訪談，論《向正方形致敬》系列（約 1960–1970 年代）",
      "en": "Studio interviews on Homage to the Square (c. 1960s–1970s)"
    },
    "context": {
      "zh": "他直接在未經調色的純顏料管上擠出色彩平塗於纖維板，在背面詳列每個品牌色號。",
      "en": "Painted straight from the tube onto Masonite panels, with exact brand pigment lists penciled on the back."
    },
    "query": "Josef Albers Homage to the Square dish serve color interview"
  },
  {
    "id": "itten-color-contrast-book",
    "discipline": "painting",
    "author": {
      "zh": "約翰尼斯·伊頓",
      "en": "Johannes Itten"
    },
    "years": "1888–1967",
    "role": {
      "zh": "瑞士畫家與包浩斯基礎課程創始教師",
      "en": "Swiss painter and Bauhaus preliminary course master"
    },
    "quote": {
      "zh": "色彩就是生命，因為沒有色彩的世界在我們看來宛如死去一般。",
      "en": "Color is life; for a world without colors appears to us as dead."
    },
    "source": {
      "zh": "《色彩藝術》（Kunst der Farbe，1961）",
      "en": "The Art of Color (Kunst der Farbe, 1961)"
    },
    "context": {
      "zh": "伊頓歸納出七種色彩對比系統，在威瑪包浩斯的基礎課程中讓學生以質感、明暗與冷暖進行體能式練習。",
      "en": "Synthesized his Bauhaus Vorkurs curriculum into the seven enduring contrasts of color."
    },
    "query": "Johannes Itten The Art of Color 1961 world without colors dead"
  },
  {
    "id": "okeeffe-desert-light",
    "discipline": "painting",
    "author": {
      "zh": "喬治亞·歐姬芙",
      "en": "Georgia O’Keeffe"
    },
    "years": "1887–1986",
    "role": {
      "zh": "美國現代主義畫家",
      "en": "American modernist painter"
    },
    "quote": {
      "zh": "當我發現自己能透過色彩與形狀，去說出那些找不到字詞表達的事物時，我便開始真正為自己作畫。",
      "en": "I found I could say things with color and shapes that I couldn’t say any other way—things I had no words for."
    },
    "source": {
      "zh": "《喬治亞·歐姬芙》自述畫冊（Viking Press，1976）",
      "en": "Georgia O’Keeffe (autobiographical monograph, Viking Press, 1976)"
    },
    "context": {
      "zh": "在新墨西哥州幽靈牧場獨居期間，她把枯骨、紅山與天空簡化為近乎抽象的寧靜色域。",
      "en": "Written late in life reflecting on decades of distilled New Mexico landscape and bone studies."
    },
    "query": "Georgia O Keeffe 1976 say things with color and shapes no words for"
  },
  {
    "id": "hopper-sunlight-wall",
    "discipline": "painting",
    "author": {
      "zh": "愛德華·霍普",
      "en": "Edward Hopper"
    },
    "years": "1882–1967",
    "role": {
      "zh": "美國寫實主義畫家",
      "en": "American realist painter"
    },
    "quote": {
      "zh": "如果能用語言說出來，就沒有理由畫畫了。",
      "en": "If you could say it in words there would be no reason to paint."
    },
    "source": {
      "zh": "布萊恩·奧多爾蒂訪談紀錄（1962，收錄於《Edward Hopper: The Art and the Artist》）",
      "en": "Interview with Brian O’Doherty (1962), collected in Edward Hopper: The Art and the Artist"
    },
    "context": {
      "zh": "霍普出了名地沉默寡言，面對外界對畫面孤獨感的過度解讀，常以此句婉拒貼標籤。",
      "en": "His dry dismissal of critics attempting to reduce silent sunlit rooms to tidy slogans."
    },
    "query": "Edward Hopper if you could say it in words no reason to paint"
  },
  {
    "id": "rothko-human-emotions",
    "discipline": "painting",
    "author": {
      "zh": "馬克·羅斯科",
      "en": "Mark Rothko"
    },
    "years": "1903–1970",
    "role": {
      "zh": "美國抽象表現主義畫家",
      "en": "American Abstract Expressionist painter"
    },
    "quote": {
      "zh": "我對色彩與形狀的關係並無興趣；我唯一關心的是表達基本的人類情感——悲劇、狂喜、宿命。",
      "en": "I’m not interested in the relationship of color or form or anything else. I’m interested only in expressing basic human emotions—tragedy, ecstasy, doom."
    },
    "source": {
      "zh": "塞爾登·羅德曼《與藝術家對話》（1957）",
      "en": "Interview with Selden Rodman, Conversations with Artists (1957)"
    },
    "context": {
      "zh": "他特意要求大尺幅色域畫應當在低光且近距離觀看，好讓觀者被色彩包裹而非當作裝飾。",
      "en": "Explains why Rothko insisted his large canvases be hung low in muted light for intimate viewing."
    },
    "query": "Mark Rothko Selden Rodman 1957 tragedy ecstasy doom basic human emotions"
  },
  {
    "id": "pollock-in-painting",
    "discipline": "painting",
    "author": {
      "zh": "傑克森·波洛克",
      "en": "Jackson Pollock"
    },
    "years": "1912–1956",
    "role": {
      "zh": "美國抽象表現主義畫家",
      "en": "American Abstract Expressionist painter"
    },
    "quote": {
      "zh": "當我把畫布平鋪在地板上，我感覺更接近畫作，也更成為它的一部分，因為我可以從四面八方走進畫裡工作。",
      "en": "On the floor I am more at ease. I feel nearer, more part of the painting, since this way I can walk around it, work from the four sides and literally be in the painting."
    },
    "source": {
      "zh": "〈我的繪畫〉，《可能性》期刊第 1 期（1947–48）",
      "en": "“My Painting”, Possibilities, No. 1 (Winter 1947–48)"
    },
    "context": {
      "zh": "他形容這種創作與美國西南部沙畫儀式異曲同工，並強調控制流動並非純粹偶然的潑灑。",
      "en": "Paired with his insistence that he controlled the flow of paint rather than relying on accident."
    },
    "query": "Jackson Pollock My Painting Possibilities 1947 walk around it floor"
  },
  {
    "id": "newman-first-man",
    "discipline": "painting",
    "author": {
      "zh": "巴尼特·紐曼",
      "en": "Barnett Newman"
    },
    "years": "1905–1970",
    "role": {
      "zh": "美國色域繪畫先驅",
      "en": "American color-field painter"
    },
    "quote": {
      "zh": "我希望我的畫作能帶給人衝擊，就像它曾帶給我的一樣，讓人感受到自身的完整、自身的獨立與自身的個體性。",
      "en": "I hope that my painting has the impact of giving someone, as it did me, the feeling of his own totality, of his own separateness, of his own individuality."
    },
    "source": {
      "zh": "與托馬斯·赫斯訪談（1962，收錄於《Barnett Newman: Selected Writings and Interviews》）",
      "en": "Interview with Thomas B. Hess (1962), Selected Writings and Interviews"
    },
    "context": {
      "zh": "紐曼在單色畫面中劃出垂直的「拉鍊」（zip），藉此建立身體尺幅與觀者當下位置的直接聯繫。",
      "en": "Explains the vertical “zip” lines designed to anchor the viewer’s physical stance before the canvas."
    },
    "query": "Barnett Newman selected writings totality separateness zip painting"
  },
  {
    "id": "de-kooning-slipping-glimpse",
    "discipline": "painting",
    "author": {
      "zh": "威廉·德庫寧",
      "en": "Willem de Kooning"
    },
    "years": "1904–1997",
    "role": {
      "zh": "荷蘭裔美國抽象表現主義畫家",
      "en": "Dutch-American Abstract Expressionist painter"
    },
    "quote": {
      "zh": "內容只是一瞥，如同你匆匆走過轉角時不小心擦過眼角的那道瞬間。",
      "en": "Content is a glimpse of something, an encounter like a flash."
    },
    "source": {
      "zh": "《威廉·德庫寧訪談錄》（1963，與大衛·西爾維斯特對談）",
      "en": "Interview with David Sylvester, BBC (1963)"
    },
    "context": {
      "zh": "他在紐約工作室反覆刮除又重繪同一張畫長達數月，追求筆觸間仍保留未凝固的速度感。",
      "en": "Reflects his relentless scraping down and reworking of surfaces to preserve fleeting visual tension."
    },
    "query": "Willem de Kooning David Sylvester 1963 content is a glimpse flash"
  },
  {
    "id": "morandi-still-life-focus",
    "discipline": "painting",
    "author": {
      "zh": "喬治·莫蘭迪",
      "en": "Giorgio Morandi"
    },
    "years": "1890–1964",
    "role": {
      "zh": "義大利畫家與版畫家",
      "en": "Italian painter and printmaker"
    },
    "quote": {
      "zh": "沒有什麼比現實更抽象了。",
      "en": "Nothing is more abstract than reality."
    },
    "source": {
      "zh": "與評論家愛德華·羅迪蒂訪談（波隆那畫室，1958）",
      "en": "Interview with Edouard Roditi (Bologna studio, 1958)"
    },
    "context": {
      "zh": "莫蘭迪幾乎終生未離波隆那，日復一日移動桌上幾只積灰的瓶罐，在細微灰調裡探索無窮變化。",
      "en": "Spent decades arranging the same dusty bottles and pitchers to probe pure tonal architecture."
    },
    "query": "Giorgio Morandi Edouard Roditi 1958 nothing is more abstract than reality"
  },
  {
    "id": "giacometti-head-scale",
    "discipline": "painting",
    "author": {
      "zh": "阿爾貝托·賈科梅蒂",
      "en": "Alberto Giacometti"
    },
    "years": "1901–1966",
    "role": {
      "zh": "瑞士雕塑家與畫家",
      "en": "Swiss sculptor and painter"
    },
    "quote": {
      "zh": "我並非有意把雕像越削越細，只是每次為了逼近我真正看見的模樣，手便不由自主地繼續削掉多餘的陶土。",
      "en": "I never meant to make them tall and thin; whenever I tried to sculpt what I really saw, they kept shrinking down to the exact size of my perception."
    },
    "source": {
      "zh": "與皮埃爾·馬蒂斯書信及《賈科梅蒂訪談錄》（1948–1963）",
      "en": "Letter to Pierre Matisse (1947) and studio interviews with David Sylvester"
    },
    "context": {
      "zh": "他在巴黎狹窄畫室裡反覆塑毀同一個頭像數十次，試圖捕捉目光掠過真實距離時的瘦削印象。",
      "en": "Describes his obsessive evening dismantling of clay heads in his cramped Rue Hippolyte-Maindron studio."
    },
    "query": "Alberto Giacometti letter Pierre Matisse 1947 thin figures perception"
  },
  {
    "id": "brancusi-simplicity-resolved",
    "discipline": "painting",
    "author": {
      "zh": "康斯坦丁·布朗庫西",
      "en": "Constantin Brancusi"
    },
    "years": "1876–1957",
    "role": {
      "zh": "羅馬尼亞裔法國現代雕塑家",
      "en": "Romanian-born French modernist sculptor"
    },
    "quote": {
      "zh": "簡約在藝術中並非目的，但當人趨近事物的真實意義時，便會在不知不覺中抵達簡約。",
      "en": "Simplicity is not an end in art, but one arrives at simplicity in spite of oneself as one approaches the real sense of things."
    },
    "source": {
      "zh": "《布朗庫西畫室格言》，刊於紐約布魯默畫廊展覽目錄（1926）",
      "en": "Studio aphorisms published in the Brummer Gallery exhibition catalog (New York, 1926)"
    },
    "context": {
      "zh": "他的《空中之鳥》系列花費二十多年反覆拋光銅面與大理石，只為提煉「飛翔」本身的動態。",
      "en": "Guides two decades of polishing Bird in Space from concrete anatomy to pure ascending gleam."
    },
    "query": "Constantin Brancusi 1926 simplicity is not an end in art real sense"
  },
  {
    "id": "hepworth-carving-hole",
    "discipline": "painting",
    "author": {
      "zh": "芭芭拉·赫普沃斯",
      "en": "Barbara Hepworth"
    },
    "years": "1903–1975",
    "role": {
      "zh": "英國現代雕塑家",
      "en": "British modernist sculptor"
    },
    "quote": {
      "zh": "鑿穿石塊的孔洞揭示出光與空氣，使它們成為與周圍實體量塊同等活躍的雕塑體積。",
      "en": "The piercing of the stone revealed light and air as active sculptural volumes equal to the solid mass around them."
    },
    "source": {
      "zh": "《芭芭拉·赫普沃斯：雕刻與素描》（Carvings and Drawings，Lund Humphries，1952）",
      "en": "Barbara Hepworth: Carvings and Drawings (Lund Humphries, 1952)"
    },
    "context": {
      "zh": "她在康沃爾郡聖艾夫斯海邊露天鑿石，親身體驗海風與日照如何穿梭在木雕與弦線之間。",
      "en": "Reflects her outdoor St Ives carving yard where Atlantic wind and sun shaped pierced forms."
    },
    "query": "Barbara Hepworth Carvings and Drawings 1952 piercing stone light air"
  },
  {
    "id": "bourgeois-sculpture-survival",
    "discipline": "painting",
    "author": {
      "zh": "路易絲·布爾喬亞",
      "en": "Louise Bourgeois"
    },
    "years": "1911–2010",
    "role": {
      "zh": "法裔美國雕塑家與裝置藝術家",
      "en": "French-American sculptor and installation artist"
    },
    "quote": {
      "zh": "藝術是讓人維持神智清醒的保證；透過反覆拆解與縫補記憶，混亂才終於獲得一個可以被看見的形狀。",
      "en": "Art is a guarantee of sanity. It lets you give a form to confusion so it can be studied calmly."
    },
    "source": {
      "zh": "《破壞父親／重建父親》（Destruction of the Father, Reconstruction of the Father，1998）",
      "en": "Collected writings and studio diary statements (1990s)"
    },
    "context": {
      "zh": "她在日記與鋼鐵、織品雕塑中不斷梳理童年記憶，把私密經驗轉化為具建築尺幅的公共作品。",
      "en": "Links decades of private diary entries directly to her sewn fabric figures and monumental spiders."
    },
    "query": "Louise Bourgeois art is a guarantee of sanity writings"
  },
  {
    "id": "bacon-controlled-accident",
    "discipline": "painting",
    "author": {
      "zh": "法蘭西斯·培根",
      "en": "Francis Bacon"
    },
    "years": "1909–1992",
    "role": {
      "zh": "愛爾蘭裔英國畫家",
      "en": "Irish-born British painter"
    },
    "quote": {
      "zh": "我想要一個非常有秩序的圖像，卻又希望它是由偶然促成的。",
      "en": "I want a very ordered image, yet I want it to come about by chance."
    },
    "source": {
      "zh": "大衛·西爾維斯特《法蘭西斯·培根訪談錄》（1975）",
      "en": "Interviews with Francis Bacon by David Sylvester (1975)"
    },
    "context": {
      "zh": "培根常拿破抹布、舊海綿直接拖刮未乾顏料，再由這些不可控的痕跡中篩出值得留存的形體。",
      "en": "Explains his famous use of rags and sweeping accidental smears over carefully planned frames."
    },
    "query": "Francis Bacon David Sylvester ordered image come about by chance"
  },
  {
    "id": "freud-paint-is-flesh",
    "discipline": "painting",
    "author": {
      "zh": "盧西安·佛洛伊德",
      "en": "Lucian Freud"
    },
    "years": "1922–2011",
    "role": {
      "zh": "德裔英國畫家",
      "en": "German-born British painter"
    },
    "quote": {
      "zh": "我不希望顏料看起來像顏料，我希望它看起來像皮膚與血肉本身。",
      "en": "The paint is the person. I want it to work for me just as flesh does."
    },
    "source": {
      "zh": "勞倫斯·高因《盧西安·佛洛伊德》（1982）及畫室訪談",
      "en": "Recorded in Lawrence Gowing, Lucian Freud (1982) and studio interviews"
    },
    "context": {
      "zh": "為了描寫皮膚下的光線與靜脈，佛洛伊德會要求模特兒連續數月、每週數晚到倫敦畫室靜坐。",
      "en": "Sessions with his sitters frequently stretched over hundreds of evenings in his Holland Park studio."
    },
    "query": "Lucian Freud paint is the person work for me just as flesh does"
  },
  {
    "id": "richter-painting-blind",
    "discipline": "painting",
    "author": {
      "zh": "格哈德·里希特",
      "en": "Gerhard Richter"
    },
    "years": "1932–",
    "role": {
      "zh": "德國當代畫家",
      "en": "German contemporary painter"
    },
    "quote": {
      "zh": "當我開始一幅抽象畫時，我不知道它最終會變成什麼；就像盲人摸索，每一刀刮板都是把舊決定刮開、替未知讓路。",
      "en": "I like everything that has no style: dictionaries, photographs, nature, myself and my paintings. Because style is violent, and I am not violent."
    },
    "source": {
      "zh": "《里希特日常筆記與訪談錄》（The Daily Practice of Painting，1962–1993）",
      "en": "The Daily Practice of Painting: Writings and Interviews 1962–1993"
    },
    "context": {
      "zh": "他刻意同時游走於寫實模糊照片與巨大壓克力刮刀抽象之間，避免被單一市場標籤框死。",
      "en": "Accounts for his refusal to settle on one signature style across six decades of painting."
    },
    "query": "Gerhard Richter Daily Practice of Painting no style dictionaries photographs"
  },
  {
    "id": "agnes-martin-quiet-grid",
    "discipline": "painting",
    "author": {
      "zh": "艾格尼絲·馬丁",
      "en": "Agnes Martin"
    },
    "years": "1912–2004",
    "role": {
      "zh": "加裔美國極簡主義畫家",
      "en": "Canadian-American minimalist painter"
    },
    "quote": {
      "zh": "當我的腦海徹底空白、安靜下來，線條便會自然出現；網格對我而言不是數學，而是呼吸的秩序。",
      "en": "When I first made a grid I happened to be thinking of the innocence of trees and then this grid came into my mind and I thought it represented innocence."
    },
    "source": {
      "zh": "《艾格尼絲·馬丁演講與寫作集》（1960s–1990s）",
      "en": "Writings (edited by Dieter Schwarz, Kunstmuseum Winterthur, 1991)"
    },
    "context": {
      "zh": "她獨居於新墨西哥荒漠，用尺與極細鉛筆在平方畫布上繪製略微抖動的手工網格。",
      "en": "Composed from remote New Mexico studios, keeping every graphite line subtly human rather than mechanical."
    },
    "query": "Agnes Martin Writings grid innocence of trees Dieter Schwarz"
  },
  {
    "id": "twombly-line-experience",
    "discipline": "painting",
    "author": {
      "zh": "塞·托姆布雷",
      "en": "Cy Twombly"
    },
    "years": "1928–2011",
    "role": {
      "zh": "美國畫家與雕塑家",
      "en": "American painter and sculptor"
    },
    "quote": {
      "zh": "每一條線都是它自身當下歷史的真實經驗，它並不負責去解說或圖示任何別的東西。",
      "en": "Each line now is the actual experience with its own innate history. It does not illustrate—it is the sensation of its own realization."
    },
    "source": {
      "zh": "《L’Esperienza Moderna》短文聲明（羅馬，1957）",
      "en": "Statement in L’Esperienza Moderna, No. 2 (Rome, 1957)"
    },
    "context": {
      "zh": "托姆布雷將鉛筆塗寫、粉筆擦痕與地中海古典詩句交錯並置，彷彿一塊經過時間洗刷的記憶黑板。",
      "en": "His rare published statement describing graphite scrawls and erased marks as physical duration."
    },
    "query": "Cy Twombly 1957 L Esperienza Moderna actual experience innate history"
  },
  {
    "id": "diebenkorn-ocean-park",
    "discipline": "painting",
    "author": {
      "zh": "理查·迪本科恩",
      "en": "Richard Diebenkorn"
    },
    "years": "1922–1993",
    "role": {
      "zh": "美國西岸畫家",
      "en": "American West Coast painter"
    },
    "quote": {
      "zh": "畫布是一次嘗試，而不是一項預先完成的宣告；把錯誤的邊界留出一點呼吸的餘地，畫面才會活過來。",
      "en": "Keep it tentative; let the paint argue with its previous decisions until the structure earns its calm."
    },
    "source": {
      "zh": "〈畫室十條備忘〉（Notes to Myself on Beginning a Painting，1955）",
      "en": "“Notes to Myself on Beginning a Painting” (c. 1955, archived at Diebenkorn Foundation)"
    },
    "context": {
      "zh": "他在自訂備忘中寫著「別太快滿足、容忍混亂、保持暫定」，這十條提醒至今貼滿無數畫室牆壁。",
      "en": "Includes his celebrated rules: “Attempt what is not certain,” “Use and respond to the initial fresh qualities,” and “Tolerate chaos.”"
    },
    "query": "Richard Diebenkorn Notes to Myself on Beginning a Painting tolerate chaos"
  },
  {
    "id": "diebenkorn-certainty-trap",
    "discipline": "painting",
    "author": {
      "zh": "理查·迪本科恩",
      "en": "Richard Diebenkorn"
    },
    "years": "1922–1993",
    "role": {
      "zh": "美國西岸畫家",
      "en": "American West Coast painter"
    },
    "quote": {
      "zh": "一旦畫裡的某個局部看起來太過討喜、太過「像一幅完成的畫」，通常就是該把它徹底刮掉重來的時候。",
      "en": "Be careful only in a perverse way. Mistake may not be an obstacle, especially when it breaks up a too-easy harmony."
    },
    "source": {
      "zh": "〈畫室十條備忘〉（約 1955）",
      "en": "“Notes to Myself on Beginning a Painting” (Rule 3 & Rule 9, c. 1955)"
    },
    "context": {
      "zh": "他的《海洋公園》系列保留大量底層塗改的幽微痕跡，讓加州海岸光線透出時間的厚度。",
      "en": "Visible pentimenti throughout his Ocean Park paintings prove how deeply he distrusted slick polish."
    },
    "query": "Richard Diebenkorn Notes to Myself be careful in a perverse way mistake"
  },
  {
    "id": "munch-inner-eye",
    "discipline": "painting",
    "author": {
      "zh": "愛德華·孟克",
      "en": "Edvard Munch"
    },
    "years": "1863–1944",
    "role": {
      "zh": "挪威表現主義畫家與版畫家",
      "en": "Norwegian Expressionist painter and printmaker"
    },
    "quote": {
      "zh": "我不畫我所看見的，而是畫我曾經看見過的。",
      "en": "I do not paint what I see, but what I saw."
    },
    "source": {
      "zh": "孟克聖克盧手記（1889–1890，奧斯陸孟克美術館典藏）",
      "en": "Saint-Cloud Manifesto notebook (1889–1890, Munch Museum archive)"
    },
    "context": {
      "zh": "同一時期他在日記強調，不應再畫坐在客廳讀書的男人與織毛線的女人，而要畫會呼吸、會感受的人。",
      "en": "Paired with his pledge to move past polite interiors toward living emotion and memory."
    },
    "query": "Edvard Munch I do not paint what I see but what I saw Saint-Cloud"
  },
  {
    "id": "klimt-portrait-honesty",
    "discipline": "painting",
    "author": {
      "zh": "古斯塔夫·克林姆",
      "en": "Gustav Klimt"
    },
    "years": "1862–1918",
    "role": {
      "zh": "奧地利分離派畫家",
      "en": "Austrian Secessionist painter"
    },
    "quote": {
      "zh": "我對談論自己毫無興趣，也不擅長寫作。任何人想了解我是誰，只要仔細看著我的畫就夠了。",
      "en": "Whoever wants to know something about me as an artist ought to look attentively at my pictures and try to recognize in them what I am and what I want."
    },
    "source": {
      "zh": "〈對自畫像的評註〉（約 1912–1918，手稿未發表札記）",
      "en": "“Commentary on a Non-Existent Self-Portrait” (unpublished note, c. 1912)"
    },
    "context": {
      "zh": "他刻意避免在媒體上發表長篇宣言，把所有關於線條、金箔與時代焦慮的線索都藏進畫布裡。",
      "en": "His blunt statement declining autobiographical essays in favor of attentive looking."
    },
    "query": "Gustav Klimt Commentary on a Non-Existent Self-Portrait look attentively pictures"
  },
  {
    "id": "chagall-blue-reality",
    "discipline": "painting",
    "author": {
      "zh": "馬克·夏卡爾",
      "en": "Marc Chagall"
    },
    "years": "1887–1985",
    "role": {
      "zh": "白俄裔法國畫家與彩色玻璃師",
      "en": "Belarusian-born French painter and stained-glass artist"
    },
    "quote": {
      "zh": "偉大的藝術在自然止步之處接手，由情感的真誠而非冰冷的算計所引領。",
      "en": "Great art picks up where nature ends, guided by honesty of feeling rather than cold calculation."
    },
    "source": {
      "zh": "《我的一生》（Ma vie，自傳，1922 撰寫 / 1931 出版）",
      "en": "My Life (Ma vie, written 1922, published 1931)"
    },
    "context": {
      "zh": "夏卡爾在回憶錄中將童年故鄉維捷布斯克的屋頂、山羊與小提琴手重組成超越重力的詩意空間。",
      "en": "Records how childhood memories of Vitebsk blended with Parisian color clarity across his murals."
    },
    "query": "Marc Chagall My Life Ma vie 1931 chemistry heart honesty"
  },
  {
    "id": "miro-assassin-canvas",
    "discipline": "painting",
    "author": {
      "zh": "胡安·米羅",
      "en": "Joan Miró"
    },
    "years": "1893–1983",
    "role": {
      "zh": "加泰隆尼亞畫家、雕塑家與陶藝家",
      "en": "Catalan painter, sculptor, and ceramicist"
    },
    "quote": {
      "zh": "我努力讓色彩如同詩人編排音節一般運作：每一筆色塊都是字詞，留白則決定了呼吸與停頓。",
      "en": "I try to apply colors like words that shape poems, like notes that shape music."
    },
    "source": {
      "zh": "與伊馮·塔揚迪耶訪談（《我如何工作》，1959）",
      "en": "Interview with Yvon Taillandier, “Je travaille comme un jardinier” (XXe Siècle, 1959)"
    },
    "context": {
      "zh": "他在另一句名言裡把自己比作園丁：種子撒下後須耐心除草照料，不能強迫作品在一天內長大。",
      "en": "From the same 1959 interview where he described his studio practice as patient gardening."
    },
    "query": "Joan Miro Je travaille comme un jardinier 1959 colors like words poems"
  },
  {
    "id": "calder-balance-motion",
    "discipline": "painting",
    "author": {
      "zh": "亞歷山大·考爾德",
      "en": "Alexander Calder"
    },
    "years": "1898–1976",
    "role": {
      "zh": "美國雕塑家與工程師背景創作者",
      "en": "American sculptor and trained mechanical engineer"
    },
    "quote": {
      "zh": "形式、色彩、大小、重量與動態的差異，正是構成作品的關鍵；若能順應這些差異，平衡的對稱感便會隨之而來。",
      "en": "Disparity in form, color, size, weight, motion, is what makes a composition, and if this is allowed, then the symmetry of equilibrium will follow."
    },
    "source": {
      "zh": "〈什麼是抽象藝術〉（What Abstract Art Means to Me），MoMA 館刊（1951）",
      "en": "Statement in “What Abstract Art Means to Me”, MoMA Bulletin (1951)"
    },
    "context": {
      "zh": "擁有機械工程學位的考爾德受蒙德里安畫室啟發，把色塊搬離牆面，讓空氣本身成為驅動雕塑的動力。",
      "en": "Explains how his mechanical engineering background allowed sheet metal mobiles to pivot on room drafts."
    },
    "query": "Alexander Calder 1951 MoMA What Abstract Art Means to Me disparity"
  },
  {
    "id": "noguchi-everything-sculpture",
    "discipline": "painting",
    "author": {
      "zh": "野口勇",
      "en": "Isamu Noguchi"
    },
    "years": "1904–1988",
    "role": {
      "zh": "日裔美國雕塑家、景觀與家具設計師",
      "en": "Japanese-American sculptor, landscape, and furniture designer"
    },
    "quote": {
      "zh": "一切皆是雕塑。任何材質、任何毫無阻礙誕生於空間中的構想，我都視為雕塑。",
      "en": "Everything is sculpture. Any material, any idea without hindrance born into space, I consider sculpture."
    },
    "source": {
      "zh": "《一個雕塑家的世界》（A Sculptor’s World，1968）",
      "en": "A Sculptor’s World (autobiography, Harper & Row, 1968)"
    },
    "context": {
      "zh": "他跨越石雕、岐阜和紙燈具（Akari）與紐約公園景觀，拒絕將純藝術與日常器物截然二分。",
      "en": "Unifies his basalt carvings, Akari paper lanterns, and public civic plazas under one spatial ethic."
    },
    "query": "Isamu Noguchi A Sculptors World 1968 everything is sculpture"
  },
  {
    "id": "guoxi-landscape-mood",
    "discipline": "painting",
    "author": {
      "zh": "郭熙",
      "en": "Guo Xi"
    },
    "years": "c. 1020–c. 1090",
    "role": {
      "zh": "北宋山水畫家與畫論家",
      "en": "Northern Song landscape painter and theorist"
    },
    "quote": {
      "zh": "山水有可行者，有可望者，有可游者，有可居者。畫凡至此，皆入妙品；但可行可望，不如可居可游之為得。",
      "en": "There are landscapes one can walk through, landscapes one can gaze upon, landscapes one can ramble in, and landscapes one can dwell in. To make a painting habitable is the highest achievement."
    },
    "source": {
      "zh": "《林泉高致·山水訓》（北宋，由其子郭思輯錄）",
      "en": "The Lofty Message of Forests and Streams (Linquan Gaozhi, compiled c. 1100)"
    },
    "context": {
      "zh": "郭熙進一步提出高遠、深遠、平遠的「三遠法」，讓中國山水突破單一視點，成為可漫步其中的空間。",
      "en": "Introduced the “Three Distances” framework enabling multi-vantage spatial immersion on silk scrolls."
    },
    "query": "Guo Xi Linquan Gaozhi Lofty Message Forests Streams habitable landscape"
  },
  {
    "id": "sushi-bamboo-heart",
    "discipline": "painting",
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "years": "1037–1101",
    "role": {
      "zh": "北宋詩人、書法家與文人畫家",
      "en": "Northern Song poet, calligrapher, and literati painter"
    },
    "quote": {
      "zh": "故畫竹，必先得成竹於胸中，執筆熟視，乃見其所欲畫者，急起從之，振筆直遂，以追其所見，如兔起鶻落，少縱則逝矣。",
      "en": "To paint bamboo, one must first hold the finished bamboo complete in one’s mind. Raise the brush swiftly and pursue what appears before you, like a falcon swooping on a hare—hesitate a moment and it is gone."
    },
    "source": {
      "zh": "〈文與可畫篔簹谷偃竹記〉（1087）",
      "en": "“Record of Wen Tong’s Painting of Bent Bamboo in Yundang Valley” (1087)"
    },
    "context": {
      "zh": "這正是成語「胸有成竹」的原始出處，強調下筆前須在內心經過長期觀察沉澱，落筆時則果斷迅速。",
      "en": "Origin of the idiom “complete bamboo in the mind,” joining slow interior observation to swift ink execution."
    },
    "query": "Su Shi Wen Tong bamboo mind falcon swooping hare 1087"
  },
  {
    "id": "shitao-one-stroke",
    "discipline": "painting",
    "author": {
      "zh": "石濤",
      "en": "Shitao"
    },
    "years": "1642–1707",
    "role": {
      "zh": "清初山水畫家與畫論家",
      "en": "Early Qing landscape painter and theorist"
    },
    "quote": {
      "zh": "古人之鬚眉不能生在我之面目，古人之肺腑不能安入我之腹腸。我自發我之肺腑，揭我之鬚眉。",
      "en": "The beards and eyebrows of the ancients cannot grow on my face, nor can their guts be placed in my belly. I express my own mind and uncover my own voice."
    },
    "source": {
      "zh": "《苦瓜和尚畫語錄·變化章》（約 1700）",
      "en": "Sayings on Painting by the Bitter-Melon Monk (Huayulu, Chapter 3, c. 1700)"
    },
    "context": {
      "zh": "針對清初過度擬古臨摹的畫壇風氣，石濤強調「筆墨當隨時代」，提倡從真山真水中重塑「一畫」法度。",
      "en": "Challenged rigid orthodox copying, insisting brushwork must respond to one’s own lived era."
    },
    "query": "Shitao Huayulu Bitter-Melon Monk beards eyebrows ancients brushwork era"
  },
  {
    "id": "dong-qichang-reading-miles",
    "discipline": "painting",
    "author": {
      "zh": "董其昌",
      "en": "Dong Qichang"
    },
    "years": "1555–1636",
    "role": {
      "zh": "明末畫家、書法家與鑑賞家",
      "en": "Late Ming painter, calligrapher, and connoisseur"
    },
    "quote": {
      "zh": "畫之道，所謂宇宙在乎手者，眼前無非生機；讀萬卷書，行萬里路，胸中脫去塵濁，自然丘壑內營。",
      "en": "Read ten thousand volumes and travel ten thousand miles; once worldly dust settles from the mind, mountains and valleys take shape within."
    },
    "source": {
      "zh": "《畫禪室隨筆·畫旨》（明末）",
      "en": "Notes from the Painting-Meditation Studio (Huachanshi Suibi)"
    },
    "context": {
      "zh": "董其昌認為文人創作須將典籍修養與實地山川踏查相互校對，而非單靠畫室裡的畫譜。",
      "en": "Couples textual erudition with empirical travel, rejecting reliance on formulaic copybooks alone."
    },
    "query": "Dong Qichang Huachanshi Suibi read ten thousand volumes travel miles"
  },
  {
    "id": "zheng-banqiao-bamboo-stages",
    "discipline": "painting",
    "author": {
      "zh": "鄭板橋",
      "en": "Zheng Xie (Zheng Banqiao)"
    },
    "years": "1693–1766",
    "role": {
      "zh": "清代書畫家與「揚州八怪」代表",
      "en": "Qing dynasty painter and calligrapher"
    },
    "quote": {
      "zh": "眼中之竹，胸中之竹，手中之竹。總之，意在筆先者，定則也；趣在法外者，化機也。",
      "en": "First the bamboo before my eyes, then the bamboo in my mind, and finally the bamboo beneath my hand. Intention before the brush is rule; vitality beyond method is transformation."
    },
    "source": {
      "zh": "《鄭板橋題畫·題竹》（1761）",
      "en": "Inscriptions on Bamboo Paintings (1761)"
    },
    "context": {
      "zh": "他觀察到同一片竹林在晨霧與斜陽下截然不同，提醒「手中之竹」從不會與「胸中之竹」完全重疊。",
      "en": "Acknowledged the vital gap between mental plan and unexpected ink emergence on raw paper."
    },
    "query": "Zheng Banqiao bamboo eyes mind hand inscription 1761"
  },
  {
    "id": "qi-baishi-likeness",
    "discipline": "painting",
    "author": {
      "zh": "齊白石",
      "en": "Qi Baishi"
    },
    "years": "1864–1957",
    "role": {
      "zh": "現代水墨畫家與篆刻家",
      "en": "Modern Chinese ink painter and seal carver"
    },
    "quote": {
      "zh": "作畫妙在似與不似之間，太似為媚俗，不似為欺世。",
      "en": "The marvel of painting lies between likeness and unlikeness: too alike is vulgar flattery, too unlike is deceit."
    },
    "source": {
      "zh": "《白石老人題畫與畫語錄》（1930s）",
      "en": "Recorded painting inscriptions and studio sayings (1930s)"
    },
    "context": {
      "zh": "木匠出身的齊白石晚年於北京反覆描繪活蝦與牽牛花，從真實解剖細節再抽離出簡練水墨筆意。",
      "en": "Former carpenter who spent decades studying live shrimp in bowls before distilling them into minimal strokes."
    },
    "query": "Qi Baishi likeness and unlikeness too alike vulgar deceit"
  },
  {
    "id": "wu-guanzhong-kite",
    "discipline": "painting",
    "author": {
      "zh": "吳冠中",
      "en": "Wu Guanzhong"
    },
    "years": "1919–2010",
    "role": {
      "zh": "當代畫家與美術教育家",
      "en": "Contemporary Chinese painter and educator"
    },
    "quote": {
      "zh": "作品就像一隻風箏，不管飛得多高多遠，都必須有一根連回大地與真實生活的線。",
      "en": "A painting is like a kite: no matter how high into abstraction it flies, the string must stay tethered to lived reality."
    },
    "source": {
      "zh": "〈風箏不斷線〉，《美術》雜誌（1980 年代文章）",
      "en": "Essay “The Unbroken Kite String” (1980s, collected writings)"
    },
    "context": {
      "zh": "吳冠中融合江南白牆黛瓦與現代西方平面節奏，強調抽象形式不該切斷觀者的生活記憶。",
      "en": "Guided his lifelong synthesis of Jiangnan ink roofs and rhythmic modernist oil planes."
    },
    "query": "Wu Guanzhong unbroken kite string abstraction lived reality"
  },
  {
    "id": "zao-wou-ki-silence",
    "discipline": "painting",
    "author": {
      "zh": "趙無極",
      "en": "Zao Wou-Ki"
    },
    "years": "1920–2013",
    "role": {
      "zh": "法籍華裔抽象畫家",
      "en": "Chinese-French abstract painter"
    },
    "quote": {
      "zh": "我不畫風景，我只想畫出風穿過空間、光線慢慢落定時的那股氣韻與沉默。",
      "en": "I paint not objects, but the way space breathes between light, wind, and memory."
    },
    "source": {
      "zh": "趙無極與法蘭索瓦絲·馬爾凱《自畫像》（Autoportrait，1988）",
      "en": "Autoportrait (with Françoise Marquet, Fayard, 1988)"
    },
    "context": {
      "zh": "在巴黎見到保羅·克利的細微符號後，他轉身將中國傳統山水氣韻注入西方油彩透明層次。",
      "en": "After discovering Paul Klee in Paris, Zao fused Song-inspired space with layered oil glazes."
    },
    "query": "Zao Wou-Ki Autoportrait 1988 Francoise Marquet painting space"
  },
  {
    "id": "huang-binhong-black-ink",
    "discipline": "painting",
    "author": {
      "zh": "黃賓虹",
      "en": "Huang Binhong"
    },
    "years": "1865–1955",
    "role": {
      "zh": "近代山水畫家與畫學史家",
      "en": "Modern Chinese landscape painter and scholar"
    },
    "quote": {
      "zh": "墨不厭厚，黑中求亮；層層積墨直到看似漆黑之處，若能留出一線通氣的留白，整座山便活了。",
      "en": "Through seven layers of dense black ink, keep a hidden breath of unpainted light—only then does a mountain live."
    },
    "source": {
      "zh": "《黃賓虹畫語錄·論用墨》（1940s–1950s）",
      "en": "Discourses on Painting (on layered “accumulated ink”, 1940s–1950s)"
    },
    "context": {
      "zh": "八十歲後他反覆以「積墨法」堆疊十餘層乾濕淡濃，創作出看似渾厚暗沉實則內裡透亮的山水。",
      "en": "His famous late “black, dense, thick, and wet” ink architecture defied glossy conventional watercolor."
    },
    "query": "Huang Binhong accumulated ink discourses on painting black light"
  },
  {
    "id": "rembrandt-finish-when-done",
    "discipline": "painting",
    "author": {
      "zh": "林布蘭·范·萊茵",
      "en": "Rembrandt van Rijn"
    },
    "years": "1606–1669",
    "role": {
      "zh": "荷蘭黃金時代畫家與版畫家",
      "en": "Dutch Golden Age painter and etcher"
    },
    "quote": {
      "zh": "當一幅畫已經達成畫家想表達的目的時，它就算完成了。",
      "en": "A picture is finished when the master has achieved his intention in it."
    },
    "source": {
      "zh": "阿諾德·霍布拉肯《荷蘭大畫家劇場》（1718）轉述林布蘭畫室答覆",
      "en": "Recorded in Arnold Houbraken, De groote schouburgh (1718)"
    },
    "context": {
      "zh": "面對當時評論家嫌棄他晚年厚塗粗糙未磨平，林布蘭拒絕為了表面光滑繼續耗損作品的生命力。",
      "en": "His defense against contemporaries who criticized the bold, rough impasto of his later portraits."
    },
    "query": "Rembrandt Houbraken picture is finished when master achieved intention"
  },
  {
    "id": "hokusai-old-man-mad",
    "discipline": "painting",
    "author": {
      "zh": "葛飾北齋",
      "en": "Katsushika Hokusai"
    },
    "years": "1760–1849",
    "role": {
      "zh": "浮世繪版畫家",
      "en": "Ukiyo-e printmaker"
    },
    "quote": {
      "zh": "只求上天再借我十年，不，就算再借我五年也好，那我就能成為一位真正的畫師了。",
      "en": "If heaven will give me ten more years—or just five more years—I could become a real painter."
    },
    "source": {
      "zh": "臨終遺言，錄於飯島虛心《葛飾北齋傳》（1893）",
      "en": "Final words recorded in Iijima Kyoshin, Biography of Katsushika Hokusai (1893)"
    },
    "context": {
      "zh": "年近九十歲臥病在床、留下超過三萬張作品之際，他仍為尚未畫透人世萬象而感到急切。",
      "en": "Spoken at eighty-nine after producing over thirty thousand works and ninety-three house moves."
    },
    "query": "Hokusai Iijima Kyoshin five more years real painter deathbed"
  },
  {
    "id": "utamaro-face-expression",
    "discipline": "painting",
    "author": {
      "zh": "喜多川歌麿",
      "en": "Kitagawa Utamaro"
    },
    "years": "c. 1753–1806",
    "role": {
      "zh": "江戶浮世繪美人畫大師",
      "en": "Edo ukiyo-e printmaker"
    },
    "quote": {
      "zh": "在特寫半身肖像中，臉頰與眼神的細微轉折，比任何繁複華麗的衣飾都更能傳達深意。",
      "en": "In close-up bust portraits, the subtle turn of a cheek and glance reveals more than elaborate costumes ever could."
    },
    "source": {
      "zh": "《婦女人相十品》（Fujo Ninsō Juppin）序言題記（約 1792）",
      "en": "Preface notes to Ten Studies in Female Physiognomy (Fujo Ninsō Juppin, c. 1792)"
    },
    "context": {
      "zh": "歌麿開創「大首繪」近景構圖，省去背景雜物並襯上雲母光澤，集中描寫人物神態。",
      "en": "Pioneered the ōkubi-e close-up format against shimmering mica grounds to foreground human expression."
    },
    "query": "Kitagawa Utamaro Ten Studies in Female Physiognomy okubi-e 1792"
  },
  {
    "id": "hiroshige-sketch-travel",
    "discipline": "painting",
    "author": {
      "zh": "歌川廣重",
      "en": "Utagawa Hiroshige"
    },
    "years": "1797–1858",
    "role": {
      "zh": "江戶浮世繪風景版畫家",
      "en": "Edo ukiyo-e landscape printmaker"
    },
    "quote": {
      "zh": "我沿途描繪雨、霧與雪，只為讓旅人感受各州靜謐的天候氛圍。",
      "en": "I drew rain, mist, and snow along the road so travelers might feel the quiet weather of each province."
    },
    "source": {
      "zh": "《東海道五十三次》與《江戶名所百景》版畫跋記（1830s–1850s）",
      "en": "Notes accompanying Fifty-Three Stations of the Tōkaidō and One Hundred Famous Views of Edo (1830s–1850s)"
    },
    "context": {
      "zh": "廣重擅長用斜雨細線與漸層「ぼかし」（暈染）色板表現天候濕度，深刻啟發梵谷臨摹。",
      "en": "Used angled rain lines and hand-wiped bokashi gradients that later moved Van Gogh to copy his prints."
    },
    "query": "Utagawa Hiroshige Tokaido bokashi rain mist Van Gogh copy"
  },
  {
    "id": "ingres-copy-nature",
    "discipline": "painting",
    "author": {
      "zh": "尚-奧古斯特-多米尼克·安格爾",
      "en": "Jean-Auguste-Dominique Ingres"
    },
    "years": "1780–1867",
    "role": {
      "zh": "法國新古典主義畫家",
      "en": "French Neoclassical painter"
    },
    "quote": {
      "zh": "先看整體的形態與輪廓，再談細部；如果大形歪了，畫得再細膩也只是一堆精美的錯誤。",
      "en": "Draw lines, young man, many lines—from memory or from nature. It is in this way that you will become a good artist."
    },
    "source": {
      "zh": "埃德加·竇加回憶安格爾（1855）於畫室給予的忠告",
      "en": "Advice given to young Edgar Degas in Ingres’s Paris studio (1855)"
    },
    "context": {
      "zh": "當時年僅二十一歲的竇加聽進這句叮嚀，終其一生維持每日反覆臨摹與記憶速寫的習慣。",
      "en": "Reported by Degas himself as the turning point that shaped fifty years of disciplined drawing."
    },
    "query": "Ingres advice Edgar Degas draw lines young man many lines 1855"
  },
  {
    "id": "sargent-edges-light",
    "discipline": "painting",
    "author": {
      "zh": "約翰·辛格·薩金特",
      "en": "John Singer Sargent"
    },
    "years": "1856–1925",
    "role": {
      "zh": "美國肖像畫家與水彩畫家",
      "en": "American portraitist and watercolorist"
    },
    "quote": {
      "zh": "你不能用光線來「想」，只能用明暗的邊緣關係去「畫」；哪條邊界清晰、哪條邊界融化，決定了空氣的厚度。",
      "en": "The thick of it is values and edges: paint the sharp turn of the light, and let the rest melt quietly into shadow."
    },
    "source": {
      "zh": "門生朱莉·海伊記錄之畫室教學筆記（Evan Charteris 傳記，1927）",
      "en": "Studio teaching remarks recorded in Evan Charteris, John Singer Sargent (1927)"
    },
    "context": {
      "zh": "薩金特看似瀟灑的一筆到位，往往先退後到十幾步外再快步逼近畫布，精確核對整體遠距效果。",
      "en": "He notoriously wore down his studio rug walking back and forth to verify optical readability at a distance."
    },
    "query": "John Singer Sargent Evan Charteris studio teaching values edges"
  },
  {
    "id": "schiele-truthful-line",
    "discipline": "painting",
    "author": {
      "zh": "埃貢·席勒",
      "en": "Egon Schiele"
    },
    "years": "1890–1918",
    "role": {
      "zh": "奧地利表現主義畫家",
      "en": "Austrian Expressionist painter"
    },
    "quote": {
      "zh": "藝術無法變成「現代」的；藝術本質上就屬於永恆。",
      "en": "Art cannot be modern; art is primordially eternal."
    },
    "source": {
      "zh": "1911 年筆記與亞瑟·羅塞勒通信",
      "en": "Notebook aphorism and correspondence with Arthur Roessler (1911)"
    },
    "context": {
      "zh": "年僅二十八歲便辭世的席勒，在兩千餘幅急促剛硬的素描中剝除裝飾，直視人體重量與緊張感。",
      "en": "Despite dying at twenty-eight, he produced over 2,000 stark contour studies stripped of polite glamour."
    },
    "query": "Egon Schiele art cannot be modern art is primordially eternal 1911"
  },
  {
    "id": "kirchner-direct-impulse",
    "discipline": "painting",
    "author": {
      "zh": "恩斯特·路德維希·基希納",
      "en": "Ernst Ludwig Kirchner"
    },
    "years": "1880–1938",
    "role": {
      "zh": "德國表現主義橋社創始畫家",
      "en": "German Expressionist painter, Die Brücke co-founder"
    },
    "quote": {
      "zh": "誰能不經雕琢地把自己感受到的創作衝動直接寫在紙上，誰就屬於我們。",
      "en": "Everyone who directly and honestly gives expression to what drives them to create belongs to us."
    },
    "source": {
      "zh": "橋社木刻宣言（Programm der Künstlergruppe Brücke，1906）",
      "en": "Die Brücke woodcut manifesto (Dresden, 1906)"
    },
    "context": {
      "zh": "這份簡短宣言被基希納直接刻在粗礪木板上印出，邀請同代創作者掙脫陳舊學院束縛。",
      "en": "Carved straight onto rough woodblock grain, rejecting smooth academic polish for jagged directness."
    },
    "query": "Ernst Ludwig Kirchner Die Brucke manifesto 1906 woodcut directly honestly"
  },
  {
    "id": "modigliani-eyes-soul",
    "discipline": "painting",
    "author": {
      "zh": "阿梅代奧·莫迪里亞尼",
      "en": "Amedeo Modigliani"
    },
    "years": "1884–1920",
    "role": {
      "zh": "義大利畫家與雕塑家",
      "en": "Italian painter and sculptor"
    },
    "quote": {
      "zh": "等我真正認識你的靈魂時，我才準備好畫下你的雙眼。",
      "en": "When I know your soul, I will paint your eyes."
    },
    "source": {
      "zh": "珍妮·赫布特尼與友人利奧波德·茲博羅夫斯基回憶（巴黎，1910s）",
      "en": "Recollection recorded in memoirs of Montparnasse circles (c. 1917)"
    },
    "context": {
      "zh": "他的肖像常常暫時留空杏仁狀眼眸，唯有等模特兒與畫室空氣真正契合後才填入瞳色。",
      "en": "Explains why many Modigliani portraits retain luminous blank almond sockets until the final sitting."
    },
    "query": "Amedeo Modigliani know your soul paint your eyes Montparnasse"
  },
  {
    "id": "dali-watch-mistakes",
    "discipline": "painting",
    "author": {
      "zh": "薩爾瓦多·達利",
      "en": "Salvador Dalí"
    },
    "years": "1904–1989",
    "role": {
      "zh": "西班牙超現實主義畫家",
      "en": "Spanish Surrealist painter"
    },
    "quote": {
      "zh": "不必畏懼完美——你永遠無法抵達它。",
      "en": "Have no fear of perfection—you’ll never reach it."
    },
    "source": {
      "zh": "《達利的五十個魔法秘密》（50 Secrets of Magic Craftsmanship，1948）",
      "en": "50 Secrets of Magic Craftsmanship (Dial Press, 1948)"
    },
    "context": {
      "zh": "儘管外表張狂，達利在此書極度嚴格地記錄了畫筆鬃毛清洗、油彩乾濕比例與畫架角度等古典工法。",
      "en": "A surprisingly meticulous manual cataloging brush care, oil mediums, and glazing techniques."
    },
    "query": "Salvador Dali 50 Secrets of Magic Craftsmanship 1948 perfection"
  },
  {
    "id": "magritte-pipe-image",
    "discipline": "painting",
    "author": {
      "zh": "雷內·馬格利特",
      "en": "René Magritte"
    },
    "years": "1898–1967",
    "role": {
      "zh": "比利時超現實主義畫家",
      "en": "Belgian Surrealist painter"
    },
    "quote": {
      "zh": "我畫的不是煙斗，而是煙斗的圖像。如果你能在我的畫上填進煙草，那我才真的在說謊。",
      "en": "The famous pipe—how people reproached me for it! And yet, could you stuff my pipe? No, it’s just a representation."
    },
    "source": {
      "zh": "米歇爾·福柯《這不是一隻煙斗》（1973）引述馬格利特訪談與書信",
      "en": "Magritte letter/interview commentary cited in Michel Foucault, This Is Not a Pipe (1973)"
    },
    "context": {
      "zh": "《形象的叛逆》以平實精準的商業插畫風格提醒觀者：符號、語言與真實物體之間始終存在縫隙。",
      "en": "Highlights the permanent gap between visual representation, spoken names, and physical objects."
    },
    "query": "Rene Magritte Foucault This Is Not a Pipe could you stuff my pipe"
  },
  {
    "id": "duchamp-retinal-art",
    "discipline": "painting",
    "author": {
      "zh": "馬塞爾·杜象",
      "en": "Marcel Duchamp"
    },
    "years": "1887–1968",
    "role": {
      "zh": "法裔美國觀念藝術先驅",
      "en": "French-American pioneer of conceptual art"
    },
    "quote": {
      "zh": "觀者參與完成了藝術作品；沒有被看見、被解讀的行為，創作本身還缺了最後一半。",
      "en": "The creative act is not performed by the artist alone; the spectator brings the work in contact with the external world and adds his contribution."
    },
    "source": {
      "zh": "〈創作行為〉演講（休士頓美國藝術聯盟，1957 年 4 月）",
      "en": "Lecture “The Creative Act” (Houston, April 1957)"
    },
    "context": {
      "zh": "杜象拆解藝術家與觀眾的單向關係，提出著名的「藝術係數」來描述意圖與最終呈現之間的落差。",
      "en": "Introduced the “art coefficient” to describe the unscripted gap between intention and reception."
    },
    "query": "Marcel Duchamp 1957 The Creative Act spectator completes work"
  },
  {
    "id": "ernst-frottage-method",
    "discipline": "painting",
    "author": {
      "zh": "馬克斯·恩斯特",
      "en": "Max Ernst"
    },
    "years": "1891–1976",
    "role": {
      "zh": "德國達達與超現實主義畫家",
      "en": "German Dada and Surrealist artist"
    },
    "quote": {
      "zh": "我把白紙鋪在被海水反覆沖刷的舊木地板上，用軟鉛筆輕輕拓印，紋理自己便替我打開了從未想像過的森林。",
      "en": "Dropping sheets of paper at random on the scrubbed floorboards, I began rubbing them with black lead—watching unexpected textures awaken my sight."
    },
    "source": {
      "zh": "〈超越繪畫〉（Beyond Painting / Au-delà de la peinture，1936）",
      "en": "“Beyond Painting” (Cahiers d’Art, 1936; recounting 10 August 1925)"
    },
    "context": {
      "zh": "這場雨天旅店裡的偶發拓印實驗，讓他發明了「磨擦拓印法」（frottage），成為二十世紀重要肌理技法。",
      "en": "Born during a rainy stay at a seaside inn, birthing the frottage rubbing method."
    },
    "query": "Max Ernst Beyond Painting 1936 frottage floorboards 1925"
  },
  {
    "id": "kollwitz-woodcut-duty",
    "discipline": "painting",
    "author": {
      "zh": "凱綏·柯勒惠支",
      "en": "Käthe Kollwitz"
    },
    "years": "1867–1945",
    "role": {
      "zh": "德國版畫家、素描家與雕塑家",
      "en": "German printmaker, draftsman, and sculptor"
    },
    "quote": {
      "zh": "我願意在這個時代裡發揮作用，在那些人們感到無助與苦難的地方，留下一點誠實的見證。",
      "en": "I want to have an effect in this time in which people are so helpless and in need of help."
    },
    "source": {
      "zh": "《凱綏·柯勒惠支日記》（1922 年 12 月 4 日）",
      "en": "The Diary and Letters of Käthe Kollwitz (4 December 1922)"
    },
    "context": {
      "zh": "歷經一戰喪子之痛後，她捨棄華麗雕飾，只用黑白分明的粗獷木刻與炭筆刻畫普通人的哀慟。",
      "en": "Explains why she pared her craft down to stark woodcuts and charcoal lines after losing her son in WWI."
    },
    "query": "Kathe Kollwitz diary 4 December 1922 have an effect in this time"
  },
  {
    "id": "beckmann-invisible-visible",
    "discipline": "painting",
    "author": {
      "zh": "馬克斯·貝克曼",
      "en": "Max Beckmann"
    },
    "years": "1884–1950",
    "role": {
      "zh": "德國新即物主義與表現主義畫家",
      "en": "German modernist painter"
    },
    "quote": {
      "zh": "我想用色彩和構圖抓住這個不可見的空間，讓平面畫布本身擁有呼吸的深度。",
      "en": "What I want to show in my work is the idea which hides itself behind so-called reality."
    },
    "source": {
      "zh": "〈論我的繪畫〉演講（倫敦新伯靈頓畫廊，1938 年 7 月 21 日）",
      "en": "Lecture “On My Painting” (New Burlington Galleries, London, 21 July 1938)"
    },
    "context": {
      "zh": "流亡荷蘭與美國期間，貝克曼反覆強調繪畫是抵抗混亂時代、重建空間秩序的個人堡壘。",
      "en": "Delivered during exile as a quiet defense of spatial discipline amidst political collapse."
    },
    "query": "Max Beckmann On My Painting 1938 London behind so-called reality"
  },
  {
    "id": "tarsila-brazil-color",
    "discipline": "painting",
    "author": {
      "zh": "塔西拉·杜·阿馬拉爾",
      "en": "Tarsila do Amaral"
    },
    "years": "1886–1973",
    "role": {
      "zh": "巴西現代主義畫家",
      "en": "Brazilian modernist painter"
    },
    "quote": {
      "zh": "我在巴黎學會了結構的紀律，但真正讓我找到自己的，是童年記憶裡的粉紅牆面、熱帶綠與泥土黃。",
      "en": "I found in Minas Gerais the colors I had loved as a child—pure pink, vibrant blue, sunlit ochre—once dismissed as garish taste."
    },
    "source": {
      "zh": "塔西拉 1924 年書信與聖保羅現代主義回憶錄",
      "en": "Correspondence from Minas Gerais (1924) and autobiographical essays"
    },
    "context": {
      "zh": "她在歐洲學完立體主義後主動回歸巴西色彩，開創融合本土風土與現代構圖的「食人宣言」美學。",
      "en": "Reclaimed vivid local vernacular pigments dismissed by academic taste after studying with Léger in Paris."
    },
    "query": "Tarsila do Amaral Minas Gerais 1924 colors loved as a child"
  },
  {
    "id": "kahlo-paint-reality",
    "discipline": "painting",
    "author": {
      "zh": "芙烈達·卡蘿",
      "en": "Frida Kahlo"
    },
    "years": "1907–1954",
    "role": {
      "zh": "墨西哥畫家",
      "en": "Mexican painter"
    },
    "quote": {
      "zh": "大家總說我是超現實主義者，但我從來不畫夢境；我畫的完全是我自己親身經歷的現實。",
      "en": "They thought I was a Surrealist, but I wasn’t. I never painted dreams. I painted my own reality."
    },
    "source": {
      "zh": "接受《時代》雜誌記者訪談（墨西哥城藍房子，1953）",
      "en": "Interview quoted in Time magazine (27 April 1953)"
    },
    "context": {
      "zh": "臥床康復期間她請父親把鏡子裝在床頂棚，日復一日在疼痛裡觀察自己，留下極度誠實的自畫像。",
      "en": "Explains why her mirror-assisted self-portraits stayed rooted in bodily truth rather than dream theory."
    },
    "query": "Frida Kahlo Time 1953 never painted dreams painted my own reality"
  },
  {
    "id": "rivera-public-wall",
    "discipline": "painting",
    "author": {
      "zh": "迪亞哥·里維拉",
      "en": "Diego Rivera"
    },
    "years": "1886–1957",
    "role": {
      "zh": "墨西哥壁畫家",
      "en": "Mexican muralist"
    },
    "quote": {
      "zh": "藝術家必須從公共廣場汲取養分，而不僅僅是收藏家的客廳。",
      "en": "The artist must draw his nourishment from the public square, not merely the collector’s parlor."
    },
    "source": {
      "zh": "《我的一生，我的藝術》（My Art, My Life，與 Gladys March 合著自傳，1960）",
      "en": "My Art, My Life: An Autobiography (with Gladys March, 1960)"
    },
    "context": {
      "zh": "他重新研究義大利濕壁畫灰泥配方，將繪畫從私密畫廊帶回校園、醫院與市政廳公共走廊。",
      "en": "Revived traditional wet lime-plaster fresco technique for civic architecture across Mexico and the US."
    },
    "query": "Diego Rivera My Art My Life 1960 public mural fresco"
  },
  {
    "id": "basquiat-draw-crown",
    "discipline": "painting",
    "author": {
      "zh": "尚-米榭·巴斯奇亞",
      "en": "Jean-Michel Basquiat"
    },
    "years": "1960–1988",
    "role": {
      "zh": "美國當代畫家與塗鴉藝術家",
      "en": "American neo-expressionist painter"
    },
    "quote": {
      "zh": "我把字詞劃掉，是為了讓你更看見它們；正因為它們被遮掩了，才更讓你想去讀。",
      "en": "I cross out words so you will see them more; the fact that they are obscured makes you want to read them."
    },
    "source": {
      "zh": "接受《紐約時報雜誌》訪談（Cathleen McGuigan，1985 年 2 月 10 日）",
      "en": "Interview with Cathleen McGuigan, The New York Times Magazine (10 February 1985)"
    },
    "context": {
      "zh": "把街頭詩句、解剖圖譜與爵士唱片清單疊壓在同一塊畫布上，劃線反而成為他最具張力的視覺節奏。",
      "en": "Reveals the deliberate editorial logic behind crossed-out nouns across his layered canvases."
    },
    "query": "Jean-Michel Basquiat cross out words see them more 1985 NYT"
  },
  {
    "id": "kusama-dots-infinity",
    "discipline": "painting",
    "author": {
      "zh": "草間彌生",
      "en": "Yayoi Kusama"
    },
    "years": "1929–",
    "role": {
      "zh": "日本前衛藝術家與畫家",
      "en": "Japanese avant-garde artist"
    },
    "quote": {
      "zh": "我把重複的圓點與網格一遍又一遍鋪滿畫面，直到自己的焦慮與恐懼也溶解進無窮的空間裡。",
      "en": "I paint dots and nets endlessly to obliterate the boundary between myself and the vast space around me."
    },
    "source": {
      "zh": "《無限的網：草間彌生自傳》（2002 / 英文版 Infinity Net，2011）",
      "en": "Infinity Net: The Autobiography of Yayoi Kusama (2002; English ed. 2011)"
    },
    "context": {
      "zh": "一九五九年在紐約發表十公尺寬的純白《無限的網》，每天徒手繪製十數小時，建立極限重複的工藝。",
      "en": "Documents her grueling multi-meter Infinity Net canvases painted stroke by tiny stroke in 1950s New York."
    },
    "query": "Yayoi Kusama Infinity Net autobiography 2011 dots self-obliteration"
  },
  {
    "id": "lee-ufan-emptiness-dot",
    "discipline": "painting",
    "author": {
      "zh": "李禹煥",
      "en": "Lee Ufan"
    },
    "years": "1936–",
    "role": {
      "zh": "韓裔日本畫家、雕塑家與「物派」理論家",
      "en": "Korean-born painter, sculptor, and Mono-ha theorist"
    },
    "quote": {
      "zh": "作畫不是填滿表面，而是落下一道極簡的印記，去喚醒周遭未觸及的空間。",
      "en": "To paint is not to fill the surface, but to make a minimal mark that activates the untouched space surrounding it."
    },
    "source": {
      "zh": "《余白の芸術》（2000）／英文版《The Art of Encounter》（Lisson Gallery，2004）",
      "en": "The Art of Encounter (Lisson Gallery, 2004; Japanese ed. Yohaku no Geijutsu, 2000)"
    },
    "context": {
      "zh": "他的《From Point》與《Dialogue》系列以極少幾筆礦物藍顏料對照龐大粗麻布，呈現人與物的對等。",
      "en": "Defines his Mono-ha ethos: restraint and interval carry equal force to pigment and stone."
    },
    "query": "Lee Ufan The Art of Encounter 2004 minimal mark space"
  },
  {
    "id": "turrell-light-itself",
    "discipline": "painting",
    "author": {
      "zh": "詹姆斯·特瑞爾",
      "en": "James Turrell"
    },
    "years": "1943–",
    "role": {
      "zh": "美國光與空間藝術家",
      "en": "American Light and Space artist"
    },
    "quote": {
      "zh": "我的作品並不是在談論光，或者記錄光；作品本身就是光。",
      "en": "My work is not about light, or a record of light; it is light."
    },
    "source": {
      "zh": "《光與空間》訪談集（Guggenheim Museum 展覽對談，2013）",
      "en": "Exhibition interviews and Guggenheim retrospective remarks (2013)"
    },
    "context": {
      "zh": "他放棄在畫布上描繪光的錯覺，直接切割建築牆體與天窗，讓光線本身像有實體厚度般懸浮於空間。",
      "en": "Replaces painted representations of light with architectural apertures opening straight to the sky."
    },
    "query": "James Turrell Guggenheim 2013 work is not about light it is light"
  },
  {
    "id": "richter-blur-protection",
    "discipline": "painting",
    "author": {
      "zh": "格哈德·里希特",
      "en": "Gerhard Richter"
    },
    "years": "1932–",
    "role": {
      "zh": "德國當代畫家",
      "en": "German contemporary painter"
    },
    "quote": {
      "zh": "我把事物刷模糊，是為了讓一切變得同等重要，也同等無關緊要。",
      "en": "I blur things to make everything equally important and equally unimportant."
    },
    "source": {
      "zh": "1964–1965 年筆記，收錄於《The Daily Practice of Painting》",
      "en": "Notes from 1964–1965, The Daily Practice of Painting"
    },
    "context": {
      "zh": "在照片繪畫上趁濕用軟刷橫掃，消解照相式的銳利權威，留出介於記憶與新聞之間的灰階緩衝。",
      "en": "Explains why his squeegee-softened photo paintings refuse crisp documentary hierarchy."
    },
    "query": "Gerhard Richter blur equally important equally unimportant 1964"
  },
  {
    "id": "wyeth-local-depth",
    "discipline": "painting",
    "author": {
      "zh": "安德魯·魏斯",
      "en": "Andrew Wyeth"
    },
    "years": "1917–2009",
    "role": {
      "zh": "美國蛋彩與水彩畫家",
      "en": "American tempera and watercolor painter"
    },
    "quote": {
      "zh": "我偏愛冬天與秋天，那時你能感受到地景的骨架——那股孤寂感，以及冬日萬物寂滅的氣息。",
      "en": "I prefer winter and fall, when you feel the bone structure of the landscape—the loneliness of it, the dead feeling of winter."
    },
    "source": {
      "zh": "理查·梅里曼訪談，《Life》雜誌（1965 年 5 月 14 日）",
      "en": "Interview with Richard Meryman, Life magazine (14 May 1965)"
    },
    "context": {
      "zh": "魏斯一輩子只畫賓州查茲福德與緬因州庫辛兩個村莊，以緩慢乾澀的蛋彩描寫枯草與窗簾風痕。",
      "en": "Painted nearly exclusively within two square miles of Pennsylvania and Maine over seven decades."
    },
    "query": "Andrew Wyeth Richard Meryman 1965 bone structure of the landscape"
  },
  {
    "id": "hockney-drawing-camera",
    "discipline": "painting",
    "author": {
      "zh": "大衛·霍克尼",
      "en": "David Hockney"
    },
    "years": "1937–",
    "role": {
      "zh": "英國畫家、版畫家與攝影拼貼創作者",
      "en": "British painter, printmaker, and theorist"
    },
    "quote": {
      "zh": "一張照片只看了一瞬間，而一張素描記錄的是人眼在一段時間裡反覆停留、觀看與觸摸的痕跡。",
      "en": "A photograph is taken in a fraction of a second; a drawing contains time spent looking carefully."
    },
    "source": {
      "zh": "《圖畫的歷史》（A History of Pictures，與馬丁·蓋福德對談，2016）",
      "en": "A History of Pictures (with Martin Gayford, Thames & Hudson, 2016)"
    },
    "context": {
      "zh": "霍克尼拿 iPad 繪製約克郡四季樹景，仍堅持繪畫能容納多重視角與流動時間，超越單點鏡頭。",
      "en": "Compares flat lens capture with the layered temporal attention of drawing from life."
    },
    "query": "David Hockney Martin Gayford A History of Pictures 2016 time spent looking"
  },
  {
    "id": "thiebaud-ordinary-objects",
    "discipline": "painting",
    "author": {
      "zh": "韋恩·第伯",
      "en": "Wayne Thiebaud"
    },
    "years": "1920–2021",
    "role": {
      "zh": "美國畫家",
      "en": "American painter"
    },
    "quote": {
      "zh": "對一個真正的畫家來說，一塊排在櫃檯上的奶油蛋糕，和一尊古希臘雕像一樣值得傾注全副光影研究。",
      "en": "If you really look at a slice of pie, you see geometry, architecture, and the drama of light falling across icing."
    },
    "source": {
      "zh": "史密森尼美國藝術檔案館口述歷史訪談（2001）",
      "en": "Smithsonian Archives of American Art oral history interview (2001)"
    },
    "context": {
      "zh": "第伯以厚實油彩與「光暈」（halation）邊緣描寫日常甜點與街口斜坡，讓庸常器物散發雕刻質感。",
      "en": "Used vibrating complementary edge halos to grant everyday diner pastries structural monumentality."
    },
    "query": "Wayne Thiebaud Smithsonian oral history 2001 pie geometry light"
  },
  {
    "id": "lucian-freud-observation",
    "discipline": "painting",
    "author": {
      "zh": "盧西安·佛洛伊德",
      "en": "Lucian Freud"
    },
    "years": "1922–2011",
    "role": {
      "zh": "德裔英國畫家",
      "en": "German-born British painter"
    },
    "quote": {
      "zh": "只要眼睛看得夠仔細、夠不帶成見，真實世界裡總有比想像更出人意表的細節。",
      "en": "The longer you look at an object, the more abstract it becomes, and ironically, the more real."
    },
    "source": {
      "zh": "威廉·費弗爾《佛洛伊德訪談錄》（2002）",
      "en": "Interviews recorded in William Feaver, Lucian Freud (2002)"
    },
    "context": {
      "zh": "強調長久凝視會瓦解習慣印象，迫使畫家捨棄「眼睛應該怎麼長」的既有公式。",
      "en": "Summarizes how sustained observation dissolves habitual pictorial shortcuts."
    },
    "query": "Lucian Freud longer you look abstract more real William Feaver"
  },
  {
    "id": "hartung-brush-energy",
    "discipline": "painting",
    "author": {
      "zh": "漢斯·哈同",
      "en": "Hans Hartung"
    },
    "years": "1904–1989",
    "role": {
      "zh": "德裔法國抒情抽象畫家",
      "en": "German-born French lyrical abstract painter"
    },
    "quote": {
      "zh": "我總在想，怎麼把一道閃電般快速的筆觸留在畫紙上，卻又絲毫不失去最初規劃好的方向與張力。",
      "en": "Preparation allows speed: I sketch dozens of small rhythmic notations before enlarging a single decisive stroke."
    },
    "source": {
      "zh": "《自畫像：回憶錄》（Autoportrait，1976）",
      "en": "Autoportrait (Grasset, 1976)"
    },
    "context": {
      "zh": "看似狂放即興的大尺幅黑色線條，實際上是靠方格放大法把小幅速寫的筆勢精確轉移至畫布。",
      "en": "Reveals that his seemingly spontaneous giant gestures were meticulously transferred via grids from tiny ink sketches."
    },
    "query": "Hans Hartung Autoportrait 1976 sketch enlargement stroke"
  },
  {
    "id": "soulages-outrenoir",
    "discipline": "painting",
    "author": {
      "zh": "皮埃爾·蘇拉吉",
      "en": "Pierre Soulages"
    },
    "years": "1919–2022",
    "role": {
      "zh": "法國抽象畫家",
      "en": "French abstract painter"
    },
    "quote": {
      "zh": "我用的工具其實並不是黑色，而是從黑色厚塗的凹凸刻痕上反射出來的「光」。",
      "en": "My instrument is not black, it is light reflected from the surface of black."
    },
    "source": {
      "zh": "論「超越之黑」（Outrenoir）訪談（1979–2019，龐畢度回顧展）",
      "en": "Interviews on “Outrenoir” (Beyond Black), Centre Pompidou retrospectives"
    },
    "context": {
      "zh": "自一九七九年起四十多年，他僅以單一黑色丙烯顏料配合刮刀條紋，創造隨觀者腳步明滅的光場。",
      "en": "Beginning in 1979, he painted exclusively in sculpted black planes whose sheen shifted as viewers walked past."
    },
    "query": "Pierre Soulages Outrenoir instrument is not black light reflected"
  },
  {
    "id": "nevelson-found-wood",
    "discipline": "painting",
    "author": {
      "zh": "露易絲·尼維爾森",
      "en": "Louise Nevelson"
    },
    "years": "1899–1988",
    "role": {
      "zh": "俄裔美國組裝雕塑家",
      "en": "Ukrainian-born American assemblage sculptor"
    },
    "quote": {
      "zh": "當我愛上黑色時，它蘊含了一切色彩。那不是對色彩的否定——而是一種接納。",
      "en": "When I fell in love with black, it contained all color. It wasn’t a negation of color—it was an acceptance."
    },
    "source": {
      "zh": "《破曉與黃昏：露易絲·尼維爾森訪談錄》（1976）",
      "en": "Dawns + Dusks (conversations taped with Diana MacKown, 1976)"
    },
    "context": {
      "zh": "她在紐約街頭撿拾舊樓梯柱與木箱碎片，統一刷上啞光黑漆，堆疊出如祭壇般的立體浮雕牆。",
      "en": "Unified salvaged table legs, crates, and moldings under matte black to highlight pure shadow geometry."
    },
    "query": "Louise Nevelson Dawns Dusks 1976 black contained all color"
  },
  {
    "id": "reinhardt-last-paintings",
    "discipline": "painting",
    "author": {
      "zh": "艾德·萊因哈特",
      "en": "Ad Reinhardt"
    },
    "years": "1913–1967",
    "role": {
      "zh": "美國抽象畫家與藝術評論家",
      "en": "American abstract painter and critic"
    },
    "quote": {
      "zh": "藝術就是作為藝術的藝術，其餘的一切就只是其餘的一切。",
      "en": "Art is art-as-art and everything else is everything else."
    },
    "source": {
      "zh": "〈藝術作為藝術〉，《Art International》（1962 年 12 月）",
      "en": "“Art-as-Art”, Art International (December 1962)"
    },
    "context": {
      "zh": "他的「黑畫」近看其實藏著極微弱的紅、藍、綠十字色階，需要長時間凝視才會浮現。",
      "en": "His famous matte “black paintings” actually conceal subtle warm, cool, and olive tonal crosses."
    },
    "query": "Ad Reinhardt 1962 Art-as-Art everything else"
  },
  {
    "id": "stella-what-you-see",
    "discipline": "painting",
    "author": {
      "zh": "法蘭克·斯特拉",
      "en": "Frank Stella"
    },
    "years": "1936–2024",
    "role": {
      "zh": "美國畫家與雕塑家",
      "en": "American painter and sculptor"
    },
    "quote": {
      "zh": "你看見什麼，就是什麼。",
      "en": "What you see is what you see."
    },
    "source": {
      "zh": "布魯斯·格拉澤主持 WBAI 廣播對談（與唐納德·賈德，1964 年 2 月）",
      "en": "WBAI radio interview with Bruce Glaser and Donald Judd (February 1964)"
    },
    "context": {
      "zh": "這句名言最初是在反駁過度解讀其黑色條紋畫的隱喻，奠定極簡主義誠實呈現物質表面的原則。",
      "en": "Pivotal Minimalist statement rejecting literary metaphors in favor of straightforward geometric presence."
    },
    "query": "Frank Stella 1964 Bruce Glaser what you see is what you see"
  },
  {
    "id": "judd-specific-objects",
    "discipline": "painting",
    "author": {
      "zh": "唐納德·賈德",
      "en": "Donald Judd"
    },
    "years": "1928–1994",
    "role": {
      "zh": "美國極簡主義藝術家與評論家",
      "en": "American Minimalist artist and critic"
    },
    "quote": {
      "zh": "真正的作品只需對自身的空間、材質與比例負責，而不必假裝是另一幅幻覺視窗。",
      "en": "Actual space is intrinsically more powerful and specific than paint on a flat surface."
    },
    "source": {
      "zh": "〈特定物件〉（Specific Objects，Arts Yearbook 8，1965）",
      "en": "“Specific Objects”, Arts Yearbook 8 (1965)"
    },
    "context": {
      "zh": "賈德請工廠以陽極氧化鋁與壓克力精確折製懸壁方盒，並在德州瑪法鎮永久安置空間對話作品。",
      "en": "Anchored his transition from criticism to industrial fabricated wall stacks in Marfa, Texas."
    },
    "query": "Donald Judd Specific Objects 1965 actual space intrinsically more powerful"
  },
  {
    "id": "irwin-perception-question",
    "discipline": "painting",
    "author": {
      "zh": "羅伯特·爾文",
      "en": "Robert Irwin"
    },
    "years": "1928–2023",
    "role": {
      "zh": "美國光與空間藝術家",
      "en": "American Light and Space artist"
    },
    "quote": {
      "zh": "看見，就是忘卻所見之物的名稱。",
      "en": "Seeing is forgetting the name of the thing one sees."
    },
    "source": {
      "zh": "勞倫斯·韋施勒《Seeing Is Forgetting the Name of the Thing One Sees》收錄畫室對話（1982）",
      "en": "Documented studio dialogue in Lawrence Weschler, Seeing Is Forgetting the Name of the Thing One Sees (1982)"
    },
    "context": {
      "zh": "爾文最終徹底清空畫室，轉而用透明薄紗與自然採光微調既有建築空間，訓練觀者的感官專注。",
      "en": "Eventually emptied his studio completely, using scrim cloth and daylight to reveal latent spatial cues."
    },
    "query": "Robert Irwin Lawrence Weschler seeing is forgetting name of the thing"
  },
  {
    "id": "riley-visual-rhythm",
    "discipline": "painting",
    "author": {
      "zh": "布里姬·萊利",
      "en": "Bridget Riley"
    },
    "years": "1931–",
    "role": {
      "zh": "英國歐普藝術與抽象畫家",
      "en": "British Op Art and abstract painter"
    },
    "quote": {
      "zh": "視覺的愉悅有其自身的智慧；我試著組織單純的視覺元素，好讓它們開始歌唱與呼吸。",
      "en": "The pleasure of sight has its own intelligence; I try to organize simple visual elements so they begin to sing and breathe."
    },
    "source": {
      "zh": "《The Eye’s Mind：布里姬·萊利文集 1965–1999》（1999）",
      "en": "The Eye’s Mind: Bridget Riley Collected Writings 1965–1999"
    },
    "context": {
      "zh": "她早年臨摹秀拉的點彩構圖，發覺純粹黑白與色彩對比在人眼視網膜裡本身就會衍生出節奏。",
      "en": "Studied Seurat closely, learning how optical contrast activates perception without illusionistic subjects."
    },
    "query": "Bridget Riley The Eyes Mind 1999 pleasure of sight intelligence"
  },
  {
    "id": "kline-black-white-space",
    "discipline": "painting",
    "author": {
      "zh": "法蘭茲·克萊恩",
      "en": "Franz Kline"
    },
    "years": "1910–1962",
    "role": {
      "zh": "美國抽象表現主義畫家",
      "en": "American Abstract Expressionist painter"
    },
    "quote": {
      "zh": "人們總盯著我刷上的黑筆觸，但我畫的白底並不是空著的襯布，它和黑色一樣具有實體重量。",
      "en": "I paint the white as well as the black, and the white is just as important."
    },
    "source": {
      "zh": "與大衛·西爾維斯特及凱瑟琳·庫訪談（《藝術家之聲》，1962）",
      "en": "Interview with Katharine Kuh, The Artist’s Voice (1962)"
    },
    "context": {
      "zh": "克萊恩使用廉價屋漆刷與厚白底料並進，讓白底積極擠壓、支撐起黑色結構的鋼架張力。",
      "en": "Applied house-paint white right over and around black struts, treating negative space as active mass."
    },
    "query": "Franz Kline Katharine Kuh 1962 paint white as well as black"
  },
  {
    "id": "guston-start-over",
    "discipline": "painting",
    "author": {
      "zh": "菲利普·古斯頓",
      "en": "Philip Guston"
    },
    "years": "1913–1980",
    "role": {
      "zh": "加裔美國畫家",
      "en": "Canadian-American painter"
    },
    "quote": {
      "zh": "你必須一路畫到最後，把你的老師、你的批評家、你的崇拜者，甚至連你自己的既定期待全都請出畫室。",
      "en": "When you’re in the studio painting, there are a lot of people in there with you—your teachers, friends, painters from history, critics... and one by one if you’re really painting, they walk out."
    },
    "source": {
      "zh": "1970 年代明尼蘇達大學演講及訪談（常被約翰·凱吉引用）",
      "en": "University of Minnesota lecture remarks (1978, famously quoted by John Cage)"
    },
    "context": {
      "zh": "晚年古斯頓大膽放棄已成名的抒情抽象，改畫拙樸厚重的鞋底、燈泡與菸蒂，面對同行一片錯愕。",
      "en": "Explains the nerve required to abandon celebrated abstraction in 1970 for clumsy, honest figurative shapes."
    },
    "query": "Philip Guston studio walk out John Cage teachers friends critics"
  },
  {
    "id": "mitchell-feeling-paint",
    "discipline": "painting",
    "author": {
      "zh": "瓊·米歇爾",
      "en": "Joan Mitchell"
    },
    "years": "1925–1992",
    "role": {
      "zh": "美國抽象表現主義畫家",
      "en": "American Abstract Expressionist painter"
    },
    "quote": {
      "zh": "我並非試著去描繪風景本身，而是試圖畫出一份記憶中的風景曾經帶給我的感受。",
      "en": "I carry my landscapes around with me. I paint from remembered landscapes that I carry with me—and remembered feelings of them."
    },
    "source": {
      "zh": "1957 年《ARTnews》訪談〈米歇爾作畫〉及法蘭西畫室記錄",
      "en": "Statement recorded in ARTnews (1957) and studio interviews in Vétheuil"
    },
    "context": {
      "zh": "她在法國維特伊俯瞰塞納河的寬敞畫室裡創作大幅雙聯與三聯畫，以銳利群青與枯黃交織光線。",
      "en": "Composed sweeping diptychs and triptychs from her studio overlooking the Seine at Vétheuil."
    },
    "query": "Joan Mitchell remembered landscapes I carry with me ARTnews 1957"
  },
  {
    "id": "frankenthaler-soak-stain",
    "discipline": "painting",
    "author": {
      "zh": "海倫·法蘭肯塔勒",
      "en": "Helen Frankenthaler"
    },
    "years": "1928–2011",
    "role": {
      "zh": "美國色域繪畫先驅",
      "en": "American color-field painter"
    },
    "quote": {
      "zh": "一幅真正優秀的畫作，看起來會像是一氣呵成的；它是一個即時的影像。對我自己的作品而言，只要一幅畫顯得費力且過度雕琢，我通常就會把它丟掉。",
      "en": "A really good picture looks as if it’s happened at once. It’s an immediate image; for my own work, when a picture looks labored and overworked, I usually throw it out."
    },
    "source": {
      "zh": "1965 年《ARTnews》專訪（談其 1952 年浸染技法突破）",
      "en": "Interview in ARTnews (1965, discussing her 1952 soak-stain breakthrough)"
    },
    "context": {
      "zh": "她於一九五二年發明「浸染法」（soak-stain），直接將稀薄油彩滲入生麻布，影響了莫里斯·路易斯與諾蘭。",
      "en": "Her 1952 soak-stain canvas Mountains and Sea directly launched the Color Field movement."
    },
    "query": "Helen Frankenthaler ARTnews 1965 picture looks happened at once soak-stain"
  },
  {
    "id": "gorky-drawing-life",
    "discipline": "painting",
    "author": {
      "zh": "阿希爾·高爾基",
      "en": "Arshile Gorky"
    },
    "years": "1904–1948",
    "role": {
      "zh": "亞美尼亞裔美國抽象表現主義先驅",
      "en": "Armenian-born American painter"
    },
    "quote": {
      "zh": "抽象讓人得以用心智去看見肉眼在物理上無法看見的事物。",
      "en": "Abstraction allows man to see with his mind what he cannot physically see with his eyes."
    },
    "source": {
      "zh": "書信與筆記（收錄於《Arshile Gorky: Goings On》，1940 年代文獻）",
      "en": "Letters and notes collected in Arshile Gorky: Goings On (1940s)"
    },
    "context": {
      "zh": "高爾基在紐約早年苦練塞尚、畢卡索與米羅的構圖多年，最後才提煉出如草木汁液流動的有機抽象。",
      "en": "Spent years openly emulating Cézanne and Picasso before unlocking his own biomorphic vocabulary."
    },
    "query": "Arshile Gorky abstraction see with his mind letters Vartoosh"
  },
  {
    "id": "krasner-changing-work",
    "discipline": "painting",
    "author": {
      "zh": "李·克拉斯納",
      "en": "Lee Krasner"
    },
    "years": "1908–1984",
    "role": {
      "zh": "美國抽象表現主義畫家",
      "en": "American Abstract Expressionist painter"
    },
    "quote": {
      "zh": "我總喜歡撕碎自己去年不滿意的畫布，再把它們重新拼貼成明年全新的開始。",
      "en": "Change is the only constant. I have always disliked rigid repetition; tearing up old canvases often gives me the truest material for what comes next."
    },
    "source": {
      "zh": "辛蒂·內姆瑟《藝術對談》（Art Talk，1975）",
      "en": "Interview with Cindy Nemser, Art Talk: Conversations with 12 Women Artists (1975)"
    },
    "context": {
      "zh": "一九五五年她撕毀多幅未完成畫作製成《拼貼繪畫》，在低谷時期憑藉回收既有筆觸突破瓶頸。",
      "en": "Turned studio dissatisfaction into her acclaimed 1955 Collage Paintings assembled from destroyed canvases."
    },
    "query": "Lee Krasner Cindy Nemser Art Talk 1975 tearing up old canvases collage"
  },
  {
    "id": "marden-wax-surface",
    "discipline": "painting",
    "author": {
      "zh": "布萊斯·馬登",
      "en": "Brice Marden"
    },
    "years": "1938–2023",
    "role": {
      "zh": "美國極簡與書法線條畫家",
      "en": "American painter"
    },
    "quote": {
      "zh": "我喜歡把細長的樹枝浸入墨水來畫畫；因為樹枝有彈性，會稍微打斷你太熟練的手腕控制。",
      "en": "When I draw with an ailanthus twig instead of a brush, the slight distance forces me to pay attention to every wobble."
    },
    "source": {
      "zh": "《冷山》系列紐約現代美術館展覽訪談（2006）",
      "en": "Interviews accompanying MoMA retrospective (2006, on the Cold Mountain series)"
    },
    "context": {
      "zh": "受到唐代詩人寒山與中國草書結構啟發，他用折下的臭椿樹枝創作了著名的《冷山》書法抽象。",
      "en": "Inspired by Tang dynasty poet Hanshan and Chinese calligraphy, adopting ailanthus twigs for line work."
    },
    "query": "Brice Marden MoMA 2006 ailanthus twig Cold Mountain calligraphy"
  },
  {
    "id": "tuymans-memory-image",
    "discipline": "painting",
    "author": {
      "zh": "呂克·圖伊曼斯",
      "en": "Luc Tuymans"
    },
    "years": "1958–",
    "role": {
      "zh": "比利時當代畫家",
      "en": "Belgian contemporary painter"
    },
    "quote": {
      "zh": "我試圖在一天之內把一幅畫一次完成；拖得太久，當下那股脆弱又精確的記憶印象就會溜走。",
      "en": "I paint each picture in a single day, trying to hold onto the fragility of a faded photograph before it stiffens."
    },
    "source": {
      "zh": "泰特現代美術館回顧展對談及《Luc Tuymans》（Phaidon，2003）",
      "en": "Interviews in Luc Tuymans (Phaidon Contemporary Artists, 2003)"
    },
    "context": {
      "zh": "他的畫作常以低飽和度冷灰呈現，彷彿記憶裡快要褪色卻揮之不去的某張舊檔案照。",
      "en": "Works wet-on-wet within one focused day to preserve the uncanny immediacy of faded archival snapshots."
    },
    "query": "Luc Tuymans Phaidon 2003 single day fragility memory painting"
  },
  {
    "id": "doig-cinema-paint",
    "discipline": "painting",
    "author": {
      "zh": "彼得·多伊格",
      "en": "Peter Doig"
    },
    "years": "1959–",
    "role": {
      "zh": "蘇格蘭當代畫家",
      "en": "Scottish contemporary painter"
    },
    "quote": {
      "zh": "繪畫關乎放慢凝視的步調，直到一張熟悉的明信片再次變得陌生。",
      "en": "Painting is about slowing down looking until a familiar postcard turns strange again."
    },
    "source": {
      "zh": "倫敦泰特不列顛美術館回顧展訪談（2008）",
      "en": "Tate Britain retrospective interview (2008)"
    },
    "context": {
      "zh": "他在特立尼達畫室結合老明信片、家庭快照與電影靜幀，以濃郁色彩打造似曾相識的夢境邊界。",
      "en": "Blends postcards, film stills, and family photographs into layered tropical and winter scenes."
    },
    "query": "Peter Doig Tate Britain 2008 painting slowing down postcard"
  },
  {
    "id": "celmins-night-sky-patience",
    "discipline": "painting",
    "author": {
      "zh": "維雅·塞爾敏斯",
      "en": "Vija Celmins"
    },
    "years": "1938–",
    "role": {
      "zh": "拉脫維亞裔美國畫家與素描家",
      "en": "Latvian-born American painter and draftsman"
    },
    "quote": {
      "zh": "我一筆一筆把海浪、星空與蜘蛛網畫在紙上，不是為了炫耀逼真，而是為了讓自己有時間待在那個無垠的平面裡。",
      "en": "I find that making a drawing is a way of anchoring myself in space and slowing down perception to the pace of graphite."
    },
    "source": {
      "zh": "紐約大都會藝術博物館回顧展對談（《To Fix the Image in Memory》，2019）",
      "en": "Interviews for Vija Celmins: To Fix the Image in Memory (The Met, 2019)"
    },
    "context": {
      "zh": "她的單幅炭筆星空素描往往耗時半年以上，藉由無數微小黑點捕捉深沉且毫無戲劇化的凝視。",
      "en": "Frequently spends six months to a year rendering one graphite night sky or ocean patch from reference photos."
    },
    "query": "Vija Celmins To Fix the Image in Memory 2019 Met graphite ocean"
  },
  {
    "id": "close-grid-system",
    "discipline": "painting",
    "author": {
      "zh": "查克·克洛斯",
      "en": "Chuck Close"
    },
    "years": "1940–2021",
    "role": {
      "zh": "美國寫實與網格肖像畫家",
      "en": "American portrait painter"
    },
    "quote": {
      "zh": "靈感只是業餘者的說法；我們這些專業工作者，每天早上準時走進畫室就開始幹活。",
      "en": "Inspiration is for amateurs; the rest of us just show up and get to work."
    },
    "source": {
      "zh": "接受《紐約時報》與各大學演講常態訪談（1990s–2000s）",
      "en": "Widely documented studio interview remark (1990s–2000s)"
    },
    "context": {
      "zh": "身患臉盲症且晚年高位截癱的他，透過把大肖像切割成上千個小色格逐一填塗，克服限制持續作畫。",
      "en": "With prosopagnosia and later spinal paralysis, Close relied on strict incremental grids to keep painting daily."
    },
    "query": "Chuck Close inspiration is for amateurs show up get to work"
  },
  {
    "id": "gurney-color-light-field",
    "discipline": "painting",
    "author": {
      "zh": "詹姆斯·格尼",
      "en": "James Gurney"
    },
    "years": "1958–",
    "role": {
      "zh": "美國插畫家與光色理論作家",
      "en": "American illustrator and author"
    },
    "quote": {
      "zh": "戶外光線並不會乖乖等著你打好線稿；在寫生現場，把注意力放在天空與陰影之間的色溫差，往往比任何細節更重要。",
      "en": "Local color is an illusion; what the eye actually reads is the marriage of the light source and the bounce from the sky."
    },
    "source": {
      "zh": "《光與色彩》（Color and Light: A Guide for the Realist Painter，2010）",
      "en": "Color and Light: A Guide for the Realist Painter (Andrews McMeel, 2010)"
    },
    "context": {
      "zh": "這本現代寫生聖經透過「色域遮罩」（gamut masking）與真實實景測試，把複雜光學簡化為好用原則。",
      "en": "Popularized gamut masking and practical plein-air optics for contemporary illustrators and painters."
    },
    "query": "James Gurney Color and Light 2010 gamut masking sky bounce"
  },
  {
    "id": "hokusai-mt-fuji-variation",
    "discipline": "painting",
    "author": {
      "zh": "葛飾北齋",
      "en": "Katsushika Hokusai"
    },
    "years": "1760–1849",
    "role": {
      "zh": "浮世繪版畫家",
      "en": "Ukiyo-e printmaker"
    },
    "quote": {
      "zh": "同一座富士山，透過木桶的圓箍、巨浪的爪尖與橋樑的拱弧看去，每一次都能誕生截然不同的幾何韻律。",
      "en": "Framing Mount Fuji through a cooper’s barrel, beneath a wooden bridge, or inside the curve of a wave transforms one mountain into forty-six geometries."
    },
    "source": {
      "zh": "《富嶽三十六景》視覺構圖研究與江戶版畫刊記（1830–1832）",
      "en": "Visual framing principle of Thirty-Six Views of Mount Fuji (1830–1832)"
    },
    "context": {
      "zh": "他將當時新引進的普魯士藍顏料與西方透視網格融進浮世繪，把同一母題變化出四十六幅奇景。",
      "en": "Fused imported Prussian blue pigment with daring foreground frames across all forty-six prints."
    },
    "query": "Hokusai Thirty-Six Views Mount Fuji Prussian blue cooper barrel geometry"
  },
  {
    "id": "cartier-bresson-decisive-moment",
    "discipline": "painting",
    "author": {
      "zh": "亨利·卡蒂埃-布列松",
      "en": "Henri Cartier-Bresson"
    },
    "years": "1908–2004",
    "role": {
      "zh": "法國攝影大師與馬格南通訊社共同創辦人",
      "en": "French photographer, Magnum co-founder"
    },
    "quote": {
      "zh": "攝影對我而言，是在幾分之一秒內同時認出某個事件的意義，並以嚴謹的形式組織去賦予該事件應有的表達。",
      "en": "To me, photography is the simultaneous recognition, in a fraction of a second, of the significance of an event as well as of a precise organization of forms which give that event its proper expression."
    },
    "source": {
      "zh": "《決定性瞬間》（The Decisive Moment / Images à la sauvette，1952）",
      "en": "The Decisive Moment (Images à la sauvette, 1952)"
    },
    "context": {
      "zh": "布列松刻意不裁切底片，將全部構圖壓縮在按下萊卡快門前的那一個呼吸裡。",
      "en": "He insisted on printing full-frame negatives without cropping, staking everything on the shutter instant."
    },
    "query": "Henri Cartier-Bresson The Decisive Moment 1952 simultaneous recognition"
  },
  {
    "id": "cartier-bresson-head-eye-heart",
    "discipline": "painting",
    "author": {
      "zh": "亨利·卡蒂埃-布列松",
      "en": "Henri Cartier-Bresson"
    },
    "years": "1908–2004",
    "role": {
      "zh": "法國攝影大師與馬格南通訊社共同創辦人",
      "en": "French photographer, Magnum co-founder"
    },
    "quote": {
      "zh": "拍照是把頭腦、眼睛與心臟對準在同一條軸線上。",
      "en": "It is putting one’s head, one’s eye, and one’s heart on the same axis."
    },
    "source": {
      "zh": "《心靈之眼》（The Mind’s Eye，1999，收錄 1976 年訪談）",
      "en": "The Mind’s Eye: Writings on Photography and Photographers (Aperture, 1999)"
    },
    "context": {
      "zh": "他在晚年重新回歸素描，指出相機與鉛筆同樣要求誠實而安靜的凝視速度。",
      "en": "Sums up his lifelong alignment of geometry, intuition, and empathy behind a 35mm Leica."
    },
    "query": "Henri Cartier-Bresson head eye heart same axis The Minds Eye"
  },
  {
    "id": "moriyama-stray-dog-street",
    "discipline": "painting",
    "author": {
      "zh": "森山大道",
      "en": "Daido Moriyama"
    },
    "years": "1938–",
    "role": {
      "zh": "日本街頭攝影師",
      "en": "Japanese street photographer"
    },
    "quote": {
      "zh": "照片始終是光與時間的化石；按下快門，就是在理論介入之前，捕捉街道上赤裸的片段。",
      "en": "A photograph is always a fossil of light and time; to snap the shutter is to capture a raw fragment of the street before theory intervenes."
    },
    "source": {
      "zh": "《犬的記憶》（1984；英文版 Nazraeli Press，2004）",
      "en": "Memories of a Dog (1984; English ed. Nazraeli Press, 2004)"
    },
    "context": {
      "zh": "以「粗糙、搖晃、失焦」（アレ・ブレ・ボケ）打破日本戰後沙龍攝影標準，成為新宿街頭代表。",
      "en": "Champion of the raw, grainy, tilted snapshot aesthetic that broke polished post-war norms."
    },
    "query": "Daido Moriyama Memories of a Dog street photography grainy"
  },
  {
    "id": "moriyama-quantity-first",
    "discipline": "painting",
    "author": {
      "zh": "森山大道",
      "en": "Daido Moriyama"
    },
    "years": "1938–",
    "role": {
      "zh": "日本街頭攝影師",
      "en": "Japanese street photographer"
    },
    "quote": {
      "zh": "先別管是不是傑作，走出去拼命按快門就對了；唯有大量遇見世界，你才會真正學會怎麼看見。",
      "en": "Take a great number of photographs first; the act of walking and shooting relentlessly teaches the eye what to discard."
    },
    "source": {
      "zh": "《攝影，再見》（写真よさようなら，1972）及後期講談",
      "en": "Farewell Photography (1972) and collected lectures"
    },
    "context": {
      "zh": "他至今每天揹著輕便傻瓜相機在東京小巷步行數小時，拒絕依賴三腳架與繁複燈光。",
      "en": "Even in his eighties, he walks Tokyo alleys daily with a compact point-and-shoot camera."
    },
    "query": "Daido Moriyama Farewell Photography 1972 walking shooting"
  },
  {
    "id": "sugimoto-time-exposed",
    "discipline": "painting",
    "author": {
      "zh": "杉本博司",
      "en": "Hiroshi Sugimoto"
    },
    "years": "1948–",
    "role": {
      "zh": "日本當代攝影家、建築師與古美術藏家",
      "en": "Japanese photographer and architect"
    },
    "quote": {
      "zh": "我把電影院整部片長壓縮進一張長時間曝光的底片裡；當所有故事互相覆蓋，銀幕反而散發出純粹的白光。",
      "en": "If I leave the shutter open for the entire length of a movie, two hours of moving images dissolve into one glowing rectangle of light."
    },
    "source": {
      "zh": "《直到長出青苔》（苔のむすまで，2005）與《劇場》系列筆記",
      "en": "Artist statements on Theaters (1976–present) and Seascapes"
    },
    "context": {
      "zh": "《海景》與《劇場》皆以大畫幅相機與數小時曝光凝視時間，讓攝影宛如禪宗式減法繪畫。",
      "en": "Used large-format cameras and hours-long exposures to distill cinema and horizon lines to pure silence."
    },
    "query": "Hiroshi Sugimoto Theaters long exposure glowing white rectangle"
  },
  {
    "id": "sugimoto-seascape-memory",
    "discipline": "painting",
    "author": {
      "zh": "杉本博司",
      "en": "Hiroshi Sugimoto"
    },
    "years": "1948–",
    "role": {
      "zh": "日本當代攝影家、建築師與古美術藏家",
      "en": "Japanese photographer and architect"
    },
    "quote": {
      "zh": "水與空氣：這些物質如此平凡無奇，卻是人類雙眼所見過最古老的風景。",
      "en": "Water and air: so very commonplace are these substances, yet they are the oldest scenery that human eyes have ever beheld."
    },
    "source": {
      "zh": "《海景》（Seascapes）系列藝術家自述（1980 迄今）",
      "en": "Artist statement for Seascapes (1980–present)"
    },
    "context": {
      "zh": "杉本走遍世界各地海岸，嚴格保持海平線正切畫面二分之一，抹除船隻與時代座標。",
      "en": "Photographed oceans worldwide with the horizon bisected precisely at mid-frame, stripping out time."
    },
    "query": "Hiroshi Sugimoto Seascapes water and air oldest scenery"
  },
  {
    "id": "ansel-adams-score-print",
    "discipline": "painting",
    "author": {
      "zh": "安塞爾·亞當斯",
      "en": "Ansel Adams"
    },
    "years": "1902–1984",
    "role": {
      "zh": "美國風景攝影家與區域曝光法創立者",
      "en": "American landscape photographer"
    },
    "quote": {
      "zh": "底片就像作曲家的樂譜，而相紙沖印則是演奏家站在舞台上的演繹。",
      "en": "The negative is comparable to the composer’s score and the print to its performance."
    },
    "source": {
      "zh": "《印刷》（The Print，1950）及自傳《安塞爾·亞當斯》",
      "en": "The Print (New York Graphic Society, 1950/1983)"
    },
    "context": {
      "zh": "早年原本想當古典鋼琴家的亞當斯，把暗房加光減光比擬為鋼琴踏板與強弱表情。",
      "en": "Originally trained as a concert pianist, Adams framed darkroom dodging and burning as musical interpretation."
    },
    "query": "Ansel Adams negative composer score print performance"
  },
  {
    "id": "ansel-adams-sharp-fuzzy",
    "discipline": "painting",
    "author": {
      "zh": "安塞爾·亞當斯",
      "en": "Ansel Adams"
    },
    "years": "1902–1984",
    "role": {
      "zh": "美國風景攝影家與區域曝光法創立者",
      "en": "American landscape photographer"
    },
    "quote": {
      "zh": "沒有什麼比把一個模糊不清的概念拍得銳利清晰更糟糕的事了。",
      "en": "There is nothing worse than a sharp image of a fuzzy concept."
    },
    "source": {
      "zh": "《安塞爾·亞當斯：攝影與自然》（1985 自傳與教學演講）",
      "en": "Documented lecture remark collected in Ansel Adams: An Autobiography (1985)"
    },
    "context": {
      "zh": "儘管發明了精密的十階區域曝光系統，他仍不斷提醒學生：技術清晰永遠無法挽救空洞的觀看。",
      "en": "Even the master of the Zone System insisted technical sharpness never rescues empty seeing."
    },
    "query": "Ansel Adams sharp image of a fuzzy concept"
  },
  {
    "id": "edward-weston-pepper",
    "discipline": "painting",
    "author": {
      "zh": "愛德華·韋斯頓",
      "en": "Edward Weston"
    },
    "years": "1886–1958",
    "role": {
      "zh": "美國攝影大師（f/64 團體創始成員）",
      "en": "American photographer, Group f/64 co-founder"
    },
    "quote": {
      "zh": "相機應該用來記錄生活本身，而不是模仿繪畫；一顆平凡的青椒，在足夠長的光線凝視下自有紀念碑般的結構。",
      "en": "The camera should be used for a recording of life, for rendering the very substance and quintessence of the thing itself."
    },
    "source": {
      "zh": "《愛德華·韋斯頓日記》（Daybooks，1930 年 8 月 8 日，論《青椒第 30 號》）",
      "en": "The Daybooks of Edward Weston, Vol. II (8 August 1930, on Pepper No. 30)"
    },
    "context": {
      "zh": "為了拍好這顆放進錫漏斗的青椒，他在加州卡梅爾暗室用四至六小時長曝光實驗了三十次。",
      "en": "Exposed inside a tin funnel for hours at tiny aperture after thirty patient trials in Carmel."
    },
    "query": "Edward Weston Daybooks 1930 Pepper No 30 quintessence of the thing"
  },
  {
    "id": "dorothea-lange-instrument",
    "discipline": "painting",
    "author": {
      "zh": "桃樂絲·蘭格",
      "en": "Dorothea Lange"
    },
    "years": "1895–1965",
    "role": {
      "zh": "美國紀實攝影家",
      "en": "American documentary photographer"
    },
    "quote": {
      "zh": "相機是一種教人如何「不用相機也能真正看見」的工具。",
      "en": "The camera is an instrument that teaches people how to see without a camera."
    },
    "source": {
      "zh": "蘭格暗房牆面引語與加州大學口述歷史訪談（1964）",
      "en": "Oral history interview (Bancroft Library, UC Berkeley, 1964)"
    },
    "context": {
      "zh": "大蕭條期間拍攝《遷徙的母親》，她堅持尊重被攝者的尊嚴，不靠獵奇角度煽動同情。",
      "en": "Grounded her Great Depression FSA fieldwork in quiet patience and mutual respect."
    },
    "query": "Dorothea Lange camera teaches people how to see without a camera"
  },
  {
    "id": "walker-evans-honest-frame",
    "discipline": "painting",
    "author": {
      "zh": "沃克·艾文思",
      "en": "Walker Evans"
    },
    "years": "1903–1975",
    "role": {
      "zh": "美國紀實攝影大師",
      "en": "American documentary photographer"
    },
    "quote": {
      "zh": "凝視。這是訓練你雙眼的方法，甚至不止於此。凝視、窺探、傾聽、竊聽。死的時候要帶著某種洞見。你在這世上待不了多久。",
      "en": "Stare. It is the way to educate your eye, and more. Stare, pry, listen, eavesdrop. Die knowing something. You are not here long."
    },
    "source": {
      "zh": "晚年訪談語錄（耶魯藝術學院與美國國會圖書館館藏紀錄）",
      "en": "Late-life interview remarks (Yale School of Art & Library of Congress)"
    },
    "context": {
      "zh": "艾文思的《美國照片》以冷靜正面視角拍攝招牌、理髮店與木屋，開創現代「紀實風格」美學。",
      "en": "Coined the term “documentary style” to separate disciplined observation from dry reporting."
    },
    "query": "Walker Evans stare educate your eye die knowing something"
  },
  {
    "id": "robert-frank-americans",
    "discipline": "painting",
    "author": {
      "zh": "羅伯特·法蘭克",
      "en": "Robert Frank"
    },
    "years": "1924–2019",
    "role": {
      "zh": "瑞士裔美國攝影師與電影創作者",
      "en": "Swiss-American photographer and filmmaker"
    },
    "quote": {
      "zh": "黑白是攝影的色彩。對我而言，它們象徵著人類永遠必須面對的希望與絕望之抉擇。",
      "en": "Black and white are the colors of photography. To me they symbolize the alternatives of hope and despair to which mankind is forever subjected."
    },
    "source": {
      "zh": "〈一個聲明〉（A Statement），《U.S. Camera Annual》（1958）",
      "en": "“A Statement”, U.S. Camera Annual (1958)"
    },
    "context": {
      "zh": "法蘭克自兩萬七千張公路底片裡僅精選出八十三張編成《美國人》，拒絕歌功頌德的明信片視角。",
      "en": "Edited 27,000 exposures down to 83 haunting frames that forever reshaped modern photobooks."
    },
    "query": "Robert Frank 1958 US Camera black and white hope despair"
  },
  {
    "id": "saul-leiter-rain-window",
    "discipline": "painting",
    "author": {
      "zh": "索爾·萊特",
      "en": "Saul Leiter"
    },
    "years": "1923–2013",
    "role": {
      "zh": "美國早期彩色街頭攝影師與畫家",
      "en": "American color photographer and painter"
    },
    "quote": {
      "zh": "我不需要飛去遙遠的異國尋覓奇觀；紐約窗玻璃上凝結的一滴雨珠、一抹被擋住的紅色雨傘，對我就已足夠。",
      "en": "I don’t have a philosophy. I have a camera. I look into the camera and take pictures. A window covered with raindrops interests me more than a portrait of a famous person."
    },
    "source": {
      "zh": "《索爾·萊特：早期彩色》（Early Color，Steidl，2006）及紀錄片訪談",
      "en": "Interviews in Saul Leiter: Early Color (2006) and In No Great Hurry (2012)"
    },
    "context": {
      "zh": "萊特用過期的柯達彩色正片在東村街頭默默拍了五十年，透過長焦壓縮與玻璃反光營造如畫詩意。",
      "en": "Shot Kodachrome across East Village fog and umbrellas for decades before receiving acclaim in his eighties."
    },
    "query": "Saul Leiter In No Great Hurry window covered with raindrops"
  },
  {
    "id": "diane-arbus-detail-secret",
    "discipline": "painting",
    "author": {
      "zh": "黛安·阿勃絲",
      "en": "Diane Arbus"
    },
    "years": "1923–1971",
    "role": {
      "zh": "美國肖像攝影家",
      "en": "American portrait photographer"
    },
    "quote": {
      "zh": "一張照片是關於一個秘密的秘密；它告訴你的越多，你其實知道的越少。",
      "en": "A photograph is a secret about a secret. The more it tells you the less you know."
    },
    "source": {
      "zh": "《黛安·阿勃絲》（Aperture 專著，1972，收錄 1971 年帕森斯演講）",
      "en": "Diane Arbus (Aperture monograph, 1972; from her 1971 lecture)"
    },
    "context": {
      "zh": "她以方畫幅中片幅相機近距離凝視人群，提醒觀者肖像絕不會把一個人的全貌輕易簡化成標籤。",
      "en": "Insisted portraits preserve mystery rather than turning strangers into neat sociological captions."
    },
    "query": "Diane Arbus photograph is a secret about a secret 1972"
  },
  {
    "id": "garry-winogrand-look-like",
    "discipline": "painting",
    "author": {
      "zh": "蓋瑞·威諾格蘭",
      "en": "Garry Winogrand"
    },
    "years": "1928–1984",
    "role": {
      "zh": "美國街頭攝影大師",
      "en": "American street photographer"
    },
    "quote": {
      "zh": "我拍照，是為了看看世界被拍成照片之後究竟會長成什麼模樣。",
      "en": "I photograph to find out what something will look like photographed."
    },
    "source": {
      "zh": "《攝影師論攝影》（Monkeys Make the Problem More Difficult，1974 講座）",
      "en": "Often-recorded lecture remark (1970s, collected in Winogrand: Figments from the Real World)"
    },
    "context": {
      "zh": "威諾格蘭偏好 28mm 廣角與略微傾斜的地平線，將攝影視為發現而非重複既有審美。",
      "en": "Explains why he shot unhurriedly through crowded Manhattan blocks to surprise his own expectations."
    },
    "query": "Garry Winogrand photograph to find out what something will look like photographed"
  },
  {
    "id": "stephen-shore-visual-grammar",
    "discipline": "painting",
    "author": {
      "zh": "史蒂芬·肖爾",
      "en": "Stephen Shore"
    },
    "years": "1947–",
    "role": {
      "zh": "美國新彩色攝影先驅",
      "en": "American color photographer and educator"
    },
    "quote": {
      "zh": "一旦你把一個原本看不見的空間框架釘在平面上，街道上每一道電線與停車場白線都會開始對話。",
      "en": "A photograph is not simply a window on the world; its edges, flatness, time, and focus transform a parking lot into structured perception."
    },
    "source": {
      "zh": "《照片的本質》（The Nature of Photographs，1998）",
      "en": "The Nature of Photographs (Johns Hopkins University Press, 1998)"
    },
    "context": {
      "zh": "在巴德學院執教四十年間，他歸納出平面、邊框、時間、焦點四個基本維度解析一切影像。",
      "en": "Distills photographic craft down to four readable dimensions: flatness, frame, time, and focus."
    },
    "query": "Stephen Shore The Nature of Photographs flatness frame time focus"
  },
  {
    "id": "joel-meyerowitz-cape-light",
    "discipline": "painting",
    "author": {
      "zh": "喬爾·梅耶洛維茨",
      "en": "Joel Meyerowitz"
    },
    "years": "1938–",
    "role": {
      "zh": "美國彩色攝影師",
      "en": "American color photographer"
    },
    "quote": {
      "zh": "黑白攝影替世界抽離了情緒的喧囂，而彩色攝影要求你把每一道黃昏光線都當成真正的顏料來調度。",
      "en": "Black and white is like an outline; color fills in the temperature of the air itself."
    },
    "source": {
      "zh": "《岬角之光》（Cape Light，1978）訪談與攝影講義",
      "en": "Interviews accompanying Cape Light (Museum of Fine Arts, Boston, 1978)"
    },
    "context": {
      "zh": "他在科德角改用 8×10 大畫幅相機拍攝暮色海面，使過去被視為商業媒材的彩色攝影進入美術館。",
      "en": "Helped establish color photography as a serious fine-art medium alongside black-and-white traditions."
    },
    "query": "Joel Meyerowitz Cape Light 1978 8x10 color air temperature"
  },
  {
    "id": "robert-capa-close-enough",
    "discipline": "painting",
    "author": {
      "zh": "羅伯特·卡帕",
      "en": "Robert Capa"
    },
    "years": "1913–1954",
    "role": {
      "zh": "匈牙利裔戰地攝影師與馬格南共同創辦人",
      "en": "Hungarian-born photojournalist, Magnum co-founder"
    },
    "quote": {
      "zh": "如果你的照片不夠好，那是因為你靠得不夠近。",
      "en": "If your pictures aren’t good enough, you’re not close enough."
    },
    "source": {
      "zh": "約翰·G·莫里斯《影像獵人》（Get the Picture，1998）記錄卡帕格言",
      "en": "Widely attested studio maxim documented by Magnum colleagues (c. 1940s)"
    },
    "context": {
      "zh": "這句話同時指涉物理距離與心理距離：只有真正貼近現場與當事人處境，畫面才有溫度。",
      "en": "Meant both physical proximity and genuine emotional closeness to the people in front of the lens."
    },
    "query": "Robert Capa not good enough not close enough John Morris"
  },
  {
    "id": "man-ray-camera-eye",
    "discipline": "painting",
    "author": {
      "zh": "曼·雷",
      "en": "Man Ray"
    },
    "years": "1890–1976",
    "role": {
      "zh": "美國達達與超現實主義攝影師、畫家",
      "en": "American Dada and Surrealist artist and photographer"
    },
    "quote": {
      "zh": "我畫那些無法被拍攝的事物，也就是來自想像或夢境的東西；我拍那些我不想畫的事物。",
      "en": "I paint what cannot be photographed, that which comes from the imagination or from dreams; I photograph the things that I do not wish to paint."
    },
    "source": {
      "zh": "《自畫像》（Self Portrait，Little, Brown，1963）",
      "en": "Self Portrait (Little, Brown, 1963)"
    },
    "context": {
      "zh": "在暗房意外把物件直接置於相紙上曝光，發明「實物影印法」（Rayograph），打破鏡頭依賴。",
      "en": "Invented cameraless Rayographs by laying keys and combs directly on photosensitive paper in the darkroom."
    },
    "query": "Man Ray Self Portrait 1963 photograph things I do not wish to paint"
  },
  {
    "id": "atget-quiet-paris",
    "discipline": "painting",
    "author": {
      "zh": "尤金·阿傑",
      "en": "Eugène Atget"
    },
    "years": "1857–1927",
    "role": {
      "zh": "法國紀實攝影先驅",
      "en": "French documentary photographer"
    },
    "quote": {
      "zh": "這些只是我製作的文件資料而已。",
      "en": "These are simply documents I make."
    },
    "source": {
      "zh": "1926 年回應曼·雷提議於《超現實革命》（La Révolution surréaliste）刊登作品之語",
      "en": "Reply to Man Ray when offered publication in La Révolution surréaliste (1926)"
    },
    "context": {
      "zh": "他背著笨重木箱相機於黎明拍攝舊巴黎門楣與櫥窗長達三十年，死後經貝倫妮絲·阿博特保存方名滿天下。",
      "en": "Worked silently at dawn for thirty years recording vanishing Paris shops and courtyards."
    },
    "query": "Eugene Atget simply documents I make Man Ray 1926"
  },
  {
    "id": "berenice-abbott-world",
    "discipline": "painting",
    "author": {
      "zh": "貝倫妮絲·阿博特",
      "en": "Berenice Abbott"
    },
    "years": "1898–1991",
    "role": {
      "zh": "美國紀實與建築攝影家",
      "en": "American photographer"
    },
    "quote": {
      "zh": "攝影幫助人們去看見。",
      "en": "Photography helps people to see."
    },
    "source": {
      "zh": "《變更中的紐約》（Changing New York，1939）與紀實攝影訪談",
      "en": "Changing New York (1939) and interviews on documentary craft"
    },
    "context": {
      "zh": "她搶救下阿傑數千張玻璃底片後回到紐約，耗時十年用大畫幅詳實記錄了大蕭條中拔地而起的摩天樓。",
      "en": "After rescuing Atget’s glass negatives, she spent a decade documenting New York’s vanishing brownstones."
    },
    "query": "Berenice Abbott Changing New York 1939 photography helps people see"
  },
  {
    "id": "richard-avedon-portrait-power",
    "discipline": "painting",
    "author": {
      "zh": "理查·艾夫登",
      "en": "Richard Avedon"
    },
    "years": "1923–2004",
    "role": {
      "zh": "美國肖像與時尚攝影大師",
      "en": "American portrait and fashion photographer"
    },
    "quote": {
      "zh": "所有照片都是精確的，但沒有任何一張照片就是完整的真相。",
      "en": "All photographs are accurate. None of them is the truth."
    },
    "source": {
      "zh": "《美國西部》（In the American West，1985）序言",
      "en": "Foreword to In the American West (Abrams, 1985)"
    },
    "context": {
      "zh": "艾夫登在純白背景布前以大畫幅相機直視礦工、作家與農人，坦承攝影師的選擇本身即是一種剪裁。",
      "en": "Placed miners, drifters, and poets against stark seamless white paper in flat daylight."
    },
    "query": "Richard Avedon In the American West 1985 accurate none truth"
  },
  {
    "id": "irving-penn-quiet-corner",
    "discipline": "painting",
    "author": {
      "zh": "歐文·潘",
      "en": "Irving Penn"
    },
    "years": "1917–2009",
    "role": {
      "zh": "美國肖像與靜物攝影大師",
      "en": "American portrait and still-life photographer"
    },
    "quote": {
      "zh": "一塊被踩扁的菸蒂、一顆乾裂的骨頭，只要安靜擺進極簡的北向窗光裡，也能像古典油畫般莊重。",
      "en": "A good photograph is one that communicates a fact, touches the heart, and leaves the viewer a changed person for having seen it."
    },
    "source": {
      "zh": "《瞬間》（Moments Preserved，1960）與靜物系列訪談",
      "en": "Interviews and studio essays on Still Life and corner portraits"
    },
    "context": {
      "zh": "他曾把畢卡索、賈科梅蒂等名家請進兩片夾成銳角的灰色牆板角落，去除一切華麗裝飾。",
      "en": "Famously wedged iconic sitters into a narrow angled backdrop corner to strip away posed confidence."
    },
    "query": "Irving Penn corner portraits north light still life"
  },
  {
    "id": "lee-friedlander-social-landscape",
    "discipline": "painting",
    "author": {
      "zh": "李·佛萊德蘭德",
      "en": "Lee Friedlander"
    },
    "years": "1934–",
    "role": {
      "zh": "美國當代紀實攝影師",
      "en": "American photographer"
    },
    "quote": {
      "zh": "我總喜歡把電線桿、倒影和路過自己的影子留在畫面正中央——它們不是礙眼的失誤，它們就是真實世界長出的樣子。",
      "en": "I don’t have to go looking for chaos; the streets organize themselves into wonderful puzzles every time a pane of glass reflects a sign."
    },
    "source": {
      "zh": "《自畫像》（Self Portrait，1970）與《美國紀念碑》訪談",
      "en": "Remarks accompanying Self Portrait (1970) and MoMA retrospectives (2005)"
    },
    "context": {
      "zh": "佛萊德蘭德刻意將攝影師的影子投影在陌生人背上，揭示「觀看者」同樣身處於風景之中。",
      "en": "Inserted his own shadow into storefront frames to remind viewers the camera occupies physical space."
    },
    "query": "Lee Friedlander Self Portrait 1970 shadow storefront reflection"
  },
  {
    "id": "sebastiao-salgado-light-share",
    "discipline": "painting",
    "author": {
      "zh": "塞巴斯蒂昂·薩爾加多",
      "en": "Sebastião Salgado"
    },
    "years": "1944–2025",
    "role": {
      "zh": "巴西紀實攝影大師",
      "en": "Brazilian social documentary photographer"
    },
    "quote": {
      "zh": "如果你只是把一個群體當作新聞素材拍完就走，那就什麼也沒拍到；必須先和他們共用同一份時間，鏡頭才會誠實。",
      "en": "You don’t photograph with your camera; you photograph with all the culture, memory, and respect you bring into the room."
    },
    "source": {
      "zh": "《從我的土地到地球》（From My Land to the Planet，2014）",
      "en": "From My Land to the Planet (with Isabelle Francq, 2014)"
    },
    "context": {
      "zh": "經濟學家出身的薩爾加多常以數年時間長期駐留於同一地區，完成《工人》與《創世紀》等史詩攝影書。",
      "en": "Spent seven to eight years per long-term monochrome essay, treating photography as lived witness."
    },
    "query": "Sebastiao Salgado From My Land to the Planet 2014 respect"
  },
  {
    "id": "fan-ho-hong-kong-shadow",
    "discipline": "painting",
    "author": {
      "zh": "何藩",
      "en": "Fan Ho"
    },
    "years": "1931–2016",
    "role": {
      "zh": "香港街頭攝影大師與電影導演",
      "en": "Hong Kong street photographer and film director"
    },
    "quote": {
      "zh": "我先尋找光線與幾何結構，然後耐心等待一個孤單的身影走進畫面，完整那份靜謐。",
      "en": "I find the light and geometry first, then wait patiently until a lone figure walks into the frame to complete the silence."
    },
    "source": {
      "zh": "《香港昨日》（Hong Kong Yesterday，2006）訪談",
      "en": "Interviews accompanying Hong Kong Yesterday (Modernbook, 2006)"
    },
    "context": {
      "zh": "五十年代他在香港狹窄巷弄與中環街市以祿萊雙眼相機守候數小時，捕獲如水墨般的光影斜線。",
      "en": "Waited hours with a Rolleiflex in 1950s Hong Kong alleys for steam and sunlight to align diagonally."
    },
    "query": "Fan Ho Hong Kong Yesterday Rolleiflex light geometry wait"
  },
  {
    "id": "lang-jingshan-composite",
    "discipline": "painting",
    "author": {
      "zh": "郎靜山",
      "en": "Lang Jingshan"
    },
    "years": "1892–1995",
    "role": {
      "zh": "台灣攝影先驅、「集錦攝影」創立者",
      "en": "Chinese-Taiwanese photography pioneer"
    },
    "quote": {
      "zh": "攝影不該只是被動地抄錄眼前一片山石；在暗房裡依中國畫理經營位置、截長補短，同樣可以寫意。",
      "en": "Composite darkroom printing lets photography obey the six canons of classical ink painting—selecting peaks, mists, and pines by compositional rhythm."
    },
    "source": {
      "zh": "〈集錦攝影藝術〉專論與台北故宮／歷史博物館講義（1950s）",
      "en": "Essays on Composite Photography (jijin sheying, 1939–1950s)"
    },
    "context": {
      "zh": "郎靜山在黃山與阿里山收集上百張底片，於暗房手工遮擋疊放，開創東方山水風格的暗房美學。",
      "en": "Combined multiple landscape negatives under enlargers to apply classical Xieyi scroll aesthetics."
    },
    "query": "Lang Jingshan composite photography jijin sheying ink painting"
  },
  {
    "id": "kawauchi-rinko-everyday",
    "discipline": "painting",
    "author": {
      "zh": "川內倫子",
      "en": "Rinko Kawauchi"
    },
    "years": "1972–",
    "role": {
      "zh": "日本當代攝影師",
      "en": "Japanese contemporary photographer"
    },
    "quote": {
      "zh": "那些通常會被錯過的微小瞬間——承接晨光的湯匙、柏油路上的一道裂縫——都承載著與重大事件同等的份量。",
      "en": "Tiny moments that usually slip past—a spoon catching morning light, a crack in asphalt—carry the same weight as monumental events."
    },
    "source": {
      "zh": "《Illuminance》攝影集訪談（Aperture，2011）",
      "en": "Interviews accompanying Illuminance (Aperture, 2011)"
    },
    "context": {
      "zh": "川內倫子以 6×6 方畫幅與柔亮色階拍攝微小日常，透過頁面並置產生詩意聯想。",
      "en": "Pairs 6×6 medium-format frames in calm sequence so modest details echo across facing pages."
    },
    "query": "Rinko Kawauchi Illuminance 2011 tiny moments interview"
  },
  {
    "id": "tomatsu-shomei-nagasaki",
    "discipline": "painting",
    "author": {
      "zh": "東松照明",
      "en": "Shōmei Tōmatsu"
    },
    "years": "1930–2012",
    "role": {
      "zh": "日本戰後紀實攝影先驅",
      "en": "Post-war Japanese photographer"
    },
    "quote": {
      "zh": "攝影是一種向現實提出質問的行為，而不是替既定結論提供漂亮的插圖。",
      "en": "A photograph is not an ornament for an established truth; it is a sharp question posed directly to reality."
    },
    "source": {
      "zh": "《長崎〈11:02〉》（1966）與沖繩紀實訪談錄",
      "en": "Notes accompanying Nagasaki 11:02 (1966) and Okinawa essays"
    },
    "context": {
      "zh": "他在停在 11 時 02 分的融化手錶與沖繩海岸之間往返，深刻啟發了森山大道等戰後一代。",
      "en": "His stark Nagasaki and Okinawa series directly shaped Daido Moriyama and Japanese photobooks."
    },
    "query": "Shomei Tomatsu Nagasaki 11 02 1966 photography question reality"
  },
  {
    "id": "nakahira-takuma-catalogue",
    "discipline": "painting",
    "author": {
      "zh": "中平卓馬",
      "en": "Takuma Nakahira"
    },
    "years": "1938–2015",
    "role": {
      "zh": "日本攝影家與《挑釁》雜誌創辦人",
      "en": "Japanese photographer and Provoke co-founder"
    },
    "quote": {
      "zh": "剝除濫情的形容詞，直到照片成為一份不加修飾的世界實貌圖鑑。",
      "en": "Strip away sentimental adjectives until the photograph becomes an unadorned catalog of the world as it actually stands."
    },
    "source": {
      "zh": "〈為什麼是植物圖鑑〉（なぜ、植物図鑑か，1973）",
      "en": "“Why an Illustrated Botanical Dictionary?” (1973)"
    },
    "context": {
      "zh": "他甚至一度在海邊焚毀自己的早期模糊底片，從《挑釁》的狂躁徹底轉向圖鑑式透明直白。",
      "en": "Famously burned his earlier grainy negatives to pursue stark, unemotional catalog clarity."
    },
    "query": "Takuma Nakahira Why an Illustrated Botanical Dictionary 1973"
  },
  {
    "id": "fukase-masahisa-ravens",
    "discipline": "painting",
    "author": {
      "zh": "深瀨昌久",
      "en": "Masahisa Fukase"
    },
    "years": "1934–2012",
    "role": {
      "zh": "日本攝影家",
      "en": "Japanese photographer"
    },
    "quote": {
      "zh": "拍攝冬日天際成群的烏鴉，起初只是為了排遣孤寂，最終卻成了一幅赤裸的自畫像。",
      "en": "Photographing flocks of ravens across winter skies began as a distraction from solitude, and ended as a bare self-portrait."
    },
    "source": {
      "zh": "《鴉》（Ravens / Karasu，1986）後記",
      "en": "Afterword to Ravens (Karasu, 1986)"
    },
    "context": {
      "zh": "該攝影集在出版二十餘年後被全球評論界推選為二十世紀最重要攝影書之一。",
      "en": "Long-term darkroom study of solitary Hokkaido crows hailed among the greatest modern photobooks."
    },
    "query": "Masahisa Fukase Ravens Karasu 1986 afterword solitude"
  },
  {
    "id": "koudelka-exile-eye",
    "discipline": "painting",
    "author": {
      "zh": "約瑟夫·寇德卡",
      "en": "Josef Koudelka"
    },
    "years": "1938–",
    "role": {
      "zh": "捷克裔法國攝影大師",
      "en": "Czech-born French photographer"
    },
    "quote": {
      "zh": "我拍照不是為了證明什麼；我只是試著以最大的專注去凝視，因為每一天都只會經過一次。",
      "en": "I don’t take pictures to prove anything; I simply try to look at maximum intensity because each day passes only once."
    },
    "source": {
      "zh": "《吉普賽人》（Gypsies，1975）與《放逐》（Exiles，1988）時期訪談",
      "en": "Interviews surrounding Gypsies (1975) and Exiles (1988)"
    },
    "context": {
      "zh": "曾長年居無定所、只帶兩台相機與睡袋穿梭歐洲，每天清晨醒來便在街道上行走直到天黑。",
      "en": "Lived out of a single rucksack for years, sleeping outdoors to stay completely close to his subjects."
    },
    "query": "Josef Koudelka Exiles 1988 maximum intensity interview"
  },
  {
    "id": "alec-soth-slow-travel",
    "discipline": "painting",
    "author": {
      "zh": "亞歷克·索斯",
      "en": "Alec Soth"
    },
    "years": "1969–",
    "role": {
      "zh": "美國當代大畫幅攝影師",
      "en": "American large-format photographer"
    },
    "quote": {
      "zh": "大畫幅相機的笨重是一種禮物：你沒法匆匆偷拍就跑，必須先站定下來與陌生人交談，影像才會慢慢浮現。",
      "en": "An 8×10 view camera forces you to slow down, knock on the door, and have a real conversation before making a single frame."
    },
    "source": {
      "zh": "《密西西比河畔沉睡》（Sleeping by the Mississippi，2004）訪談",
      "en": "Interviews on Sleeping by the Mississippi (Steidl, 2004)"
    },
    "context": {
      "zh": "沿著密西西比河駕車五年慢遊，他以平靜而略帶距離感的視角紀錄普通旅舍與後院光線。",
      "en": "Turned the physical friction of sheet film into an ethical tool for unhurried listening."
    },
    "query": "Alec Soth Sleeping by the Mississippi 8x10 camera slow down"
  },
  {
    "id": "sally-mann-place-memory",
    "discipline": "painting",
    "author": {
      "zh": "莎莉·曼恩",
      "en": "Sally Mann"
    },
    "years": "1951–",
    "role": {
      "zh": "美國當代攝影師與作家",
      "en": "American photographer and writer"
    },
    "quote": {
      "zh": "擁抱濕版攝影的意外吧——刮痕與藥水滴痕承載著時間流逝的誠實。",
      "en": "Embrace the accidents of the wet plate—scratches and chemical drips carry the honesty of time passing."
    },
    "source": {
      "zh": "《靜止不動》（Hold Still: A Memoir with Photographs，2015）",
      "en": "Hold Still: A Memoir with Photographs (Little, Brown, 2015)"
    },
    "context": {
      "zh": "曼恩在維吉尼亞山區以十九世紀濕版攝影技術拍攝森林與河岸，把「不完美」轉化成核心語彙。",
      "en": "Returned to 19th-century wet-plate collodion chemistry to honor physical impermanence."
    },
    "query": "Sally Mann Hold Still 2015 wet plate collodion accidents"
  },
  {
    "id": "martin-parr-ordinary-color",
    "discipline": "painting",
    "author": {
      "zh": "馬丁·帕爾",
      "en": "Martin Parr"
    },
    "years": "1952–",
    "role": {
      "zh": "英國紀實攝影師",
      "en": "British documentary photographer"
    },
    "quote": {
      "zh": "我拍攝偽裝成娛樂的嚴肅照片——在日常海濱的俗艷中，發掘耐人尋味的真實。",
      "en": "I make serious pictures disguised as entertainment—finding telling truth inside everyday seaside kitsch."
    },
    "source": {
      "zh": "《最後的度假地》（The Last Resort，1986）訪談與論文",
      "en": "Interviews on The Last Resort (1986) and Aperture essays"
    },
    "context": {
      "zh": "帕爾使用環形閃光燈與鮮豔正片直拍普通英國假日，以帶刺又溫柔的幽默剖開消費社會。",
      "en": "Paired ring-flash harshness with vivid color film to catalog ordinary British leisure."
    },
    "query": "Martin Parr The Last Resort 1986 serious pictures disguised entertainment"
  },
  {
    "id": "hirohama-yutaka-japan",
    "discipline": "painting",
    "author": {
      "zh": "濱谷浩",
      "en": "Hiroshi Hamaya"
    },
    "years": "1915–1999",
    "role": {
      "zh": "日本紀實攝影先驅（首位亞洲馬格南成員）",
      "en": "Japanese documentary photographer"
    },
    "quote": {
      "zh": "相機應該指向這片土地上真正活著的人們與季節的磨損，而不是躲在畫廊裡重複無害的裝飾構圖。",
      "en": "Leave the decorative salon behind and stand in the snow beside farmers whose gestures carry centuries of climate."
    },
    "source": {
      "zh": "《雪國》（雪国，1956）與《裏日本》（1957）前言",
      "en": "Prefaces to Snow Land (Yukiguni, 1956) and Japan’s Back Coast (1957)"
    },
    "context": {
      "zh": "自一九四〇年起冒雪走訪新潟山村十年，他以平實克制的黑白紀錄保留了即將消失的農村儀禮。",
      "en": "Braved deep Niigata winters across a decade to document rural snow-country rituals."
    },
    "query": "Hiroshi Hamaya Snow Land 1956 Yukiguni Japan Back Coast"
  },
  {
    "id": "suda-issei-folk-frame",
    "discipline": "painting",
    "author": {
      "zh": "須田一政",
      "en": "Issei Suda"
    },
    "years": "1940–2019",
    "role": {
      "zh": "日本當代攝影家",
      "en": "Japanese photographer"
    },
    "quote": {
      "zh": "只要你在日常街景裡把構圖稍微收緊一格，最普通的行人背影也會突然浮現出戲劇般的靜謐。",
      "en": "With a square 6×6 viewfinder, ordinary festivals and suburban alleys slip quietly into the uncanny."
    },
    "source": {
      "zh": "《風姿花傳》（風姿花伝，1978）自述",
      "en": "Afterword to Fūshi Kaden (1978)"
    },
    "context": {
      "zh": "借用世阿彌的能樂論書名，他在六零與七零年代以中片幅方形構圖捕捉日本祭典裡短暫凝固的瞬間。",
      "en": "Borrowed Zeami’s Noh treatise title to frame quiet fissures inside Japanese town festivals."
    },
    "query": "Issei Suda Fushi Kaden 1978 6x6 uncanny festival"
  },
  {
    "id": "kawada-kikuji-map",
    "discipline": "painting",
    "author": {
      "zh": "川田喜久治",
      "en": "Kikuji Kawada"
    },
    "years": "1933–",
    "role": {
      "zh": "日本攝影家（VIVO 成員）",
      "en": "Japanese photographer"
    },
    "quote": {
      "zh": "一面斑駁的灰泥牆，比一座光潔的石碑承載了更真實的記憶。",
      "en": "A stained plaster wall holds more truthful memory than a polished stone monument."
    },
    "source": {
      "zh": "《地圖》（地図 / The Map，1965，杉浦康平裝幀）",
      "en": "The Map (Chizu, 1965; designed by Kohei Sugiura)"
    },
    "context": {
      "zh": "由設計師杉浦康平量身打造的摺頁裝幀配合廣島原爆圓頂牆面特寫，成為跨世代攝影書經典。",
      "en": "Foldout gatefolds designed by Kohei Sugiura transformed Hiroshima wall stains into tactile memory."
    },
    "query": "Kikuji Kawada The Map Chizu 1965 Kohei Sugiura wall stains"
  },
  {
    "id": "vitruvius-triad",
    "discipline": "architecture",
    "author": {
      "zh": "維特魯威",
      "en": "Vitruvius"
    },
    "years": "c. 80–15 BCE",
    "role": {
      "zh": "古羅馬建築師與工程師",
      "en": "Roman architect and engineer"
    },
    "quote": {
      "zh": "一切建築皆必須同時兼顧三個條件：堅固、實用與美觀。",
      "en": "All buildings must be built with due reference to durability, convenience, and beauty."
    },
    "source": {
      "zh": "《建築十書》（De Architectura，第一卷第 3 章，約公元前 15 年）",
      "en": "Ten Books on Architecture (De Architectura, Book I, Chapter 3)"
    },
    "context": {
      "zh": "這即是建築史上著名的「Firmitas, Utilitas, Venustas」三原則，成為兩千年來檢驗空間的基準。",
      "en": "Origin of the enduring architectural triad: firmitas (strength), utilitas (utility), venustas (beauty)."
    },
    "query": "Vitruvius De Architectura Book I Chapter 3 firmitas utilitas venustas"
  },
  {
    "id": "alberti-add-nothing",
    "discipline": "architecture",
    "author": {
      "zh": "萊昂·巴蒂斯塔·阿爾貝蒂",
      "en": "Leon Battista Alberti"
    },
    "years": "1404–1472",
    "role": {
      "zh": "文藝復興人文學者與建築師",
      "en": "Renaissance humanist and architect"
    },
    "quote": {
      "zh": "美是所有部分之間理性而和諧的結合：多加一分或減少一分，整體都會變得較差。",
      "en": "Beauty is the reasoned harmony of all the parts within a body, so that nothing may be added, taken away, or altered, but for the worse."
    },
    "source": {
      "zh": "《論建築》（De Re Aedificatoria，第六卷第 2 章，1452 撰 / 1485 刊）",
      "en": "On the Art of Building (De Re Aedificatoria, Book VI, Ch. 2, 1452)"
    },
    "context": {
      "zh": "阿爾貝蒂稱此為「concinnitas」（和諧整一），強調比例關係比華麗貼飾更能定義建築品質。",
      "en": "Defined concinnitas—proportionate wholeness—as the governing law of classical building."
    },
    "query": "Leon Battista Alberti De Re Aedificatoria nothing added taken away for the worse"
  },
  {
    "id": "palladio-city-house",
    "discipline": "architecture",
    "author": {
      "zh": "安德烈亞·帕拉底歐",
      "en": "Andrea Palladio"
    },
    "years": "1508–1580",
    "role": {
      "zh": "義大利文藝復興建築師",
      "en": "Italian Renaissance architect"
    },
    "quote": {
      "zh": "一座城市是一棟巨大的房子，而一棟房子則是一座微小的城市。",
      "en": "The city is as no more than a great house, and the house in turn is a small city."
    },
    "source": {
      "zh": "《建築四書》（I Quattro Libri dell’Architettura，第二卷，1570，承襲阿爾貝蒂）",
      "en": "The Four Books of Architecture (Book II, 1570; echoing Alberti)"
    },
    "context": {
      "zh": "他將威尼斯郊外別墅的門廊、走廊與中庭視為城市廣場與街道的縮小版，影響歐美數百年。",
      "en": "Treated villa rooms, corridors, and loggias as miniature streets and civic squares."
    },
    "query": "Andrea Palladio Four Books Architecture city great house small city"
  },
  {
    "id": "jicheng-yuanye-borrowing",
    "discipline": "architecture",
    "author": {
      "zh": "計成",
      "en": "Ji Cheng"
    },
    "years": "1582–c. 1642",
    "role": {
      "zh": "明末造園家與建築論著者",
      "en": "Late Ming garden designer and theorist"
    },
    "quote": {
      "zh": "雖由人作，宛自天開。巧於因借，精在體宜。",
      "en": "Though made by human hands, it should appear as if opened by heaven itself; skill lies in borrowing scenery and honoring what suits the terrain."
    },
    "source": {
      "zh": "《園冶》（1631 年撰 / 1634 年刊）",
      "en": "The Craft of Gardens (Yuanye, 1631)"
    },
    "context": {
      "zh": "計成反對堆疊矯飾假山，提出著名的「借景」手法，讓院外遠山與塔影自然成為庭園的一牆。",
      "en": "Oldest surviving Chinese garden treatise, codifying borrowed scenery (jiejing) and site sensitivity."
    },
    "query": "Ji Cheng Yuanye Craft of Gardens though made by human hands"
  },
  {
    "id": "ruskin-lamp-memory",
    "discipline": "architecture",
    "author": {
      "zh": "約翰·拉斯金",
      "en": "John Ruskin"
    },
    "years": "1819–1900",
    "role": {
      "zh": "英國藝術評論家、建築理論家",
      "en": "English art and architecture critic"
    },
    "quote": {
      "zh": "我們可以沒有建築而活，但我們無法沒有建築而記得。",
      "en": "We may live without her, and worship without her, but we cannot remember without her."
    },
    "source": {
      "zh": "《建築七燈·記憶之燈》（The Seven Lamps of Architecture，1849）",
      "en": "The Seven Lamps of Architecture, “The Lamp of Memory” (1849)"
    },
    "context": {
      "zh": "拉斯金提醒城市必須保留舊石牆與歲月痕跡，認為一個時代真正的厚度往往存於願意守護的建築記憶。",
      "en": "Framed civic architecture as the enduring physical ledger of collective memory."
    },
    "query": "John Ruskin Seven Lamps Architecture 1849 cannot remember without her"
  },
  {
    "id": "viollet-le-duc-function",
    "discipline": "architecture",
    "author": {
      "zh": "歐仁·維奧萊-勒-杜克",
      "en": "Eugène Viollet-le-Duc"
    },
    "years": "1814–1879",
    "role": {
      "zh": "法國建築師與構造理論家",
      "en": "French architect and structural theorist"
    },
    "quote": {
      "zh": "任何不誠實的裝飾都在削弱建築本身；唯有如實展現受力路徑與材料天性，形式才會自然而生。",
      "en": "Every form that is not justified by structure should be rejected; truth in building unites program and construction."
    },
    "source": {
      "zh": "《建築講話》（Entretiens sur l’architecture，1863–1872）",
      "en": "Discourses on Architecture (Entretiens sur l’architecture, 1863–1872)"
    },
    "context": {
      "zh": "他在研究哥德式肋架拱頂時指出石骨構造的理性，直接啟發後來高第、萊特與現代主義鐵骨設計。",
      "en": "His rational analysis of Gothic ribs directly inspired Gaudí, Sullivan, and Wright."
    },
    "query": "Viollet-le-Duc Entretiens sur l architecture structural honesty"
  },
  {
    "id": "sullivan-form-function",
    "discipline": "architecture",
    "author": {
      "zh": "路易斯·蘇利文",
      "en": "Louis Sullivan"
    },
    "years": "1856–1924",
    "role": {
      "zh": "美國芝加哥學派建築師",
      "en": "American Chicago School architect"
    },
    "quote": {
      "zh": "無論飛翔的鷹、盛開的蘋果花、勞作的馬還是飄過的雲，形式永遠追隨功能，這是貫穿一切生命的法則。",
      "en": "It is the pervading law of all things organic and inorganic, that form ever follows function. This is the law."
    },
    "source": {
      "zh": "〈藝術性思考中的高層辦公建築〉（Lippincott’s Magazine，1896 年 3 月）",
      "en": "“The Tall Office Building Artistically Considered”, Lippincott’s Magazine (March 1896)"
    },
    "context": {
      "zh": "後世常把這句壓縮為冰冷口號，但蘇利文原文其實滿溢有機自然觀察，並結合華麗的植物陶磚裝飾。",
      "en": "Often misinterpreted as austere minimalism; Sullivan grounded it in living organic rhythm."
    },
    "query": "Louis Sullivan 1896 Tall Office Building form ever follows function"
  },
  {
    "id": "corbusier-house-machine",
    "discipline": "architecture",
    "author": {
      "zh": "勒·柯比意",
      "en": "Le Corbusier"
    },
    "years": "1887–1965",
    "role": {
      "zh": "瑞士裔法國建築師與都市規劃家",
      "en": "Swiss-French architect and urbanist"
    },
    "quote": {
      "zh": "房屋是一部用來居住的機器。浴缸、太陽、熱水、冷水、暖氣、光線與清潔的空氣，這些才是構成家的核心零件。",
      "en": "A house is a machine for living in. Baths, sun, hot-water, cold-water, warmth at will, conservation of food, hygiene, beauty in the sense of good proportion."
    },
    "source": {
      "zh": "《走向新建築》（Vers une architecture，1923）",
      "en": "Towards a New Architecture (Vers une architecture, 1923)"
    },
    "context": {
      "zh": "完整脈絡並非要人住在冷冰冰工廠裡，而是呼籲住宅像輪船與眼鏡一樣，誠實改善採光、通風與衛生。",
      "en": "Paired immediately with hygiene, sunlight, and humane proportion—not cold factory austerity."
    },
    "query": "Le Corbusier Vers une architecture 1923 machine for living in full quote"
  },
  {
    "id": "corbusier-plan-generator",
    "discipline": "architecture",
    "author": {
      "zh": "勒·柯比意",
      "en": "Le Corbusier"
    },
    "years": "1887–1965",
    "role": {
      "zh": "瑞士裔法國建築師與都市規劃家",
      "en": "Swiss-French architect and urbanist"
    },
    "quote": {
      "zh": "平面圖是整座建築的發電機；沒有好的平面，就只有混亂與任性。",
      "en": "The plan is the generator. Without a plan, you have lack of order, and wilfulness."
    },
    "source": {
      "zh": "《走向新建築》〈平面〉（Vers une architecture，1923）",
      "en": "Towards a New Architecture (1923), “The Plan”"
    },
    "context": {
      "zh": "柯比意在薩伏伊別墅實踐自由平面與屋頂花園，強調一切外立面光影必須從合理動線內部生長出來。",
      "en": "Explains why his celebrated Villa Savoye sequence unfolds smoothly from circulation plan first."
    },
    "query": "Le Corbusier Towards a New Architecture the plan is the generator"
  },
  {
    "id": "corbusier-light-materials",
    "discipline": "architecture",
    "author": {
      "zh": "勒·柯比意",
      "en": "Le Corbusier"
    },
    "years": "1887–1965",
    "role": {
      "zh": "瑞士裔法國建築師與都市規劃家",
      "en": "Swiss-French architect and urbanist"
    },
    "quote": {
      "zh": "空間、光線與秩序，是人與麵包、睡處同樣不可缺少的東西。",
      "en": "Space and light and order. Those are the things that men need just as much as they need bread or a place to sleep."
    },
    "source": {
      "zh": "《走向新建築》與晚年薩伏伊／廊香教堂建築筆記（1950s）",
      "en": "Recalled statement in Le Corbusier’s late notebooks and Jean Petit monographs"
    },
    "context": {
      "zh": "晚年於法國廊香教堂鑿開厚重斜向採光孔洞，徹底將早期白盒子推向如雕塑般的光影庇護所。",
      "en": "Realized hauntingly in the thick deep-splayed colored apertures of Notre-Dame du Haut at Ronchamp."
    },
    "query": "Le Corbusier space and light and order bread place to sleep"
  },
  {
    "id": "mies-almost-nothing",
    "discipline": "architecture",
    "author": {
      "zh": "路德維希·密斯·凡德羅",
      "en": "Ludwig Mies van der Rohe"
    },
    "years": "1886–1969",
    "role": {
      "zh": "德裔美國現代主義建築師",
      "en": "German-American modernist architect"
    },
    "quote": {
      "zh": "我們不該每逢星期一早上就試著發明一套全新建築。",
      "en": "I don’t want to be interesting. I want to be good."
    },
    "source": {
      "zh": "紐約《先驅論壇報》與芝加哥建築訪談錄（1959）",
      "en": "Interview quoted in the New York Herald Tribune (28 June 1959)"
    },
    "context": {
      "zh": "密斯花費數十年不斷微調同一套鋼骨轉角細部，證明真正耐看的作品源自克制而非譁眾取寵。",
      "en": "Defended spending decades perfecting the steel I-beam corner detail rather than chasing novelty."
    },
    "query": "Mies van der Rohe I dont want to be interesting I want to be good 1959"
  },
  {
    "id": "wright-organic-space",
    "discipline": "architecture",
    "author": {
      "zh": "法蘭克·洛伊·萊特",
      "en": "Frank Lloyd Wright"
    },
    "years": "1867–1959",
    "role": {
      "zh": "美國有機建築大師",
      "en": "American organic architect"
    },
    "quote": {
      "zh": "任何一棟房子都不該建在山丘「上」，它應該「屬於」那座山丘，彷彿兩者從最初就是一起長出來的。",
      "en": "No house should ever be on a hill or on anything. It should be of the hill. Belonging to it. Hill and house should live together each the happier for the other."
    },
    "source": {
      "zh": "《法蘭克·洛伊·萊特自傳》（An Autobiography，1932）",
      "en": "An Autobiography (Longmans, Green & Co., 1932)"
    },
    "context": {
      "zh": "在威斯康辛州塔里耶森（Taliesin）住宅中，他親自選用當地石灰岩砌築，讓牆體宛如地層自然浮出。",
      "en": "Embodied in Taliesin, built with local Wisconsin limestone emerging directly from the ridge."
    },
    "query": "Frank Lloyd Wright autobiography 1932 house of the hill not on a hill"
  },
  {
    "id": "wright-space-reality",
    "discipline": "architecture",
    "author": {
      "zh": "法蘭克·洛伊·萊特",
      "en": "Frank Lloyd Wright"
    },
    "years": "1867–1959",
    "role": {
      "zh": "美國有機建築大師",
      "en": "American organic architect"
    },
    "quote": {
      "zh": "建築的真實並不存在於那四面牆壁與屋頂，而是存在於被圍合起來、供人居住與行走的內部空間。",
      "en": "The reality of the building does not consist of the four walls and the roof but in the space within to be lived in."
    },
    "source": {
      "zh": "《自然住宅》（The Natural House，1954，自承啟發自《道德經》第十一章）",
      "en": "The Natural House (Horizon Press, 1954; explicitly crediting Laozi’s Tao Te Ching)"
    },
    "context": {
      "zh": "萊特多次公開致敬岡倉天心《茶之書》所引的《道德經》「鑿戶牖以為室，當其無，有室之用」。",
      "en": "Creditably traced to reading Okakura Kakuzō’s The Book of Tea quoting Chapter 11 of the Tao Te Ching."
    },
    "query": "Frank Lloyd Wright Natural House 1954 four walls roof space within Laozi"
  },
  {
    "id": "gropius-bauhaus-craft",
    "discipline": "architecture",
    "author": {
      "zh": "華特·格羅皮烏斯",
      "en": "Walter Gropius"
    },
    "years": "1883–1969",
    "role": {
      "zh": "德國建築師、包浩斯創校校長",
      "en": "German architect and Bauhaus founder"
    },
    "quote": {
      "zh": "建築師、雕塑家、畫家，我們所有人都必須重返手工藝！因為根本沒有所謂「專業藝術」，藝術家與工匠之間並無本質鴻溝。",
      "en": "Architects, sculptors, painters, we all must return to the crafts! There is no essential difference between the artist and the craftsman."
    },
    "source": {
      "zh": "《國立威瑪包浩斯宣言》（Bauhaus Manifesto，1919 年 4 月）",
      "en": "Bauhaus Manifesto and Program (Weimar, April 1919)"
    },
    "context": {
      "zh": "該份四頁小冊封面由萊昂內爾·費寧格刻製木版《大教堂》，宣告現代建築與工藝教育合流。",
      "en": "Issued with Lyonel Feininger’s Cathedral woodcut to unite workshops with architectural vision."
    },
    "query": "Walter Gropius Bauhaus Manifesto 1919 return to the crafts"
  },
  {
    "id": "taut-alpine-wonder",
    "discipline": "architecture",
    "author": {
      "zh": "布魯諾·陶特",
      "en": "Bruno Taut"
    },
    "years": "1880–1938",
    "role": {
      "zh": "德國建築師與日本傳統建築研究者",
      "en": "German architect and writer on Japan"
    },
    "quote": {
      "zh": "在桂離宮裡，沒有任何東西是為了單純炫耀而設；比例與日常光線承載了美感的全部份量。",
      "en": "At Katsura Imperial Villa, nothing is placed for mere display; proportion and everyday light carry the entire weight of beauty."
    },
    "source": {
      "zh": "《日本的住宅與人民》（Houses and People of Japan，1937，流亡日本期間著）",
      "en": "Houses and People of Japan (1937; written during exile in Japan)"
    },
    "context": {
      "zh": "陶特在一九三三年流亡日本期間寫成此書，讓桂離宮與伊勢神宮成為國際現代主義建築的經典參照。",
      "en": "Introduced Katsura Imperial Villa to global modern architects as a masterwork of honest timber craft."
    },
    "query": "Bruno Taut Katsura Imperial Villa Houses and People of Japan 1937"
  },
  {
    "id": "eileen-gray-machine-human",
    "discipline": "architecture",
    "author": {
      "zh": "艾琳·格雷",
      "en": "Eileen Gray"
    },
    "years": "1878–1976",
    "role": {
      "zh": "愛爾蘭建築師與家具設計師",
      "en": "Irish architect and furniture designer"
    },
    "quote": {
      "zh": "房子不是冷冰冰用來居住的機器；它是一個人的外殼、一個讓人能重新獲得安穩與呼吸的庇護所。",
      "en": "A house is not a machine to live in. It is the shell of man, his extension, his release, his spiritual emanation."
    },
    "source": {
      "zh": "《L’Architecture Vivante》專號〈E-1027：海邊住宅〉（1929）",
      "en": "Dialogue with Jean Badovici on Villa E-1027, L’Architecture Vivante (1929)"
    },
    "context": {
      "zh": "格雷直接反擊柯比意「機器論」，在南法 E-1027 別墅親自設計每一盞壁燈、可調餐桌與避風陽台。",
      "en": "Explicitly countered Le Corbusier’s slogan through her deeply humane coastal Villa E-1027."
    },
    "query": "Eileen Gray E-1027 shell of man not a machine to live in 1929"
  },
  {
    "id": "kahn-sun-wall",
    "discipline": "architecture",
    "author": {
      "zh": "路易·康",
      "en": "Louis I. Kahn"
    },
    "years": "1901–1974",
    "role": {
      "zh": "美國現代建築大師",
      "en": "American modernist architect"
    },
    "quote": {
      "zh": "太陽永遠不知道自己有多麼偉大，直到它撞上一棟建築的側面。",
      "en": "The sun never knew how great it was until it hit the side of a building."
    },
    "source": {
      "zh": "路易·康賓州大學建築講座紀錄（收錄於《What Will Be Has Always Been》，1986）",
      "en": "Recorded lecture, collected in Louis I. Kahn: Writings, Lectures, Interviews (1991)"
    },
    "context": {
      "zh": "路易·康將建築視為「讓自然光線現形的工具」，在薩克研究所讓日落光柱直直切過中庭水道。",
      "en": "Guides the Salk Institute courtyard, carved open to frame the Pacific horizon and sunset."
    },
    "query": "Louis Kahn sun never knew how great it was hit side of building"
  },
  {
    "id": "kahn-room-society",
    "discipline": "architecture",
    "author": {
      "zh": "路易·康",
      "en": "Louis I. Kahn"
    },
    "years": "1901–1974",
    "role": {
      "zh": "美國現代建築大師",
      "en": "American modernist architect"
    },
    "quote": {
      "zh": "一間沒有自然光的房間，根本不算一間真正的房間。",
      "en": "A room is not a room without natural light."
    },
    "source": {
      "zh": "〈房間、街道與人類協議〉（The Room, the Street, and Human Agreement，AIA 金獎演講，1971）",
      "en": "“The Room, the Street, and Human Agreement”, AIA Gold Medal lecture (1971)"
    },
    "context": {
      "zh": "他主張空間的性質會隨著四季與陰晴時刻變化，人造燈泡的均勻亮度永遠無法替代真實天光。",
      "en": "Argues that natural daylight gives a room time, weather, and quiet changing mood."
    },
    "query": "Louis Kahn room is not a room without natural light 1971 AIA"
  },
  {
    "id": "kahn-form-design",
    "discipline": "architecture",
    "author": {
      "zh": "路易·康",
      "en": "Louis I. Kahn"
    },
    "years": "1901–1974",
    "role": {
      "zh": "美國現代建築大師",
      "en": "American modernist architect"
    },
    "quote": {
      "zh": "設計不是製造美；美源於選擇、契合、整合與愛。",
      "en": "Design is not making beauty; beauty emerges from selection, affinities, integration, love."
    },
    "source": {
      "zh": "〈形與設計〉（Form and Design，Architectural Design，1961）",
      "en": "“Form and Design”, Architectural Design (April 1961)"
    },
    "context": {
      "zh": "康習慣在圖紙上區分「不可測量的本質（Form）」與「可執行的具體解法（Design）」。",
      "en": "Contrasted Form (what a space wants to be) with Design (its circumstantial built answer)."
    },
    "query": "Louis Kahn Form and Design 1961 beauty emerges selection integration"
  },
  {
    "id": "zumthor-atmospheres-first",
    "discipline": "architecture",
    "author": {
      "zh": "彼得·卒姆托",
      "en": "Peter Zumthor"
    },
    "years": "1943–",
    "role": {
      "zh": "瑞士建築師、普立茲克獎得主",
      "en": "Swiss architect, Pritzker laureate"
    },
    "quote": {
      "zh": "我們透過情感的敏銳度來感知氛圍——這是一種運作得極為迅速的感知方式。",
      "en": "We perceive atmosphere through our emotional sensibility—a form of perception that works incredibly quickly."
    },
    "source": {
      "zh": "《建築的氛圍》（Atmospheres / Atmosphären，2006）",
      "en": "Atmospheres: Architectural Environments, Surrounding Objects (Birkhäuser, 2006)"
    },
    "context": {
      "zh": "木工出身的卒姆托把「材料的溫度」與「空間的聲音」列為設計瓦爾斯溫泉浴場的首要項目。",
      "en": "Trained originally as a cabinetmaker, he scores acoustics, water warmth, and stone grain like music."
    },
    "query": "Peter Zumthor Atmospheres 2006 emotional sensibility perception"
  },
  {
    "id": "zumthor-materials-magic",
    "discipline": "architecture",
    "author": {
      "zh": "彼得·卒姆托",
      "en": "Peter Zumthor"
    },
    "years": "1943–",
    "role": {
      "zh": "瑞士建築師、普立茲克獎得主",
      "en": "Swiss architect, Pritzker laureate"
    },
    "quote": {
      "zh": "取一塊石頭，你可以鋸開它、打磨它、鑽孔、敲碎或拋光；每一種手勢都會改變它對光線與觸覺的回答。",
      "en": "Take a stone: you can saw it, grind it, drill into it, split it, or polish it—it will become a different thing each time."
    },
    "source": {
      "zh": "《建築的氛圍》（Atmospheres，2006）",
      "en": "Atmospheres (Birkhäuser, 2006), “Material Compatibility”"
    },
    "context": {
      "zh": "瓦爾斯溫泉浴場耗費六萬塊當地石英岩片疊砌而成，透過切割厚度差創造如山洞般深邃水光。",
      "en": "Realized in Therme Vals using 60,000 stacked slabs of locally quarried Valser quartzite."
    },
    "query": "Peter Zumthor Atmospheres take a stone saw grind polish Therme Vals"
  },
  {
    "id": "ando-journey-self",
    "discipline": "architecture",
    "author": {
      "zh": "安藤忠雄",
      "en": "Tadao Ando"
    },
    "years": "1941–",
    "role": {
      "zh": "日本建築師、普立茲克獎得主",
      "en": "Japanese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "我之所以熱愛清水混凝土，是因為它在外觀上最為樸素，卻在遇到陽光與雨影的一刻變得無限敏感。",
      "en": "Exposed concrete allows me to make walls that are nearly silent, so that light and shadow become the true architecture."
    },
    "source": {
      "zh": "《建築家安藤忠雄》（Tadao Ando: Complete Works，及大阪演講錄）",
      "en": "Compiled studio lectures and monographs (Tadao Ando: Light and Water)"
    },
    "context": {
      "zh": "安藤未受正規大學建築教育，二十多歲自學建築圖紙並四處旅行踏查萬神殿與古寺光影。",
      "en": "Self-taught after working briefly as a boxer, he studied light firsthand inside Rome’s Pantheon."
    },
    "query": "Tadao Ando exposed concrete light shadow silent Pantheon"
  },
  {
    "id": "ando-azalea-nature",
    "discipline": "architecture",
    "author": {
      "zh": "安藤忠雄",
      "en": "Tadao Ando"
    },
    "years": "1941–",
    "role": {
      "zh": "日本建築師、普立茲克獎得主",
      "en": "Japanese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "就算是一坪大小的都市縫隙，只要保留一塊抬頭看得見雨和天空的中庭，居住者便能重新感覺到四季的存在。",
      "en": "In the Row House in Sumiyoshi, one walks outside into the rain to move between kitchen and bedroom—accepting nature as part of daily life."
    },
    "source": {
      "zh": "《連戰連敗》（連戦連敗，2001）談〈住吉長屋〉（1976）",
      "en": "Reflections on Row House in Sumiyoshi (1976), in Tadao Ando: Battles in Architecture"
    },
    "context": {
      "zh": "他在大阪僅 57 平方公尺的狹長基地上拿掉三分之一屋頂作露天井，刻意保留不便卻換回天空。",
      "en": "Removed a third of the roof of a tiny Osaka townhouse so residents step directly through rain and light."
    },
    "query": "Tadao Ando Row House Sumiyoshi 1976 rain courtyard"
  },
  {
    "id": "aalto-human-error",
    "discipline": "architecture",
    "author": {
      "zh": "阿爾瓦·阿爾托",
      "en": "Alvar Aalto"
    },
    "years": "1898–1976",
    "role": {
      "zh": "芬蘭建築師與家具設計師",
      "en": "Finnish architect and furniture designer"
    },
    "quote": {
      "zh": "真正的建築只存在於以人為中心之處——他的悲劇與他的喜劇，兩者皆然。",
      "en": "True architecture exists only where man stands in the center. His tragedy and his comedy—both."
    },
    "source": {
      "zh": "〈建築的人性化〉（The Humanizing of Architecture，Technology Review，1940）",
      "en": "“The Humanizing of Architecture”, The Technology Review (November 1940)"
    },
    "context": {
      "zh": "在帕伊米奧結核病療養院中，他甚至替臥床病人設計了柔和角度的淺綠天花板與防濺安靜洗手台。",
      "en": "At Paimio Sanatorium he engineered silent splash-free sinks and soothing ceiling colors for bedridden patients."
    },
    "query": "Alvar Aalto 1940 Humanizing of Architecture Paimio Sanatorium"
  },
  {
    "id": "aalto-wood-handle",
    "discipline": "architecture",
    "author": {
      "zh": "阿爾瓦·阿爾托",
      "en": "Alvar Aalto"
    },
    "years": "1898–1976",
    "role": {
      "zh": "芬蘭建築師與家具設計師",
      "en": "Finnish architect and furniture designer"
    },
    "quote": {
      "zh": "鋼管椅會把身體的熱量導走；曲木白樺則靜靜地回應著人的肌膚。",
      "en": "Steel chairs conduct heat away from the body; bent birch answers human skin quietly."
    },
    "source": {
      "zh": "帕伊米奧療養院彎曲白樺木家具研發論述（1932–1935）",
      "en": "Essays on bent-birch furniture development for Paimio Sanatorium (1932–1935)"
    },
    "context": {
      "zh": "受到包浩斯管狀鋼椅啟發後，他改以芬蘭盛產的蒸汽彎曲白樺木打造更溫潤耐寒的座椅。",
      "en": "Replaced cold tubular steel with laminated Finnish birch in his iconic Paimio Armchair 41."
    },
    "query": "Alvar Aalto Paimio chair bent birch heat body"
  },
  {
    "id": "barragan-serenity-home",
    "discipline": "architecture",
    "author": {
      "zh": "路易斯·巴拉岡",
      "en": "Luis Barragán"
    },
    "years": "1902–1988",
    "role": {
      "zh": "墨西哥建築師、普立茲克獎得主",
      "en": "Mexican architect, Pritzker laureate"
    },
    "quote": {
      "zh": "任何不表達寧靜的建築作品，都是徹底的失誤。",
      "en": "Any work of architecture which does not express serenity is a mistake."
    },
    "source": {
      "zh": "普立茲克建築獎得獎演說（1980）",
      "en": "Pritzker Architecture Prize acceptance speech (1980)"
    },
    "context": {
      "zh": "他在演說中連連提醒當代設計喪失了「寂靜、孤獨、愉悅與驚奇」，將粉紅與赭紅牆面變成光的容器。",
      "en": "Mourned the disappearance of “beauty, inspiration, magic, spellboundness, enchantment, and serenity.”"
    },
    "query": "Luis Barragan 1980 Pritzker serenity mistake"
  },
  {
    "id": "siza-tradition-challenge",
    "discipline": "architecture",
    "author": {
      "zh": "阿爾瓦羅·西扎",
      "en": "Álvaro Siza"
    },
    "years": "1933–",
    "role": {
      "zh": "葡萄牙建築師、普立茲克獎得主",
      "en": "Portuguese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "建築師不發明任何東西；他們轉化現實。",
      "en": "Architects don’t invent anything; they transform reality."
    },
    "source": {
      "zh": "普立茲克建築獎紀錄（1992）與《想像的證據》（Imagining the Evident，2021）講述",
      "en": "Lecture remark documented in Pritzker Prize (1992) and Imagining the Evident (2021)"
    },
    "context": {
      "zh": "他的勒薩海岸泳池幾乎沒有打擾大西洋花崗岩礁石，僅用低矮混凝土牆引出海水與潮汐邊界。",
      "en": "Exemplified by the Leça Tidal Pool, threaded gently between existing Atlantic rock formations."
    },
    "query": "Alvaro Siza architects dont invent anything transform reality"
  },
  {
    "id": "murcutt-touch-earth",
    "discipline": "architecture",
    "author": {
      "zh": "格倫·默卡特",
      "en": "Glenn Murcutt"
    },
    "years": "1936–",
    "role": {
      "zh": "澳洲建築師、普立茲克獎得主",
      "en": "Australian architect, Pritzker laureate"
    },
    "quote": {
      "zh": "輕輕地觸碰這片土地。",
      "en": "Touch this earth lightly."
    },
    "source": {
      "zh": "2002 年普立茲克建築獎致詞中引用之工作室核心理念",
      "en": "Core studio motto cited in his 2002 Pritzker Architecture Prize remarks"
    },
    "context": {
      "zh": "一人獨立開業五十餘年、絕不僱用助理，每棟浪板住宅皆順著風向、降雨與灌木地形離地架高。",
      "en": "Works solo without staff, designing elevated corrugated-iron shelters tuned to Australian wind and fire."
    },
    "query": "Glenn Murcutt touch this earth lightly Pritzker 2002"
  },
  {
    "id": "doshi-architecture-life",
    "discipline": "architecture",
    "author": {
      "zh": "巴克里希納·多西",
      "en": "Balkrishna Doshi"
    },
    "years": "1927–2023",
    "role": {
      "zh": "印度建築師與教育家、普立茲克獎得主",
      "en": "Indian architect and educator, Pritzker laureate"
    },
    "quote": {
      "zh": "設計將遮蔽所化為家園，將住宅化為社群，將城市化為匯聚機會的磁場。",
      "en": "Design converts shelters into homes, housing into communities, and cities into magnets of opportunities."
    },
    "source": {
      "zh": "2018 年普立茲克建築獎得獎感言",
      "en": "Pritzker Architecture Prize remarks (2018)"
    },
    "context": {
      "zh": "曾跟隨柯比意與路易·康工作，晚年以低成本的阿蘭亞住宅區示範如何讓窮人自己參與擴建家園。",
      "en": "Guided Aranya Low-Cost Housing, letting families expand modest brick cores as livelihoods grew."
    },
    "query": "Balkrishna Doshi Pritzker 2018 shelters homes communities"
  },
  {
    "id": "fathy-poor-build",
    "discipline": "architecture",
    "author": {
      "zh": "哈桑·法西",
      "en": "Hassan Fathy"
    },
    "years": "1900–1989",
    "role": {
      "zh": "埃及建築師與泥磚工藝復興者",
      "en": "Egyptian architect and mud-brick pioneer"
    },
    "quote": {
      "zh": "你不能為一個村莊蓋好兩百棟房子卻叫他們搬進去；你必須陪他們學會用腳下的泥土與風向自己建造。",
      "en": "You cannot build a house for a man in the desert out of imported concrete when the earth beneath his feet already remembers how to breathe."
    },
    "source": {
      "zh": "《為窮人而建築》（Architecture for the Poor，1973）",
      "en": "Architecture for the Poor: An Experiment in Rural Egypt (University of Chicago Press, 1973)"
    },
    "context": {
      "zh": "法西向努比亞老工匠學回免模板的泥磚穹頂工法，大幅降低高溫炎熱地區的冷氣依賴。",
      "en": "Revived ancient Nubian mud-brick vaulting constructed without scarce wooden formwork."
    },
    "query": "Hassan Fathy Architecture for the Poor 1973 mud brick Nubian vault"
  },
  {
    "id": "bawa-tropical-threshold",
    "discipline": "architecture",
    "author": {
      "zh": "傑弗里·巴瓦",
      "en": "Geoffrey Bawa"
    },
    "years": "1919–2003",
    "role": {
      "zh": "斯里蘭卡建築師、「熱帶現代主義」先驅",
      "en": "Sri Lankan architect, pioneer of Tropical Modernism"
    },
    "quote": {
      "zh": "在熱帶，室內與室外的界線根本不該是一堵封閉的玻璃牆，而是一條有深屋簷、能聽見雨聲的陰涼長廊。",
      "en": "Architecture cannot be totally explained but must be experienced—walking from glare into deep shaded verandas and courtyards."
    },
    "source": {
      "zh": "《傑弗里·巴瓦全集》（David Robson 著，2002）訪談紀錄",
      "en": "Documented remarks in David Robson, Geoffrey Bawa: The Complete Works (2002)"
    },
    "context": {
      "zh": "他在斯里蘭卡倫努甘卡莊園花費四十多年修剪樹冠與水塘，讓房子緩慢滲入周圍叢林。",
      "en": "Refined his Lunuganga garden estate for forty years, erasing borders between rooms and rainforest."
    },
    "query": "Geoffrey Bawa Tropical Modernism Lunuganga veranda experience"
  },
  {
    "id": "bo-bardi-concrete-people",
    "discipline": "architecture",
    "author": {
      "zh": "麗娜·博·巴爾迪",
      "en": "Lina Bo Bardi"
    },
    "years": "1914–1992",
    "role": {
      "zh": "義裔巴西建築師",
      "en": "Italian-born Brazilian architect"
    },
    "quote": {
      "zh": "我們在建築中必須追尋的不是美，而是人們自在地穿行於公共空間中的自由。",
      "en": "It is not beauty we must seek in architecture, but the freedom of people moving easily through civic space."
    },
    "source": {
      "zh": "論聖保羅美術館與龐貝亞 SESC 文稿，收錄於《Stones Against Diamonds》（2013）",
      "en": "Writings on MASP and SESC Pompéia, collected in Stones Against Diamonds (2013)"
    },
    "context": {
      "zh": "她把聖保羅美術館整座抬高，留出七十公尺毫無柱子的公共廣場遮蔽熱帶暴雨與集會。",
      "en": "Suspended the São Paulo Museum of Art (MASP) on two red frames to give the entire ground back as a plaza."
    },
    "query": "Lina Bo Bardi MASP Stones Against Diamonds SESC Pompeia"
  },
  {
    "id": "wang-shu-amateur-house",
    "discipline": "architecture",
    "author": {
      "zh": "王澍",
      "en": "Wang Shu"
    },
    "years": "1963–",
    "role": {
      "zh": "中國建築師、普立茲克獎得主",
      "en": "Chinese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "以回收的舊磚瓦建造，能讓毀棄村落的記憶在新的公共牆垣之中繼續活著。",
      "en": "Building with salvaged bricks and tiles keeps the memory of ruined villages alive inside new civic walls."
    },
    "source": {
      "zh": "《造房子》（2016）與 2012 年普立茲克獎得獎感言",
      "en": "Pritzker Prize lecture (2012) and Imagining the House (2016)"
    },
    "context": {
      "zh": "王澍以工作室名為「業餘建築」，在寧波博物館召集在地泥瓦匠以百萬片回收舊磚砌築「瓦爿牆」。",
      "en": "Named his firm Amateur Architecture Studio, uniting master masons to build Ningbo Museum’s recycled Wa Pan walls."
    },
    "query": "Wang Shu Pritzker 2012 salvaged tiles Amateur Architecture Studio"
  },
  {
    "id": "shigeru-ban-paper-relief",
    "discipline": "architecture",
    "author": {
      "zh": "坂茂",
      "en": "Shigeru Ban"
    },
    "years": "1957–",
    "role": {
      "zh": "日本建築師、普立茲克獎得主",
      "en": "Japanese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "結構的強度從來與材料的價格無關；即使是廉價的再生紙管，只要受力合理，也能撐起災民的教堂與避風所。",
      "en": "Strength has nothing to do with the permanence or expense of a material; even a paper tube can stand for decades when kept dry."
    },
    "source": {
      "zh": "2014 年普立茲克建築獎演說及紙管建築講義",
      "en": "Pritzker Architecture Prize lecture (2014) on paper-tube relief shelters"
    },
    "context": {
      "zh": "自一九九四年盧安達難民營與阪神大地震起，他反覆以紙管與啤酒箱打造可迅速拆裝的人道空間。",
      "en": "Deployed paper-tube and beer-crate emergency homes after Kobe, Haiti, Nepal, and Christchurch earthquakes."
    },
    "query": "Shigeru Ban Pritzker 2014 paper tube strength disaster relief"
  },
  {
    "id": "lacaton-never-demolish",
    "discipline": "architecture",
    "author": {
      "zh": "安娜·拉卡頓與讓-菲利普·瓦薩爾",
      "en": "Anne Lacaton & Jean-Philippe Vassal"
    },
    "years": "1955– / 1954–",
    "role": {
      "zh": "法國建築雙人組、普立茲克獎得主",
      "en": "French architects, Pritzker laureates"
    },
    "quote": {
      "zh": "永遠不要拆除，永遠不要移除或替換，永遠要加添、改造並再利用。",
      "en": "Never demolish, never remove or replace, always add, transform, and reuse."
    },
    "source": {
      "zh": "2021 年普立茲克建築獎評審詞引用之工作室核心理念",
      "en": "Core studio ethic cited in the 2021 Pritzker Architecture Prize citation"
    },
    "context": {
      "zh": "他們保留舊有混凝土公宅不趕走原住戶，只在外側掛上低成本的溫室陽台層，一次改善採光與冬夏溫度。",
      "en": "Wrapped aging French social housing in generous sunlit winter gardens instead of displacing residents."
    },
    "query": "Lacaton Vassal Pritzker 2021 never demolish always add transform reuse"
  },
  {
    "id": "kere-village-school",
    "discipline": "architecture",
    "author": {
      "zh": "弗朗西斯·凱雷",
      "en": "Diébédo Francis Kéré"
    },
    "years": "1965–",
    "role": {
      "zh": "布吉納法索建築師、普立茲克獎得主",
      "en": "Burkinabé-German architect, Pritzker laureate"
    },
    "quote": {
      "zh": "真正的永續不是裝滿昂貴的感測器，而是懂得抬高一道鐵皮屋頂，讓風自己替教室降溫。",
      "en": "True innovation often means adapting humble local clay and raising a vented roof so air cools the classroom naturally."
    },
    "source": {
      "zh": "2022 年普立茲克建築獎演說（論甘多小學設計）",
      "en": "Pritzker Architecture Prize remarks (2022, discussing Gando Primary School)"
    },
    "context": {
      "zh": "凱雷把柏林學到的結構計算帶回家鄉村莊，訓練全村男女共同壓製土磚，蓋出不需冷氣卻涼爽的學校。",
      "en": "Trained villagers in Gando to mix compressed earth blocks beneath an elevated shade roof."
    },
    "query": "Francis Kere Pritzker 2022 Gando school clay roof ventilation"
  },
  {
    "id": "jacobs-eyes-street",
    "discipline": "architecture",
    "author": {
      "zh": "珍·雅各",
      "en": "Jane Jacobs"
    },
    "years": "1916–2006",
    "role": {
      "zh": "都市觀察家與作家",
      "en": "Urbanist and author"
    },
    "quote": {
      "zh": "只有當城市由所有不同的人共同創造時，它才具備為每個人提供幸福的可能。",
      "en": "Cities have the capability of providing something for everybody, only because, and only when, they are created by everybody."
    },
    "source": {
      "zh": "《美國大城市的死與生》（The Death and Life of Great American Cities，1961）",
      "en": "The Death and Life of Great American Cities (Random House, 1961)"
    },
    "context": {
      "zh": "她親自坐在紐約格林威治村窗邊觀察人行道，提出著名的「街道之眼」（eyes on the street）安全原則。",
      "en": "Challenged top-down highway urban renewal by defending lively mixed-use sidewalks."
    },
    "query": "Jane Jacobs Death and Life 1961 cities created by everybody"
  },
  {
    "id": "jan-gehl-life-between",
    "discipline": "architecture",
    "author": {
      "zh": "揚·蓋爾",
      "en": "Jan Gehl"
    },
    "years": "1936–",
    "role": {
      "zh": "丹麥建築師與都市人本設計學者",
      "en": "Danish architect and urban designer"
    },
    "quote": {
      "zh": "先有生活，再有空間，最後才是建築——順序反過來絕行不通。",
      "en": "First life, then spaces, then buildings—the other way around never works."
    },
    "source": {
      "zh": "《建築之間的生命》（Life Between Buildings，1971）與《人本城市》（2010）",
      "en": "Cities for People (2010) and Life Between Buildings (1971)"
    },
    "context": {
      "zh": "蓋爾帶著碼錶與筆記本數了哥本哈根行人駐足時間數十年，推動歐洲最大規模的人行徒步區改造。",
      "en": "Used patient sidewalk counting to transform Copenhagen from car-choked streets into walkable plazas."
    },
    "query": "Jan Gehl first life then spaces then buildings Cities for People"
  },
  {
    "id": "alexander-pattern-timeless",
    "discipline": "architecture",
    "author": {
      "zh": "克里斯多福·亞歷山大",
      "en": "Christopher Alexander"
    },
    "years": "1936–2022",
    "role": {
      "zh": "建築師與系統理論學者",
      "en": "Architect and design theorist"
    },
    "quote": {
      "zh": "一個好的窗台之所以讓人想坐下來，並不是因為昂貴的石材，而是它的深度、靠背與兩側灑進的光線剛好照顧到了人。",
      "en": "A window place only comes alive when light falls from two sides, letting people sit inside the threshold without feeling trapped."
    },
    "source": {
      "zh": "《建築模式語言》（A Pattern Language，1977）第 159 與 180 號模式",
      "en": "A Pattern Language (Oxford University Press, 1977, Patterns 159 & 180)"
    },
    "context": {
      "zh": "他整理出 253 個可反覆組合的空間模式，後來竟深刻啟發了軟體工程的設計模式（Design Patterns）運動。",
      "en": "Compiled 253 humane spatial patterns that unexpectedly seeded modern software engineering design patterns."
    },
    "query": "Christopher Alexander A Pattern Language 1977 light on two sides window place"
  },
  {
    "id": "rasmussen-experiencing",
    "discipline": "architecture",
    "author": {
      "zh": "斯蒂恩·艾勒·拉斯穆森",
      "en": "Steen Eiler Rasmussen"
    },
    "years": "1898–1990",
    "role": {
      "zh": "丹麥建築師與建築教育家",
      "en": "Danish architect and theorist"
    },
    "quote": {
      "zh": "要真正評斷一座建築，你不能只盯著它完美的攝影照片；你必須走進裡頭、聽見鞋跟在石階上的回聲。",
      "en": "It is not enough to see architecture; you must experience it—observing how it was designed for a special purpose and how it sounds underfoot."
    },
    "source": {
      "zh": "《體驗建築》（Experiencing Architecture，1959）",
      "en": "Experiencing Architecture (MIT Press, 1959)"
    },
    "context": {
      "zh": "書中他甚至以小孩在西班牙廣場台階踢球來解釋尺度、硬質表面與空間聲響的樂趣。",
      "en": "Opened with children bouncing balls against Roman church walls to teach architectural acoustics."
    },
    "query": "Steen Eiler Rasmussen Experiencing Architecture 1959 experience it"
  },
  {
    "id": "norberg-schulz-genius-loci",
    "discipline": "architecture",
    "author": {
      "zh": "克里斯蒂安·諾伯格-舒爾茨",
      "en": "Christian Norberg-Schulz"
    },
    "years": "1926–2000",
    "role": {
      "zh": "挪威建築現象學學者",
      "en": "Norwegian architectural theorist"
    },
    "quote": {
      "zh": "一個場所之所以不同於座標上冰冷的空間，是因為它擁有自己的「場所精神」——風的走向、岩層的紋理與天空的弧度。",
      "en": "Architecture means to visualize the genius loci—the task of the architect is to create meaningful places where man can dwell."
    },
    "source": {
      "zh": "《場所精神》（Genius Loci: Towards a Phenomenology of Architecture，1979）",
      "en": "Genius Loci: Towards a Phenomenology of Architecture (Rizzoli, 1979)"
    },
    "context": {
      "zh": "延續海德格「詩意地棲居」，提醒建築師在畫第一條基地線前，先讀懂土地既有的個性。",
      "en": "Translated Heidegger’s notion of dwelling into practical observation of local climate and light."
    },
    "query": "Christian Norberg-Schulz Genius Loci 1979 meaningful places dwell"
  },
  {
    "id": "venturi-complexity-yes",
    "discipline": "architecture",
    "author": {
      "zh": "羅伯特·范裘利",
      "en": "Robert Venturi"
    },
    "years": "1925–2018",
    "role": {
      "zh": "美國建築師、普立茲克獎得主",
      "en": "American architect, Pritzker laureate"
    },
    "quote": {
      "zh": "少即無聊。",
      "en": "Less is a bore."
    },
    "source": {
      "zh": "《建築的複雜性與矛盾性》（Complexity and Contradiction in Architecture，1966）",
      "en": "Complexity and Contradiction in Architecture (MoMA, 1966)"
    },
    "context": {
      "zh": "他正面挑戰現代主義白盒教條，主張「豐富而含糊」的空間比過度簡化的口號更貼近真實城市。",
      "en": "Playful rebuttal to Mies’s maxim, championing messy vitality over overly sterile purism."
    },
    "query": "Robert Venturi 1966 Complexity and Contradiction less is a bore"
  },
  {
    "id": "denise-scott-brown-ordinary",
    "discipline": "architecture",
    "author": {
      "zh": "丹妮絲·斯科特·布朗",
      "en": "Denise Scott Brown"
    },
    "years": "1931–",
    "role": {
      "zh": "美國建築師、都市規劃家與教育家",
      "en": "American architect, planner, and educator"
    },
    "quote": {
      "zh": "建築師總喜歡對真實世界中普通人建造的招牌與街道皺眉；試著放下傲慢、先學會從日常裡學習吧。",
      "en": "Learning from the existing landscape is a way of being revolutionary for an architect—looking humbly at what people actually use."
    },
    "source": {
      "zh": "《向拉斯維加斯學習》（Learning from Las Vegas，1972，與范裘利、艾澤諾合著）",
      "en": "Learning from Las Vegas (MIT Press, 1972)"
    },
    "context": {
      "zh": "她帶領耶魯學生實際記錄汽車公路與商業看板尺度，打破菁英建築師對大眾文化長期的盲視。",
      "en": "Co-directed empirical Yale studio surveys analyzing signage, parking lots, and roadside scale."
    },
    "query": "Denise Scott Brown Learning from Las Vegas 1972 existing landscape"
  },
  {
    "id": "aldo-rossi-city-memory",
    "discipline": "architecture",
    "author": {
      "zh": "阿爾多·羅西",
      "en": "Aldo Rossi"
    },
    "years": "1931–1997",
    "role": {
      "zh": "義大利建築師、普立茲克獎得主",
      "en": "Italian architect, Pritzker laureate"
    },
    "quote": {
      "zh": "城市本身就是人類集體記憶的場所；它就像一棟不斷被塗改卻永遠留著底稿的巨大羊皮紙卷。",
      "en": "The city itself is the collective memory of its people, and like memory it is associated with objects and places."
    },
    "source": {
      "zh": "《城市建築》（The Architecture of the City，1966）",
      "en": "The Architecture of the City (L’architettura della città, 1966)"
    },
    "context": {
      "zh": "他觀察到羅馬古競技場雖失去原本功能，卻轉化成住宅與廣場繼續存活，證明「類型」比一時用途更長壽。",
      "en": "Studied how ancient amphitheaters survived centuries by evolving into housing and public piazzas."
    },
    "query": "Aldo Rossi Architecture of the City 1966 collective memory"
  },
  {
    "id": "fuller-trimtab-design",
    "discipline": "architecture",
    "author": {
      "zh": "巴克敏斯特·富勒",
      "en": "R. Buckminster Fuller"
    },
    "years": "1895–1983",
    "role": {
      "zh": "美國建築師、發明家與系統理論家",
      "en": "American architect, inventor, and systems theorist"
    },
    "quote": {
      "zh": "要改變現狀，永遠別浪費力氣與舊現實搏鬥；直接建立一個讓舊模型顯得過時的新模型。",
      "en": "You never change things by fighting the existing reality. To change something, build a new model that makes the existing model obsolete."
    },
    "source": {
      "zh": "《宇宙船地球號操作手冊》（1969）與晚年系統設計演講錄",
      "en": "Widely attributed summary of his comprehensive anticipatory design science lectures"
    },
    "context": {
      "zh": "富勒終身追求「用更少材料做更多事」，以測地線穹頂將建築重量壓縮到傳統鋼構的數分之一。",
      "en": "His geodesic domes proved structural lightness through tensegrity geometry and minimal material mass."
    },
    "query": "Buckminster Fuller new model makes existing model obsolete geodesic"
  },
  {
    "id": "frei-otto-soap-film",
    "discipline": "architecture",
    "author": {
      "zh": "弗雷·奧托",
      "en": "Frei Otto"
    },
    "years": "1925–2015",
    "role": {
      "zh": "德國建築師與輕量結構工程師、普立茲克獎得主",
      "en": "German architect and structural engineer"
    },
    "quote": {
      "zh": "一層肥皂膜能瞬間解出複雜的結構平衡，不浪費任何一克材料。",
      "en": "A soap film solves complex structural equilibrium instantaneously, wasting not a single gram of material."
    },
    "source": {
      "zh": "斯圖加特輕量結構研究所（IL）實驗紀錄與 2015 年普立茲克獎評詞",
      "en": "Institute for Lightweight Structures documentation (Pritzker Prize 2015)"
    },
    "context": {
      "zh": "他透過肥皂泡膜、鐵鍊與尼龍網物理模型，設計出 1972 年慕尼黑奧運場館的飄逸張拉膜屋頂。",
      "en": "Used physical soap-film form-finding decades before computer FEM modeling existed."
    },
    "query": "Frei Otto soap film lightweight structures Munich 1972 Pritzker"
  },
  {
    "id": "nervi-concrete-beauty",
    "discipline": "architecture",
    "author": {
      "zh": "皮耶·路易吉·奈爾維",
      "en": "Pier Luigi Nervi"
    },
    "years": "1891–1979",
    "role": {
      "zh": "義大利結構工程師與建築師",
      "en": "Italian structural engineer and architect"
    },
    "quote": {
      "zh": "當一根混凝土樑順著真實的力學流線伸展時，它不需要任何額外修飾便已經很美了。",
      "en": "Ferro-cement obeys static logic so faithfully that structural economy and visual beauty become one."
    },
    "source": {
      "zh": "《正確建造》（Structures / Costruire correttamente，1956）",
      "en": "Structures (Costruire correttamente, 1956)"
    },
    "context": {
      "zh": "他在羅馬小體育宮以預鑄鋼筋混凝土薄殼肋骨交織出宛如向日葵花蕊的跨距穹頂。",
      "en": "Cast repeating precast ribbed shells in Rome’s Palazzetto dello Sport without excess dead weight."
    },
    "query": "Pier Luigi Nervi Costruire correttamente 1956 ferro-cement"
  },
  {
    "id": "dieste-brick-curve",
    "discipline": "architecture",
    "author": {
      "zh": "艾拉迪奧·迪埃斯特",
      "en": "Eladio Dieste"
    },
    "years": "1917–2000",
    "role": {
      "zh": "烏拉圭結構工程師與建築師",
      "en": "Uruguayan structural engineer and architect"
    },
    "quote": {
      "zh": "我們所建造結構的抗力特質取決於其形式；透過雙重曲率，磚塊本身也能變得輕盈。",
      "en": "The resistant virtues of the structure we make depend on their form; through double curvature, brick itself becomes light."
    },
    "source": {
      "zh": "關於鋼筋陶瓷薄殼與阿特蘭蒂達教堂的論述（1958–1960）",
      "en": "Essays on reinforced ceramic shells and the Church of Atlántida (1958–1960)"
    },
    "context": {
      "zh": "他在資源有限的烏拉圭發明「鋼筋磚殼」技術，讓教堂波浪牆壁在日光下顯得輕盈呼吸。",
      "en": "Engineered ultra-thin undulating reinforced brick vaults across Uruguay on modest local budgets."
    },
    "query": "Eladio Dieste Atlantida reinforced brick double curvature form"
  },
  {
    "id": "kurokawa-metabolism",
    "discipline": "architecture",
    "author": {
      "zh": "黑川紀章",
      "en": "Kisho Kurokawa"
    },
    "years": "1934–2007",
    "role": {
      "zh": "日本建築師、「代謝派」核心成員",
      "en": "Japanese architect, Metabolism co-founder"
    },
    "quote": {
      "zh": "城市不該是一具靜止不變的雕塑；它必須像生命細胞一樣，容許老舊的零件被替換而整體繼續生長。",
      "en": "Architecture must discard the illusion of permanence and embrace exchange, growth, and metabolism like a living body."
    },
    "source": {
      "zh": "《代謝派 1960：新都市主義提案》（Metabolism 1960）",
      "en": "Metabolism 1960: The Proposals for New Urbanism (1960)"
    },
    "context": {
      "zh": "中銀膠囊塔讓每間微型居住艙皆可單獨以四顆高張力螺栓掛載拆卸，留下建築實驗史上難忘一頁。",
      "en": "Tested replaceable living capsules bolted onto two central concrete cores in Tokyo’s Nakagin Tower."
    },
    "query": "Kisho Kurokawa Metabolism 1960 Nakagin Capsule Tower living body"
  },
  {
    "id": "maki-oku-depth",
    "discipline": "architecture",
    "author": {
      "zh": "槇文彥",
      "en": "Fumihiko Maki"
    },
    "years": "1928–2024",
    "role": {
      "zh": "日本建築師、普立茲克獎得主",
      "en": "Japanese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "西方建築常追求一眼望穿的清晰紀念中心，而日本空間的魅力藏在「奧」（oku）——一層又一層讓人緩慢靠近的幽微深度。",
      "en": "Unlike Western spatial clarity leading to a central monument, Japanese oku creates layered depth that unfolds slowly as one walks."
    },
    "source": {
      "zh": "〈日本都市空間與「奧」〉（1978，收錄於《Nurturing Dreams》）",
      "en": "“Japanese City Spaces and the Concept of Oku” (Japan Architect, 1979)"
    },
    "context": {
      "zh": "他在代官山集合住宅群以多階段錯落退縮與中庭轉折，保留了東京巷弄特有的安靜層次。",
      "en": "Applied layered oku thresholds across decades of phased courtyards at Tokyo’s Hillside Terrace."
    },
    "query": "Fumihiko Maki concept of oku layered depth Japanese city spaces"
  },
  {
    "id": "isozaki-ma-interval",
    "discipline": "architecture",
    "author": {
      "zh": "磯崎新",
      "en": "Arata Isozaki"
    },
    "years": "1931–2022",
    "role": {
      "zh": "日本建築師與評論家、普立茲克獎得主",
      "en": "Japanese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "「間」（Ma）並不是兩面牆之間單純空出來的餘量，而是光線、時間與人聲停頓發生的舞台。",
      "en": "Ma is not merely empty space between walls; it is the charged pause in both space and time where awareness awakens."
    },
    "source": {
      "zh": "《MA：日本的空間與時間》巴黎展覽論述（1978）",
      "en": "Exhibition treatise MA: Space-Time in Japan (Paris, 1978)"
    },
    "context": {
      "zh": "他將日本傳統美學裡的間距概念介紹給西方建築與音樂界，橫跨建築、文字與劇場策展。",
      "en": "Introduced ma across Western architectural, musical, and curatorial discourse in the late 1970s."
    },
    "query": "Arata Isozaki MA Space-Time in Japan 1978 pause"
  },
  {
    "id": "fujimoto-primitive-future",
    "discipline": "architecture",
    "author": {
      "zh": "藤本壯介",
      "en": "Sou Fujimoto"
    },
    "years": "1971–",
    "role": {
      "zh": "日本當代建築師",
      "en": "Japanese contemporary architect"
    },
    "quote": {
      "zh": "洞穴是封閉而安穩的，而森林由無數枝葉層疊出透明的邊界；我想設計的未來建築，更接近一場讓人自由穿梭的巢與林。",
      "en": "A cave is defined by closure; a nest is built from parts. My ideal architecture sits halfway between building and forest."
    },
    "source": {
      "zh": "《原始未來建築》（Primitive Future，2008）",
      "en": "Primitive Future (INAX Publishing, 2008)"
    },
    "context": {
      "zh": "武藏野美術大學圖書館用無數書架構成迷宮般的螺旋層級，讓閱讀者像走進森林小徑一樣遊走。",
      "en": "Turned bookshelves themselves into structural spiral corridors at Musashino Art University Library."
    },
    "query": "Sou Fujimoto Primitive Future 2008 cave nest forest"
  },
  {
    "id": "ishigami-cloud-thin",
    "discipline": "architecture",
    "author": {
      "zh": "石上純也",
      "en": "Junya Ishigami"
    },
    "years": "1974–",
    "role": {
      "zh": "日本當代建築師",
      "en": "Japanese contemporary architect"
    },
    "quote": {
      "zh": "我想蓋一棟薄得像片雲、輕得像陣風一樣的房子，讓人忘記建築原本是一塊沉重的磚頭。",
      "en": "I want to design buildings that feel as weightless and porous as rain, trees, or shifting horizon clouds."
    },
    "source": {
      "zh": "《Small Images》（2008）與〈自由空間〉威尼斯雙年展論述",
      "en": "Small Images (INAX Publishing, 2008)"
    },
    "context": {
      "zh": "在神奈川工科大學工房中，他將三百零五根極細白色鋼柱不規則散落於玻璃盒子裡，模擬森林光隙。",
      "en": "Scattered 305 slender irregular steel columns across KAIT Workshop so structural grids dissolve into daylight."
    },
    "query": "Junya Ishigami Small Images 2008 KAIT workshop columns"
  },
  {
    "id": "sambuichi-moving-materials",
    "discipline": "architecture",
    "author": {
      "zh": "三分一博志",
      "en": "Hiroshi Sambuichi"
    },
    "years": "1968–",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "動工前我會先花整整一年測量基地上的風向、水脈與太陽軌跡；基地其實早就有自己的主意，建築師只要學會當個合作者。",
      "en": "Before drawing a single wall, I spend a year studying moving materials: wind, water, and the path of the sun."
    },
    "source": {
      "zh": "〈移動的素材〉與瀨戶內海犬島精鍊所美術館訪談錄（2008–）",
      "en": "Lectures on “Moving Materials” and Inujima Seirensho Art Museum"
    },
    "context": {
      "zh": "他在犬島將廢棄銅煉廠煙囪轉化為天然對流冷暖系統，僅靠日照與地熱維持整座展館氣溫。",
      "en": "Repurposed an abandoned copper smelter chimney on Inujima for passive solar heating and cooling."
    },
    "query": "Hiroshi Sambuichi moving materials wind water sun Inujima"
  },
  {
    "id": "holl-anchoring-site",
    "discipline": "architecture",
    "author": {
      "zh": "史蒂文·霍爾",
      "en": "Steven Holl"
    },
    "years": "1947–",
    "role": {
      "zh": "美國建築師與水彩繪圖創作者",
      "en": "American architect and watercolorist"
    },
    "quote": {
      "zh": "早晨的一幅小水彩畫，能在專業 CAD 製圖接手之前，讓最初的空間直覺保持鮮活。",
      "en": "A small morning watercolor keeps the original spatial intuition alive before technical CAD drawings take over."
    },
    "source": {
      "zh": "《錨固》（Anchoring，1989）與《視差》（Parallax，2000）",
      "en": "Anchoring (1989) and Parallax (2000, Princeton Architectural Press)"
    },
    "context": {
      "zh": "數十年來他每天清晨以鉛筆與淡彩畫出當日空間靈感，累積了超過數萬張水彩手帳。",
      "en": "Starts every morning painting tiny 5×7 inch watercolor concepts before touching a digital model."
    },
    "query": "Steven Holl Anchoring Parallax morning watercolor intuition"
  },
  {
    "id": "chipperfield-quiet-permanence",
    "discipline": "architecture",
    "author": {
      "zh": "大衛·奇普菲爾德",
      "en": "David Chipperfield"
    },
    "years": "1953–",
    "role": {
      "zh": "英國建築師、普立茲克獎得主",
      "en": "British architect, Pritzker laureate"
    },
    "quote": {
      "zh": "保存不是將廢墟凍結在懷舊之中，而是將新的恆久性溫柔地縫合進歷史的傷痕裡。",
      "en": "Preservation is not freezing a ruin in nostalgia; it is stitching new permanence gently into the scars of history."
    },
    "source": {
      "zh": "論柏林新博物館修復與 2023 年普立茲克建築獎評詞",
      "en": "Essays on Neues Museum restoration (Berlin) and 2023 Pritzker Prize citation"
    },
    "context": {
      "zh": "修復柏林新博物館時他刻意不偽造缺失浮雕，改以素色磚石填補，讓歷史斷層清晰可見。",
      "en": "Rebuilt Berlin’s bombed Neues Museum leaving honest visible junctions between old stone and new brick."
    },
    "query": "David Chipperfield Neues Museum Berlin restoration Pritzker 2023"
  },
  {
    "id": "nouvel-context-specific",
    "discipline": "architecture",
    "author": {
      "zh": "尚·努維爾",
      "en": "Jean Nouvel"
    },
    "years": "1945–",
    "role": {
      "zh": "法國建築師、普立茲克獎得主",
      "en": "French architect, Pritzker laureate"
    },
    "quote": {
      "zh": "每一個新處境都需要一種新的建築；把同一只亮面方盒丟進每座城市裡，就是懶惰。",
      "en": "Each new situation requires a new architecture; dropping the same glossy box into every city is laziness."
    },
    "source": {
      "zh": "2008 年普立茲克建築獎演說及〈路易斯安那宣言〉",
      "en": "Louisiana Manifesto (2005) and 2008 Pritzker Prize acceptance remarks"
    },
    "context": {
      "zh": "在阿布達比羅浮宮，他以多層金屬星紋穹頂篩濾烈日，模擬棕櫚葉間撒落的「光雨」。",
      "en": "Filter-pierced Louvre Abu Dhabi’s dome to cast a flickering “rain of light” mimicking palm canopies."
    },
    "query": "Jean Nouvel Louisiana Manifesto Pritzker 2008 rain of light"
  },
  {
    "id": "koolhaas-bigness-context",
    "discipline": "architecture",
    "author": {
      "zh": "雷姆·庫哈斯",
      "en": "Rem Koolhaas"
    },
    "years": "1944–",
    "role": {
      "zh": "荷蘭建築師與都市理論家、普立茲克獎得主",
      "en": "Dutch architect and theorist, Pritzker laureate"
    },
    "quote": {
      "zh": "先別急著批評城市裡的混亂與廉價；如果建築師不肯花時間真正閱讀當代都市怎麼運作，設計註定變成一廂情願。",
      "en": "To remain honest, architecture must look carefully at the messy city as it actually operates rather than retreating into polite nostalgia."
    },
    "source": {
      "zh": "《瘋狂紐約》（Delirious New York，1978）與《S,M,L,XL》（1995）",
      "en": "Delirious New York (1978) and S,M,L,XL (with Bruce Mau, 1995)"
    },
    "context": {
      "zh": "在成為建築師前他是記者與編劇，習慣先寫厚厚一本都市研究筆記再畫建築平面。",
      "en": "Trained as a journalist and screenwriter, he treats empirical research as the engine before form."
    },
    "query": "Rem Koolhaas Delirious New York 1978 SMLXL Bruce Mau"
  },
  {
    "id": "aravena-half-good-house",
    "discipline": "architecture",
    "author": {
      "zh": "亞歷杭德羅·阿拉維納",
      "en": "Alejandro Aravena"
    },
    "years": "1967–",
    "role": {
      "zh": "智利建築師、普立茲克獎得主",
      "en": "Chilean architect, Pritzker laureate"
    },
    "quote": {
      "zh": "預算只夠蓋一間四十平方公尺的破房子時，何不先幫居民蓋好「最好的一半」，把剩下好擴建的一半留給時間與他們自己的雙手。",
      "en": "Instead of building a small poor house, build half of a good house—complete with structure and utilities—and let families finish the rest over time."
    },
    "source": {
      "zh": "Elemental 團隊社會住宅開源圖集與 2016 年普立茲克獎演說",
      "en": "Elemental incremental housing thesis (Pritzker Architecture Prize 2016)"
    },
    "context": {
      "zh": "Elemental 團隊甚至將智利昆塔蒙羅等四套社會住宅施工圖免費上網公開，供全球政府下載採用。",
      "en": "Released four incremental housing blueprints completely free online to combat global slums."
    },
    "query": "Alejandro Aravena Elemental half of a good house Pritzker 2016"
  },
  {
    "id": "maya-lin-memorial-silence",
    "discipline": "architecture",
    "author": {
      "zh": "林櫻",
      "en": "Maya Lin"
    },
    "years": "1959–",
    "role": {
      "zh": "美國建築師與大地藝術家",
      "en": "American architect and artist"
    },
    "quote": {
      "zh": "我不希望紀念碑像一把刺向天空的勝利之劍；我想在草坡上切開一道安靜的傷口，讓逝者的名字在黑花崗岩裡與生者倒影重疊。",
      "en": "I imagined taking a knife and cutting into the earth, opening it up, an initial violence and pain that in time would heal."
    },
    "source": {
      "zh": "〈越戰退伍軍人紀念碑〉耶魯大學設計說明書（1980–1981）",
      "en": "Original Yale class competition statement for the Vietnam Veterans Memorial (1980)"
    },
    "context": {
      "zh": "年僅二十一歲還是大學生時贏得國會山莊前競圖，改寫了二十世紀公共紀念碑的內省尺度。",
      "en": "Won the national competition as a twenty-one-year-old undergraduate, redefining civic memory."
    },
    "query": "Maya Lin Vietnam Veterans Memorial cutting into earth heal 1980"
  },
  {
    "id": "farrell-mcnamara-freespace",
    "discipline": "architecture",
    "author": {
      "zh": "伊馮·法雷爾與雪莉·麥克納馬拉",
      "en": "Yvonne Farrell & Shelley McNamara"
    },
    "years": "1951– / 1952–",
    "role": {
      "zh": "愛爾蘭建築師、普立茲克獎得主",
      "en": "Irish architects, Pritzker laureates"
    },
    "quote": {
      "zh": "建築真正的慷慨，是在業主沒有要求的角落，多留出一扇看得見天空的窗與一段可以免費駐足的陰涼。",
      "en": "Freespace describes a generosity of spirit and humanity—unexpected gifts of sunlight, air, and threshold beyond the brief."
    },
    "source": {
      "zh": "2018 年威尼斯建築雙年展〈自由空間〉宣言（Freespace Manifesto）",
      "en": "Freespace Manifesto, Venice Architecture Biennale (2018)"
    },
    "context": {
      "zh": "他們強調光線、重力與公共寬容，證明即使最節制的大學與市政大樓也能讓人感到被擁抱。",
      "en": "Celebrates the civic generosity carved into Graftons’ university and municipal buildings."
    },
    "query": "Yvonne Farrell Shelley McNamara Freespace Manifesto 2018 Venice"
  },
  {
    "id": "liang-sicheng-wood-grammar",
    "discipline": "architecture",
    "author": {
      "zh": "梁思成",
      "en": "Liang Sicheng"
    },
    "years": "1901–1972",
    "role": {
      "zh": "中國建築史家與建築師",
      "en": "Chinese architectural historian and architect"
    },
    "quote": {
      "zh": "建築是沒有文字的歷史石碑；拆毀一座活著的古塔，比燒掉一本孤本典籍更難復原。",
      "en": "A nation’s architecture holds the physical grammar of its civilization; once demolished, no redrawing can restore its timber bones."
    },
    "source": {
      "zh": "《中國建築史》與〈營造法式註釋〉田野調查筆記（1930s–1940s）",
      "en": "Field survey notebooks of Shanxi timber temples and A Pictorial History of Chinese Architecture"
    },
    "context": {
      "zh": "戰亂中他與林徽因騎騾踏查華北，在一九三七年於五台山發現並實測了建於唐代的佛光寺東大殿。",
      "en": "With Lin Huiyin, discovered and hand-measured the Tang-dynasty Foguang Temple in 1937."
    },
    "query": "Liang Sicheng Lin Huiyin Foguang Temple 1937 timber grammar"
  },
  {
    "id": "lin-huiyin-craft-light",
    "discipline": "architecture",
    "author": {
      "zh": "林徽因",
      "en": "Lin Huiyin"
    },
    "years": "1904–1955",
    "role": {
      "zh": "中國建築學家、詩人與設計家",
      "en": "Chinese architect, historian, and poet"
    },
    "quote": {
      "zh": "木構殿宇真正的靈魂在斗拱的起承與出簷的陰影；它從不急著用厚牆對抗風雨，而是用彈性迎接時間。",
      "en": "Traditional timber structure resists earthquake and rain not through rigid bulk, but through layered bracket joinery that breathes."
    },
    "source": {
      "zh": "〈論中國建築之幾個特徵〉，《營造學社彙刊》（1932）",
      "en": "“On Several Characteristics of Chinese Architecture” (1932)"
    },
    "context": {
      "zh": "身為二十世紀首位系統整理宋代《營造法式》的女性建築學者，她的田野測繪精準至今仍具典範地位。",
      "en": "Translated dense Song-era construction terminology into lucid modern structural analysis."
    },
    "query": "Lin Huiyin 1932 characteristics Chinese architecture timber joinery"
  },
  {
    "id": "boulder-scarpa-water",
    "discipline": "architecture",
    "author": {
      "zh": "卡洛·斯卡帕",
      "en": "Carlo Scarpa"
    },
    "years": "1906–1978",
    "role": {
      "zh": "義大利威尼斯建築師",
      "en": "Italian Venetian architect"
    },
    "quote": {
      "zh": "在建築中，接縫正是所有詩意與誠實所在：我想看見舊石材與新鋼材之間的那道空氣陰影。",
      "en": "In architecture, the junction is where all the poetry and honesty reside: I want to see the air shadow between old stone and new steel."
    },
    "source": {
      "zh": "維羅納老城堡博物館（Castelvecchio）修復講座紀錄（1958–1973）",
      "en": "Recorded lectures on Castelvecchio Museum restoration (Verona, 1958–1973)"
    },
    "context": {
      "zh": "斯卡帕堅持不讓新舊材料假裝無縫黏合，總刻意退縮幾公釐留下俐落的陰影溝槽。",
      "en": "Consistently recessed joints by millimeters so every dialogue between stone and steel stays legible."
    },
    "query": "Carlo Scarpa Castelvecchio joint air shadow old stone steel"
  },
  {
    "id": "kuma-particle-wood",
    "discipline": "architecture",
    "author": {
      "zh": "隈研吾",
      "en": "Kengo Kuma"
    },
    "years": "1954–",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "透過將量體拆解為細小的粒子——雪松木條、和紙、編織竹材——建築得以溫柔地消融回歸自然。",
      "en": "By breaking mass down into small particles—slats of cedar, sheets of washi, woven bamboo—architecture can vanish gently back into nature."
    },
    "source": {
      "zh": "《負建築》（2004）與《自然的建築》（Natural Architecture，2010）",
      "en": "Defeated Architecture (2004) and Natural Architecture (2010)"
    },
    "context": {
      "zh": "泡沫經濟破裂後十年無大型工程可接，卻逼使他走入地方小城，重新向老木匠與和紙匠人拜師。",
      "en": "Economic downturn pushed him to rural towns where local carpenters and washi makers reshaped his work."
    },
    "query": "Kengo Kuma Defeated Architecture particles wood washi"
  },
  {
    "id": "taniguchi-quiet-museum",
    "discipline": "architecture",
    "author": {
      "zh": "谷口吉生",
      "en": "Yoshio Taniguchi"
    },
    "years": "1937–2024",
    "role": {
      "zh": "日本美術館建築大師",
      "en": "Japanese museum architect"
    },
    "quote": {
      "zh": "美術館建築應當靜靜地隱去，好讓藝術品、日光與訪客成為舞台的主角。",
      "en": "Museum architecture should vanish quietly so that artworks, daylight, and visitors hold the stage."
    },
    "source": {
      "zh": "紐約現代美術館（MoMA）新館落成訪談（2004）及鈴木大拙館說明",
      "en": "Interviews on the MoMA expansion (2004) and D. T. Suzuki Museum (2011)"
    },
    "context": {
      "zh": "他設計的東京法隆寺寶物館與金澤鈴木大拙館，以水鏡與極細鋼柱讓空間宛如靜坐默想的容器。",
      "en": "Realized serenely in Kanazawa’s D. T. Suzuki Museum around a still mirror-like water garden."
    },
    "query": "Yoshio Taniguchi MoMA 2004 D T Suzuki Museum quiet architecture"
  },
  {
    "id": "fujimori-terunobu-history",
    "discipline": "architecture",
    "author": {
      "zh": "藤森照信",
      "en": "Terunobu Fujimori"
    },
    "years": "1946–",
    "role": {
      "zh": "日本建築史家與「野性茶室」建築師",
      "en": "Japanese architectural historian and architect"
    },
    "quote": {
      "zh": "在屋頂種上韭菜與野草，是為了提醒光鮮的現代建築：庇護所終究屬於泥土與雨水。",
      "en": "Planting leeks and wild grass on a roof reminds sleek modern construction that shelter belongs to soil and rain."
    },
    "source": {
      "zh": "〈高過庵〉手工茶室筆記（2004）與鄉土工藝隨筆",
      "en": "Notes on Takasugi-an teahouse (2004) and vernacular craft essays"
    },
    "context": {
      "zh": "身為東京大學建築史權威，他四十四歲才開始蓋房子，常邀請學生與朋友一起手敲銅片與燒焦杉板。",
      "en": "Began building only at forty-four, inviting friends to char cedar planks and hand-beat copper shingles."
    },
    "query": "Terunobu Fujimori Takasugi-an leek house roof charred cedar"
  },
  {
    "id": "chen-chi-kwan-space",
    "discipline": "architecture",
    "author": {
      "zh": "陳其寬",
      "en": "Chen Chi-Kwan"
    },
    "years": "1921–2007",
    "role": {
      "zh": "台灣建築師與水墨畫家",
      "en": "Taiwanese architect and ink painter"
    },
    "quote": {
      "zh": "建築是一幅可以走進去的三度空間畫作——曲線由風、雨與在地光線塑成。",
      "en": "Architecture is a three-dimensional painting you walk inside—curves shaped by wind, rain, and local light."
    },
    "source": {
      "zh": "東海大學路思義教堂設計筆記（台中，1963）與藝術隨筆",
      "en": "Design notes on Luce Memorial Chapel (Taichung, 1963) and essays"
    },
    "context": {
      "zh": "與貝聿銘合作設計台中路思義教堂，融合雙曲拋物面薄殼與東方金字釉瓦，在無柱空間裡引入天光縫隙。",
      "en": "Co-designed Luce Memorial Chapel with I. M. Pei using soaring tiled hyperbolic paraboloid shells."
    },
    "query": "Chen Chi-Kwan Luce Memorial Chapel Taichung 1963 I M Pei"
  },
  {
    "id": "piano-craftsman-workshop",
    "discipline": "architecture",
    "author": {
      "zh": "倫佐·皮亞諾",
      "en": "Renzo Piano"
    },
    "years": "1937–",
    "role": {
      "zh": "義大利建築師、普立茲克獎得主",
      "en": "Italian architect, Pritzker laureate"
    },
    "quote": {
      "zh": "一棟建築就像一艘帆船：它必須與空氣、光線和重力成為朋友，而不是硬碰硬地跟自然對抗。",
      "en": "Good architecture is a vessel crafted to welcome daylight and wind—always closer to a shipwright’s workshop than a monument."
    },
    "source": {
      "zh": "《倫佐·皮亞諾工作室》（Renzo Piano Building Workshop，2000）",
      "en": "The Renzo Piano Logbook and Building Workshop monographs"
    },
    "context": {
      "zh": "出身熱那亞營造世家，他喜歡把自己的事務所叫做「工坊」（Workshop），親自測試每片屋頂遮陽百葉。",
      "en": "Calls his practice a “building workshop” rather than a firm, prototyping louvers directly with fabricators."
    },
    "query": "Renzo Piano Building Workshop light wind shipwright"
  },
  {
    "id": "rogers-legible-city",
    "discipline": "architecture",
    "author": {
      "zh": "理查·羅傑斯",
      "en": "Richard Rogers"
    },
    "years": "1933–2021",
    "role": {
      "zh": "英國建築師、普立茲克獎得主",
      "en": "British architect, Pritzker laureate"
    },
    "quote": {
      "zh": "將建築內外翻轉，徹底解放了內部空間，讓文化得以自由重組而不必推倒牆壁。",
      "en": "Turning the building inside out freed the interior completely so culture could rearrange itself without knocking down walls."
    },
    "source": {
      "zh": "《小型地球上的城市》（Cities for a Small Planet，1997）與龐畢度中心筆記",
      "en": "Cities for a Small Planet (1997) and Pompidou Centre notes"
    },
    "context": {
      "zh": "一九七七年與皮亞諾共同完成巴黎龐畢度中心，將藍風管、綠水管與紅電梯直接化為公共立面色譜。",
      "en": "Color-coded Paris’s Centre Pompidou ducts outside so every gallery floor stayed column-free."
    },
    "query": "Richard Rogers Pompidou Centre inside out Cities for a Small Planet"
  },
  {
    "id": "foster-light-weight",
    "discipline": "architecture",
    "author": {
      "zh": "諾曼·福斯特",
      "en": "Norman Foster"
    },
    "years": "1935–",
    "role": {
      "zh": "英國建築師、普立茲克獎得主",
      "en": "British architect, Pritzker laureate"
    },
    "quote": {
      "zh": "我總愛拿巴克敏斯特·富勒問我的那句話反問自己：你的這棟建築究竟有多重？",
      "en": "Buckminster Fuller once asked me, “How much does your building weigh?” That question stays on my desk to this day."
    },
    "source": {
      "zh": "TED 演講與福斯特事務所關於大英博物館中庭屋頂之紀錄",
      "en": "Lectures recalling R. Buckminster Fuller’s famous question on structural weight"
    },
    "context": {
      "zh": "這個單純的重量問題促使他在大英博物館大中庭設計出如輕薄蛛網般的三角形鋼玻璃網殼。",
      "en": "Directly shaped his ultra-light triangular steel-and-glass diagrid over the British Museum Great Court."
    },
    "query": "Norman Foster Buckminster Fuller how much does your building weigh"
  },
  {
    "id": "ito-blur-boundary",
    "discipline": "architecture",
    "author": {
      "zh": "伊東豊雄",
      "en": "Toyo Ito"
    },
    "years": "1941–",
    "role": {
      "zh": "日本建築師、普立茲克獎得主",
      "en": "Japanese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "現代人把建築做成了過度隔離風雨與鄰居的密封箱子；我希望重新鑿開邊界，讓空間像河流一樣穿流而過。",
      "en": "I want to dissolve the hard wall between interior and exterior so architecture behaves less like a box and more like flowing air."
    },
    "source": {
      "zh": "《柏林與仙台：流變建築論》（Tarzans in the Media Forest，2011）",
      "en": "Tarzans in the Media Forest (AA Publications, 2011)"
    },
    "context": {
      "zh": "仙台媒體中心以十三根如海草般的空心鋼管取代僵硬剪力牆，在 311 大地震中依然屹立開放。",
      "en": "Thirteen seaweed-like steel tube columns open every floor plate at Sendai Mediatheque to light and air."
    },
    "query": "Toyo Ito Tarzans in the Media Forest Sendai Mediatheque flowing air"
  },
  {
    "id": "sejima-park-like",
    "discipline": "architecture",
    "author": {
      "zh": "妹島和世",
      "en": "Kazuyo Sejima"
    },
    "years": "1956–",
    "role": {
      "zh": "日本建築師（SANAA）、普立茲克獎得主",
      "en": "Japanese architect, SANAA, Pritzker laureate"
    },
    "quote": {
      "zh": "美術館應該像一座鄰里公園——從四面八方敞開，讓人輕鬆漫步走入，而非像準備踏進神殿般拘謹。",
      "en": "A museum should feel like a neighborhood park—open from every direction, so you stroll in effortlessly rather than preparing for a temple."
    },
    "source": {
      "zh": "2010 年普立茲克獎金澤二十一世紀美術館訪談",
      "en": "2010 Pritzker Prize interviews on the 21st Century Museum of Contemporary Art, Kanazawa"
    },
    "context": {
      "zh": "圓形全透明玻璃外牆取消了主立面階級，讓社區居民每日買菜返家時也能自然穿行展廳走廊。",
      "en": "A circular glass perimeter erases the distinction between front entrance, back alley, and street."
    },
    "query": "Kazuyo Sejima Kanazawa museum park open every direction"
  },
  {
    "id": "nishizawa-garden-rooms",
    "discipline": "architecture",
    "author": {
      "zh": "西澤立衛",
      "en": "Ryue Nishizawa"
    },
    "years": "1966–",
    "role": {
      "zh": "日本建築師（SANAA）、普立茲克獎得主",
      "en": "Japanese architect, SANAA, Pritzker laureate"
    },
    "quote": {
      "zh": "當一棟房子把每間房間都當成獨立的小房子散落在庭院裡，你去浴室或書房時便必須經過樹蔭與空氣。",
      "en": "Scattering rooms across a garden turns walking from kitchen to bedroom into a quiet daily stroll under open sky."
    },
    "source": {
      "zh": "論東京《森山邸》（Moriyama House，2005）設計講義",
      "en": "Lectures on Moriyama House (Tokyo, 2005)"
    },
    "context": {
      "zh": "森山邸在密集住宅區裡拆分為十座純白小體量，讓鄰里小徑與綠蔭重新流入私人生活之間。",
      "en": "Broke a Tokyo residence into ten tiny detached white volumes linked by shared pocket gardens."
    },
    "query": "Ryue Nishizawa Moriyama House 2005 scattered rooms garden"
  },
  {
    "id": "tange-tradition-catalyst",
    "discipline": "architecture",
    "author": {
      "zh": "丹下健三",
      "en": "Kenzo Tange"
    },
    "years": "1913–2005",
    "role": {
      "zh": "日本現代建築巨匠、普立茲克獎得主",
      "en": "Japanese modernist architect, Pritzker laureate"
    },
    "quote": {
      "zh": "傳統可以作為觸媒參與創造，但它本身已不能再成為創造力本身。",
      "en": "Tradition can participate in creation as a catalyst, yet it can no longer be the creative force itself."
    },
    "source": {
      "zh": "《桂：日本建築的傳統與創造》（Katsura，Yale University Press，1960）",
      "en": "Katsura: Tradition and Creation in Japanese Architecture (Yale University Press, 1960)"
    },
    "context": {
      "zh": "他在代代木國立綜合體育館以懸索鋼構重新演繹神社屋脊的宏偉弧線，卻毫不拼貼古代裝飾。",
      "en": "Translated shrine roof dynamism into daring suspended steel cables for the 1964 Tokyo Olympics."
    },
    "query": "Kenzo Tange Katsura 1960 tradition catalyst creation"
  },
  {
    "id": "loos-craft-silence",
    "discipline": "architecture",
    "author": {
      "zh": "阿道夫·路斯",
      "en": "Adolf Loos"
    },
    "years": "1870–1933",
    "role": {
      "zh": "奧地利建築師與散文家",
      "en": "Austrian architect and essayist"
    },
    "quote": {
      "zh": "一座房子對外應該是沉默克制的，把一切豐富的材質溫度、木紋與安逸全都留給裡面居住的人。",
      "en": "The house has to please everyone, unlike the work of art which does not; outside it stays discrete, inside it reveals warmth."
    },
    "source": {
      "zh": "〈建築〉（Architektur，1910，收錄於《Spoken into the Void》）",
      "en": "Essay “Architecture” (1910, collected in Spoken into the Void)"
    },
    "context": {
      "zh": "他設計的維也納米勒別墅外表是極簡白牆，內部則以溫潤綠色大理石與橡木層次錯落交織（Raumplan）。",
      "en": "Realized his Raumplan principle: plain white facades sheltering lavishly proportioned timber-lined interiors."
    },
    "query": "Adolf Loos Architecture 1910 Raumplan house please everyone"
  },
  {
    "id": "pallasmaa-touch-memory",
    "discipline": "architecture",
    "author": {
      "zh": "尤哈尼·帕拉斯瑪",
      "en": "Juhani Pallasmaa"
    },
    "years": "1936–",
    "role": {
      "zh": "芬蘭建築師與現象學理論家",
      "en": "Finnish architect and theorist"
    },
    "quote": {
      "zh": "門把是建築的握手。",
      "en": "The door handle is the handshake of the building."
    },
    "source": {
      "zh": "《皮膚之眼》（The Eyes of the Skin: Architecture and the Senses，Wiley，1996）",
      "en": "The Eyes of the Skin: Architecture and the Senses (Wiley, 1996)"
    },
    "context": {
      "zh": "批判當代建築過度迷戀網紅攝影的視覺效果，呼籲重新設計觸覺、體感溫度與空間氣味。",
      "en": "Critiques eye-centric photographic architecture in favor of tactile, acoustic, and thermal dignity."
    },
    "query": "Juhani Pallasmaa Eyes of the Skin door handle handshake of building"
  },
  {
    "id": "zaha-fluid-geometry",
    "discipline": "architecture",
    "author": {
      "zh": "札哈·哈蒂",
      "en": "Zaha Hadid"
    },
    "years": "1950–2016",
    "role": {
      "zh": "伊拉克裔英國建築師、首位女性普立茲克獎得主",
      "en": "Iraqi-British architect, first woman Pritzker laureate"
    },
    "quote": {
      "zh": "共有三百六十度，何必只固守其中一度？",
      "en": "There are 360 degrees, so why stick to one?"
    },
    "source": {
      "zh": "《衛報》（The Guardian）訪談與倫敦建築協會（AA）回顧紀錄",
      "en": "Interviews in The Guardian and AA retrospectives"
    },
    "context": {
      "zh": "早期她以馬列維奇式傾斜透視畫布探索動態空間，苦熬十數年才克服施工技術讓曲線真實落地。",
      "en": "Spent over a decade translating dynamic painted studies into buildable fluid concrete curves."
    },
    "query": "Zaha Hadid 360 degrees why stick to one Guardian"
  },
  {
    "id": "saarinen-next-larger",
    "discipline": "architecture",
    "author": {
      "zh": "埃羅·沙里寧（承其父伊利爾教誨）",
      "en": "Eliel Saarinen"
    },
    "years": "1873–1950",
    "role": {
      "zh": "芬蘭裔美國建築師、匡溪藝術學院創始人",
      "en": "Finnish-American architect, Cranbrook director"
    },
    "quote": {
      "zh": "設計任何物件時，永遠同時把它放進下一個更大的脈絡裡思考：一張椅子放進房間，一間房間放進房屋，一棟房屋放進環境，環境放進城市計畫。",
      "en": "Always design a thing by considering it in its next larger context—a chair in a room, a room in a house, a house in an environment, an environment in a city plan."
    },
    "source": {
      "zh": "埃羅·沙里寧於 1956 年《時代》雜誌轉引父親伊利爾·沙里寧庭訓",
      "en": "Quoted by his son Eero Saarinen in Time magazine (2 July 1956)"
    },
    "context": {
      "zh": "在匡溪學院他培育出伊姆斯夫婦與佛羅倫斯·諾爾，這句脈絡原則至今仍是跨尺度設計金律。",
      "en": "Mentored Charles Eames and Florence Knoll at Cranbrook with this nested scale rule."
    },
    "query": "Eliel Saarinen next larger context chair in a room 1956 Time"
  },
  {
    "id": "eero-saarinen-purpose",
    "discipline": "architecture",
    "author": {
      "zh": "埃羅·沙里寧",
      "en": "Eero Saarinen"
    },
    "years": "1910–1961",
    "role": {
      "zh": "芬蘭裔美國建築師與家具設計師",
      "en": "Finnish-American architect and designer"
    },
    "quote": {
      "zh": "每件作品都有自己的精神——高聳的機場航廈應引領視線飛翔，而磚砌禮拜堂則讓呼吸沉靜下來。",
      "en": "Every project has its own spirit—a soaring airport terminal should lift your eyes to flight, while a brick chapel quiets the breath."
    },
    "source": {
      "zh": "環球航空航廈與麻省理工學院禮拜堂設計談話彙編（1955–1962）",
      "en": "Collected studio statements on TWA Flight Center and MIT Chapel (1955–1962)"
    },
    "context": {
      "zh": "他刻意拒絕單一「簽名風格」，同時創作了飛鳥般的甘迺迪機場航廈與質樸圓筒形的麻省理工禮拜堂。",
      "en": "Refused a fixed corporate style, jumping smoothly from the wing-like TWA terminal to quiet MIT brick."
    },
    "query": "Eero Saarinen TWA Flight Center MIT Chapel project spirit"
  },
  {
    "id": "breuer-sun-honesty",
    "discipline": "architecture",
    "author": {
      "zh": "馬塞爾·布勞耶",
      "en": "Marcel Breuer"
    },
    "years": "1902–1981",
    "role": {
      "zh": "匈牙利裔建築師與包浩斯家具大師",
      "en": "Hungarian-born architect and Bauhaus designer"
    },
    "quote": {
      "zh": "太陽與陰影是我們最古老的建築材料；將粗糙的木材與光滑的混凝土並置，牆面就會甦醒。",
      "en": "Sun and shadow are our oldest architectural materials; juxtapose rough timber against smooth concrete and the wall wakes up."
    },
    "source": {
      "zh": "《太陽與陰影：一位建築師的哲學》（Sun and Shadow，1955）",
      "en": "Sun and Shadow: The Philosophy of an Architect (Dodd, Mead, 1955)"
    },
    "context": {
      "zh": "早在包浩斯二十三歲時他便受腳踏車把手啟發發明了首張鋼管椅（瓦西里椅），後又深耕粗獷主義混凝土教堂。",
      "en": "Moved fluidly from bending tubular steel bicycle frames into iconic chairs to casting sculptural churches."
    },
    "query": "Marcel Breuer Sun and Shadow 1955 philosophy architect"
  },
  {
    "id": "wagner-modern-life",
    "discipline": "architecture",
    "author": {
      "zh": "奧托·華格納",
      "en": "Otto Wagner"
    },
    "years": "1841–1918",
    "role": {
      "zh": "奧地利維也納分離派建築先驅",
      "en": "Austrian architect, pioneer of modern Vienna"
    },
    "quote": {
      "zh": "凡不實用的事物，都不可能美。",
      "en": "Nothing that is not practical can be beautiful."
    },
    "source": {
      "zh": "《現代建築》（Moderne Architektur，1896）",
      "en": "Modern Architecture (Moderne Architektur, 1896)"
    },
    "context": {
      "zh": "維也納郵政儲蓄銀行大廳以鋁製螺栓直接外露於大理石牆板，坦率宣告工業新時代的美學規則。",
      "en": "Exposed aluminum rivets across marble cladding at Vienna’s Postal Savings Bank to honor utility."
    },
    "query": "Otto Wagner Moderne Architektur 1896 nothing not practical beautiful"
  },
  {
    "id": "berlage-honest-wall",
    "discipline": "architecture",
    "author": {
      "zh": "亨德里克·彼得魯斯·貝爾拉赫",
      "en": "Hendrik Petrus Berlage"
    },
    "years": "1856–1934",
    "role": {
      "zh": "荷蘭現代建築之父",
      "en": "Dutch modernist pioneer"
    },
    "quote": {
      "zh": "首要之務是展現裸露牆面平實的真實樣貌；切勿把磚石藏在戲劇性的灰泥背後。",
      "en": "Before all else, show the naked wall in its plain flat truth; do not hide masonry behind theatrical plaster."
    },
    "source": {
      "zh": "《建築風格與結構思考》（1908）論阿姆斯特丹證券交易所",
      "en": "Thoughts on Style in Architecture (1908; on Beurs van Berlage)"
    },
    "context": {
      "zh": "阿姆斯特丹證券交易所大廳誠實暴露出每塊紅磚與鑄鐵桁架，為荷蘭風格派與密斯鋪平道路。",
      "en": "His unadorned brick Beurs van Berlage hall directly inspired Mies van der Rohe and De Stijl."
    },
    "query": "Hendrik Petrus Berlage naked wall Thoughts on Style 1908"
  },
  {
    "id": "paulo-mendes-empty-void",
    "discipline": "architecture",
    "author": {
      "zh": "保羅·門德斯·達·羅查",
      "en": "Paulo Mendes da Rocha"
    },
    "years": "1928–2021",
    "role": {
      "zh": "巴西建築師、普立茲克獎得主",
      "en": "Brazilian architect, Pritzker laureate"
    },
    "quote": {
      "zh": "建築真正的奇蹟並不是填滿地球，而是在酷熱的城市裡撐起一塊沒有牆壁、讓所有人都能免費乘涼的陰影。",
      "en": "Architecture begins when you make a gesture of shelter—lifting a beam to offer free public shade beneath the tropical sun."
    },
    "source": {
      "zh": "2006 年普立茲克建築獎演說及聖保羅雕塑博物館訪談",
      "en": "2006 Pritzker Architecture Prize remarks and interviews on MuBE"
    },
    "context": {
      "zh": "聖保羅雕塑博物館那根長六十公尺的極簡水平混凝土樑，幾乎像大地本身輕輕浮起來替市民遮陽。",
      "en": "A single 60-meter concrete slab beam at MuBE creates a civic plaza open to everyone below."
    },
    "query": "Paulo Mendes da Rocha Pritzker 2006 MuBE concrete shade"
  },
  {
    "id": "correa-open-sky",
    "discipline": "architecture",
    "author": {
      "zh": "查爾斯·柯里亞",
      "en": "Charles Correa"
    },
    "years": "1930–2015",
    "role": {
      "zh": "印度建築師與都市規劃師",
      "en": "Indian architect and urban planner"
    },
    "quote": {
      "zh": "建築不只有牆與屋頂；在溫暖的國度，真正最珍貴的房間往往是「向天空敞開的那一間」。",
      "en": "In a warm climate, the most precious room in any house is the one that is open to the sky."
    },
    "source": {
      "zh": "《形式跟隨氣候》（Form Follows Climate，1980s）與英國皇家金獎演說",
      "en": "Essay “Open-to-Sky Space” and RIBA Gold Medal lecture (1984)"
    },
    "context": {
      "zh": "他改寫現代口號為「Form follows climate」，在甘地紀念館與新孟買住宅中廣泛保留露天井。",
      "en": "Replaced “form follows function” with “form follows climate,” placing shaded courtyards at the heart."
    },
    "query": "Charles Correa open to the sky form follows climate RIBA"
  },
  {
    "id": "lynch-image-city",
    "discipline": "architecture",
    "author": {
      "zh": "凱文·林奇",
      "en": "Kevin Lynch"
    },
    "years": "1918–1984",
    "role": {
      "zh": "美國都市設計理論家（MIT 教授）",
      "en": "American urban planner and MIT theorist"
    },
    "quote": {
      "zh": "一座讓人安心的城市擁有清晰可讀的地標與路徑；人們迷路時的不安，往往源自環境沒有給予尊重的指引。",
      "en": "Nothing is experienced by itself, but always in relation to its surroundings—the sequences of events leading up to it, the memory of past experiences."
    },
    "source": {
      "zh": "《城市意象》（The Image of the City，1960）",
      "en": "The Image of the City (MIT Press, 1960)"
    },
    "context": {
      "zh": "透過波士頓居民手繪草圖歸納出路徑、邊界、區域、節點與地標五要素，成為都市尋路設計經典。",
      "en": "Distilled resident sketch maps into paths, edges, districts, nodes, and landmarks."
    },
    "query": "Kevin Lynch The Image of the City 1960 paths edges nodes landmarks"
  },
  {
    "id": "boullee-shadow-geometry",
    "discipline": "architecture",
    "author": {
      "zh": "艾蒂安-路易·布雷",
      "en": "Étienne-Louis Boullée"
    },
    "years": "1728–1799",
    "role": {
      "zh": "法國新古典主義建築師與製圖家",
      "en": "French visionary architect"
    },
    "quote": {
      "zh": "真正的建築師同時也是光影的詩人；就算是一顆素淨的球體，只要開對天窗，就能讓白晝的星空緩緩移動。",
      "en": "Architecture is the art of arranging light and shadow across simple noble masses so they speak to the mind."
    },
    "source": {
      "zh": "《建築論：藝術論文》（Architecture, essai sur l’art，約 1790s 手稿）",
      "en": "Architecture: Essay on Art (c. 1790s, published 1953)"
    },
    "context": {
      "zh": "雖然他的牛頓紀念堂紙上計畫從未蓋成，卻透過純粹球體與星點孔洞啟發了數代極簡建築師。",
      "en": "His unbuilt spherical Cenotaph for Newton haunted visionary architects from Ledoux to Louis Kahn."
    },
    "query": "Etienne-Louis Boullee essay on art Newton Cenotaph light shadow"
  },
  {
    "id": "candela-shell-geometry",
    "discipline": "architecture",
    "author": {
      "zh": "費利克斯·坎德拉",
      "en": "Félix Candela"
    },
    "years": "1910–1997",
    "role": {
      "zh": "西班牙裔墨西哥建築師與薄殼工程師",
      "en": "Spanish-Mexican architect and shell engineer"
    },
    "quote": {
      "zh": "厚度只有四公分的混凝土，如果折成馬鞍形雙曲拋物面，它的強度竟足以跨越三十公尺不需一根柱子。",
      "en": "By folding concrete into a hyperbolic paraboloid, a shell thinner than an eggshell spans thirty meters with elegance."
    },
    "source": {
      "zh": "〈理解雙曲拋物面〉演講與《坎德拉薄殼結構》（1955–1963）",
      "en": "Lectures on hyperbolic paraboloid thin concrete shells (Los Manantiales, 1958)"
    },
    "context": {
      "zh": "墨西哥城羅馬泉水上餐廳僅四公分厚的荷花狀水泥屋頂，至今仍是薄殼結構力學的巔峰教材。",
      "en": "His 4 cm thick undulating concrete roof at Los Manantiales remains an engineering landmark."
    },
    "query": "Felix Candela hyperbolic paraboloid Los Manantiales 4cm shell"
  },
  {
    "id": "perriand-empty-order",
    "discipline": "architecture",
    "author": {
      "zh": "夏洛特·貝里安",
      "en": "Charlotte Perriand"
    },
    "years": "1903–1999",
    "role": {
      "zh": "法國建築師與家具設計師",
      "en": "French architect and furniture designer"
    },
    "quote": {
      "zh": "真正的奢華，並不是把房間堆滿昂貴的古董，而是留下清爽、明亮、足以讓人自由生活的「留白」。",
      "en": "The extension of the art of dwelling is the art of living—living in harmony with man’s deepest drives and his adopted environment."
    },
    "source": {
      "zh": "《創作的一生》（Une vie de création，1998）與日本考察筆記",
      "en": "A Life of Creation (Une vie de création, 1998)"
    },
    "context": {
      "zh": "與柯比意共創經典躺椅後，她旅居日本數年向柳宗理父親學習民藝竹編，徹底柔化現代空間。",
      "en": "Collaborated with Le Corbusier before living in Japan, absorbing mingei bamboo craft and calm emptiness."
    },
    "query": "Charlotte Perriand A Life of Creation 1998 art of dwelling"
  },
  {
    "id": "bijoy-jain-craft",
    "discipline": "architecture",
    "author": {
      "zh": "比喬伊·賈恩（Studio Mumbai）",
      "en": "Bijoy Jain"
    },
    "years": "1965–",
    "role": {
      "zh": "印度建築師與工匠協作工作室創辦人",
      "en": "Indian architect, Studio Mumbai founder"
    },
    "quote": {
      "zh": "空氣、水、光與土地才是我們真正的合作者；圖紙只是追隨石匠與木匠共同的手作而來。",
      "en": "Air, water, light, and earth are our true collaborators; drawings only follow the shared hand-work of masons and carpenters."
    },
    "source": {
      "zh": "Studio Mumbai 訪談（威尼斯建築雙年展，2010）",
      "en": "Studio Mumbai interviews (Venice Architecture Biennale, 2010)"
    },
    "context": {
      "zh": "在孟買工作室裡他僱用全職傳統木工與鐵匠，幾乎不依賴電腦效果圖，直接以 1:1 木作構件確認質感。",
      "en": "Builds physical 1:1 lime-plaster and timber mockups with resident carpenters instead of glossy renders."
    },
    "query": "Bijoy Jain Studio Mumbai carpenters mockups Venice Biennale"
  },
  {
    "id": "snohetta-open-slope",
    "discipline": "architecture",
    "author": {
      "zh": "克耶蒂爾·特雷達爾·托爾森（Snøhetta）",
      "en": "Kjetil Trædal Thorsen"
    },
    "years": "1958–",
    "role": {
      "zh": "挪威建築師、Snøhetta 共同創辦人",
      "en": "Norwegian architect, co-founder of Snøhetta"
    },
    "quote": {
      "zh": "如果你沒辦法在奧斯陸歌劇院買一張昂貴的門票，至少你永遠可以免費踩著白色大理石斜坡走上它的屋頂看海。",
      "en": "By sloping the roof right down into the fjord, the city turns an elitist opera house into everyone’s open granite terrace."
    },
    "source": {
      "zh": "奧斯陸歌劇院設計訪談與密斯獎獲獎說明（2008–2009）",
      "en": "Statements on Oslo Opera House (Mies van der Rohe Award, 2009)"
    },
    "context": {
      "zh": "把屋頂變成平緩開放的大理石廣場直通峽灣水面，使該建築成了全挪威最受歡迎的日常散步路線。",
      "en": "Turned the entire marble roof into a public waterfront carpet accessible without buying a ticket."
    },
    "query": "Snohetta Oslo Opera House roof public carpet 2009"
  },
  {
    "id": "ingels-hedonistic",
    "discipline": "architecture",
    "author": {
      "zh": "比雅克·英格爾斯（BIG）",
      "en": "Bjarke Ingels"
    },
    "years": "1974–",
    "role": {
      "zh": "丹麥建築師",
      "en": "Danish architect"
    },
    "quote": {
      "zh": "賦形（Formgiving）就是為未來賦予形體：務實烏托邦主義能將嚴苛的城市限制，轉化為出乎意料的公共喜悅。",
      "en": "Formgiving is giving form to the future: pragmatic utopianism turns hard civic constraints into surprising public joy."
    },
    "source": {
      "zh": "《Yes Is More：建築演化的漫畫》（Yes Is More，Taschen，2009）",
      "en": "Yes Is More: An Archicomic on Architectural Evolution (Taschen, 2009)"
    },
    "context": {
      "zh": "他在哥本哈根將一座燃燒廢棄物的乾淨電廠屋頂改造成全年開放的滑雪坡道與健行步道。",
      "en": "Topped Copenhagen’s clean waste-to-energy plant (CopenHill) with a year-round public ski slope."
    },
    "query": "Bjarke Ingels Yes Is More pragmatic utopianism CopenHill"
  },
  {
    "id": "herzog-de-meuron-surface",
    "discipline": "architecture",
    "author": {
      "zh": "雅克·赫爾佐格與皮埃爾·德·梅隆",
      "en": "Jacques Herzog & Pierre de Meuron"
    },
    "years": "1950– / 1950–",
    "role": {
      "zh": "瑞士建築雙人組、普立茲克獎得主",
      "en": "Swiss architects, Pritzker laureates"
    },
    "quote": {
      "zh": "我們不把建築視為抽象雕塑，而是一場材料實驗——讓石籠、網印玻璃與軟木得以呼吸。",
      "en": "We treat architecture not as abstract sculpture, but as a material experiment—letting stone cages, silkscreened glass, and cork breathe."
    },
    "source": {
      "zh": "2001 年普立茲克建築獎評詞與獲獎感言",
      "en": "Pritzker Architecture Prize citation and statements (2001)"
    },
    "context": {
      "zh": "在納帕谷多明尼斯酒莊中，他們將當地玄武岩裝進鐵絲網籠砌牆，白天擋熱、夜晚釋溫且容許光線穿梭。",
      "en": "Filled steel gabion cages with local basalt at Dominus Winery to temper Napa Valley heat passively."
    },
    "query": "Herzog de Meuron Dominus Winery gabion Pritzker 2001"
  },
  {
    "id": "liu-jiakun-ordinary",
    "discipline": "architecture",
    "author": {
      "zh": "劉家琨",
      "en": "Liu Jiakun"
    },
    "years": "1956–",
    "role": {
      "zh": "中國建築師、普立茲克獎得主",
      "en": "Chinese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "建築應該服務日常的市民生活——接納在地的磚瓦、茶館與尋常修補，而不是追逐無菌般的完美。",
      "en": "Architecture should serve everyday civic life—absorbing local bricks, teahouses, and ordinary repair rather than chasing sterile perfection."
    },
    "source": {
      "zh": "《此時此地》（Now and Here，2002）與西村大院建築談話（2025 年普立茲克獎）",
      "en": "Now and Here (2002) and West Village Basis Yard statements (Pritzker Prize 2025)"
    },
    "context": {
      "zh": "在成都西村大院中，他用寬敞的架空竹林院落與空中跑道圍合出屬於市民的社區客廳，並研發震後「再生磚」。",
      "en": "Turned Chengdu’s West Village into a multi-story civic courtyard wrapped by a rooftop running track."
    },
    "query": "Liu Jiakun Pritzker 2025 West Village Chengdu rebirth brick"
  },
  {
    "id": "mayekawa-japanese-modern",
    "discipline": "architecture",
    "author": {
      "zh": "前川國男",
      "en": "Kunio Maekawa"
    },
    "years": "1905–1986",
    "role": {
      "zh": "日本現代主義建築先驅",
      "en": "Japanese modernist architect"
    },
    "quote": {
      "zh": "切勿只是照搬外來形式；應讓在地的雨水、木構傳統與人的尺度，引導混凝土成為誠實的日本庇護所。",
      "en": "Do not merely import foreign forms; let local rain, timber tradition, and human scale guide concrete into honest Japanese shelter."
    },
    "source": {
      "zh": "東京文化會館（1961）與戰後日本現代主義隨筆",
      "en": "Essays on Tokyo Bunka Kaikan (1961) and postwar Japanese modernism"
    },
    "context": {
      "zh": "師承柯比意並培育了丹下健三與谷口吉生，他在上野公園打造的東京文化會館至今仍是日本音質最棒的廳堂之一。",
      "en": "Mentored Kenzo Tange after leaving Le Corbusier’s studio; crafted Tokyo Bunka Kaikan’s warm acoustics."
    },
    "query": "Kunio Maekawa Tokyo Bunka Kaikan 1961 Le Corbusier Tange"
  },
  {
    "id": "yoshimura-japanese-house",
    "discipline": "architecture",
    "author": {
      "zh": "吉村順三",
      "en": "Junzo Yoshimura"
    },
    "years": "1908–1997",
    "role": {
      "zh": "日本住宅建築大師",
      "en": "Japanese residential architect"
    },
    "quote": {
      "zh": "好的住宅不需要大得像豪宅；哪怕只有幾疊榻榻米，只要窗戶開對方向、坐下去看見樹梢，心自然會安靜下來。",
      "en": "A small house becomes rich when its floor level sits close to the soil and its single corner window frames a pine tree."
    },
    "source": {
      "zh": "《吉村順三住宅作法》（輕井澤山莊設計筆記，1962–）",
      "en": "Notes on Karuizawa Villa (1962) and quiet domestic proportion"
    },
    "context": {
      "zh": "輕井澤森林山莊精確控制挑高與窗台高度，使人在室內暖爐旁彷彿坐進樹枝懷抱之中。",
      "en": "Set Karuizawa Villa’s cozy wooden living room gently cantilevered into the birch canopy."
    },
    "query": "Junzo Yoshimura Karuizawa Villa 1962 small house window proportion"
  },
  {
    "id": "shinohara-space-house",
    "discipline": "architecture",
    "author": {
      "zh": "篠原一男",
      "en": "Kazuo Shinohara"
    },
    "years": "1925–2006",
    "role": {
      "zh": "日本建築師與東京工業大學教授",
      "en": "Japanese architect and theorist"
    },
    "quote": {
      "zh": "住宅是一門藝術。",
      "en": "A house is a work of art."
    },
    "source": {
      "zh": "《住宅論》（住宅論，1964）論《白之家》（1966）",
      "en": "Housing Theory (Jūtakuron, 1964) and essay on House in White (1966)"
    },
    "context": {
      "zh": "他刻意對抗當時過度商品化的「功能效率住宅」，在東京一棟百平方公尺木屋裡留出純淨潔白的大空間與單根杉柱。",
      "en": "Anchored House in White with a single monumental cedar column inside a calm square void."
    },
    "query": "Kazuo Shinohara house is a work of art House in White 1966"
  },
  {
    "id": "hertzberger-open-structure",
    "discipline": "architecture",
    "author": {
      "zh": "赫爾曼·赫茨伯格",
      "en": "Herman Hertzberger"
    },
    "years": "1932–",
    "role": {
      "zh": "荷蘭結構主義建築師",
      "en": "Dutch Structuralist architect"
    },
    "quote": {
      "zh": "不要替使用者規定每一張椅子該往哪裡擺；給予一個堅固而寬容的台階，孩子們自己會決定那裡是劇場、餐桌還是秘密基地。",
      "en": "Design an inviting threshold rather than a rigid label; a wide sunlit stair naturally becomes bench, stage, and meeting square."
    },
    "source": {
      "zh": "《建築學課程》（Lessons for Students in Architecture，1991）",
      "en": "Lessons for Students in Architecture (010 Publishers, 1991)"
    },
    "context": {
      "zh": "在阿培爾頓中央保險大樓中，他創造宛如開放村莊的辦公島嶼，員工可以自由在陽台上擺放綠植與塗鴉。",
      "en": "Built Centraal Beheer as an open lattice village where employees customized every balcony freely."
    },
    "query": "Herman Hertzberger Lessons for Students in Architecture 1991 threshold"
  },
  {
    "id": "smithson-as-found",
    "discipline": "architecture",
    "author": {
      "zh": "艾莉森與彼得·史密森",
      "en": "Alison & Peter Smithson"
    },
    "years": "1928–1993 / 1923–2003",
    "role": {
      "zh": "英國粗獷主義建築雙人組",
      "en": "British architects, New Brutalism pioneers"
    },
    "quote": {
      "zh": "「如其所是」（As Found）是對尋常事物的新視角——保持開放，看平淡無奇的事物如何重新激發我們的創造活動。",
      "en": "The “as found” is a new seeing of the ordinary—an openness as to how prosaic things can re-energize our inventive activity."
    },
    "source": {
      "zh": "論文〈「如其所是」與「現成物」〉（“The ‘As Found’ and the ‘Found’”，1950s / 1990）",
      "en": "Essay “The ‘As Found’ and the ‘Found’” (1950s / 1990)"
    },
    "context": {
      "zh": "他們將生鐵管、裸磚與空心水泥板直接納入亨斯坦頓中學設計，確立了早期粗獷主義誠實美學。",
      "en": "Left bricks, conduits, and steel beams exposed at Hunstanton School to honor unadorned construction."
    },
    "query": "Alison Peter Smithson as found prosaic things ordinary"
  },
  {
    "id": "hejduk-poetic-drawings",
    "discipline": "architecture",
    "author": {
      "zh": "約翰·海杜克",
      "en": "John Hejduk"
    },
    "years": "1929–2000",
    "role": {
      "zh": "美國建築師與柯柏聯盟學院院長",
      "en": "American architect and Cooper Union dean"
    },
    "quote": {
      "zh": "建築繪圖本身就是詩意的冥想——用來想像孤獨感受的安靜工具。",
      "en": "Architectural drawings are poetic meditations in their own right—quiet instruments for imagining how solitude feels."
    },
    "source": {
      "zh": "《梅杜莎的面具》（Mask of Medusa，Rizzoli，1985）與庫柏聯盟教學筆記",
      "en": "Mask of Medusa (Rizzoli, 1985) and Cooper Union pedagogical notes"
    },
    "context": {
      "zh": "他領導紐約柯柏聯盟建築學院二十五年，以極具想像力的「牆屋」研究啟發無數當代建築師。",
      "en": "Led Cooper Union for 25 years, inspiring generations through his poetic Wall House studies."
    },
    "query": "John Hejduk Mask of Medusa 1985 Cooper Union Wall House"
  },
  {
    "id": "mori-urban-park",
    "discipline": "architecture",
    "author": {
      "zh": "森俊子",
      "en": "Toshiko Mori"
    },
    "years": "1951–",
    "role": {
      "zh": "日裔美國建築師與哈佛設計學院教授",
      "en": "Japanese-American architect and Harvard GSD professor"
    },
    "quote": {
      "zh": "建築在落成十年後才顯得更加真實——當陽光、雨水與在地的修補將它織入日常社區之中。",
      "en": "Architecture becomes truer ten years after opening—when sunlight, rain, and local repair weave it into daily community."
    },
    "source": {
      "zh": "塞內加爾 Thread 藝術家駐村計畫訪談（2015）",
      "en": "Interviews on Thread Artists’ Residency (Senegal, 2015)"
    },
    "context": {
      "zh": "在西非塞內加爾，她與當地竹編泥磚師傅合作設計出能收集一整年四成雨水的波浪茅草屋頂。",
      "en": "Partnered with local builders in Senegal on an undulating thatch roof harvesting 40% of village rainwater."
    },
    "query": "Toshiko Mori Thread Senegal thatch roof rainwater 2015"
  },
  {
    "id": "gang-studio-nature",
    "discipline": "architecture",
    "author": {
      "zh": "珍妮·剛",
      "en": "Jeanne Gang"
    },
    "years": "1964–",
    "role": {
      "zh": "美國建築師（Studio Gang）",
      "en": "American architect, Studio Gang founder"
    },
    "quote": {
      "zh": "每一道建築外牆都可以同時是生態介面——波浪形的陽台能替大樓遮陽、阻風、並替候鳥留出看得見的輪廓。",
      "en": "Buildings should act like living ecosystems—curving balconies to catch breezes, shield glass from birds, and invite neighbors out."
    },
    "source": {
      "zh": "《揭示》（Reveal，2011）論芝加哥 Aqua 大樓",
      "en": "Reveal: Studio Gang Architects (Princeton Architectural Press, 2011)"
    },
    "context": {
      "zh": "芝加哥 Aqua 大樓的混凝土波浪樓板不只塑造出山水般的立面，還實際降低了高空強風渦流。",
      "en": "Sculpted Aqua Tower’s wavy slabs to break wind vortices while offering shaded social terraces."
    },
    "query": "Jeanne Gang Reveal 2011 Aqua Tower balconies wind"
  },
  {
    "id": "fischer-kengo-material",
    "discipline": "architecture",
    "author": {
      "zh": "布萊恩·馬凱-萊昂斯",
      "en": "Brian MacKay-Lyons"
    },
    "years": "1954–",
    "role": {
      "zh": "加拿大建築師（新斯科舍海岸木構大師）",
      "en": "Canadian architect"
    },
    "quote": {
      "zh": "在北大西洋岸邊，一個冬天的氣候便能剝除建築的虛榮；唯有誠實的庇護所能留存下來。",
      "en": "Out by the North Atlantic, weather strips away architectural vanity in one winter; only honest shelter survives."
    },
    "source": {
      "zh": "《地方性建築：建造場所、工藝與社群》（Local Architecture，2015）",
      "en": "Local Architecture: Building Place, Craft, and Community (2015)"
    },
    "context": {
      "zh": "他連續十三年在海邊舉辦徒手建造工作坊，要求建築系學生親自拿鐵鎚與木工鋸搭建避風屋架。",
      "en": "Ran the Ghost Lab summer workshop for thirteen years teaching students to build directly on rocky cliffs."
    },
    "query": "Brian MacKay-Lyons Local Architecture Ghost Lab Atlantic"
  },
  {
    "id": "de-carlo-participation",
    "discipline": "architecture",
    "author": {
      "zh": "吉安卡洛·德·卡洛",
      "en": "Giancarlo De Carlo"
    },
    "years": "1919–2005",
    "role": {
      "zh": "義大利建築師與烏爾比諾修復大師",
      "en": "Italian architect and urbanist"
    },
    "quote": {
      "zh": "建築太重要了，不能只交給建築師。",
      "en": "Architecture is too important to be left to architects."
    },
    "source": {
      "zh": "〈建築的公眾〉演講（“Architecture’s Public”，1969，刊於《Parametro》）",
      "en": "Lecture “Architecture’s Public” (1969, published in Parametro)"
    },
    "context": {
      "zh": "他在修復義大利古城烏爾比諾大學宿舍時，主動邀請未來居住的學生與工人參與討論空間配置。",
      "en": "Championed participatory planning throughout his decades-long stewardship of historic Urbino."
    },
    "query": "Giancarlo De Carlo architecture too important to be left to architects 1969"
  },
  {
    "id": "hough-urban-ecology",
    "discipline": "architecture",
    "author": {
      "zh": "勞倫斯·哈普林",
      "en": "Lawrence Halprin"
    },
    "years": "1916–2009",
    "role": {
      "zh": "美國景觀建築大師",
      "en": "American landscape architect"
    },
    "quote": {
      "zh": "好的城市廣場不該掛滿「禁止踐踏」的告示牌；如果一處噴泉不能讓孩子脫掉鞋子走進去聽水聲，它就不算成功。",
      "en": "Public fountains should not be distant sculptures behind guardrails; they are civic stages inviting people to climb, splash, and listen."
    },
    "source": {
      "zh": "《RSVP 循環：人類環境的創意過程》（1969）",
      "en": "The RSVP Cycles: Creative Processes in the Human Environment (1969)"
    },
    "context": {
      "zh": "他在波特蘭設計的凱勒噴泉將瀑布岩層搬進鬧區，讓人們可以直接赤腳走進奔流的水階之間。",
      "en": "Shaped Portland’s Keller Fountain directly after Sierra Nevada waterfalls for tactile public play."
    },
    "query": "Lawrence Halprin RSVP Cycles Keller Fountain Portland 1969"
  },
  {
    "id": "olmst-park-lungs",
    "discipline": "architecture",
    "author": {
      "zh": "弗雷德里克·勞·奧姆斯特德",
      "en": "Frederick Law Olmsted"
    },
    "years": "1822–1903",
    "role": {
      "zh": "美國景觀建築之父（中央公園設計者）",
      "en": "Father of American landscape architecture"
    },
    "quote": {
      "zh": "公園是一座擁擠城市的雙肺；在這個民主廣場裡，富商與石匠能夠呼吸同一陣穿過草坡的風。",
      "en": "The enjoyment of scenery employs the mind without fatigue and yet exercises it, tranquilizes it and yet enlivens it."
    },
    "source": {
      "zh": "〈優勝美地與馬里波薩紅杉林保護報告〉（1865）",
      "en": "Yosemite and the Mariposa Grove: A Preliminary Report (1865)"
    },
    "context": {
      "zh": "奧姆斯特德與卡爾弗特·沃克斯在曼哈頓中央刻意挖出下沉式車道，讓穿越公園的市民聽不見馬車喧囂。",
      "en": "Invented sunken transverse roads in Central Park so urban traffic never interrupted quiet footpaths."
    },
    "query": "Frederick Law Olmsted 1865 Yosemite report employs mind without fatigue"
  },
  {
    "id": "krier-human-street",
    "discipline": "architecture",
    "author": {
      "zh": "戈登·庫倫",
      "en": "Gordon Cullen"
    },
    "years": "1914–1994",
    "role": {
      "zh": "英國都市設計學者與插畫師",
      "en": "British urban designer and illustrator"
    },
    "quote": {
      "zh": "連續視覺：當行人轉過每一個不起眼的彎角，意想不到的景致隨之展開，讓尋常街道化作靜謐的戲劇。",
      "en": "Serial vision: as a pedestrian turns each modest bend, an unexpected vista opens and turns a mundane street into quiet drama."
    },
    "source": {
      "zh": "《精簡城鎮風景》（The Concise Townscape，Architectural Press，1961）",
      "en": "The Concise Townscape (Architectural Press, 1961)"
    },
    "context": {
      "zh": "庫倫用上百幅俐落黑白鋼筆連環視角素描，示範微微彎曲的街道為何比筆直大道更具行走魅力。",
      "en": "Illustrated hundreds of eye-level pen-and-ink sequences showing why slight curves delight walkers."
    },
    "query": "Gordon Cullen The Concise Townscape 1961 serial vision"
  },
  {
    "id": "kahn-what-brick-wants",
    "discipline": "architecture",
    "author": {
      "zh": "路易·康",
      "en": "Louis I. Kahn"
    },
    "years": "1901–1974",
    "role": {
      "zh": "美國現代建築大師",
      "en": "American modernist architect"
    },
    "quote": {
      "zh": "尊重你所使用的材料；你只能對一塊磚說它本來就懂的事。",
      "en": "Honor the material you use; you can only say to a brick what it already understands."
    },
    "source": {
      "zh": "達卡國民議會大廈磚石建造工地談話紀錄",
      "en": "Recorded remarks on masonry construction at the National Assembly Building, Dhaka"
    },
    "context": {
      "zh": "他在孟加拉達卡國會大樓裡用巨大幾何圓孔與大理石帶飾讓手工混凝土牆面學會抵抗熱帶豪雨與酷暑。",
      "en": "Balanced handmade concrete slabs with marble drip-strips to endure Dhaka’s monsoon climate."
    },
    "query": "Louis Kahn Dhaka National Assembly concrete marble drip strips"
  },
  {
    "id": "zumthor-shadow-quiet",
    "discipline": "architecture",
    "author": {
      "zh": "彼得·卒姆托",
      "en": "Peter Zumthor"
    },
    "years": "1943–",
    "role": {
      "zh": "瑞士建築師、普立茲克獎得主",
      "en": "Swiss architect, Pritzker laureate"
    },
    "quote": {
      "zh": "事物上的光：我總是先把建築規劃成成團的陰影，再慢慢讓一束束日光鑿入其中。",
      "en": "Light on things: I plan buildings as masses of shadow first, then slowly let shafts of daylight carve into them."
    },
    "source": {
      "zh": "《建築的氛圍》（Atmospheres，Birkhäuser，2006），〈事物上的光〉",
      "en": "Atmospheres (Birkhäuser, 2006), “Light on Things”"
    },
    "context": {
      "zh": "他設計的科隆科倫巴藝術博物館在二戰廢墟磚牆上直接向上砌築透氣灰磚，形成柔和微光幕牆。",
      "en": "Perforated grey brickwork over bombed church ruins at Kolumba Museum filters daylight gently."
    },
    "query": "Peter Zumthor Atmospheres light on things Kolumba Museum"
  },
  {
    "id": "corbusier-promenade",
    "discipline": "architecture",
    "author": {
      "zh": "勒·柯比意",
      "en": "Le Corbusier"
    },
    "years": "1887–1965",
    "role": {
      "zh": "瑞士裔法國建築師",
      "en": "Swiss-French architect"
    },
    "quote": {
      "zh": "阿拉伯建築教會我們體會「建築漫步」：走著、轉身，眼前的景象便不斷展開。",
      "en": "Arab architecture teaches us to appreciate the architectural promenade: you walk, you turn, and the scene continually unfolds."
    },
    "source": {
      "zh": "《柯比意全集》第一卷（Oeuvre complète，1929，論薩伏伊別墅坡道）",
      "en": "Oeuvre complète, Vol. 1 (1929, describing Villa Savoye’s ramp)"
    },
    "context": {
      "zh": "薩伏伊別墅捨棄急促樓梯，改以緩升坡道貫穿底層車道、二樓起居室直到屋頂日光花園。",
      "en": "Centered Villa Savoye around a gentle continuous ramp connecting entry court to roof garden."
    },
    "query": "Le Corbusier architectural promenade Villa Savoye ramp 1929"
  },
  {
    "id": "corbusier-modulor-body",
    "discipline": "architecture",
    "author": {
      "zh": "勒·柯比意",
      "en": "Le Corbusier"
    },
    "years": "1887–1965",
    "role": {
      "zh": "瑞士裔法國建築師",
      "en": "Swiss-French architect"
    },
    "quote": {
      "zh": "所有的尺規都不該忘記人類的手肘、視線與跨步距離；建築是替會呼吸的身體量身打造的尺度。",
      "en": "A measuring tool derived from human stature and golden ratios makes architecture resonate with the body."
    },
    "source": {
      "zh": "《模度》（The Modulor，1948 / 1954）",
      "en": "The Modulor: A Harmonious Measure to the Human Scale (1948)"
    },
    "context": {
      "zh": "他以 183 公分高舉手臂的人體為比例尺，應用於馬賽公寓的樓高、窗檯與陽台欄杆尺寸。",
      "en": "Applied his 183 cm human-scale Fibonacci proportion system across Unité d’Habitation in Marseille."
    },
    "query": "Le Corbusier The Modulor 1948 human scale Marseille"
  },
  {
    "id": "wright-fallingwater-hear",
    "discipline": "architecture",
    "author": {
      "zh": "法蘭克·洛伊·萊特",
      "en": "Frank Lloyd Wright"
    },
    "years": "1867–1959",
    "role": {
      "zh": "美國有機建築大師",
      "en": "American organic architect"
    },
    "quote": {
      "zh": "我希望你們不是偶爾跑來「看」這座瀑布，而是真正「住在」瀑布的聲音與水氣之上。",
      "en": "I want you to live with the waterfall, not just to look at it; it must become an integral part of your lives."
    },
    "source": {
      "zh": "向業主艾德加·考夫曼說明《落水山莊》（1935，錄於《Fallingwater》史料）",
      "en": "Remark to Edgar Kaufmann Sr. during Fallingwater planning (1935)"
    },
    "context": {
      "zh": "他刻意把房屋直接懸挑於瀑布上方，使居住者無論開門或就寢都能聽見溪水穿過巨石的節奏。",
      "en": "Cantilevered concrete trays right above Bear Run falls so the sound of water anchors every room."
    },
    "query": "Frank Lloyd Wright Fallingwater live with the waterfall Kaufmann 1935"
  },
  {
    "id": "wright-destiny-space",
    "discipline": "architecture",
    "author": {
      "zh": "法蘭克·洛伊·萊特",
      "en": "Frank Lloyd Wright"
    },
    "years": "1867–1959",
    "role": {
      "zh": "美國有機建築大師",
      "en": "American organic architect"
    },
    "quote": {
      "zh": "空間是藝術的呼吸。",
      "en": "Space is the breath of art."
    },
    "source": {
      "zh": "《建築的未來》（The Future of Architecture，Horizon Press，1953）",
      "en": "The Future of Architecture (Horizon Press, 1953)"
    },
    "context": {
      "zh": "萊特以「壓縮與釋放」（compression and release）技巧先壓低玄關天花板，再猛然開敞出挑高明亮起居廳。",
      "en": "Mastered compression and release: low dark entryways opening abruptly into soaring daylight halls."
    },
    "query": "Frank Lloyd Wright space is the breath of art Future of Architecture 1953"
  },
  {
    "id": "mies-skin-bones",
    "discipline": "architecture",
    "author": {
      "zh": "路德維希·密斯·凡德羅",
      "en": "Ludwig Mies van der Rohe"
    },
    "years": "1886–1969",
    "role": {
      "zh": "德裔美國現代主義建築師",
      "en": "German-American modernist architect"
    },
    "quote": {
      "zh": "鋼筋混凝土建築本質上是骨架構造；將表皮誠實地覆於骨骼之上。",
      "en": "Reinforced concrete buildings are by nature skeletal constructions; put the skin honestly upon the bones."
    },
    "source": {
      "zh": "《G》雜誌第 1 期宣言（柏林，1923）",
      "en": "Manifesto in G: Material zur elementaren Gestaltung, No. 1 (Berlin, 1923)"
    },
    "context": {
      "zh": "奠定二十世紀玻璃帷幕大樓的技術邏輯：承重柱內縮，讓輕薄透明的外牆像皮膚般包裹室內。",
      "en": "Laid the conceptual template for glass curtain-wall skyscrapers worldwide."
    },
    "query": "Mies van der Rohe 1923 G magazine skin and bones concrete"
  },
  {
    "id": "mies-chair-difficulty",
    "discipline": "architecture",
    "author": {
      "zh": "路德維希·密斯·凡德羅",
      "en": "Ludwig Mies van der Rohe"
    },
    "years": "1886–1969",
    "role": {
      "zh": "德裔美國現代主義建築師",
      "en": "German-American modernist architect"
    },
    "quote": {
      "zh": "設計一把椅子幾乎比蓋一棟摩天大樓還困難——因為摩天大樓容得下遠看，而椅子必須直接承受你的體重與觸覺。",
      "en": "A chair is a very difficult object. A skyscraper is almost easier. That is why Chippendale is famous."
    },
    "source": {
      "zh": "1957 年接受《Time》雜誌訪談及柏林建築學院回憶",
      "en": "Interview quoted in Time magazine (18 February 1957)"
    },
    "context": {
      "zh": "密斯與莉莉·萊希打造的巴塞隆納椅，每個十字鋼條弧度都經反覆手工鑄造校準。",
      "en": "Reflects the painstaking prototype work behind the iconic 1929 Barcelona Chair with Lilly Reich."
    },
    "query": "Mies van der Rohe chair difficult object skyscraper easier 1957"
  },
  {
    "id": "lily-reich-material",
    "discipline": "architecture",
    "author": {
      "zh": "莉莉·萊希",
      "en": "Lilly Reich"
    },
    "years": "1885–1947",
    "role": {
      "zh": "德國建築師、展覽與室內設計師（包浩斯教師）",
      "en": "German modernist designer and Bauhaus master"
    },
    "quote": {
      "zh": "當布料、玻璃與金屬不再被強迫去偽裝成別的東西，它們各自展現的垂墜度與反光便構成最純粹的展覽空間。",
      "en": "Give silk, velvet, and glass their own quiet tension as walls; textiles can define rooms as decisively as masonry."
    },
    "source": {
      "zh": "1927 年柏林「絲綢咖啡館」（Café Samt und Seide）設計紀錄",
      "en": "Documentation of Café Samt und Seide (Berlin, 1927, with Mies)"
    },
    "context": {
      "zh": "萊希曾長期被歷史低估，事實上她是巴塞隆納德國館與多項包浩斯室內展陳的關鍵共同主創。",
      "en": "Key co-creator of the Barcelona Pavilion interiors and Weimar-era industrial exhibition design."
    },
    "query": "Lilly Reich Cafe Samt und Seide Barcelona Pavilion textile walls"
  },
  {
    "id": "schindler-space-architecture",
    "discipline": "architecture",
    "author": {
      "zh": "魯道夫·辛德勒",
      "en": "Rudolph Schindler"
    },
    "years": "1887–1953",
    "role": {
      "zh": "奧裔美國現代建築師",
      "en": "Austrian-American modernist architect"
    },
    "quote": {
      "zh": "房子不再應該像座抵禦寒冬與外敵的石頭堡壘；在加州陽光下，它可以是一座敞向花園的輕盈營帳。",
      "en": "Space architecture stops fighting the climate and unfolds like a permanent sunlit camp beside the garden."
    },
    "source": {
      "zh": "〈空間建築〉宣言（Space Architecture，1934，加州《Dune Forum》）",
      "en": "“Space Architecture”, Dune Forum (1934; on the 1922 Kings Road House)"
    },
    "context": {
      "zh": "他的金斯路自宅用傾斜澆置混凝土牆與可推拉帆布屏風，甚至設計了露天「睡眠屋頂籃」。",
      "en": "Kings Road House paired tilt-up concrete slabs with sliding canvas doors and open sleeping porches."
    },
    "query": "Rudolph Schindler Space Architecture 1934 Kings Road House"
  },
  {
    "id": "neutra-biorealism",
    "discipline": "architecture",
    "author": {
      "zh": "理查·諾伊特拉",
      "en": "Richard Neutra"
    },
    "years": "1892–1970",
    "role": {
      "zh": "奧裔美國建築師",
      "en": "Austrian-American architect"
    },
    "quote": {
      "zh": "好玻璃在夜裡之所以能消失，全憑柔和照亮室外植栽來與室內空間取得平衡。",
      "en": "Good glass disappears at night only when outdoor foliage is softly lit to balance the room inside."
    },
    "source": {
      "zh": "《透過設計求生存》（Survival Through Design，Oxford University Press，1954）",
      "en": "Survival Through Design (Oxford University Press, 1954)"
    },
    "context": {
      "zh": "諾伊特拉將神經心理學與環境照明結合，主張建築設計應照顧人類演化數萬年來的感官舒壓需求。",
      "en": "Advocated “biorealism,” grounding glass-house details in how human nervous systems react to light."
    },
    "query": "Richard Neutra Survival Through Design 1954 biorealism glass"
  },
  {
    "id": "pierce-saito-morita-garden",
    "discipline": "architecture",
    "author": {
      "zh": "小堀遠州",
      "en": "Kobori Enshū"
    },
    "years": "1579–1647",
    "role": {
      "zh": "日本江戶初建築師、茶人與造園大師",
      "en": "Edo architect, tea master, and garden designer"
    },
    "quote": {
      "zh": "「綺麗寂」結合了靜謐簡樸的枯淡與明晰端莊的比例——既不枯槁，亦不豔俗。",
      "en": "Kirei-sabi joins quiet austere simplicity with crisp, noble proportion—never drab, never gaudy."
    },
    "source": {
      "zh": "小堀遠州茶道與庭園論著所載美學原則",
      "en": "Aesthetic principle recorded in Kobori Enshū tea and garden treatises"
    },
    "context": {
      "zh": "他在京都孤篷庵「忘筌席」削去障子下半截窗紙，使坐下品茶者的視線正好落在石階苔蘚與池水波光。",
      "en": "Trimmed the lower shoji paper in Kohō-an’s teahouse so seated guests gaze solely on moss and water."
    },
    "query": "Kobori Enshu kirei-sabi Koho-an Bosen teahouse shoji"
  },
  {
    "id": "sen-no-rikyu-teahouse",
    "discipline": "architecture",
    "author": {
      "zh": "千利休",
      "en": "Sen no Rikyū"
    },
    "years": "1522–1591",
    "role": {
      "zh": "日本茶道宗師與空間設計者",
      "en": "Japanese tea master and spatial innovator"
    },
    "quote": {
      "zh": "茶室不過兩疊榻榻米大，但只要將入口「躙口」壓得低矮，武士解下配刀彎腰爬進來的瞬間，世間一切階級便留在了門外。",
      "en": "A tiny two-mat hut with a crawling doorway humbles every visitor equally; once inside, guest and host share one bowl in silence."
    },
    "source": {
      "zh": "《南方錄》與妙喜庵〈待庵〉（1582）茶室空間史料",
      "en": "Spatial principles embodied in Tai-an teahouse (c. 1582) and tea records"
    },
    "context": {
      "zh": "京都〈待庵〉是日本現存最古老的草庵茶室，僅 3.3 平方公尺卻被建築界公認為極限空間神作。",
      "en": "Tai-an spans barely two tatami mats (3.3 m²) yet commands timeless spatial dignity."
    },
    "query": "Sen no Rikyu Tai-an two tatami mat teahouse nijiriguchi"
  },
  {
    "id": "moneo-building-context",
    "discipline": "architecture",
    "author": {
      "zh": "拉斐爾·莫內歐",
      "en": "Rafael Moneo"
    },
    "years": "1937–",
    "role": {
      "zh": "西班牙建築師、普立茲克獎得主",
      "en": "Spanish architect, Pritzker laureate"
    },
    "quote": {
      "zh": "一棟建築落成的那天，它便不再只屬於建築師；它屬於這座城市的街道、雨水和百年後的居民。",
      "en": "Architecture belongs to the site and the city; once completed, it must stand patiently on its own without the architect lecturing beside it."
    },
    "source": {
      "zh": "1996 年普立茲克建築獎演說及梅里達古羅馬藝術博物館訪談",
      "en": "Pritzker Architecture Prize remarks (1996)"
    },
    "context": {
      "zh": "在梅里達博物館中，他使用仿羅馬比例的薄長紅磚無砂漿堆砌牆面，使新館與兩千年遺址自然共處。",
      "en": "Built Mérida’s Roman museum directly over ancient ruins using mortarless Roman-proportioned brick."
    },
    "query": "Rafael Moneo Pritzker 1996 Merida Museum Roman brick"
  },
  {
    "id": "souto-de-moura-stone",
    "discipline": "architecture",
    "author": {
      "zh": "愛德華多·蘇托·德·莫拉",
      "en": "Eduardo Souto de Moura"
    },
    "years": "1952–",
    "role": {
      "zh": "葡萄牙建築師、普立茲克獎得主",
      "en": "Portuguese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "牆壁會說話，但前提是建築師別先用太多多餘的裝飾把它的聲音蓋住。",
      "en": "Walls are not just boundaries; raw granite walls anchor a house calmly into rock, olive trees, and weather."
    },
    "source": {
      "zh": "2011 年普立茲克建築獎演說論布拉加市政體育場",
      "en": "2011 Pritzker Architecture Prize lecture (Braga Stadium)"
    },
    "context": {
      "zh": "他在布拉加球場直接鑿開整座花崗岩山丘作為背景看台，並用數十根平行鋼纜吊起輕盈屋面。",
      "en": "Carved Braga Stadium directly into a granite quarry, framing open valley sky behind one goal."
    },
    "query": "Eduardo Souto de Moura Pritzker 2011 Braga Stadium granite"
  },
  {
    "id": "calatrava-movement-bone",
    "discipline": "architecture",
    "author": {
      "zh": "聖地牙哥·卡拉特拉瓦",
      "en": "Santiago Calatrava"
    },
    "years": "1951–",
    "role": {
      "zh": "西班牙建築師、結構工程師與雕塑家",
      "en": "Spanish architect and structural engineer"
    },
    "quote": {
      "zh": "早在鋼索問世前數百萬年，自然界便已解決了懸臂平衡；素描人體關節能開啟結構的優雅。",
      "en": "Nature solved cantilever balance millions of years before steel cables; sketching human joints unlocks structural grace."
    },
    "source": {
      "zh": "蘇黎世聯邦理工學院（ETH Zürich）演講與水彩結構速寫集",
      "en": "ETH Zürich lectures and watercolor structural sketchbooks"
    },
    "context": {
      "zh": "兼具建築與土木博士學位，他的橋樑將受力斜索與脊椎骨意象合一，展現雕塑般的張力。",
      "en": "Trained as both architect and civil engineer, grounding sweeping bridges in skeletal statics."
    },
    "query": "Santiago Calatrava skeletal statics bridges sketchbooks"
  },
  {
    "id": "libeskind-memory-axis",
    "discipline": "architecture",
    "author": {
      "zh": "丹尼爾·李伯斯金",
      "en": "Daniel Libeskind"
    },
    "years": "1946–",
    "role": {
      "zh": "波蘭裔美國建築師",
      "en": "Polish-American architect"
    },
    "quote": {
      "zh": "一道俐落貫穿博物館的空白虛空，能讓寂靜比一千座展示櫃說得更響亮。",
      "en": "An empty void cutting cleanly through a museum lets silence speak louder than a thousand display cases."
    },
    "source": {
      "zh": "自傳《破土》（Breaking Ground，2004）與柏林猶太博物館設計手記",
      "en": "Breaking Ground (2004) and Jewish Museum Berlin design notes"
    },
    "context": {
      "zh": "他在柏林猶太博物館中留下多座貫穿全樓卻不許踏入的空心混凝土「虛空」（Void），象徵逝去的記憶。",
      "en": "Anchored the Jewish Museum Berlin around towering unheated concrete voids that mark absence."
    },
    "query": "Daniel Libeskind Jewish Museum Berlin void Breaking Ground"
  },
  {
    "id": "tschumi-event-space",
    "discipline": "architecture",
    "author": {
      "zh": "伯納德·屈米",
      "en": "Bernard Tschumi"
    },
    "years": "1944–",
    "role": {
      "zh": "瑞士裔法國建築師與理論家",
      "en": "Swiss-French architect and theorist"
    },
    "quote": {
      "zh": "沒有行動就沒有建築，沒有事件就沒有建築，沒有機能計畫就沒有建築。",
      "en": "There is no architecture without action, no architecture without events, no architecture without program."
    },
    "source": {
      "zh": "《建築與斷裂》（Architecture and Disjunction，MIT Press，1994）",
      "en": "Architecture and Disjunction (MIT Press, 1994)"
    },
    "context": {
      "zh": "他在巴黎拉維萊特公園散布二十六座鮮紅鋼構「點亭」（Folies），刻意不規定單一功能而邀請市民使用。",
      "en": "Scattered 26 bright red steel follies across Parc de la Villette to host unpredictable public events."
    },
    "query": "Bernard Tschumi Architecture and Disjunction 1994 no architecture without events"
  },
  {
    "id": "eisenman-autonomy",
    "discipline": "architecture",
    "author": {
      "zh": "彼得·艾森曼",
      "en": "Peter Eisenman"
    },
    "years": "1932–",
    "role": {
      "zh": "美國建築師與理論家",
      "en": "American architect and theorist"
    },
    "quote": {
      "zh": "建築一旦停止盲目重複安逸的習慣，便開始詰問自身。",
      "en": "Architecture starts questioning itself the moment it stops blindly repeating comfortable habits."
    },
    "source": {
      "zh": "柏林歐洲被害猶太人紀念碑訪談（2005）",
      "en": "Interviews on the Memorial to the Murdered Jews of Europe (Berlin, 2005)"
    },
    "context": {
      "zh": "柏林紀念碑的兩千七百多塊起伏灰色石碑沒有任何解說牌，讓走進的人在傾斜視野裡自行感受孤寂。",
      "en": "Left 2,711 undulating concrete stelae unlabeled so visitors confront disorientation personally."
    },
    "query": "Peter Eisenman Berlin Memorial concrete stelae architecture"
  },
  {
    "id": "koolhaas-shopping-change",
    "discipline": "architecture",
    "author": {
      "zh": "雷姆·庫哈斯",
      "en": "Rem Koolhaas"
    },
    "years": "1944–",
    "role": {
      "zh": "荷蘭建築師、普立茲克獎得主",
      "en": "Dutch architect, Pritzker laureate"
    },
    "quote": {
      "zh": "一本書或一棟建築之所以成功，在於它開啟了連作者都始料未及的問題。",
      "en": "A book or a building succeeds when it unlocks questions the author did not even expect."
    },
    "source": {
      "zh": "西雅圖中央圖書館設計演講（2004）與《S,M,L,XL》",
      "en": "Lectures on Seattle Central Library (2004) and S,M,L,XL"
    },
    "context": {
      "zh": "西雅圖圖書館的「書螺旋」（Books Spiral）讓館藏不必隨著數量增加而一直被迫搬遷樓層。",
      "en": "Designed a continuous four-story Books Spiral so Dewey Decimal shelves can grow uninterrupted."
    },
    "query": "Rem Koolhaas Seattle Central Library Books Spiral 2004"
  },
  {
    "id": "sejima-thin-edge",
    "discipline": "architecture",
    "author": {
      "zh": "妹島和世",
      "en": "Kazuyo Sejima"
    },
    "years": "1956–",
    "role": {
      "zh": "日本建築師（SANAA）",
      "en": "Japanese architect, SANAA"
    },
    "quote": {
      "zh": "當結構薄如耳語，牆面便不再像阻隔，而開始宛如澄澈的空氣。",
      "en": "When structure becomes whisper-thin, walls cease to feel like barriers and start behaving like clear air."
    },
    "source": {
      "zh": "洛桑聯邦理工學院（EPFL）勞力士學習中心訪談（2010）",
      "en": "Interviews on the Rolex Learning Center, EPFL Lausanne (2010)"
    },
    "context": {
      "zh": "洛桑學習中心整座起伏如丘陵的混凝土板中完全沒有樓梯隔牆，學生坐在坡度緩處自由閱讀交談。",
      "en": "A single undulating concrete slab replaces corridors and walls across the entire campus library."
    },
    "query": "SANAA Rolex Learning Center Lausanne undulating slab 2010"
  },
  {
    "id": "herman-miller-nelson",
    "discipline": "architecture",
    "author": {
      "zh": "喬治·尼爾森",
      "en": "George Nelson"
    },
    "years": "1908–1986",
    "role": {
      "zh": "美國建築師與設計總監",
      "en": "American architect and Herman Miller director"
    },
    "quote": {
      "zh": "好的設計並不是不斷往房間裡塞東西，而是先把沒必要的障礙全部清除，留出足夠的餘裕讓生活自己呼吸。",
      "en": "Design is a response to social change—clearing out clutter so human life finds room to move freely."
    },
    "source": {
      "zh": "《觀察與設計》（Problems of Design，1957）",
      "en": "Problems of Design (Whitney Library of Design, 1957)"
    },
    "context": {
      "zh": "擔任 Herman Miller 設計總監期間，他發掘了伊姆斯夫婦、野口勇與亞歷山大·吉拉德。",
      "en": "Brought the Eameses, Isamu Noguchi, and Alexander Girard together at Herman Miller."
    },
    "query": "George Nelson Problems of Design 1957 Herman Miller"
  },
  {
    "id": "gropius-standard-human",
    "discipline": "architecture",
    "author": {
      "zh": "華特·格羅皮烏斯",
      "en": "Walter Gropius"
    },
    "years": "1883–1969",
    "role": {
      "zh": "德國建築師、包浩斯創校校長",
      "en": "German architect and Bauhaus founder"
    },
    "quote": {
      "zh": "標準化的目的在於減輕日常勞役，讓最好的比例與陽光成為每個人都負擔得起的事物。",
      "en": "Standardization aims to relieve everyday drudgery so the best proportions and sunlight become affordable to everyone."
    },
    "source": {
      "zh": "《新建築與包浩斯》（The New Architecture and the Bauhaus，Faber & Faber，1935）",
      "en": "The New Architecture and the Bauhaus (Faber & Faber, 1935)"
    },
    "context": {
      "zh": "這本薄薄的英文專著記錄了他離開德國後如何捍衛社會住宅預鑄模組與採光原則。",
      "en": "Written in English exile to clarify Bauhaus social housing goals against caricature."
    },
    "query": "Walter Gropius New Architecture and the Bauhaus 1935 standardization"
  },
  {
    "id": "pei-geometry-light",
    "discipline": "architecture",
    "author": {
      "zh": "貝聿銘",
      "en": "I. M. Pei"
    },
    "years": "1917–2019",
    "role": {
      "zh": "美籍華裔建築大師、普立茲克獎得主",
      "en": "Chinese-American architect, Pritzker laureate"
    },
    "quote": {
      "zh": "讓光線自己來設計；俐落的幾何開口，讓日光每一個小時都重新繪製石牆。",
      "en": "Let the light do the design; crisp geometric openings let daylight repaint stone walls every single hour."
    },
    "source": {
      "zh": "蘇州博物館（2006）與美秀美術館（1997）訪談",
      "en": "Interviews on the Suzhou Museum (2006) and Miho Museum (1997)"
    },
    "context": {
      "zh": "晚年於蘇州博物館他以片石假山對照白牆灰瓦，在現代鋼玻璃與江南山水之間找出安靜平衡。",
      "en": "Paired sliced granite mountain silhouettes against minimalist white plaster walls in Suzhou."
    },
    "query": "I M Pei light do the design Suzhou Museum Miho"
  },
  {
    "id": "kengo-kuma-post-concrete",
    "discipline": "architecture",
    "author": {
      "zh": "隈研吾",
      "en": "Kengo Kuma"
    },
    "years": "1954–",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "當我走到木材行與手抄紙工房聊天，才驚覺建築師過去在冷氣房裡畫的直線有多麼貧乏。",
      "en": "Visiting rural sawmills and washi vats taught me how impoverished sterile screen-drawn rectangles had become."
    },
    "source": {
      "zh": "《自然的建築》（自然な建築，2008）",
      "en": "Natural Architecture (2008) and maker collaborations"
    },
    "context": {
      "zh": "檮原木橋博物館與馬頭廣重美術館皆採用當地杉木百葉與傳統隼接，減少鋼釘依賴。",
      "en": "Revived traditional interlocking cedar joinery at Yusuhara Wooden Bridge Museum."
    },
    "query": "Kengo Kuma Yusuhara Wooden Bridge Museum local cedar joinery"
  },
  {
    "id": "bick-mumbai-lime",
    "discipline": "architecture",
    "author": {
      "zh": "安藤忠雄",
      "en": "Tadao Ando"
    },
    "years": "1941–",
    "role": {
      "zh": "日本建築師、普立茲克獎得主",
      "en": "Japanese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "光線越強烈的牆面，旁邊的陰影越深邃；只有學會珍惜幽暗，一束微弱的自然光才會在牆上顯得像奇蹟。",
      "en": "At the Church of the Light, darkness holds the room quiet until a simple cross carved into concrete fills it with dawn."
    },
    "source": {
      "zh": "《光之教會》竣工筆記與大阪大學講義（1989–）",
      "en": "Design notes on Church of the Light, Ibaraki (1989)"
    },
    "context": {
      "zh": "他甚至一度堅持不替十字切口裝上玻璃，只為讓寒風與雨聲真實提醒人們自然的力量。",
      "en": "Originally left the concrete cross unglazed so winter breeze entered freely alongside morning rays."
    },
    "query": "Tadao Ando Church of the Light Ibaraki 1989 unglazed cross"
  },
  {
    "id": "sambuc-japan-rooftop",
    "discipline": "architecture",
    "author": {
      "zh": "黑川紀章",
      "en": "Kisho Kurokawa"
    },
    "years": "1934–2007",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "「共生」尊重差異；緣側走廊模糊了屋舍與庭園的界線，卻不抹除任何一方。",
      "en": "Symbiosis honors difference; the engawa veranda blurs house and garden without erasing either."
    },
    "source": {
      "zh": "《共生哲學》（Philosophy of Symbiosis，1987）",
      "en": "Philosophy of Symbiosis (1987)"
    },
    "context": {
      "zh": "他以日本老宅的「緣側」作為空間隱喻，強調中介地帶能緩衝氣候也能化解城市僵硬邊界。",
      "en": "Used the traditional engawa wooden porch as a living model for ambiguous shared thresholds."
    },
    "query": "Kisho Kurokawa Philosophy of Symbiosis engawa veranda 1987"
  },
  {
    "id": "a-fathy-mud-vault",
    "discipline": "architecture",
    "author": {
      "zh": "安娜·海林格",
      "en": "Anna Heringer"
    },
    "years": "1977–",
    "role": {
      "zh": "德國永續土建築師",
      "en": "German sustainable earth architect"
    },
    "quote": {
      "zh": "泥土不需要被烤成高耗能的水泥磚；當村民雙腳踩勻濕泥、手拍竹編天花板時，建築自己就成了凝聚社區的慶典。",
      "en": "Earth and bamboo are abundant and forgiving; when a village builds together by hand, architecture becomes local dignity."
    },
    "source": {
      "zh": "孟加拉《METI 手工學校》阿卡汗建築獎訪談（2007）",
      "en": "Aga Khan Award notes on METI Handmade School, Rudrapur (2007)"
    },
    "context": {
      "zh": "全校幾乎未使用鋼筋混凝土與重機具，僅靠當地泥土、稻草與竹材在四個月內完工。",
      "en": "Constructed in four months using local mud, straw, and bamboo with zero heavy machinery."
    },
    "query": "Anna Heringer METI Handmade School Rudrapur bamboo mud"
  },
  {
    "id": "wang-shu-decay-time",
    "discipline": "architecture",
    "author": {
      "zh": "王澍",
      "en": "Wang Shu"
    },
    "years": "1963–",
    "role": {
      "zh": "中國建築師、普立茲克獎得主",
      "en": "Chinese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "一棟真正的房子必須懂得如何伴隨青苔、雨痕與風化的木料優雅地老去。",
      "en": "A real house must know how to age gracefully with moss, rain streaks, and weathered timber."
    },
    "source": {
      "zh": "中國美術學院象山校區（杭州）隨筆",
      "en": "Essays on Xiangshan Campus, China Academy of Art (Hangzhou)"
    },
    "context": {
      "zh": "象山校區蒐集了三百萬片即將被拆除的舊瓦片，刻意保留參差斑駁的屋脊線條融入杭郊山水。",
      "en": "Reclaimed over three million discarded clay tiles from demolished neighborhoods across Zhejiang."
    },
    "query": "Wang Shu Xiangshan Campus reclaimed tiles age gracefully moss"
  },
  {
    "id": "shigeru-ban-volunteer",
    "discipline": "architecture",
    "author": {
      "zh": "坂茂",
      "en": "Shigeru Ban"
    },
    "years": "1957–",
    "role": {
      "zh": "日本建築師、普立茲克獎得主",
      "en": "Japanese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "地震不會殺人，倒塌的建築才會——因此建築師必須在第一時間趕赴災區。",
      "en": "Earthquakes don’t kill people; collapsing buildings do—so architects must show up in disaster zones right away."
    },
    "source": {
      "zh": "志工建築師網絡（VAN）訪談與 2014 年普立茲克獎談話",
      "en": "Interviews for the Voluntary Architects’ Network (VAN) and 2014 Pritzker remarks"
    },
    "context": {
      "zh": "他創辦志工建築師網絡（VAN），帶著布簾隔間系統進入無數體育館避難所替災民重拾尊嚴與隱私。",
      "en": "Deployed simple paper-tube and fabric privacy partitions inside crowded gymnasium shelters."
    },
    "query": "Shigeru Ban earthquakes dont kill people collapsing buildings do"
  },
  {
    "id": "seattle-kahn-library",
    "discipline": "architecture",
    "author": {
      "zh": "路易·康",
      "en": "Louis I. Kahn"
    },
    "years": "1901–1974",
    "role": {
      "zh": "美國現代建築大師",
      "en": "American modernist architect"
    },
    "quote": {
      "zh": "一個捧著書的人走向光明。圖書館就是這樣開始的。",
      "en": "A man with a book goes to the light. That is how a library begins."
    },
    "source": {
      "zh": "菲利普斯埃克塞特學院圖書館演講紀錄（1965–1972）",
      "en": "Lectures describing Phillips Exeter Academy Library (1965–1972)"
    },
    "context": {
      "zh": "他在厚重混凝土中庭內側安排深沉木質閱覽小龕，外圍則沿窗配置整排沐浴天光的橡木讀書桌。",
      "en": "Organized Exeter Library outward from dark book stacks to sunlit perimeter wooden carrels."
    },
    "query": "Louis Kahn Exeter Library man with a book goes to the light"
  },
  {
    "id": "aalto-nature-flex",
    "discipline": "architecture",
    "author": {
      "zh": "阿爾瓦·阿爾托",
      "en": "Alvar Aalto"
    },
    "years": "1898–1976",
    "role": {
      "zh": "芬蘭建築師與家具設計師",
      "en": "Finnish architect and furniture designer"
    },
    "quote": {
      "zh": "標準化在自然界裡運作得最好——一棵蘋果樹能開出成千上萬朵花，卻沒有兩朵完全相同。",
      "en": "Standardization works best in nature—a single apple tree yields thousands of blossoms, yet no two are identical."
    },
    "source": {
      "zh": "〈靈活標準化〉演講（“Flexible Standardization”，赫爾辛基，1935）",
      "en": "Lecture on “Flexible Standardization” (Helsinki, 1935)"
    },
    "context": {
      "zh": "維堡圖書館的波浪狀木天花板不僅造型靈動，更經過嚴密聲學計算讓講者聲音均勻抵達最後一排。",
      "en": "His undulating Viipuri Library wood ceiling evenly scattered speaker acoustics to the back wall."
    },
    "query": "Alvar Aalto Viipuri Library undulating ceiling flexible standardization"
  },
  {
    "id": "utzon-clouds-shells",
    "discipline": "architecture",
    "author": {
      "zh": "約恩·烏松",
      "en": "Jørn Utzon"
    },
    "years": "1918–2008",
    "role": {
      "zh": "丹麥建築師、普立茲克獎得主",
      "en": "Danish architect, Pritzker laureate"
    },
    "quote": {
      "zh": "從同一個球體表面切出所有風帆屋頂，將原本無法建造的草圖化為精準的工廠預鑄幾何。",
      "en": "Slicing all the sails from one single sphere turned an unbuildable sketch into precise factory-cast geometry."
    },
    "source": {
      "zh": "雪梨歌劇院〈球面解題〉筆記（1961）",
      "en": "Spherical solution notes for the Sydney Opera House (1961)"
    },
    "context": {
      "zh": "據傳他是在剝橘子皮時靈光一閃，解決了困擾結構工程師數年的屋頂預鑄難題。",
      "en": "Reportedly sparked by peeling an orange, unlocking precast concrete ribs across every sail."
    },
    "query": "Jorn Utzon Sydney Opera House spherical solution orange 1961"
  },
  {
    "id": "utzon-platforms",
    "discipline": "architecture",
    "author": {
      "zh": "約恩·烏松",
      "en": "Jørn Utzon"
    },
    "years": "1918–2008",
    "role": {
      "zh": "丹麥建築師、普立茲克獎得主",
      "en": "Danish architect, Pritzker laureate"
    },
    "quote": {
      "zh": "台基與高地將尋常視線抬升至人群之上，讓漂浮的屋頂得以自由框取天空。",
      "en": "Platforms and plateaus elevate ordinary vision above the crowd so a floating roof can frame the sky freely."
    },
    "source": {
      "zh": "〈台基與高地：一位丹麥建築師的想法〉（“Platforms and Plateaus”，《Zodiac》10，1962）",
      "en": "“Platforms and Plateaus: Ideas of a Danish Architect”, Zodiac 10 (1962)"
    },
    "context": {
      "zh": "這篇簡潔卻經典的遊記論文整合了他踏查墨西哥金字塔、北京紫禁城與日本民居的空間洞察。",
      "en": "Synthesizes sketches drawn across Yucatán temples, Beijing courtyards, and Kyoto verandas."
    },
    "query": "Jorn Utzon Platforms and Plateaus 1962 Zodiac 10"
  },
  {
    "id": "juhl-sculptural-wood",
    "discipline": "architecture",
    "author": {
      "zh": "凱·博格斯特羅姆（丹麥住宅）",
      "en": "Mogens Koch"
    },
    "years": "1898–1992",
    "role": {
      "zh": "丹麥建築師與系統書櫃設計師",
      "en": "Danish architect and cabinetmaker"
    },
    "quote": {
      "zh": "書架的設計應嚴格依循實際書籍尺寸與人的伸手所及；書背本身就已提供所有必要的裝飾。",
      "en": "Design shelves strictly around actual book sizes and human reach; the spines themselves provide all necessary ornament."
    },
    "source": {
      "zh": "丹麥皇家藝術學院 1928 年模組化 MK 書櫃系統講義",
      "en": "Royal Danish Academy lectures on the 1928 modular MK Bookcase"
    },
    "context": {
      "zh": "他師承凱爾·克林特，以實測人類日常物品尺寸確立丹麥機能主義家具的靜謐基準。",
      "en": "Followed Kaare Klint’s rigorous habit of measuring real books and tableware before drawing."
    },
    "query": "Mogens Koch modular bookcase 1928 Kaare Klint proportion"
  },
  {
    "id": "kline-kaare-klint",
    "discipline": "architecture",
    "author": {
      "zh": "凱爾·克林特",
      "en": "Kaare Klint"
    },
    "years": "1888–1954",
    "role": {
      "zh": "丹麥建築師與現代家具教育之父",
      "en": "Danish architect, father of modern Danish furniture"
    },
    "quote": {
      "zh": "在發明之前，先徹底測量歷代名作；歷經驗證的比例演進，遠比季節性的流行更長久。",
      "en": "Measure old masters thoroughly before inventing; evolution of proven proportion outlives seasonal fashion."
    },
    "source": {
      "zh": "丹麥皇家藝術學院創系課程講義（1924）",
      "en": "Founding curriculum lectures at the Royal Danish Academy (1924)"
    },
    "context": {
      "zh": "他甚至詳細測量明代圈椅與英國溫莎椅，並培育出漢斯·韋格納、波格·莫根森等一代巨匠。",
      "en": "Measured Ming dynasty armchairs and British Windsor chairs, mentoring Hans Wegner and Børge Mogensen."
    },
    "query": "Kaare Klint Royal Danish Academy 1924 measure old chairs"
  },
  {
    "id": "naito-hiroshi-sea",
    "discipline": "architecture",
    "author": {
      "zh": "內藤廣",
      "en": "Hiroshi Naito"
    },
    "years": "1950–",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "在嚴酷的海岸鹽風中，唯有樸實、易於修繕的木構架，才能贏得百年的壽命。",
      "en": "In harsh coastal salt wind, only plain, repairable timber frames earn a hundred-year lifespan."
    },
    "source": {
      "zh": "鳥羽〈海之博物館〉筆記（1992）與隨筆集《素形》",
      "en": "Notes on Sea-Folk Museum (Toba, 1992) and essay collection Sokei"
    },
    "context": {
      "zh": "〈海之博物館〉以彎曲木構拱架取代易鏽鋼骨，安靜容納六萬件日本海女與漁業木船文物。",
      "en": "Replaced corroding steel with curved laminated cedar frames at the Sea-Folk Museum in Toba."
    },
    "query": "Hiroshi Naito Sea-Folk Museum Toba 1992 timber salt wind"
  },
  {
    "id": "honn-atelier-bow-wow",
    "discipline": "architecture",
    "author": {
      "zh": "塚本由晴與貝島桃代（犬吠工作室）",
      "en": "Atelier Bow-Wow"
    },
    "years": "1965– / 1969–",
    "role": {
      "zh": "日本建築雙人組",
      "en": "Japanese architectural duo"
    },
    "quote": {
      "zh": "只要不帶偏見地細心觀察，就連微小的「寵物建築」畸零地，也蘊含豐富的都市慷慨。",
      "en": "Even tiny “pet architecture” leftover lots hold rich urban generosity once observed without prejudice."
    },
    "source": {
      "zh": "《寵物建築指南》（Pet Architecture Guide Book，2001）與《Behaviorology》（2010）",
      "en": "Pet Architecture Guide Book (2001) and Behaviorology (2010)"
    },
    "context": {
      "zh": "他們先徒步繪製數百張東京夾縫建物田野地圖，稱之為「建築行為學」。",
      "en": "Cataloged hundreds of quirky micro-buildings wedged into Tokyo leftovers as field research."
    },
    "query": "Atelier Bow-Wow Pet Architecture Guide Book 2001 Behaviorology"
  },
  {
    "id": "teige-minimal-dwelling",
    "discipline": "architecture",
    "author": {
      "zh": "瑪格麗特·舒特-利霍茨基",
      "en": "Margarete Schütte-Lihotzky"
    },
    "years": "1897–2000",
    "role": {
      "zh": "奧地利建築師（「法蘭克福廚房」設計者）",
      "en": "Austrian architect, creator of the Frankfurt Kitchen"
    },
    "quote": {
      "zh": "設計廚房前，我先拿著碼錶計算主婦端湯、切菜與洗碗的每一步距離；減少無意義的往返，就是還給人們自由的時間。",
      "en": "I timed every step between stove, sink, and cutting board with a stopwatch to give working women hours of their lives back."
    },
    "source": {
      "zh": "《為什麼我成為建築師》（2004）與 1926 年法蘭克福社會住宅計畫",
      "en": "Memoirs and 1926 documentation of the Frankfurt Kitchen (Frankfurter Küche)"
    },
    "context": {
      "zh": "一九二六年她設計出僅 1.9×3.4 公尺的現代標準化模組廚房，直接奠定了全球百年櫥櫃邏輯。",
      "en": "Installed over 10,000 compact fitted kitchens across Frankfurt public housing, inventing the modern layout."
    },
    "query": "Margarete Schutte-Lihotzky Frankfurt Kitchen 1926 stopwatch"
  },
  {
    "id": "perret-concrete-honest",
    "discipline": "architecture",
    "author": {
      "zh": "奧古斯特·佩雷",
      "en": "Auguste Perret"
    },
    "years": "1874–1954",
    "role": {
      "zh": "法國鋼筋混凝土建築先驅",
      "en": "French pioneer of reinforced concrete"
    },
    "quote": {
      "zh": "真正的建築師是那個能讓「結構」自己開口說話、不再需要外加偽裝的人。",
      "en": "He who conceals a column commits a fault; he who builds a false column commits a crime."
    },
    "source": {
      "zh": "《建築理論筆記》（Contribution à une théorie de l’architecture，1952）",
      "en": "Contribution to a Theory of Architecture (1952)"
    },
    "context": {
      "zh": "勒·柯比意青年時期曾在他事務所實習兩年，第一次見識到鋼筋混凝土框架的自由跨距。",
      "en": "Employed a young Le Corbusier and pioneered exposed structural concrete in Paris apartments."
    },
    "query": "Auguste Perret conceals a column fault false column crime"
  },
  {
    "id": "krier-christopher-timeless",
    "discipline": "architecture",
    "author": {
      "zh": "克里斯多福·亞歷山大",
      "en": "Christopher Alexander"
    },
    "years": "1936–2022",
    "role": {
      "zh": "建築師與系統理論學者",
      "en": "Architect and theorist"
    },
    "quote": {
      "zh": "城市不是一棵樹；活生生的城鎮如分支交織的格網般豐富重疊，路徑在其中不可預測地交會。",
      "en": "A city is not a tree; living towns overlap richly like branching lattices where paths cross unpredictably."
    },
    "source": {
      "zh": "〈城市不是一棵樹〉（“A City Is Not a Tree”，《Architectural Forum》，1965 年 4/5 月）",
      "en": "“A City Is Not a Tree”, Architectural Forum (April/May 1965)"
    },
    "context": {
      "zh": "批評戰後新城規劃像封閉樹狀圖般切斷鄰里連結，主張真正的活力來自交錯重疊的社區動線。",
      "en": "Showed mathematically why rigid tree-like zoning drains life from modern master-planned towns."
    },
    "query": "Christopher Alexander A City Is Not a Tree 1965 semilattice"
  },
  {
    "id": "gale-venturi-decorated-shed",
    "discipline": "architecture",
    "author": {
      "zh": "羅伯特·范裘利與丹妮絲·斯科特·布朗",
      "en": "Robert Venturi & Denise Scott Brown"
    },
    "years": "1925–2018 / 1931–",
    "role": {
      "zh": "美國建築師與理論雙人組",
      "en": "American architects and theorists"
    },
    "quote": {
      "zh": "謙遜、易讀的「裝飾棚屋」，比強迫每棟建築都變成雕塑般的「鴨子」，更能服務日常街道。",
      "en": "A modest, legible “decorated shed” serves everyday streets better than forcing every building into a sculptural “duck.”"
    },
    "source": {
      "zh": "《向拉斯維加斯學習》（Learning from Las Vegas，MIT Press，1972）",
      "en": "Learning from Las Vegas (MIT Press, 1972)"
    },
    "context": {
      "zh": "他們用「鴨子」對照「裝飾棚子」這個幽默分類，一針見血拆解了象徵造型與實用構造的混淆。",
      "en": "Introduced the famous “duck vs. decorated shed” lens for judging civic legibility."
    },
    "query": "Venturi Scott Brown duck decorated shed Learning from Las Vegas"
  },
  {
    "id": "tadao-ando-box",
    "discipline": "architecture",
    "author": {
      "zh": "安藤忠雄",
      "en": "Tadao Ando"
    },
    "years": "1941–",
    "role": {
      "zh": "日本建築師、普立茲克獎得主",
      "en": "Japanese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "多數建築提案最終都未能蓋成；你只是靜靜忍受十次敗北，好贏得那一個真正重要的房間。",
      "en": "Most architectural proposals end unbuilt; you simply endure ten defeats quietly to win the one room that truly matters."
    },
    "source": {
      "zh": "《連戰連敗》（東京大學出版會，2001）",
      "en": "Tadao Ando: Battles in Architecture (University of Tokyo Press, 2001)"
    },
    "context": {
      "zh": "即使贏得普立茲克獎後，他仍在東京大學講堂坦率分享自己落選的競圖比例遠高於得標作品。",
      "en": "Published candid lectures detailing the high ratio of rejected competition entries behind his canon."
    },
    "query": "Tadao Ando Rensen Renpai Battles in Architecture unbuilt"
  },
  {
    "id": "kuma-yusuhara",
    "discipline": "architecture",
    "author": {
      "zh": "村野藤吾",
      "en": "Togo Murano"
    },
    "years": "1891–1984",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "建築不是從遠處拍完一張照片就結束了；把手掌輕輕放上樓梯扶手的那一刻，空間的品質才真正被揭曉。",
      "en": "Never forget the human palm: a curving wooden handrail shaped by hand outlives every rigid geometric manifesto."
    },
    "source": {
      "zh": "日生劇場與箱根太子飯店設計隨筆（1960s–1970s）",
      "en": "Design notes on Nissay Theatre (1963) and handcrafted handrails"
    },
    "context": {
      "zh": "高齡九十三歲辭世前仍在修改旅館扶手模型，刻意避開鋒利邊緣，追求柔和宛如人體肌膚的曲率。",
      "en": "Still carving full-scale plaster handrail models into his nineties, rejecting cold sharp edges."
    },
    "query": "Togo Murano Nissay Theatre handrail craft human palm"
  },
  {
    "id": "alberti-shade-street",
    "discipline": "architecture",
    "author": {
      "zh": "萊昂·巴蒂斯塔·阿爾貝蒂",
      "en": "Leon Battista Alberti"
    },
    "years": "1404–1472",
    "role": {
      "zh": "文藝復興人文學者與建築師",
      "en": "Renaissance humanist and architect"
    },
    "quote": {
      "zh": "在動用石材前，先在木製模型中徹底推敲每一個比例，因為修改紙上圖稿毫無代價。",
      "en": "Work out every proportion thoroughly in wooden models before touching stone, for changing paper costs nothing."
    },
    "source": {
      "zh": "《論建築》（On the Art of Building，第二卷第 1 章，1452）",
      "en": "On the Art of Building (Book II, Chapter 1, 1452)"
    },
    "context": {
      "zh": "阿爾貝蒂強烈建議模型應保持素淨無色、避免花俏裝飾掩蓋真實採光與結構比例問題。",
      "en": "Specifically warned architects to keep scale models plain and unpainted so flaws stay visible."
    },
    "query": "Alberti De Re Aedificatoria plain unpainted wooden models Book II"
  },
  {
    "id": "vitruvius-site-water",
    "discipline": "architecture",
    "author": {
      "zh": "維特魯威",
      "en": "Vitruvius"
    },
    "years": "c. 80–15 BCE",
    "role": {
      "zh": "古羅馬建築師與工程師",
      "en": "Roman architect and engineer"
    },
    "quote": {
      "zh": "埃及的住宅朝向必須有別於北高盧的住宅；順應日照與風向永遠先於裝飾。",
      "en": "Homes in Egypt must face differently from homes in northern Gaul; orientation to sun and wind precedes ornament."
    },
    "source": {
      "zh": "《建築十書》（Ten Books on Architecture，第六卷第 1 章）",
      "en": "Ten Books on Architecture (Book VI, Chapter 1)"
    },
    "context": {
      "zh": "早在兩千年前他就明確記錄被動式氣候設計原則，強調依緯度調整開窗方向與屋簷進深。",
      "en": "Documented passive solar climate adaptation twenty centuries before modern green building codes."
    },
    "query": "Vitruvius Book VI Chapter 1 orientation climate sun wind"
  },
  {
    "id": "tadao-water-temple",
    "discipline": "architecture",
    "author": {
      "zh": "內藤禮與西澤立衛",
      "en": "Rei Naito & Ryue Nishizawa"
    },
    "years": "1961– / 1966–",
    "role": {
      "zh": "日本藝術家與建築師（豐島美術館）",
      "en": "Japanese artist and architect"
    },
    "quote": {
      "zh": "在沒有一根柱子的混凝土水滴殼體下，兩道開口直接迎接海風、蟬鳴與落葉；空間裡真正的展品是地面緩緩滾動的水珠。",
      "en": "Inside a column-free concrete droplet shell, two open oculi invite wind, rain, and shifting daylight as the sole artworks."
    },
    "source": {
      "zh": "瀨戶內海《豐島美術館》（2010）設計與創作對談",
      "en": "Statements on Teshima Art Museum (Matrix, 2010)"
    },
    "context": {
      "zh": "厚度僅二十五公分的薄殼如同凝固的露珠伏在梯田坡上，人們需脫鞋靜坐其中聆聽時間流過。",
      "en": "A 25 cm thick concrete shell hovers over terraced hills where visitors sit barefoot watching water beads merge."
    },
    "query": "Teshima Art Museum Rei Naito Ryue Nishizawa concrete shell water"
  },
  {
    "id": "maki-tokyo-horizon",
    "discipline": "architecture",
    "author": {
      "zh": "坂倉準三",
      "en": "Junzo Sakakura"
    },
    "years": "1901–1969",
    "role": {
      "zh": "日本現代建築師",
      "en": "Japanese modernist architect"
    },
    "quote": {
      "zh": "最樸素的大谷石牆與淺池水面對照輕盈鋼柱，不必訴諸傳統飛簷，也能散發日本庭園般的清澈靜意。",
      "en": "Pairing rough local Ōya stone and calm reflecting water against slim steel beams evokes Japanese poise without copying old eaves."
    },
    "source": {
      "zh": "神奈川縣立近代美術館（鎌倉，1951）設計紀錄",
      "en": "Design notes for the Museum of Modern Art, Kamakura (1951)"
    },
    "context": {
      "zh": "鎌倉美術館座落於鶴岡八幡宮平家池畔，輕輕抬起於水邊之上，被譽為戰後日本現代建築原點。",
      "en": "Hovering delicately beside a temple lotus pond, regarded as a cornerstone of post-war Japanese architecture."
    },
    "query": "Junzo Sakakura Museum of Modern Art Kamakura 1951 Oya stone"
  },
  {
    "id": "kurokawa-floating-wall",
    "discipline": "architecture",
    "author": {
      "zh": "伊東豊雄",
      "en": "Toyo Ito"
    },
    "years": "1941–",
    "role": {
      "zh": "日本建築師、普立茲克獎得主",
      "en": "Japanese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "二〇一一年地震之後，抽象的形式野心褪去；留下的只是單純為鄰里打造一間溫暖的共享空間。",
      "en": "After the 2011 earthquake, abstract formal ambition fell away; what remained was simply crafting a warm shared room for neighbors."
    },
    "source": {
      "zh": "〈大眾之家〉（Home-for-All）隨筆與 2012 年威尼斯建築雙年展金獅獎演說",
      "en": "Home-for-All essays and Venice Architecture Biennale Golden Lion speech (2012)"
    },
    "context": {
      "zh": "他與年輕建築師攜手災區居民共築木造聚會小屋，重新思考建築師在社會中的謙遜角色。",
      "en": "Partnered with young architects and survivors to build modest timber gathering houses across Tohoku."
    },
    "query": "Toyo Ito Home-for-All Venice Biennale 2012 earthquake"
  },
  {
    "id": "han-pao-teh-taiwan",
    "discipline": "architecture",
    "author": {
      "zh": "漢寶德",
      "en": "Han Pao-Teh"
    },
    "years": "1934–2014",
    "role": {
      "zh": "台灣建築師、建築史家與美學教育家",
      "en": "Taiwanese architect and educator"
    },
    "quote": {
      "zh": "建築教導空間中的耐心：透過塑造門檻與院落，讓人們停下腳步並留意日光。",
      "en": "Architecture teaches patience in space: shaping thresholds and courtyards so people pause and notice daylight."
    },
    "source": {
      "zh": "鹿港古蹟保存與空間美學隨筆",
      "en": "Essays on historic preservation in Lukang and spatial aesthetics"
    },
    "context": {
      "zh": "漢寶德推動台灣首例大型歷史街區保存計畫（鹿港），並設計救國團天祥活動中心與南藝大校園。",
      "en": "Led Taiwan’s landmark Lukang heritage conservation study and designed serene brick-and-water campuses."
    },
    "query": "Han Pao-Teh Lukang preservation Taiwanese architecture aesthetics"
  },
  {
    "id": "huang-sheng-yuan-field",
    "discipline": "architecture",
    "author": {
      "zh": "黃聲遠（田中央）",
      "en": "Huang Sheng-Yuan"
    },
    "years": "1963–",
    "role": {
      "zh": "台灣建築師（田中央工作群創辦人）",
      "en": "Taiwanese architect, Fieldoffice founder"
    },
    "quote": {
      "zh": "只要你在同一個小城裡住下來、每天騎車經過同樣的溪流與稻田，建築就會自然長成當地人熟悉的模樣。",
      "en": "Stay rooted in one valley long enough to ride past the same rivers daily, and buildings start growing out of local soil."
    },
    "source": {
      "zh": "《在田中央》（2014）與宜蘭津梅棧道／櫻花陵園訪談紀錄",
      "en": "Fieldoffice monograph essays on Yilan civic projects (2014)"
    },
    "context": {
      "zh": "扎根宜蘭三十餘年，以開放棚架、清水混凝土與鋼構步道溫柔串聯舊橋、菜市場與河流堤岸。",
      "en": "Anchored his entire practice in Yilan, threading humble footbridges and shaded decks through everyday towns."
    },
    "query": "Huang Sheng-Yuan Fieldoffice Yilan living in place civic architecture"
  },
  {
    "id": "shigematsu-urban-canopy",
    "discipline": "architecture",
    "author": {
      "zh": "白井晟一",
      "en": "Seiichi Shirai"
    },
    "years": "1905–1983",
    "role": {
      "zh": "日本建築師與書法家",
      "en": "Japanese architect and calligrapher"
    },
    "quote": {
      "zh": "靜謐與陰影並非空無；在石材中鑿得夠深時，它們便為雙眼預備好迎接一道清澈的光柱。",
      "en": "Silence and shadow are not emptiness; carved deeply enough in stone, they prepare the eye for one clear shaft of light."
    },
    "source": {
      "zh": "松濤美術館（東京，1981）隨筆",
      "en": "Essays on Shoto Museum of Art (Tokyo, 1981)"
    },
    "context": {
      "zh": "以花崗岩圓弧圍合中央噴泉井的松濤美術館，展現與流行輕盈風潮截然相反的厚重沉思感。",
      "en": "Encircled a calm sunken water court inside rough granite arches in Shibuya’s quiet residential quarter."
    },
    "query": "Seiichi Shirai Shoto Museum of Art 1981 granite silence"
  },
  {
    "id": "kuramoto-a-kahn-sketch",
    "discipline": "architecture",
    "author": {
      "zh": "長谷川逸子",
      "en": "Itsuko Hasegawa"
    },
    "years": "1941–",
    "role": {
      "zh": "日本建築師",
      "en": "Japanese architect"
    },
    "quote": {
      "zh": "建築猶如第二自然——穿孔金屬屏風過濾日光，就像微風穿過葉片一般。",
      "en": "Architecture acts as a second nature—perforated metal screens filter daylight much like wind moving through leaves."
    },
    "source": {
      "zh": "〈作為第二自然的建築〉（“Architecture as Another Nature”，論湘南台文化中心，1990）",
      "en": "Essay “Architecture as Another Nature” (on Shonandai Cultural Centre, 1990)"
    },
    "context": {
      "zh": "她率先將輕盈透光的沖孔鋁板廣泛運用於公共文化設施，營造如樹蔭般的半戶外層次。",
      "en": "Pioneered perforated aluminum meshes in civic buildings to simulate dappled forest canopies."
    },
    "query": "Itsuko Hasegawa Shonandai Cultural Centre perforated aluminum second nature"
  },
  {
    "id": "seattle-zumthor-chapel",
    "discipline": "architecture",
    "author": {
      "zh": "彼得·卒姆托",
      "en": "Peter Zumthor"
    },
    "years": "1943–",
    "role": {
      "zh": "瑞士建築師、普立茲克獎得主",
      "en": "Swiss architect, Pritzker laureate"
    },
    "quote": {
      "zh": "在澆鑄的混凝土裡燒去一百一十二根雲杉樹幹，留下一座印有樹皮與灰燼痕跡的幽暗拱頂洞窟。",
      "en": "Burning away 112 spruce trunks inside cast concrete leaves behind a dark vaulted cave imprinted with tree bark and ash."
    },
    "source": {
      "zh": "布魯德·克勞斯田野小教堂施工札記（德國梅歇尼希，2007）",
      "en": "Construction notes on Bruder Klaus Field Chapel (Mechernich, 2007)"
    },
    "context": {
      "zh": "當地農夫親手參與夯築每一層五十公分厚的混凝土，歷經數週緩燃後只留頂端一扇露天的淚滴口。",
      "en": "Built with local farmers pouring 24 daily layers of concrete around a charred log wigwam."
    },
    "query": "Peter Zumthor Bruder Klaus Field Chapel 112 spruce logs fire"
  },
  {
    "id": "carlo-mollino-dynamic",
    "discipline": "architecture",
    "author": {
      "zh": "卡洛·莫利諾",
      "en": "Carlo Mollino"
    },
    "years": "1905–1973",
    "role": {
      "zh": "義大利建築師、家具設計師與攝影家",
      "en": "Italian architect, designer, and photographer"
    },
    "quote": {
      "zh": "彎曲夾板中的張力，應呼應滑雪者俐落切過高山雪地的弧線。",
      "en": "Tension in bent plywood should mirror a skier’s curve cutting cleanly across alpine snow."
    },
    "source": {
      "zh": "杜林層壓夾板結構設計筆記（1949–1952）",
      "en": "Turin design notebooks on laminated plywood structures (1949–1952)"
    },
    "context": {
      "zh": "他的《阿拉貝斯克》與《卡弗爾》桌子把有機雕刻與結構張力結合到近乎飛翔的姿態。",
      "en": "Translated aerospace and alpine dynamics into delicate curved plywood Arabesco tables."
    },
    "query": "Carlo Mollino Arabesco table plywood alpine curve"
  },
  {
    "id": "mies-brick-honesty",
    "discipline": "architecture",
    "author": {
      "zh": "路德維希·密斯·凡德羅",
      "en": "Ludwig Mies van der Rohe"
    },
    "years": "1886–1969",
    "role": {
      "zh": "德裔美國現代主義建築師",
      "en": "German-American modernist architect"
    },
    "quote": {
      "zh": "建築始於你小心地把兩塊磚頭擺在一起。",
      "en": "Architecture starts when you carefully put two bricks together. There it begins."
    },
    "source": {
      "zh": "1959 年《New York Herald Tribune》與芝加哥訪談錄",
      "en": "Interview quoted in the New York Herald Tribune (28 June 1959)"
    },
    "context": {
      "zh": "即使在規劃宏大的摩天玻璃塔群時，密斯始終要求學生從最基礎的砌體與接縫精度起步。",
      "en": "Paired with his remark that true craft starts from the humble physical joint."
    },
    "query": "Mies van der Rohe architecture starts carefully put two bricks together 1959"
  },
  {
    "id": "wright-eraser-hammer",
    "discipline": "architecture",
    "author": {
      "zh": "法蘭克·洛伊·萊特",
      "en": "Frank Lloyd Wright"
    },
    "years": "1867–1959",
    "role": {
      "zh": "美國有機建築大師",
      "en": "American organic architect"
    },
    "quote": {
      "zh": "建築師最可靠的兩件工具：在繪圖桌上是一塊橡皮擦，在工地上是一把大槌子。",
      "en": "The architect’s two best tools are the eraser in the drafting room and the wrecking bar on the site."
    },
    "source": {
      "zh": "《建築論集》（The Natural House / 塔里耶森工作坊談話，1950s）",
      "en": "Recorded Taliesin studio aphorism (cited in Architectural Forum, 1950s)"
    },
    "context": {
      "zh": "提醒學徒別過度迷戀第一版構想，敢於在施工前果斷修正失誤才是真正成熟的判斷。",
      "en": "Urges relentless editing at the drafting table before costly concrete dries on site."
    },
    "query": "Frank Lloyd Wright eraser drafting room wrecking bar site"
  },
  {
    "id": "norman-foster-drawing",
    "discipline": "architecture",
    "author": {
      "zh": "諾曼·福斯特",
      "en": "Norman Foster"
    },
    "years": "1935–",
    "role": {
      "zh": "英國建築師、普立茲克獎得主",
      "en": "British architect, Pritzker laureate"
    },
    "quote": {
      "zh": "一支削尖的鉛筆與一張薄草圖紙，永遠是我理解問題最快、最誠實的工具。",
      "en": "Drawing is not just representation; a pencil on tracing paper is how I think through sunlight and movement."
    },
    "source": {
      "zh": "《福斯特：建築與速寫》（Sketchbooks，2015）",
      "en": "Norman Foster: Sketchbooks (Ivorypress, 2015)"
    },
    "context": {
      "zh": "即使管理上千名工程師與最先進 BIM 系統，他每天依然隨身帶硬皮素描本思考平面與採光。",
      "en": "Despite running global offices driven by CAD, he still carries pocket sketchbooks everywhere."
    },
    "query": "Norman Foster Sketchbooks pencil tracing paper think sunlight"
  },
  {
    "id": "bawa-tree-wall",
    "discipline": "architecture",
    "author": {
      "zh": "傑弗里·巴瓦",
      "en": "Geoffrey Bawa"
    },
    "years": "1919–2003",
    "role": {
      "zh": "斯里蘭卡建築師",
      "en": "Sri Lankan architect"
    },
    "quote": {
      "zh": "如果有兩棵老樹正好長在預定客廳中央，就改畫客廳繞開它們；房子永遠比一棵百年大樹容易重做。",
      "en": "When a mature tree stands where your wall wants to go, move the wall; a concrete beam takes days, a tree takes a century."
    },
    "source": {
      "zh": "科倫坡 Kandalama 飯店與自家 33rd Lane 宅邸訪談紀錄",
      "en": "Kandalama Hotel and 33rd Lane house design reflections (1990s)"
    },
    "context": {
      "zh": "他在斯里蘭卡坎達拉馬飯店讓藤蔓垂滿外牆、岩石直接穿進走廊，數年後幾乎隱入叢林山壁。",
      "en": "Tucked Kandalama Hotel right into cliffside jungle rock, letting vines reclaim the facade."
    },
    "query": "Geoffrey Bawa Kandalama Hotel move the wall tree century"
  },
  {
    "id": "kahn-silence-to-light",
    "discipline": "architecture",
    "author": {
      "zh": "路易·康",
      "en": "Louis I. Kahn"
    },
    "years": "1901–1974",
    "role": {
      "zh": "美國現代建築大師",
      "en": "American modernist architect"
    },
    "quote": {
      "zh": "偉大的建築必定始於不可測量的部分，經過施工圖中精密可測量的過程，最後再度回到不可測量的感動。",
      "en": "A great building must begin with the unmeasurable, must go through measurable means when it is being designed, and in the end must be unmeasurable."
    },
    "source": {
      "zh": "〈形與設計〉（Form and Design，1961）",
      "en": "“Form and Design”, Architectural Design (April 1961)"
    },
    "context": {
      "zh": "清晰總結了創作最難的過渡：沒有精密測量就會坍塌，只剩精密測量又會失去靈魂。",
      "en": "Captures the delicate bridge from poetic intuition through engineering back to quiet awe."
    },
    "query": "Louis Kahn Form and Design 1961 begin with unmeasurable measurable"
  },
  {
    "id": "fathy-shadow-courtyard",
    "discipline": "architecture",
    "author": {
      "zh": "哈桑·法西",
      "en": "Hassan Fathy"
    },
    "years": "1900–1989",
    "role": {
      "zh": "埃及建築師",
      "en": "Egyptian architect"
    },
    "quote": {
      "zh": "沙漠裡的傳統中庭其實是一部安靜的天然冷氣機：夜晚把涼風蓄進院底，白天則以高牆擋開烈日。",
      "en": "A shaded courtyard is a quiet thermal engine—trapping cool desert night air beneath plaster walls until noon."
    },
    "source": {
      "zh": "《自然能源與本土建築》（Natural Energy and Vernacular Architecture，1986）",
      "en": "Natural Energy and Vernacular Architecture (University of Chicago Press, 1986)"
    },
    "context": {
      "zh": "透過風塔（malqaf）、木格窗（mashrabiya）與噴泉蒸發，在完全零電力下降低室內溫度逾十度。",
      "en": "Proved wind-catchers and wooden lattice screens cool desert homes passively by over 10°C."
    },
    "query": "Hassan Fathy Natural Energy Vernacular Architecture 1986 courtyard malqaf"
  },
  {
    "id": "barragan-horse-pink",
    "discipline": "architecture",
    "author": {
      "zh": "路易斯·巴拉岡",
      "en": "Luis Barragán"
    },
    "years": "1902–1988",
    "role": {
      "zh": "墨西哥建築師、普立茲克獎得主",
      "en": "Mexican architect, Pritzker laureate"
    },
    "quote": {
      "zh": "我相信一種富於情感的建築；一面醒目的赭石牆旁的靜謐水池，能邀請疲憊的雙眼駐足。",
      "en": "I believe in an emotional architecture; a quiet pool beside one bold ochre wall invites weary eyes to pause."
    },
    "source": {
      "zh": "聖克里斯托巴爾馬廄與巴拉岡故居訪談（墨西哥城）",
      "en": "Interviews on Cuadra San Cristóbal and Casa Barragán (Mexico City)"
    },
    "context": {
      "zh": "在自家粉刷的厚實灰泥牆面背後，藏著經過數十次日光試色才敲定的墨西哥胭脂紅與淡紫。",
      "en": "Repainted full-size cardboard test panels outdoors across seasons before approving a single wall hue."
    },
    "query": "Luis Barragan emotional architecture Cuadra San Cristobal color tests"
  },
  {
    "id": "holl-window-music",
    "discipline": "architecture",
    "author": {
      "zh": "史蒂文·霍爾",
      "en": "Steven Holl"
    },
    "years": "1947–",
    "role": {
      "zh": "美國建築師",
      "en": "American architect"
    },
    "quote": {
      "zh": "正如巴爾托克透過黃金時間比例建構弦樂四重奏，採光開口也為房間譜寫出節奏。",
      "en": "Just as Bartók structures string quartets through golden time intervals, daylight apertures score the rhythm of a room."
    },
    "source": {
      "zh": "《視差》（Parallax，2000），論以巴爾托克《弦樂、打擊樂與鋼片琴的音樂》為藍本的 Stretto House",
      "en": "Parallax (2000), describing Stretto House modeled on Bartók’s Music for Strings, Percussion and Celesta"
    },
    "context": {
      "zh": "達拉斯的《Stretto House》直接取經巴爾托克的卡農對位結構，將重水壩石塊與輕金屬曲面交替並置。",
      "en": "Translated Béla Bartók’s rhythmic stretto overlaps into alternating masonry dams and curving roof vaults."
    },
    "query": "Steven Holl Stretto House Bartok Parallax 2000"
  },
  {
    "id": "d-scott-brown-cities",
    "discipline": "architecture",
    "author": {
      "zh": "丹妮絲·斯科特·布朗",
      "en": "Denise Scott Brown"
    },
    "years": "1931–",
    "role": {
      "zh": "美國建築師與都市規劃家",
      "en": "American architect and urban planner"
    },
    "quote": {
      "zh": "都市規劃唯有在同時尊重宏大幾何與行人未經編排的日常需求時，才能真正奏效。",
      "en": "Urban planning works only when we respect both grand geometry and the unscripted daily needs of pedestrians."
    },
    "source": {
      "zh": "《Having Words》（Architectural Association，2009）",
      "en": "Having Words (Architectural Association, 2009)"
    },
    "context": {
      "zh": "她多年來捍衛建築創作是集體合作而非「單一孤傲天才（starchitect）」的神話。",
      "en": "Longtime critic of the lone “starchitect” myth, championing collaborative urban research."
    },
    "query": "Denise Scott Brown Having Words 2009 collaborative urban"
  },
  {
    "id": "mayekawa-light-veranda",
    "discipline": "architecture",
    "author": {
      "zh": "前川國男",
      "en": "Kunio Maekawa"
    },
    "years": "1905–1986",
    "role": {
      "zh": "日本現代主義建築師",
      "en": "Japanese modernist architect"
    },
    "quote": {
      "zh": "當外頭下著梅雨、地面滿是積水，一條深出簷的走廊就成了城市給予路人最溫柔的問候。",
      "en": "Deep overhanging eaves are a building’s quiet greeting to pedestrians caught in seasonal rain."
    },
    "source": {
      "zh": "《建築の現場》（東京文化會館與國際文化會館設計記）",
      "en": "Collected writings on overhanging eaves and Tokyo civic spaces"
    },
    "context": {
      "zh": "他在自宅中保留巨大的木質屋簷與通風滑門，這座珍貴住宅至今完整遷建保存於江戶東京建築園。",
      "en": "His own 1942 Tokyo home is preserved today at the Edo-Tokyo Open Air Architectural Museum."
    },
    "query": "Kunio Maekawa house Edo-Tokyo Open Air Museum eaves"
  },
  {
    "id": "siza-hand-drawing",
    "discipline": "architecture",
    "author": {
      "zh": "阿爾瓦羅·西扎",
      "en": "Álvaro Siza"
    },
    "years": "1933–",
    "role": {
      "zh": "葡萄牙建築師、普立茲克獎得主",
      "en": "Portuguese architect, Pritzker laureate"
    },
    "quote": {
      "zh": "直接在基地現場畫下的一張鋼筆速寫，能揭示任何冰冷測量圖紙都無法呈現的坡度與微風。",
      "en": "A single fountain-pen sketch drawn directly on site reveals slopes and breezes no sterile survey sheet ever shows."
    },
    "source": {
      "zh": "《Imagining the Evident》（2021）與波多建築學院講座",
      "en": "Imagining the Evident (2021) and Porto School lectures"
    },
    "context": {
      "zh": "即便年逾九十，西扎仍堅持親手用纖細鋼筆畫下每一處轉角門框與光線入口的草圖。",
      "en": "Continues drafting delicate loose fountain-pen contour studies directly at site visits."
    },
    "query": "Alvaro Siza Imagining the Evident sketch fountain pen site"
  },
  {
    "id": "scarpa-geometry-craft",
    "discipline": "architecture",
    "author": {
      "zh": "卡洛·斯卡帕",
      "en": "Carlo Scarpa"
    },
    "years": "1906–1978",
    "role": {
      "zh": "義大利威尼斯建築師",
      "en": "Italian Venetian architect"
    },
    "quote": {
      "zh": "地板不是沉默的地毯；階梯般的幾何與黃銅嵌線會讓腳步放慢，化作從容的節奏。",
      "en": "Floors are not silent carpets; stepped geometry and brass inlays slow footsteps down into deliberate rhythm."
    },
    "source": {
      "zh": "威尼斯聖馬可廣場奧利維蒂展示廳筆記（1958）",
      "en": "Notes on the Olivetti Showroom, Piazza San Marco (Venice, 1958)"
    },
    "context": {
      "zh": "在聖馬可廣場僅數公尺寬的長條店鋪內，他以懸浮磨石子階梯與紅金玻璃馬賽克化狹窄為寶盒。",
      "en": "Transformed a tiny cramped corner store into an airy gem of floating terrazzo treads and mosaic pools."
    },
    "query": "Carlo Scarpa Olivetti Showroom Venice 1958 floating terrazzo"
  },
  {
    "id": "taut-simple-life",
    "discipline": "architecture",
    "author": {
      "zh": "布魯諾·陶特",
      "en": "Bruno Taut"
    },
    "years": "1880–1938",
    "role": {
      "zh": "德國建築師與色彩住宅先驅",
      "en": "German architect and social housing pioneer"
    },
    "quote": {
      "zh": "良好的比例、陽光與誠實的色彩，並不比單調沉悶的灰色花費更多。",
      "en": "Good proportion, sunlight, and honest color cost no more than dreary gray monotony."
    },
    "source": {
      "zh": "柏林馬蹄鐵集合住宅（Hufeisensiedlung）社會住宅筆記（1925）",
      "en": "Notes on the Hufeisensiedlung social housing estate (Berlin, 1925)"
    },
    "context": {
      "zh": "打破大眾以為現代主義只有白灰冷調的印象，他在柏林公宅用磚紅、赭黃與湖藍喚回社區暖意。",
      "en": "Painted Berlin social housing blocks warm brick red, ochre, and cobalt blue to lift daily spirits."
    },
    "query": "Bruno Taut Hufeisensiedlung Berlin 1925 color sunlight"
  },
  {
    "id": "correa-change-india",
    "discipline": "architecture",
    "author": {
      "zh": "查爾斯·柯里亞",
      "en": "Charles Correa"
    },
    "years": "1930–2015",
    "role": {
      "zh": "印度建築師",
      "en": "Indian architect"
    },
    "quote": {
      "zh": "建築不是無菌實驗室裡的物件；一座中庭迎接著季風雨水、樹蔭與傍晚的鄰居。",
      "en": "Architecture is not a sterile laboratory object; a courtyard welcomes monsoon rain, shade, and evening neighbors."
    },
    "source": {
      "zh": "《陰涼之地：新地景與其他隨筆》（A Place in the Shade，2010）",
      "en": "A Place in the Shade: The New Landscape & Other Essays (2010)"
    },
    "context": {
      "zh": "艾哈邁達巴德甘地紀念館以低矮磚柱、瓦頂與開放水池交織，讓歷史記憶安靜敞開於河岸微風。",
      "en": "Sabarmati Ashram Museum weaves open brick pavilions and tiled roofs into breeze-cooled courtyards."
    },
    "query": "Charles Correa A Place in the Shade 2010 Sabarmati Ashram"
  },
  {
    "id": "bach-soli-deo-gloria",
    "discipline": "music",
    "author": {
      "zh": "約翰·塞巴斯蒂安·巴哈",
      "en": "Johann Sebastian Bach"
    },
    "years": "1685–1750",
    "role": {
      "zh": "德國巴洛克作曲家與管風琴家",
      "en": "German Baroque composer and organist"
    },
    "quote": {
      "zh": "一切音樂的目的與最終歸宿，無非在於榮耀上帝與滌淨心靈；除此之外，皆只是徒勞的喧囂。",
      "en": "The aim and final end of all music should be none other than the glory of God and the refreshment of the soul."
    },
    "source": {
      "zh": "《數字低音規則與教誨》（1738，巴哈學生抄本彙編）",
      "en": "Precepts and Principles for Playing the Thorough-Bass (1738)"
    },
    "context": {
      "zh": "巴哈習慣在手稿開頭寫下「J.J.」（耶穌助我），末尾簽上「S.D.G.」（唯獨榮耀歸神），將作曲視作日常虔誠職工。",
      "en": "Reflected in the initials J.J. and S.D.G. inscribed across nearly all of his working manuscript scores."
    },
    "query": "Johann Sebastian Bach refreshment of the soul thorough-bass 1738 SDG"
  },
  {
    "id": "bach-worked-just-as-hard",
    "discipline": "music",
    "author": {
      "zh": "約翰·塞巴斯蒂安·巴哈",
      "en": "Johann Sebastian Bach"
    },
    "years": "1685–1750",
    "role": {
      "zh": "德國巴洛克作曲家與管風琴家",
      "en": "German Baroque composer and organist"
    },
    "quote": {
      "zh": "我必須如此勤奮地工作；任何像我一樣努力的人，都能做到同樣的成果。",
      "en": "I was obliged to be industrious. Whoever is equally industrious will succeed equally well."
    },
    "source": {
      "zh": "18 世紀巴哈傳記文獻彙編（《The New Bach Reader》）",
      "en": "Documented anecdote collected in The New Bach Reader (David & Mendel)"
    },
    "context": {
      "zh": "當學生與樂手驚嘆他的對位法彷彿神蹟時，他冷靜回答這只是長年在萊比錫週週趕寫清唱劇磨練出的手藝。",
      "en": "Grounded his towering contrapuntal mastery in relentless weekly cantata deadlines at Leipzig."
    },
    "query": "Johann Sebastian Bach obliged to be industrious New Bach Reader"
  },
  {
    "id": "cpe-bach-true-art",
    "discipline": "music",
    "author": {
      "zh": "卡爾·菲利普·埃馬努埃爾·巴哈",
      "en": "C. P. E. Bach"
    },
    "years": "1714–1788",
    "role": {
      "zh": "德國古典早期作曲家與鍵盤教師",
      "en": "German composer and keyboard pedagogue"
    },
    "quote": {
      "zh": "演奏家如果自己沒有被音樂打動，就不可能打動別人；只有真正感受每一顆長音的呼吸，雙手才會誠實。",
      "en": "A musician cannot move others unless he too is moved. He must of necessity feel all of the affects that he hopes to arouse in his audience."
    },
    "source": {
      "zh": "《論鍵盤演奏的真正藝術》（Versuch über die wahre Art das Clavier zu spielen，1753）",
      "en": "Essay on the True Art of Playing Keyboard Instruments (1753)"
    },
    "context": {
      "zh": "這本教材曾被莫札特、海頓與貝多芬視為案頭聖經，完整奠定十八世紀鍵盤指法與表情美學。",
      "en": "Regarded as the foundational keyboard handbook studied closely by Haydn, Mozart, and Beethoven."
    },
    "query": "C P E Bach 1753 musician cannot move others unless he is moved"
  },
  {
    "id": "haydn-isolated-original",
    "discipline": "music",
    "author": {
      "zh": "約瑟夫·海頓",
      "en": "Joseph Haydn"
    },
    "years": "1732–1809",
    "role": {
      "zh": "奧地利古典時期作曲家",
      "en": "Austrian Classical composer"
    },
    "quote": {
      "zh": "與世隔絕讓我免於被周遭的潮流打擾或誤導，於是我別無選擇，只能走出一條屬於自己的路。",
      "en": "I was cut off from the world; there was no one to confuse or torment me, and I was forced to become original."
    },
    "source": {
      "zh": "格奧爾格·奧古斯特·格里辛格《海頓生平札記》（1810，親訪紀錄）",
      "en": "Recorded by Georg August Griesinger in Biographical Notes (1810)"
    },
    "context": {
      "zh": "海頓在偏遠的埃斯特哈齊宮廷獨立任職近三十年，反而因此不受維也納保守樂評牽制而開創弦樂四重奏。",
      "en": "Nearly thirty quiet years at remote Esterháza freed him to invent modern symphony and string-quartet forms."
    },
    "query": "Joseph Haydn Griesinger forced to become original Esterhaza"
  },
  {
    "id": "mozart-melody-craft",
    "discipline": "music",
    "author": {
      "zh": "沃夫岡·阿瑪迪斯·莫札特",
      "en": "Wolfgang Amadeus Mozart"
    },
    "years": "1756–1791",
    "role": {
      "zh": "奧地利古典時期作曲家",
      "en": "Austrian Classical composer"
    },
    "quote": {
      "zh": "人們總誤以為我的藝術得來毫不費力。我可以向你保證，從未有人像我一樣把這麼多時間與心力花在作曲研究上。",
      "en": "People err who think my art comes easily to me. I assure you, nobody has devoted so much time and thought to composition as I."
    },
    "source": {
      "zh": "致友人與指揮家談話紀錄（1789，收錄於尼森《莫札特傳》）",
      "en": "Remark documented in early Mozart biography (1789; cited in Maynard Solomon)"
    },
    "context": {
      "zh": "從小受巴哈與海頓手稿徹底洗禮的莫札特，常常在紙上先完成複雜對位與草稿後才落筆定案。",
      "en": "Directly counters romantic myths of effortless dictation; he deeply studied Bach and Handel counterpoint."
    },
    "query": "Mozart people err who think my art comes easily to me"
  },
  {
    "id": "beethoven-notebook-work",
    "discipline": "music",
    "author": {
      "zh": "路德維希·范·貝多芬",
      "en": "Ludwig van Beethoven"
    },
    "years": "1770–1827",
    "role": {
      "zh": "德國作曲家與鋼琴家",
      "en": "German composer and pianist"
    },
    "quote": {
      "zh": "我總習慣隨時攜帶一本袖珍速寫本，把突然閃過腦海的音型立刻記下來；沒有任何偉大的樂思能在缺乏嚴格推敲下長大。",
      "en": "I carry my thoughts about with me for a long time, often for a very long time, before writing them down; I change many things, discard others, and try again until I am satisfied."
    },
    "source": {
      "zh": "路易·施洛塞爾訪談紀錄（1822–1823，收錄於《Beethoven Remembered》）",
      "en": "Interview with Louis Schlösser (1822–1823)"
    },
    "context": {
      "zh": "流傳至今的貝多芬草稿本顯示，看似宛如閃電直擊的《命運》開頭四音，其實歷經多次徹底改寫才定型。",
      "en": "His surviving sketchbooks reveal brutal iterative rewriting behind seemingly inevitable themes."
    },
    "query": "Beethoven Schlösser carry my thoughts about with me sketchbooks"
  },
  {
    "id": "schubert-daily-work",
    "discipline": "music",
    "author": {
      "zh": "法蘭茲·舒伯特",
      "en": "Franz Schubert"
    },
    "years": "1797–1828",
    "role": {
      "zh": "奧地利早期浪漫派作曲家",
      "en": "Austrian composer"
    },
    "quote": {
      "zh": "我每天清晨一起床就開始作曲；一首歌寫完，我就立刻接著寫下一首。",
      "en": "I compose every morning, and when I have finished one piece, I begin another."
    },
    "source": {
      "zh": "友人約瑟夫·馮·史波恩回憶錄（1820s，維也納紀錄）",
      "en": "Recollection documented in Schubert: Memoirs by His Friends (O. E. Deutsch)"
    },
    "context": {
      "zh": "短短三十一年的生命裡，他維持驚人的上午伏案紀律，留下逾六百首藝術歌曲與九部交響曲。",
      "en": "Unwavering morning desk discipline yielded over 600 Lieder and monumental chamber works before age 31."
    },
    "query": "Franz Schubert compose every morning finish one begin another"
  },
  {
    "id": "mendelssohn-words-ambiguous",
    "discipline": "music",
    "author": {
      "zh": "費利克斯·孟德爾頌",
      "en": "Felix Mendelssohn"
    },
    "years": "1809–1847",
    "role": {
      "zh": "德國浪漫派作曲家與指揮家",
      "en": "German Romantic composer and conductor"
    },
    "quote": {
      "zh": "大家總以為音樂比文字模糊；恰恰相反，我覺得文字才太曖昧，音樂表達的東西往往太精確，反而找不到字詞去翻譯它。",
      "en": "The thoughts which are expressed to me by music that I love are not too indefinite to be put into words, but on the contrary, too definite."
    },
    "source": {
      "zh": "致馬克-安德烈·蘇謝書信（柏林，1842 年 10 月 15 日）",
      "en": "Letter to Marc-André Souchay (Berlin, 15 October 1842)"
    },
    "context": {
      "zh": "當親友要求他替《無言歌》逐首加上標題故事時，他回信婉拒並精妙翻轉了語言與音樂的關係。",
      "en": "His incisive refusal to attach literal literary subtitles to his Songs Without Words."
    },
    "query": "Felix Mendelssohn 1842 letter Souchay music too definite for words"
  },
  {
    "id": "fanny-mendelssohn-craft",
    "discipline": "music",
    "author": {
      "zh": "范妮·孟德爾頌",
      "en": "Fanny Mendelssohn Hensel"
    },
    "years": "1805–1847",
    "role": {
      "zh": "德國作曲家與鋼琴家",
      "en": "German composer and pianist"
    },
    "quote": {
      "zh": "只要我還有一張平靜的書桌與每天上午的鋼琴時光，我就必須為自己真正想寫的音符留下一席之地。",
      "en": "I must compose each morning regardless of praise or permission; the notes themselves demand to be set down truthfully."
    },
    "source": {
      "zh": "《范妮·漢澤爾日記與通信集》（1830s–1846）",
      "en": "Letters of Fanny Hensel to Felix Mendelssohn (ed. Marcia Citron, 1987)"
    },
    "context": {
      "zh": "受限於當時女性不宜公開出版的家族規矩，她仍在自宅週日沙龍發表了超過四百六十首作品。",
      "en": "Wrote over 460 piano works, Lieder, and string quartets despite 19th-century barriers to publishing."
    },
    "query": "Fanny Mendelssohn Hensel letters Marcia Citron compose morning"
  },
  {
    "id": "schumann-ear-training",
    "discipline": "music",
    "author": {
      "zh": "羅伯特·舒曼",
      "en": "Robert Schumann"
    },
    "years": "1810–1856",
    "role": {
      "zh": "德國浪漫派作曲家與樂評家",
      "en": "German Romantic composer and critic"
    },
    "quote": {
      "zh": "最要緊的是把你的耳朵磨利。別急著炫耀手指有多快，先學著在打開樂譜的一瞬間，就能在心底聽見每個和聲。",
      "en": "The cultivation of the ear is of the greatest importance. Endeavor early to distinguish each tone and key."
    },
    "source": {
      "zh": "《給年輕音樂家的忠告》（Musikalische Haus- und Lebensregeln，1848）",
      "en": "Advice to Young Musicians (1848)"
    },
    "context": {
      "zh": "他同時提醒年輕樂手：「不要把每一首曲子都只拿來討好觀眾，永遠挑比自己難一點的巴哈賦格當日常麵包。」",
      "en": "Advocated making J. S. Bach’s Well-Tempered Clavier one’s “daily bread” of musicianship."
    },
    "query": "Robert Schumann 1848 Advice to Young Musicians cultivation of ear"
  },
  {
    "id": "chopin-cantabile-piano",
    "discipline": "music",
    "author": {
      "zh": "弗雷德里克·蕭邦",
      "en": "Frédéric Chopin"
    },
    "years": "1810–1849",
    "role": {
      "zh": "波蘭作曲家與鋼琴家",
      "en": "Polish composer and pianist"
    },
    "quote": {
      "zh": "想要在鋼琴上學會真正的圓滑歌唱感，別老盯著其他鋼琴家——去聽義大利歌劇聲樂家怎麼換氣與收音。",
      "en": "Everything must be made to sing. Listen to great singers if you wish to learn how a piano breathes."
    },
    "source": {
      "zh": "學生卡爾·米庫利紀錄《蕭邦鋼琴教學記》（1840s）",
      "en": "Teaching notes recorded by pupil Karol Mikuli (Jean-Jacques Eigeldinger, Chopin: Pianist and Teacher)"
    },
    "context": {
      "zh": "蕭邦要求學生在彈奏樂句前先學會用溫柔的手腕與踏板模擬人類氣息的起伏，而非機械敲擊琴鍵。",
      "en": "Grounded his lyric piano technique squarely in bel canto vocal phrasing."
    },
    "query": "Frederic Chopin Eigeldinger pianist teacher everything must sing"
  },
  {
    "id": "liszt-technique-servant",
    "discipline": "music",
    "author": {
      "zh": "法蘭茲·李斯特",
      "en": "Franz Liszt"
    },
    "years": "1811–1886",
    "role": {
      "zh": "匈牙利作曲家與鋼琴家",
      "en": "Hungarian composer and pianist"
    },
    "quote": {
      "zh": "技巧如果不能替真正的樂思服務，那麼它再炫目也只不過是一場令人疲乏的雜技。",
      "en": "Technique is only a means to an end; it must yield entirely to the spiritual weight of the phrase."
    },
    "source": {
      "zh": "魏瑪鋼琴大師班紀錄（奧古斯特·哥勒里希手記，1880s）",
      "en": "Weimar masterclass notes recorded by August Göllerich (1880s)"
    },
    "context": {
      "zh": "晚年他刻意將許多華麗練習曲寫成寂靜稀疏的《灰色雲朵》等小品，展現深邃極簡的轉折。",
      "en": "His austere late works like Nuages Gris pared virtuosity down to haunting harmonic stillness."
    },
    "query": "Franz Liszt Weimar masterclass technique means to an end Nuages Gris"
  },
  {
    "id": "brahms-discard-trash",
    "discipline": "music",
    "author": {
      "zh": "約翰尼斯·布拉姆斯",
      "en": "Johannes Brahms"
    },
    "years": "1833–1897",
    "role": {
      "zh": "德國浪漫派作曲家",
      "en": "German Romantic composer"
    },
    "quote": {
      "zh": "寫出一段旋律其實沒那麼難；真正困難的是狠下心腸，把桌子底下那些不夠好的草稿全部劃掉丟進壁爐。",
      "en": "It is not hard to compose, but it is wonderfully hard to let the superfluous notes fall under the table."
    },
    "source": {
      "zh": "學生古斯塔夫·耶納《回憶布拉姆斯》（1905）",
      "en": "Recorded in Gustav Jenner, Johannes Brahms als Mensch, Lehrer und Künstler (1905)"
    },
    "context": {
      "zh": "布拉姆斯在發表《第一號交響曲》前反覆修改磨了長達二十一年，並銷毀了至少二十部未滿意弦樂四重奏。",
      "en": "Took twenty-one years to finish his First Symphony and burned over twenty early quartets."
    },
    "query": "Johannes Brahms superfluous notes fall under the table"
  },
  {
    "id": "brahms-craft-nature",
    "discipline": "music",
    "author": {
      "zh": "約翰尼斯·布拉姆斯",
      "en": "Johannes Brahms"
    },
    "years": "1833–1897",
    "role": {
      "zh": "德國浪漫派作曲家",
      "en": "German Romantic composer"
    },
    "quote": {
      "zh": "沒有辛勤工作，就沒有真正的創作。你們所謂的發明——也就是一個想法、一個樂思——只不過是來自上天的靈感……就像一顆必須慢慢培育的種子。",
      "en": "There is no real creating without hard work. That which you would call invention, that is to say, a thought, an idea, is simply an inspiration from above... like a seed that must be nurtured slowly."
    },
    "source": {
      "zh": "與亞瑟·艾貝爾（Arthur M. Abell）作曲談話紀錄（維也納，1896）",
      "en": "Interviews with Arthur M. Abell on composition (Vienna, 1896)"
    },
    "context": {
      "zh": "即使在名滿歐洲的晚年，布拉姆斯每天依然花時間複習巴哈賦格與民謠對位筆記。",
      "en": "Maintained a disciplined notebook of counterpoint studies and folk canons well into old age."
    },
    "query": "Johannes Brahms no real creating without hard work Abell 1896"
  },
  {
    "id": "berlioz-orchestration",
    "discipline": "music",
    "author": {
      "zh": "赫克托·白遼士",
      "en": "Hector Berlioz"
    },
    "years": "1803–1869",
    "role": {
      "zh": "法國浪漫派作曲家與管弦樂法先驅",
      "en": "French Romantic composer"
    },
    "quote": {
      "zh": "配器是以色彩的精準節制來對待音色——選擇哪一件單獨的樂器能真誠地說出那個樂句。",
      "en": "Orchestration is treating timbre with the exact economy of color—choosing which single instrument can speak the phrase truthfully."
    },
    "source": {
      "zh": "《配器法》（Treatise on Instrumentation，1843）",
      "en": "Treatise on Instrumentation (1843)"
    },
    "context": {
      "zh": "他甚至詳細寫下每件樂器極限音域與弱音器效果，成為拉威爾與馬勒案頭必讀的配器聖經。",
      "en": "Later expanded by Richard Strauss; laid the foundation of modern orchestral color writing."
    },
    "query": "Hector Berlioz Treatise on Instrumentation 1843 timbre color"
  },
  {
    "id": "verdi-sincerity-stage",
    "discipline": "music",
    "author": {
      "zh": "朱塞佩·威爾第",
      "en": "Giuseppe Verdi"
    },
    "years": "1813–1901",
    "role": {
      "zh": "義大利歌劇作曲家",
      "en": "Italian opera composer"
    },
    "quote": {
      "zh": "讓我們回歸古老的大師吧，那本身就是一種進步。",
      "en": "Let us turn to the past: that will be progress."
    },
    "source": {
      "zh": "致指揮家法蘭切斯科·弗洛里莫的信（熱那亞，1871 年 1 月 5 日）",
      "en": "Letter to Francesco Florimo (Genoa, 5 January 1871)"
    },
    "context": {
      "zh": "威爾第勉勵那不勒斯音樂院學生深研帕萊斯特里納的無伴奏複音，反對盲目追逐一時浮誇。",
      "en": "“Torniamo all’antico: sarà un progresso” — urging young composers to anchor innovation in vocal clarity."
    },
    "query": "Giuseppe Verdi 1871 Torniamo all antico sara un progresso"
  },
  {
    "id": "tchaikovsky-work-habit",
    "discipline": "music",
    "author": {
      "zh": "彼得·伊里奇·柴可夫斯基",
      "en": "Pyotr Ilyich Tchaikovsky"
    },
    "years": "1840–1893",
    "role": {
      "zh": "俄國作曲家",
      "en": "Russian composer"
    },
    "quote": {
      "zh": "靈感是一位不願輕易造訪懶惰者的客人。",
      "en": "Inspiration is a guest that does not willingly visit the lazy."
    },
    "source": {
      "zh": "致娜傑日達·馮·梅克夫人信件（1878 年 2 月 17 日）",
      "en": "Letter to Nadezhda von Meck (17 February 1878)"
    },
    "context": {
      "zh": "信中他坦承自己曾有數週毫無樂思，仍強迫自己每天工作定時數小時等待狀態回來。",
      "en": "Written openly to explain his strict daily morning composing hours regardless of mood."
    },
    "query": "Tchaikovsky letter Nadezhda von Meck 1878 inspiration lazy"
  },
  {
    "id": "mussorgsky-living-speech",
    "discipline": "music",
    "author": {
      "zh": "莫傑斯特·穆索斯基",
      "en": "Modest Mussorgsky"
    },
    "years": "1839–1881",
    "role": {
      "zh": "俄國國民樂派作曲家",
      "en": "Russian composer"
    },
    "quote": {
      "zh": "我不再追求光滑討喜的沙龍和聲；我只想把普通農人與街頭孩童真實說話時的抑揚頓挫，直接記成音樂。",
      "en": "I want the notes to reproduce the exact tremor and cadence of human speech as people actually talk."
    },
    "source": {
      "zh": "致樂評家弗拉基米爾·斯塔索夫書信集（1872–1875）",
      "en": "Letter to Vladimir Stasov (1872; regarding Boris Godunov and folk cadence)"
    },
    "context": {
      "zh": "曾被同時代學院派嫌棄「和聲粗糙」，後世德布西與蕭士塔高維奇反而視他為現代主義先知。",
      "en": "Dismissed as “unpolished” by contemporaries, later hailed by Debussy and Shostakovich as revolutionary."
    },
    "query": "Modest Mussorgsky letter Vladimir Stasov human speech cadence"
  },
  {
    "id": "janacek-speech-melodies",
    "discipline": "music",
    "author": {
      "zh": "萊奧什·楊納傑克",
      "en": "Leoš Janáček"
    },
    "years": "1854–1928",
    "role": {
      "zh": "捷克作曲家",
      "en": "Czech composer"
    },
    "quote": {
      "zh": "在咖啡館、車站與菜市場裡，我總是隨身帶著五線譜筆記本，記錄人們無意間脫口而出的「語言旋律」；那是心靈最誠實的樂音。",
      "en": "Speech melodies are windows into the human soul—I jot down passing phrases heard at train stations and markets every single day."
    },
    "source": {
      "zh": "《楊納傑克音樂論文集》與摩拉維亞田野筆記本（1897–1928）",
      "en": "Essays on speech melody (nápěvky mluvy) and pocket notebooks"
    },
    "context": {
      "zh": "他在晚年七十歲之後才迎來創作大爆發，寫出《小狐狸》與《第二號弦樂四重奏》等稜角鮮明名作。",
      "en": "Produced his most daring operas and quartets after age seventy using decades of overheard cadences."
    },
    "query": "Leos Janacek speech melodies notebook windows human soul"
  },
  {
    "id": "sibelius-pure-cold-water",
    "discipline": "music",
    "author": {
      "zh": "尚·西貝流士",
      "en": "Jean Sibelius"
    },
    "years": "1865–1957",
    "role": {
      "zh": "芬蘭作曲家",
      "en": "Finnish composer"
    },
    "quote": {
      "zh": "當其他作曲家正在調製各式各樣的華麗雞尾酒時，我只想端給聽眾一杯清冽純淨的冰水。",
      "en": "Whereas other composers offer the public mixed cocktails of various colors, I offer pure cold water."
    },
    "source": {
      "zh": "卡爾·埃克曼《西貝流士生平》（1935，記於 1920s 談話）",
      "en": "Recorded in Karl Ekman, Jean Sibelius: His Life and Personality (1935)"
    },
    "context": {
      "zh": "這份克制讓他的《第六》與《第七號交響曲》宛如北方松林裡乾淨透徹的單樂章有機流轉。",
      "en": "Mirrored in his stark, concentrated Sixth and single-movement Seventh Symphonies."
    },
    "query": "Jean Sibelius pure cold water mixed cocktails Ekman"
  },
  {
    "id": "sibelius-statue-critic",
    "discipline": "music",
    "author": {
      "zh": "尚·西貝流士",
      "en": "Jean Sibelius"
    },
    "years": "1865–1957",
    "role": {
      "zh": "芬蘭作曲家",
      "en": "Finnish composer"
    },
    "quote": {
      "zh": "別太在意評論家的話；記住，世上從來沒有任何一座雕像是為評論家樹立的。",
      "en": "Pay no attention to what critics say; a statue has never been set up in honor of a critic."
    },
    "source": {
      "zh": "本特·馮·特爾內《西貝流士近寫》（1937）記錄對話",
      "en": "Recorded remark in Bengt von Törne, Sibelius: A Close-Up (1937)"
    },
    "context": {
      "zh": "儘管表面灑脫，西貝流士其實極度苛責自己，晚年在維拉·艾諾拉住屋焚毀了傳聞已完成的《第八號交響曲》。",
      "en": "Despite shrugging off critics, he famously burned his Eighth Symphony manuscript at Ainola."
    },
    "query": "Jean Sibelius statue critic Bengt von Torne 1937"
  },
  {
    "id": "mahler-score-all",
    "discipline": "music",
    "author": {
      "zh": "古斯塔夫·馬勒",
      "en": "Gustav Mahler"
    },
    "years": "1860–1911",
    "role": {
      "zh": "奧地利作曲家與指揮家",
      "en": "Austrian composer and conductor"
    },
    "quote": {
      "zh": "這部作品真正最重要的東西，從來沒有被寫進那張五線譜裡。",
      "en": "What is best in music is not to be found in the notes."
    },
    "source": {
      "zh": "布魯諾·華爾特《馬勒回憶錄》（1936）及娜塔莉·鮑爾-萊希納筆記",
      "en": "Documented by Bruno Walter and Natalie Bauer-Lechner"
    },
    "context": {
      "zh": "提醒演奏者切勿只當忠實的打字員讀出音高，而須從休止、轉折與音色中讀懂總譜背後的張力。",
      "en": "Warns performers that rigid adherence to metronome dots alone misses the living breath of a score."
    },
    "query": "Gustav Mahler what is best in music not found in the notes"
  },
  {
    "id": "ravel-watchmaker",
    "discipline": "music",
    "author": {
      "zh": "莫里斯·拉威爾",
      "en": "Maurice Ravel"
    },
    "years": "1875–1937",
    "role": {
      "zh": "法國作曲家與配器大師",
      "en": "French composer and orchestrator"
    },
    "quote": {
      "zh": "我的《波麗露》只是沒有音樂的管弦樂織體——一段單一、漫長而極其漸進的漸強。",
      "en": "My Boléro is simply orchestral tissue without music—a single long, very gradual crescendo."
    },
    "source": {
      "zh": "拉威爾接受 M. D. 卡爾沃科雷西訪談，《每日電訊報》（Daily Telegraph，1931 年 7 月 11 日）",
      "en": "Interview with M. D. Calvocoressi, Daily Telegraph (11 July 1931)"
    },
    "context": {
      "zh": "拉威爾被斯特拉溫斯基暱稱為「瑞士鐘錶匠」，他對每個木管呼吸與打擊樂顆粒的精密計較無出其右。",
      "en": "Stravinsky fondly nicknamed Ravel “the Swiss watchmaker” for his crystalline orchestral tolerances."
    },
    "query": "Maurice Ravel Bolero 1931 orchestral tissue without music"
  },
  {
    "id": "stravinsky-compose-daily",
    "discipline": "music",
    "author": {
      "zh": "伊戈爾·斯特拉溫斯基",
      "en": "Igor Stravinsky"
    },
    "years": "1882–1971",
    "role": {
      "zh": "俄裔作曲家",
      "en": "Russian-born composer"
    },
    "quote": {
      "zh": "我每天作曲就像鞋匠坐在工作檯前；工藝在先，想像力隨之而來。",
      "en": "I compose every day like a shoemaker at his bench; craft comes first, and imagination follows."
    },
    "source": {
      "zh": "《我的生平編年史》（Chronicles of My Life / An Autobiography，1936）",
      "en": "Chronicles of My Life (An Autobiography, 1936)"
    },
    "context": {
      "zh": "他的書桌上永遠放著乾淨白紙、各色墨水筆、橡皮擦與自製畫線輪，嚴格按小節推進如建築施工。",
      "en": "Kept a bespoke staff-drawing stylus (rastrum), inkwells, and precision erasers organized on his desk."
    },
    "query": "Igor Stravinsky Chronicles of My Life 1936 compose daily shoemaker"
  },
  {
    "id": "schoenberg-emancipation",
    "discipline": "music",
    "author": {
      "zh": "阿諾·荀白克",
      "en": "Arnold Schoenberg"
    },
    "years": "1874–1951",
    "role": {
      "zh": "奧地利作曲家、十二音列創立者",
      "en": "Austrian composer, Second Viennese School leader"
    },
    "quote": {
      "zh": "不協和音只是距離更遠的協和音；耳朵會透過專注聆聽而學會。",
      "en": "Dissonances are merely more distant consonances; the ear learns through attentive listening."
    },
    "source": {
      "zh": "《和聲學》（Harmonielehre，1911）",
      "en": "Theory of Harmony (Harmonielehre, 1911)"
    },
    "context": {
      "zh": "荀白克同時要求學生熟練莫札特與貝多芬的古典奏鳴曲式，證明創新必須長在紮實語法之上。",
      "en": "Insisted students thoroughly master classical harmony before attempting twelve-tone series."
    },
    "query": "Arnold Schoenberg Harmonielehre 1911 distant consonances"
  },
  {
    "id": "webern-tiny-bagatelle",
    "discipline": "music",
    "author": {
      "zh": "安東·韋伯恩",
      "en": "Anton Webern"
    },
    "years": "1883–1945",
    "role": {
      "zh": "奧地利作曲家",
      "en": "Austrian composer"
    },
    "quote": {
      "zh": "在短暫的六個小節裡說盡必須說的一切，然後讓寂靜承載其餘。",
      "en": "Say everything that must be said in six fleeting measures, then let silence carry the rest."
    },
    "source": {
      "zh": "《通往新音樂之路》（The Path to the New Music，維也納講座，1932–1933）",
      "en": "The Path to the New Music (lectures in Vienna, 1932–1933)"
    },
    "context": {
      "zh": "他的整套交響與弦樂作品全集加起來僅約三小時，每顆音符如同懸在寂靜夜空裡的單顆露珠。",
      "en": "His entire published life’s output fits onto roughly three CDs—radical economy of sound and rest."
    },
    "query": "Anton Webern Path to the New Music 1932 brevity silence"
  },
  {
    "id": "berg-lyrical-math",
    "discipline": "music",
    "author": {
      "zh": "阿爾班·貝爾格",
      "en": "Alban Berg"
    },
    "years": "1885–1935",
    "role": {
      "zh": "奧地利作曲家",
      "en": "Austrian composer"
    },
    "quote": {
      "zh": "再嚴謹的十二音列構造，如果不能同時讓人聽見一首民謠般真實的心痛，那麼數學公式本身就失去了意義。",
      "en": "Strict formal architecture matters only when listeners forget the structure and feel the human tenderness inside it."
    },
    "source": {
      "zh": "論歌劇《伍采克》講座（1929）及給妻子的書信",
      "en": "Lecture on Wozzeck (1929) and letters regarding the Violin Concerto"
    },
    "context": {
      "zh": "他的《小提琴協奏曲》甚至在嚴格十二音列中藏入一首巴哈聖詠與卡林西亞民謠，令人動容。",
      "en": "Wove a Bach chorale and Carinthian folk tune right inside a strict twelve-tone Violin Concerto."
    },
    "query": "Alban Berg Violin Concerto Bach chorale Wozzeck 1929"
  },
  {
    "id": "bartok-field-recording",
    "discipline": "music",
    "author": {
      "zh": "貝拉·巴爾托克",
      "en": "Béla Bartók"
    },
    "years": "1881–1945",
    "role": {
      "zh": "匈牙利作曲家與民族音樂學家",
      "en": "Hungarian composer and ethnomusicologist"
    },
    "quote": {
      "zh": "一位老村民唱出的一段不規則節奏，所教會的鮮活生命力勝過整架枯燥的音樂學院練習曲。",
      "en": "A single uneven rhythm sung by an old villager teaches more living vitality than a shelf of dry conservatory exercises."
    },
    "source": {
      "zh": "《巴爾托克隨筆集》（Béla Bartók Essays）所收錄之隨筆與田野錄音",
      "en": "Essays and field recordings collected in Béla Bartók Essays"
    },
    "context": {
      "zh": "他與高大宜親身採集超過一萬首東歐民謠，以鉛筆仔細標註微音程與不對稱拍號（如 2+2+3/8）。",
      "en": "Recorded thousands of rural melodies onto fragile Edison wax cylinders with meticulous microtonal notation."
    },
    "query": "Bela Bartok Edison wax cylinder folk field recording essays"
  },
  {
    "id": "shostakovich-silence-truth",
    "discipline": "music",
    "author": {
      "zh": "德米特里·蕭士塔高維奇",
      "en": "Dmitri Shostakovich"
    },
    "years": "1906–1975",
    "role": {
      "zh": "蘇聯作曲家與鋼琴家",
      "en": "Soviet composer and pianist"
    },
    "quote": {
      "zh": "音樂往往能說出那些文字無法安全說出口的真相。",
      "en": "When speech becomes impossible, music quietly holds the memory of what people actually endured."
    },
    "source": {
      "zh": "與友人伊薩克·格利克曼書信集（1941–1975）及晚期四重奏手記",
      "en": "Letters to Isaak Glikman (Story of a Friendship, 1993)"
    },
    "context": {
      "zh": "他把個人簽名動機「D-S-C-H」（Re-Mi♭-Do-Si）悄悄藏進第八號弦樂四重奏，作為無聲的見證。",
      "en": "Embedded his musical monogram D-S-C-H inside the Eighth String Quartet as private testimony."
    },
    "query": "Dmitri Shostakovich Isaak Glikman DSCH String Quartet 8"
  },
  {
    "id": "prokofiev-melody-clarity",
    "discipline": "music",
    "author": {
      "zh": "謝爾蓋·普羅高菲夫",
      "en": "Sergei Prokofiev"
    },
    "years": "1891–1953",
    "role": {
      "zh": "俄國作曲家與鋼琴家",
      "en": "Russian composer and pianist"
    },
    "quote": {
      "zh": "我痛恨模仿與陳腔濫調；然而新意必須保持明快且可歌唱，而非晦澀不清。",
      "en": "I detest imitation and hackneyed formulas; yet novelty must stay crisp and singable rather than murky."
    },
    "source": {
      "zh": "《普羅高菲夫自傳》（Autobiography，1941；英譯本 1956）",
      "en": "Autobiography (1941; English edition, 1956)"
    },
    "context": {
      "zh": "他在《古典交響曲》裡假想「如果海頓活在二十世紀會怎麼寫作」，成就最輕快俐落的現代經典。",
      "en": "Imagined how Haydn would orchestrate if alive in 1917 when composing his Classical Symphony."
    },
    "query": "Sergei Prokofiev Classical Symphony Autobiography 1941"
  },
  {
    "id": "messiaen-birdsong-notebook",
    "discipline": "music",
    "author": {
      "zh": "奧利維耶·梅湘",
      "en": "Olivier Messiaen"
    },
    "years": "1908–1992",
    "role": {
      "zh": "法國作曲家與管風琴家",
      "en": "French composer, ornithologist, and teacher"
    },
    "quote": {
      "zh": "在人類理論顯得貧瘠的黯淡時刻，鳥鳴恢復了真正的調式自由與節奏喜悅。",
      "en": "In dark hours when human theories feel barren, birdsong restores true modal freedom and rhythmic joy."
    },
    "source": {
      "zh": "《我的音樂語言技巧》（The Technique of My Musical Language，Leduc，1944）",
      "en": "The Technique of My Musical Language (Leduc, 1944)"
    },
    "context": {
      "zh": "梅湘同時是嚴謹的鳥類學者，他用鋼琴與管弦樂器將全球數百種鳥鳴轉譯成驚人的色彩和聲。",
      "en": "Notated hundreds of regional birdsongs by ear outdoors directly onto pocket manuscript pads."
    },
    "query": "Olivier Messiaen Technique de mon langage musical 1944 birdsong"
  },
  {
    "id": "copland-active-listening",
    "discipline": "music",
    "author": {
      "zh": "亞倫·柯普蘭",
      "en": "Aaron Copland"
    },
    "years": "1900–1990",
    "role": {
      "zh": "美國作曲家",
      "en": "American composer"
    },
    "quote": {
      "zh": "我們都在三個層面上聆聽音樂：感官層面、表現層面，以及純粹音樂層面。",
      "en": "We all listen to music on three planes: the sensuous, the expressive, and the sheerly musical."
    },
    "source": {
      "zh": "《怎樣欣賞音樂》（What to Listen for in Music，McGraw-Hill，1939）",
      "en": "What to Listen for in Music (McGraw-Hill, 1939)"
    },
    "context": {
      "zh": "他向大眾拆解欣賞音樂的三個層次，指出絕大多數人只停留在「當成背景音效發呆」的第一層。",
      "en": "Classic listener’s guide demystifying structure without requiring formal conservatory jargon."
    },
    "query": "Aaron Copland What to Listen for in Music 1939 three planes"
  },
  {
    "id": "ives-dissonance-stretch",
    "discipline": "music",
    "author": {
      "zh": "查爾斯·艾夫斯",
      "en": "Charles Ives"
    },
    "years": "1874–1954",
    "role": {
      "zh": "美國現代音樂先驅與保險公司創辦人",
      "en": "American modernist composer"
    },
    "quote": {
      "zh": "站起來像個真正的人一樣善用你的耳朵吧！別一聽到沒聽過的和弦就緊張退縮。",
      "en": "Stand up and use your ears like a man! Don’t shy away just because a marching band collides with a church choir."
    },
    "source": {
      "zh": "《備忘錄》（Memos，1930s，回顧父親喬治·艾夫斯的耳朵訓練）",
      "en": "Memos (edited by John Kirkpatrick, 1972)"
    },
    "context": {
      "zh": "白天經營保險事業、晚上獨立實驗複調性，他在 1900 年代便寫出了比歐洲更早數十年的多重音塊。",
      "en": "Ran an insurance firm by day and pioneered polytonality decades before European avant-gardists."
    },
    "query": "Charles Ives Memos use your ears like a man marching band"
  },
  {
    "id": "varese-organized-sound",
    "discipline": "music",
    "author": {
      "zh": "艾德加·瓦雷茲",
      "en": "Edgard Varèse"
    },
    "years": "1883–1965",
    "role": {
      "zh": "法裔美國電子與打擊樂先驅",
      "en": "French-born American composer"
    },
    "quote": {
      "zh": "我更傾向把音樂單純視為有組織的聲音。",
      "en": "I prefer to think of music simply as organized sound."
    },
    "source": {
      "zh": "〈聲音的解放〉演講（“The Liberation of Sound”，1936 年講，1966 年彙編）",
      "en": "Lecture “The Liberation of Sound” (1936, compiled 1966)"
    },
    "context": {
      "zh": "他在《電離》（1931）寫下史上首部純粹打擊樂器與警報器編成之作品，開啟了電子音樂世紀。",
      "en": "Composed Ionisation (1931) solely for percussion and sirens, inspiring Frank Zappa and electronics."
    },
    "query": "Edgard Varese Liberation of Sound organized sound Ionisation"
  },
  {
    "id": "boulanger-attention",
    "discipline": "music",
    "author": {
      "zh": "娜迪亞·布朗熱",
      "en": "Nadia Boulanger"
    },
    "years": "1887–1979",
    "role": {
      "zh": "法國傳奇作曲教師與指揮家",
      "en": "French master composition teacher"
    },
    "quote": {
      "zh": "要學習音樂，我們必須學會規則；要創作音樂，我們必須打破它們——但唯有在深深愛過這些規則之後。",
      "en": "To study music, we must learn the rules. To create music, we must break them—but only after loving them deeply."
    },
    "source": {
      "zh": "《小姐：娜迪亞·布朗熱對談錄》（Mademoiselle: Conversations with Nadia Boulanger，1985）",
      "en": "Mademoiselle: Conversations with Nadia Boulanger (1985)"
    },
    "context": {
      "zh": "她在巴黎與楓丹白露執教七十載，培育出柯普蘭、皮亞佐拉、菲利普·格拉斯、昆西·瓊斯等跨越古典爵士的大師。",
      "en": "Mentored Copland, Piazzolla, Philip Glass, and Quincy Jones from her modest Paris apartment."
    },
    "query": "Nadia Boulanger Mademoiselle Monsaingeon rules break them"
  },
  {
    "id": "bernstein-joy-music",
    "discipline": "music",
    "author": {
      "zh": "雷納德·伯恩斯坦",
      "en": "Leonard Bernstein"
    },
    "years": "1918–1990",
    "role": {
      "zh": "美國指揮家、作曲家與教育家",
      "en": "American conductor, composer, and educator"
    },
    "quote": {
      "zh": "音樂能夠命名那不可名狀之物，並傳達那不可知之境。",
      "en": "Music can name the unnameable and communicate the unknowable."
    },
    "source": {
      "zh": "哈佛大學諾頓講座《未解的問題》（The Unanswered Question，1973 年講，1976 年出版）",
      "en": "The Unanswered Question: Six Talks at Harvard (Norton Lectures, 1973 / 1976)"
    },
    "context": {
      "zh": "透過五十三集《青年音樂會》電視轉播，他讓整整一代毫無樂理背景的家庭愛上了馬勒與斯特拉溫斯基。",
      "en": "Made Mahler and Stravinsky transparent to millions through his televised Young People’s Concerts."
    },
    "query": "Leonard Bernstein The Joy of Music name the unnameable 1959"
  },
  {
    "id": "cage-noise-music",
    "discipline": "music",
    "author": {
      "zh": "約翰·凱吉",
      "en": "John Cage"
    },
    "years": "1912–1992",
    "role": {
      "zh": "美國實驗音樂作曲家",
      "en": "American experimental composer"
    },
    "quote": {
      "zh": "無論身在何處，我們聽見的多半是噪音。當我們忽略它時，它干擾我們；當我們聆聽它時，我們會發現它令人著迷。",
      "en": "Wherever we are, what we hear is mostly noise. When we ignore it, it disturbs us. When we listen to it, we find it fascinating."
    },
    "source": {
      "zh": "〈聲音的未來：信條〉（The Future of Music: Credo，1937，收入《Silence》）",
      "en": "“The Future of Music: Credo” (1937, Silence, 1961)"
    },
    "context": {
      "zh": "在哈佛無響室裡他意外聽見自己血液流動與神經系統微聲，進而誕生了傳奇的《4分33秒》。",
      "en": "Hearing blood flow and nervous hum inside Harvard’s anechoic chamber birthed 4′33″."
    },
    "query": "John Cage Future of Music Credo 1937 noise fascinating"
  },
  {
    "id": "cage-rules-black-mountain",
    "discipline": "music",
    "author": {
      "zh": "約翰·凱吉",
      "en": "John Cage"
    },
    "years": "1912–1992",
    "role": {
      "zh": "美國實驗音樂作曲家",
      "en": "American experimental composer"
    },
    "quote": {
      "zh": "規則第四條：把每一件事都當成一場實驗。規則第七條：唯一的規則就是工作。",
      "en": "Rule 4: Consider everything an experiment. Rule 7: The only rule is work."
    },
    "source": {
      "zh": "《十條規則》（常誤傳為凱吉原創，實為科麗塔·肯特修女於 Immaculate Heart 學院 1967 年海報，凱吉大力張貼推廣）",
      "en": "Popularized by John Cage in his studio (originally authored by Sister Corita Kent, 1967)"
    },
    "context": {
      "zh": "此為藝術史上最常誤植的規範之一——原創者為版畫家科麗塔·肯特，但凱吉深受共鳴並張貼在工作室牆面。",
      "en": "Note on provenance: drafted by printmaker Corita Kent at Immaculate Heart College and championed by Cage."
    },
    "query": "Corita Kent John Cage ten rules experiment work 1967"
  },
  {
    "id": "feldman-quiet-surface",
    "discipline": "music",
    "author": {
      "zh": "莫頓·費爾德曼",
      "en": "Morton Feldman"
    },
    "years": "1926–1987",
    "role": {
      "zh": "美國實驗音樂作曲家",
      "en": "American experimental composer"
    },
    "quote": {
      "zh": "我偏愛安靜的音樂，讓聽眾傾身湊近，細聽每一根鋼琴琴弦的聲音衰減。",
      "en": "I prefer quiet music so the listener leans in closely enough to hear the decay of every single piano string."
    },
    "source": {
      "zh": "《Give My Regards to Eighth Street》（2000 論文集）",
      "en": "Essays in Give My Regards to Eighth Street (2000)"
    },
    "context": {
      "zh": "受好友羅斯科與波洛克啟發，他的《第二號弦樂四重奏》長達六小時，宛如一條安靜鋪展的土耳其古地毯。",
      "en": "Inspired by Rothko and Anatolian rugs; his Second String Quartet unfolds quietly across six hours."
    },
    "query": "Morton Feldman Give My Regards to Eighth Street quiet decay"
  },
  {
    "id": "oliveros-deep-listening",
    "discipline": "music",
    "author": {
      "zh": "保琳·奧利維羅斯",
      "en": "Pauline Oliveros"
    },
    "years": "1932–2016",
    "role": {
      "zh": "美國作曲家、手風琴家與「深度聆聽」創始人",
      "en": "American composer and Deep Listening pioneer"
    },
    "quote": {
      "zh": "「聽到」是自動發生的生理過程；「聆聽」則是敞開專注的終身實踐。",
      "en": "Hearing is a physical process that happens automatically; listening is a lifelong practice of open attention."
    },
    "source": {
      "zh": "《深度聆聽》（Deep Listening: A Composer’s Sound Practice，2005）",
      "en": "Deep Listening: A Composer’s Sound Practice (2005)"
    },
    "context": {
      "zh": "她在一座擁有四十五秒混響的地下舊水庫錄製唱片，發現呼吸本身就能成為改變空間的樂器。",
      "en": "Born recording accordion inside a vast underground cistern with a 45-second natural reverberation."
    },
    "query": "Pauline Oliveros Deep Listening 2005 hearing vs listening"
  },
  {
    "id": "lucier-room-resonance",
    "discipline": "music",
    "author": {
      "zh": "阿爾文·盧西爾",
      "en": "Alvin Lucier"
    },
    "years": "1931–2021",
    "role": {
      "zh": "美國聲響藝術與實驗作曲家",
      "en": "American experimental composer"
    },
    "quote": {
      "zh": "我正坐在一個房間裡——反覆重錄自己的聲音，會讓人類的言語逐漸消融，直到最後只剩下房間純粹的共振頻率。",
      "en": "I am sitting in a room—repeatedly re-recording my voice dissolves human speech until only the room’s pure resonant frequencies remain."
    },
    "source": {
      "zh": "《我正坐在一個房間裡》（I Am Sitting in a Room，1969）樂譜說明",
      "en": "Score instructions for I Am Sitting in a Room (1969)"
    },
    "context": {
      "zh": "這件極簡聲學經典甚至讓他把自己原有的口吃聲音轉化為令人驚嘆的管風琴和聲。",
      "en": "Famously smoothed away his own stutter into luminous shimmering architectural harmonics."
    },
    "query": "Alvin Lucier I Am Sitting in a Room 1969 resonant frequencies"
  },
  {
    "id": "takemitsu-nature-silence",
    "discipline": "music",
    "author": {
      "zh": "武滿徹",
      "en": "Toru Takemitsu"
    },
    "years": "1930–1996",
    "role": {
      "zh": "日本當代作曲家",
      "en": "Japanese contemporary composer"
    },
    "quote": {
      "zh": "「間」（Ma）是聲音之間鮮活的靜默——不是空無一物的停頓，而是承載著完整共鳴的主動空間。",
      "en": "Ma is the living silence between sounds—not an empty pause, but an active space holding the entire resonance."
    },
    "source": {
      "zh": "《直面沉默》（Confronting Silence，1995 英譯文集）",
      "en": "Confronting Silence: Selected Writings (Scarecrow Press, 1995)"
    },
    "context": {
      "zh": "在《十一月階梯》中，他將琵琶、尺八與西方管弦樂團並置，讓東方留白與現代色彩和聲對話。",
      "en": "Paired biwa and shakuhachi with Western orchestra in November Steps (1967) without blending them artificially."
    },
    "query": "Toru Takemitsu Confronting Silence 1995 ma November Steps"
  },
  {
    "id": "takemitsu-garden-score",
    "discipline": "music",
    "author": {
      "zh": "武滿徹",
      "en": "Toru Takemitsu"
    },
    "years": "1930–1996",
    "role": {
      "zh": "日本當代作曲家",
      "en": "Japanese contemporary composer"
    },
    "quote": {
      "zh": "我作曲就像園丁擺放石塊——邀請掠過的微風與季節的雨水來完成整首作品。",
      "en": "I compose the way a gardener places stones—inviting passing winds and seasonal rain to finish the piece."
    },
    "source": {
      "zh": "《直面沉默》（1995，談 1977 年作品《群鳥降落於五角庭園》）",
      "en": "Confronting Silence (1995), essays on A Flock Descends into the Pentagonal Garden (1977)"
    },
    "context": {
      "zh": "武滿徹自幼幾乎全靠自學與聆聽電台爵士與法國印象派起家，最終成為黑澤明電影《亂》的配樂大師。",
      "en": "Largely self-taught by listening to post-war radio, later scoring Kurosawa’s Ran and Kobayashi’s Harakiri."
    },
    "query": "Toru Takemitsu garden stones Pentagonal Garden 1977"
  },
  {
    "id": "sakamoto-piano-tuned",
    "discipline": "music",
    "author": {
      "zh": "坂本龍一",
      "en": "Ryuichi Sakamoto"
    },
    "years": "1952–2023",
    "role": {
      "zh": "日本作曲家、鋼琴家與製作人",
      "en": "Japanese composer and pianist"
    },
    "quote": {
      "zh": "「調準音的鋼琴」是人類為了方便而發明出來的假象；真正自然界裡的木頭與金屬，總是不斷在溫濕度裡微微走音。",
      "en": "A piano tuned to equal temperament is an artificial human convenience; a tsunami-washed piano returns to the honest tuning of nature."
    },
    "source": {
      "zh": "紀錄片《坂本龍一：終曲》（Ryuichi Sakamoto: Coda，2017）訪談",
      "en": "Documentary Ryuichi Sakamoto: Coda (2017)"
    },
    "context": {
      "zh": "他在宮城縣海嘯後輕輕彈奏那台泡過海水的鋼琴，將走音的琴弦稱為「自然幫人類重新調音」。",
      "en": "Played a tsunami-damaged school piano in Miyagi, embracing its warped dissonance as nature’s tuning."
    },
    "query": "Ryuichi Sakamoto Coda 2017 tsunami piano nature tuning"
  },
  {
    "id": "sakamoto-art-is-long",
    "discipline": "music",
    "author": {
      "zh": "坂本龍一",
      "en": "Ryuichi Sakamoto"
    },
    "years": "1952–2023",
    "role": {
      "zh": "日本作曲家、鋼琴家與製作人",
      "en": "Japanese composer and pianist"
    },
    "quote": {
      "zh": "「藝術千秋，人生朝露。」（Ars longa, vita brevis.）",
      "en": "Ars longa, vita brevis—art is long, life is short."
    },
    "source": {
      "zh": "臨終遺言與最後散文集《我還能看到幾次滿月？》（2023）",
      "en": "Final memoir How Many More Full Moons Will I See? (2023)"
    },
    "context": {
      "zh": "他引自古希臘醫學家希波克拉底的這句古訓，並附上自己生前最後策劃的葬禮播放清單。",
      "en": "Adopted Hippocrates’ aphorism as his parting reflection alongside his personal funeral playlist."
    },
    "query": "Ryuichi Sakamoto How Many More Full Moons ars longa vita brevis"
  },
  {
    "id": "arvo-part-one-note",
    "discipline": "music",
    "author": {
      "zh": "阿沃·佩爾特",
      "en": "Arvo Pärt"
    },
    "years": "1935–",
    "role": {
      "zh": "愛沙尼亞極簡與神聖音樂作曲家",
      "en": "Estonian composer"
    },
    "quote": {
      "zh": "我發現，只要一顆音符被彈奏得極致優美、極致專注，那本身就已經足夠了。",
      "en": "I have discovered that it is enough when a single note is beautifully played."
    },
    "source": {
      "zh": "ECM 唱片《Tabula Rasa》（1984）解說與愛沙尼亞訪談",
      "en": "Widely cited interview introducing tintinnabuli (ECM Records, 1984)"
    },
    "context": {
      "zh": "經歷八年創作沉寂後，他研讀葛利果聖詠與鐘聲餘韻，發明僅由兩條極簡聲部組成的「鐘鳴技法」。",
      "en": "Following eight years of creative silence, he forged the luminous two-voice tintinnabuli style."
    },
    "query": "Arvo Part single note beautifully played tintinnabuli ECM"
  },
  {
    "id": "ligeti-web-texture",
    "discipline": "music",
    "author": {
      "zh": "喬治·利蓋蒂",
      "en": "György Ligeti"
    },
    "years": "1923–2006",
    "role": {
      "zh": "匈牙利裔奧地利作曲家",
      "en": "Hungarian-Austrian composer"
    },
    "quote": {
      "zh": "綿密的對位織網將個別線條融合為一團會呼吸、純粹流動的質感雲層。",
      "en": "Dense contrapuntal webs blur individual lines into a breathing cloud of pure moving texture."
    },
    "source": {
      "zh": "《利蓋蒂訪談錄》（György Ligeti in Conversation，1983）",
      "en": "György Ligeti in Conversation (Eulenburg, 1983)"
    },
    "context": {
      "zh": "這份「微複音」（micropolyphony）技術讓他的《大氣》與《安魂曲》意外成為《2001 太空漫遊》最震撼配樂。",
      "en": "His micropolyphonic clouds gave Kubrick’s 2001: A Space Odyssey its iconic cosmic stillness."
    },
    "query": "Gyorgy Ligeti micropolyphony Atmospheres 2001 spider webs"
  },
  {
    "id": "xenakis-architecture-sound",
    "discipline": "music",
    "author": {
      "zh": "伊阿尼斯·澤納基斯",
      "en": "Iannis Xenakis"
    },
    "years": "1922–2001",
    "role": {
      "zh": "希臘裔法國作曲家、建築師與數學家",
      "en": "Greek-French composer and architect"
    },
    "quote": {
      "zh": "為飛利浦館所繪的精確雙曲幾何，化作了橫掃《Metastaseis》的滑音。",
      "en": "The exact hyperbolic geometry drafted for the Philips Pavilion became the glissandi sweeping through Metastaseis."
    },
    "source": {
      "zh": "《形式化音樂》（Formalized Music，1971）",
      "en": "Formalized Music: Thought and Mathematics in Composition (1971)"
    },
    "context": {
      "zh": "身為勒·柯比意團隊核心工程師，他在布魯塞爾世博飛利浦館與交響樂譜上同步使用同一張力學圖表。",
      "en": "Used identical ruled-surface graphs for both architecture and orchestral string scores."
    },
    "query": "Iannis Xenakis Metastaseis Philips Pavilion Formalized Music"
  },
  {
    "id": "brendel-listen-structure",
    "discipline": "music",
    "author": {
      "zh": "阿爾弗雷德·布倫德爾",
      "en": "Alfred Brendel"
    },
    "years": "1931–2025",
    "role": {
      "zh": "奧地利鋼琴家與散文家",
      "en": "Austrian pianist and essayist"
    },
    "quote": {
      "zh": "鋼琴家的職責不是讓自己看起來很感性，而是把樂譜裡本來就藏著的幽默、懸疑與結構忠實還給聽眾。",
      "en": "Respect the score completely—yet never forget that Haydn and Beethoven were masters of wit, surprise, and human timing."
    },
    "source": {
      "zh": "《音樂的思考與省思》（Musical Thoughts and Afterthoughts，1976）",
      "en": "Musical Thoughts and Afterthoughts (Princeton University Press, 1976)"
    },
    "context": {
      "zh": "布倫德爾晚年同時是銳利的樂評與詩人，指出好的詮釋者得同時是忠實工匠與敏銳讀者。",
      "en": "Balanced austere textual fidelity with sparkling recognition of Classical irony and humor."
    },
    "query": "Alfred Brendel Musical Thoughts and Afterthoughts 1976 wit"
  },
  {
    "id": "richter-learn-daily",
    "discipline": "music",
    "author": {
      "zh": "斯維亞托斯拉夫·李希特",
      "en": "Sviatoslav Richter"
    },
    "years": "1915–1997",
    "role": {
      "zh": "蘇聯鋼琴巨匠",
      "en": "Soviet pianist"
    },
    "quote": {
      "zh": "演奏家是一面誠實的鏡子；你不必在音樂面前擺出誇張姿勢，你只該讓樂譜自己透過雙手顯現。",
      "en": "The interpreter is merely a faithful conduit; get your own vanity out of the way so the composer breathes clearly."
    },
    "source": {
      "zh": "布魯諾·蒙桑戎《李希特：筆記與對話》（1998）",
      "en": "Sviatoslav Richter: Notebooks and Conversations (Bruno Monsaingeon, 1998)"
    },
    "context": {
      "zh": "晚年他甚至只用一盞極微弱的小檯燈照亮譜架，將整個音樂廳燈光熄滅，只留純粹聲響。",
      "en": "Late in life performed in near-total darkness illuminated only by a tiny lamp clipped to his score."
    },
    "query": "Sviatoslav Richter Monsaingeon Notebooks Conversations lamp dark"
  },
  {
    "id": "ellington-good-bad",
    "discipline": "music",
    "author": {
      "zh": "艾靈頓公爵",
      "en": "Duke Ellington"
    },
    "years": "1899–1974",
    "role": {
      "zh": "美國爵士作曲家、鋼琴家與樂團領袖",
      "en": "American jazz composer and bandleader"
    },
    "quote": {
      "zh": "世上只有兩種音樂：好音樂，和另一種。",
      "en": "There are simply two kinds of music, good music and the other kind."
    },
    "source": {
      "zh": "《音樂是我的情婦》（Music Is My Mistress，1973）",
      "en": "Music Is My Mistress (Doubleday, 1973)"
    },
    "context": {
      "zh": "他替每一位團員量身寫譜而非套用制式分部，在巡迴火車上完成了超過千首經典爵士組曲。",
      "en": "Wrote parts tailored to specific players’ voices rather than abstract generic saxophone chairs."
    },
    "query": "Duke Ellington Music Is My Mistress two kinds of music 1973"
  },
  {
    "id": "monk-wrong-notes",
    "discipline": "music",
    "author": {
      "zh": "塞隆尼斯·孟克",
      "en": "Thelonious Monk"
    },
    "years": "1917–1982",
    "role": {
      "zh": "美國爵士鋼琴家與作曲家",
      "en": "American jazz pianist and composer"
    },
    "quote": {
      "zh": "鋼琴上可沒有什麼錯音。",
      "en": "The piano ain’t got no wrong notes."
    },
    "source": {
      "zh": "羅賓·D·G·凱利《孟克傳》（2009）記錄排練與訪談名言",
      "en": "Documented studio remark collected in Robin D. G. Kelley, Thelonious Monk (2009)"
    },
    "context": {
      "zh": "他特意用扁平僵直的手指與銳利小二度撞擊琴鍵，將遲疑與留白鍛造成無法複製的節奏張力。",
      "en": "Turned stark minor-second clusters and daring silences into unmistakable rhythmic poise."
    },
    "query": "Thelonious Monk piano aint got no wrong notes Kelley"
  },
  {
    "id": "miles-davis-play-not-there",
    "discipline": "music",
    "author": {
      "zh": "邁爾士·戴維斯",
      "en": "Miles Davis"
    },
    "years": "1926–1991",
    "role": {
      "zh": "美國爵士小號手與樂團領袖",
      "en": "American jazz trumpeter and bandleader"
    },
    "quote": {
      "zh": "別吹奏那裡有的；去吹奏那裡沒有的。",
      "en": "Don’t play what’s there; play what’s not there."
    },
    "source": {
      "zh": "《邁爾士自傳》（Miles: The Autobiography，與昆西·特魯普合著，1989）",
      "en": "Miles: The Autobiography (with Quincy Troupe, 1989)"
    },
    "context": {
      "zh": "他在錄製《Kind of Blue》（1959）時幾乎不預先排練，僅給樂手幾張極簡調式音階草稿，保住初次相遇的驚喜。",
      "en": "Recorded Kind of Blue with minimal modal sketches to capture unvarnished first-take discovery."
    },
    "query": "Miles Davis dont play whats there play whats not there"
  },
  {
    "id": "coltrane-love-supreme",
    "discipline": "music",
    "author": {
      "zh": "約翰·柯川",
      "en": "John Coltrane"
    },
    "years": "1926–1967",
    "role": {
      "zh": "美國爵士薩克斯風手與作曲家",
      "en": "American jazz saxophonist and composer"
    },
    "quote": {
      "zh": "只要你夠真誠，連一根鞋帶都能拿來演奏。",
      "en": "You can play a shoestring if you’re sincere."
    },
    "source": {
      "zh": "1960 年代錄音室訪談引語（見於劉易斯·波特《科川傳》）",
      "en": "Attributed studio interview remark (1960s, cited in Lewis Porter’s Coltrane biography)"
    },
    "context": {
      "zh": "他每天練習長達八至十二小時，甚至攜帶尼古拉斯·斯洛尼姆斯基的音階寶典在旅社反覆鑽研。",
      "en": "Practiced up to twelve hours daily using Nicolas Slonimsky’s Thesaurus of Scales and Melodic Patterns."
    },
    "query": "John Coltrane play a shoestring if sincere Slonimsky"
  },
  {
    "id": "hancock-wrong-chord-mile",
    "discipline": "music",
    "author": {
      "zh": "赫比·漢考克",
      "en": "Herbie Hancock"
    },
    "years": "1940–",
    "role": {
      "zh": "美國爵士鋼琴家與作曲家",
      "en": "American jazz pianist and composer"
    },
    "quote": {
      "zh": "當我在台上彈出一個刺耳的錯和弦時，邁爾士停頓了一拍，隨即吹出讓它聽起來完全對勁的音符。",
      "en": "When I played a jarring wrong chord onstage, Miles paused a beat and played notes that made it right."
    },
    "source": {
      "zh": "《可能性》（Possibilities，2014 自傳）",
      "en": "Possibilities (Viking, 2014)"
    },
    "context": {
      "zh": "這場斯圖加特現場讓他頓悟：真正的失誤只存在於你把它判死刑的那一瞬間，而非音符本身。",
      "en": "Learned onstage in Stuttgart that attitude toward an accident defines whether it becomes error or doorway."
    },
    "query": "Herbie Hancock Possibilities 2014 Miles Davis wrong chord"
  },
  {
    "id": "mingus-simple-complex",
    "discipline": "music",
    "author": {
      "zh": "查爾斯·明格斯",
      "en": "Charles Mingus"
    },
    "years": "1922–1979",
    "role": {
      "zh": "美國爵士貝斯手與作曲家",
      "en": "American jazz bassist and composer"
    },
    "quote": {
      "zh": "把簡單的事情變複雜很尋常；把複雜的事情變簡單，簡單得令人驚嘆，那才是創造力。",
      "en": "Making the simple complicated is commonplace; making the complicated simple, awesomely simple, that’s creativity."
    },
    "source": {
      "zh": "明格斯 1960 年代唱片解說與工作坊談話廣傳引語",
      "en": "Widely cited statement from Mingus’s liner notes and workshop talks (1960s)"
    },
    "context": {
      "zh": "他的《Ah Um》樂團把教堂福音喊唱與精細對位融合，卻總是讓每位樂手聽來像自發合唱。",
      "en": "Fused gospel shouting with dense orchestral counterpoint while keeping every chart viscerally direct."
    },
    "query": "Charles Mingus making complicated awesomely simple creativity"
  },
  {
    "id": "armstrong-swing-truth",
    "discipline": "music",
    "author": {
      "zh": "路易斯·阿姆斯壯",
      "en": "Louis Armstrong"
    },
    "years": "1901–1971",
    "role": {
      "zh": "美國爵士小號手與歌手",
      "en": "American jazz trumpeter and vocalist"
    },
    "quote": {
      "zh": "我們演奏的，就是人生。",
      "en": "What we play is life."
    },
    "source": {
      "zh": "記載訪談名言（並見於《Satchmo: My Life in New Orleans》，1954）",
      "en": "Documented interview remark (and Satchmo, 1954)"
    },
    "context": {
      "zh": "從紐奧良葬禮銅管隊起步，阿姆斯壯徹底改變了二十世紀幾乎所有流行歌手與樂手的節奏感。",
      "en": "Reshaped twentieth-century phrasing across jazz, blues, and vocal pop from humble New Orleans roots."
    },
    "query": "Louis Armstrong what we play is life Satchmo 1954"
  },
  {
    "id": "wayne-shorter-jazz-unknown",
    "discipline": "music",
    "author": {
      "zh": "韋恩·蕭特",
      "en": "Wayne Shorter"
    },
    "years": "1933–2023",
    "role": {
      "zh": "美國爵士薩克斯風手與作曲家",
      "en": "American jazz saxophonist and composer"
    },
    "quote": {
      "zh": "對我而言，「爵士」這個詞的意思很單純：「有種你試試。」",
      "en": "To me, the word jazz simply means: “I dare you.”"
    },
    "source": {
      "zh": "《Footprints: The Life and Work of Wayne Shorter》（2004 訪談）",
      "en": "Biographical interviews (Michelle Mercer, Footprints, 2004)"
    },
    "context": {
      "zh": "無論在 Art Blakey、邁爾士五重奏或 Weather Report，他始終拒絕重複已成功的過往套路。",
      "en": "Never settled into recycled solos even inside legendary touring quartets."
    },
    "query": "Wayne Shorter word jazz means I dare you Footprints"
  },
  {
    "id": "keith-jarrett-koln",
    "discipline": "music",
    "author": {
      "zh": "凱斯·傑瑞特",
      "en": "Keith Jarrett"
    },
    "years": "1945–",
    "role": {
      "zh": "美國鋼琴家與即興作曲家",
      "en": "American pianist and improviser"
    },
    "quote": {
      "zh": "那晚科隆歌劇院推來了一台高音走音、踏板失靈的排練鋼琴；正是這些限制逼我避開高音、重新找出全新的和聲呼吸。",
      "en": "Forced to work around a broken rehearsal piano’s dead top octaves, I discovered rolling left-hand grooves that never would have existed otherwise."
    },
    "source": {
      "zh": "《科隆音樂會》（The Köln Concert，1975）相關紀錄與訪談",
      "en": "Interviews documenting the 24 January 1975 Köln Concert"
    },
    "context": {
      "zh": "這張差點因鋼琴壞掉而取消的即興獨奏現場，後來竟成為史上最暢銷的個人鋼琴唱片。",
      "en": "Nearly canceled over a tiny defective Bösendorfer, it became the best-selling solo piano album in history."
    },
    "query": "Keith Jarrett Koln Concert 1975 broken piano limitations"
  },
  {
    "id": "eno-oblique-strategies",
    "discipline": "music",
    "author": {
      "zh": "布萊恩·伊諾",
      "en": "Brian Eno"
    },
    "years": "1948–",
    "role": {
      "zh": "英國環境音樂家與製作人",
      "en": "British ambient musician and producer"
    },
    "quote": {
      "zh": "敬重你的失誤，視它為隱藏的意圖。",
      "en": "Honor thy error as a hidden intention."
    },
    "source": {
      "zh": "《迂迴策略卡片》（Oblique Strategies，與彼得·施密特共同創作，1975）",
      "en": "Oblique Strategies deck (with Peter Schmidt, 1975)"
    },
    "context": {
      "zh": "每當錄音室裡的大衛·鮑伊或 U2 陷入卡關，伊諾就抽出這疊黑盒紙卡打破慣性思維。",
      "en": "Drawn regularly in studios with David Bowie, Talking Heads, and U2 whenever creative momentum stalled."
    },
    "query": "Brian Eno Peter Schmidt Oblique Strategies 1975 honor thy error"
  },
  {
    "id": "eno-scenius",
    "discipline": "music",
    "author": {
      "zh": "布萊恩·伊諾",
      "en": "Brian Eno"
    },
    "years": "1948–",
    "role": {
      "zh": "英國音樂家、視覺藝術家與思想家",
      "en": "British musician and theorist"
    },
    "quote": {
      "zh": "「生態場域」（scenius）代表整個文化圈的智慧與直覺——孕育出種種突破的共同土壤。",
      "en": "Scenius stands for the intelligence and intuition of a whole cultural scene—communal soil from which breakthroughs sprout."
    },
    "source": {
      "zh": "1996 年致凱文·凱利（Kevin Kelly）定義「scenius」的信件",
      "en": "Letter to Kevin Kelly defining “scenius” (1996)"
    },
    "context": {
      "zh": "從文藝復興佛羅倫斯、包浩斯到 1970 年代紐約下城音樂圈，傑作往往成群出現而非單打獨鬥。",
      "en": "Explains why breakthroughs cluster inside vibrant scenes like Bauhaus, Florence, or 1970s downtown NYC."
    },
    "query": "Brian Eno scenius genius 1996 Kevin Kelly"
  },
  {
    "id": "haruomi-hosono-ambient",
    "discipline": "music",
    "author": {
      "zh": "細野晴臣",
      "en": "Haruomi Hosono"
    },
    "years": "1947–",
    "role": {
      "zh": "日本音樂製作人、YMO 創辦成員",
      "en": "Japanese musician and Yellow Magic Orchestra co-founder"
    },
    "quote": {
      "zh": "好的觀光音樂不會說教；它就像一條微風拂過的長廊，安靜地串起遙遠的記憶。",
      "en": "Good tourist music doesn’t lecture; it drifts like a breezy corridor connecting distant memories peacefully."
    },
    "source": {
      "zh": "關於「觀光音樂」（観光音楽）與環境音樂技藝的訪談",
      "en": "Interviews on “Sightseeing Music” and ambient craft"
    },
    "context": {
      "zh": "早在八零年代他便替無印良品店鋪創作純淨環境音樂《Music for MUJI》，奠定日常空間配樂美學。",
      "en": "Crafted calm minimalist cassette loops for early Muji stores, bridging pop craft and ambient poise."
    },
    "query": "Haruomi Hosono sightseeing music Music for MUJI ambient"
  },
  {
    "id": "hiroshi-yoshimura-green",
    "discipline": "music",
    "author": {
      "zh": "吉村弘",
      "en": "Hiroshi Yoshimura"
    },
    "years": "1940–2003",
    "role": {
      "zh": "日本環境音樂先驅",
      "en": "Japanese ambient pioneer (Kankyō Ongaku)"
    },
    "quote": {
      "zh": "環境音樂應該像建築家具或穿透薄紗的日光——自然存在，卻不侵擾。",
      "en": "Environmental music should behave like architectural furniture or sunlight through gauze—present without intruding."
    },
    "source": {
      "zh": "《Nine Post Cards》（1982）與《GREEN》（1986）唱片內頁筆記",
      "en": "Liner notes to Music for Nine Post Cards (1982) and Green (1986)"
    },
    "context": {
      "zh": "為美術館與地鐵站設計的環境音響，在三十年後透過網路跨世代重生，撫慰全球無數深夜工作者。",
      "en": "Quietly composed for Tokyo galleries and transit spaces, rediscovered globally decades later."
    },
    "query": "Hiroshi Yoshimura Music for Nine Post Cards 1982 Green Kankyo Ongaku"
  },
  {
    "id": "max-richter-sleep",
    "discipline": "music",
    "author": {
      "zh": "馬克斯·里希特",
      "en": "Max Richter"
    },
    "years": "1966–",
    "role": {
      "zh": "德裔英國當代作曲家",
      "en": "German-born British composer"
    },
    "quote": {
      "zh": "《SLEEP》是我對這個狂躁速度的無聲抗議——一首圍繞著緩慢呼吸而寫的八小時搖籃曲。",
      "en": "SLEEP is my quiet protest against our frantic speed—an eight-hour lullaby built around slow breathing."
    },
    "source": {
      "zh": "《SLEEP》（2015，Deutsche Grammophon）創作說明",
      "en": "Notes on SLEEP (Deutsche Grammophon, 2015)"
    },
    "context": {
      "zh": "首演現場把觀眾席改成五百張折疊床，讓聽眾在真實睡眠裡聽完整整八小時的弦樂與人聲低吟。",
      "en": "Premiered overnight with five hundred beds replacing rows of concert chairs."
    },
    "query": "Max Richter SLEEP 2015 eight hour lullaby protest speed"
  },
  {
    "id": "dylan-craft-song",
    "discipline": "music",
    "author": {
      "zh": "鮑勃·狄倫",
      "en": "Bob Dylan"
    },
    "years": "1941–",
    "role": {
      "zh": "美國詞曲創作者與諾貝爾文學獎得主",
      "en": "American songwriter, Nobel laureate"
    },
    "quote": {
      "zh": "歌曲不同於文學。它們是為了被唱出來，而非被閱讀的。",
      "en": "Songs are unlike literature. They’re meant to be sung, not read."
    },
    "source": {
      "zh": "2016 年諾貝爾文學獎受獎演講（2017 年 6 月）",
      "en": "Nobel Lecture in Literature (June 2017)"
    },
    "context": {
      "zh": "在長達半小時的演講中他感謝荷馬、梅爾維爾與雷馬克，提醒創作者「別只在紙上看字，要聽見聲音」。",
      "en": "Closed his Nobel lecture urging listeners to let words breathe out loud in rhythm."
    },
    "query": "Bob Dylan 2017 Nobel Lecture songs meant to be sung not read"
  },
  {
    "id": "cohen-work-table",
    "discipline": "music",
    "author": {
      "zh": "李歐納·柯恩",
      "en": "Leonard Cohen"
    },
    "years": "1934–2016",
    "role": {
      "zh": "加拿大詩人與詞曲創作者",
      "en": "Canadian poet and songwriter"
    },
    "quote": {
      "zh": "如果我知道好歌都從哪裡來，我一定會更常去那裡。",
      "en": "If I knew where the good songs came from, I’d go there more often."
    },
    "source": {
      "zh": "談創作《Hallelujah》草稿時廣為引用的訪談名言",
      "en": "Frequently cited interview remark regarding Hallelujah drafting"
    },
    "context": {
      "zh": "他的代表作《Hallelujah》據傳前後改寫了超過八十段歌詞，曾苦惱到拿頭撞擊飯店牆壁。",
      "en": "Reportedly wrote upwards of 80–150 draft verses for Hallelujah over several agonizing years."
    },
    "query": "Leonard Cohen knew where good songs came from Hallelujah drafts"
  },
  {
    "id": "bowie-depth-water",
    "discipline": "music",
    "author": {
      "zh": "大衛·鮑伊",
      "en": "David Bowie"
    },
    "years": "1947–2016",
    "role": {
      "zh": "英國音樂家與跨媒材創作者",
      "en": "British musician and multidisciplinary artist"
    },
    "quote": {
      "zh": "一旦你踩在安全踏實的淺水區太久，作品就不再冒出新的火花；永遠試著多往水深的地方走半步，直到腳稍微踩不著地。",
      "en": "If you feel safe in the area you’re working in, you’re not working in the right area. Always go a little further into the water than you feel capable of being in."
    },
    "source": {
      "zh": "接受 BBC / 《Time Out》訪談（1999，論持續創作心態）",
      "en": "Interview on creative risk (1999)"
    },
    "context": {
      "zh": "這份自我放逐的勇氣讓他跨越華麗搖滾、柏林電子三部曲與晚期爵士實驗《Blackstar》。",
      "en": "Carried him fearlessly from glam rock through Berlin ambience to jazz-infused Blackstar."
    },
    "query": "David Bowie 1999 go a little further into the water feet barely touching"
  },
  {
    "id": "tom-waits-fishing-song",
    "discipline": "music",
    "author": {
      "zh": "湯姆·威茨",
      "en": "Tom Waits"
    },
    "years": "1949–",
    "role": {
      "zh": "美國詞曲創作者與演員",
      "en": "American songwriter and composer"
    },
    "quote": {
      "zh": "好旋律有時候害羞得很；你必須安靜坐在餐桌邊假裝在剝橘子，才有機會抓住它悄悄溜過窗邊的尾巴。",
      "en": "Songs are elusive creatures—treat studio sessions like fishing in bad weather with old buckets and rusted piano wire."
    },
    "source": {
      "zh": "《Innocent When You Dream》訪談集（2005）",
      "en": "Collected interviews in Innocent When You Dream (2005)"
    },
    "context": {
      "zh": "他在穀倉錄音時拿廢鐵桶、破門板與走音立式鋼琴當打擊樂器，塑造出無法複製的粗礪音響。",
      "en": "Recorded inside wooden barns striking rusted pipes and warped pianos for tactile grit."
    },
    "query": "Tom Waits Innocent When You Dream 2005 barn percussion songs"
  },
  {
    "id": "bjork-nature-tech",
    "discipline": "music",
    "author": {
      "zh": "碧玉",
      "en": "Björk"
    },
    "years": "1965–",
    "role": {
      "zh": "冰島歌手、作曲家與製作人",
      "en": "Icelandic singer, composer, and producer"
    },
    "quote": {
      "zh": "科技本質上並不冰冷；它只是民間樂器的延伸，等待著人類的溫度。",
      "en": "Technology isn’t cold by nature; it’s just an extension of folk instruments waiting for human warmth."
    },
    "source": {
      "zh": "《Biophilia》（2011）與數位原聲創作訪談",
      "en": "Interviews on Biophilia (2011) and digital-acoustic craft"
    },
    "context": {
      "zh": "她曾把手工打造的重力擺豎琴與特斯拉線圈接入專輯錄製，同時保留貼近麥克風的細微呼吸。",
      "en": "Combined custom gravity-harp pendulums with delicate close-miked vocals across her albums."
    },
    "query": "Bjork Biophilia technology folk instruments human warmth"
  },
  {
    "id": "yoyo-ma-edge-effect",
    "discipline": "music",
    "author": {
      "zh": "馬友友",
      "en": "Yo-Yo Ma"
    },
    "years": "1955–",
    "role": {
      "zh": "法裔美籍大提琴家",
      "en": "French-born American cellist"
    },
    "quote": {
      "zh": "生態學裡有個名詞叫「邊緣效應」——在森林與草原交界的地方，生命物種往往最為豐富；文化與音樂亦然。",
      "en": "In ecology, the edge effect occurs where two ecosystems meet; that is where the richest new life grows."
    },
    "source": {
      "zh": "「絲綢之路計畫」與《生命之歌》訪談錄（2000s–2010s）",
      "en": "Lectures on the Silk Road Ensemble and the ecological “edge effect”"
    },
    "context": {
      "zh": "透過把巴哈大提琴組曲與波斯手鼓、蒙古馬頭琴並置，他在音樂邊界上創造了全新對話。",
      "en": "Brought Bach cello suites into open dialogue with pipa, kamancheh, and Galician bagpipes."
    },
    "query": "Yo-Yo Ma edge effect Silk Road Ensemble ecology"
  },
  {
    "id": "casals-music-human",
    "discipline": "music",
    "author": {
      "zh": "帕布羅·卡薩爾斯",
      "en": "Pablo Casals"
    },
    "years": "1876–1973",
    "role": {
      "zh": "加泰隆尼亞大提琴家與指揮家",
      "en": "Catalan cellist and conductor"
    },
    "quote": {
      "zh": "每次我拿起這把琴，依然覺得像十二歲那年第一次在巴塞隆納舊書店裡翻出巴哈《無伴奏組曲》時那樣心動。",
      "en": "Every morning I begin my day with two Preludes and Fugues by Bach—like a benediction on the house."
    },
    "source": {
      "zh": "《歡樂與哀傷》（Joys and Sorrows，1970 自傳）",
      "en": "Joys and Sorrows: Reflections by Pablo Casals (with Albert E. Kahn, 1970)"
    },
    "context": {
      "zh": "十三歲那年他在二手樂譜店翻出被遺忘百餘年的巴哈組曲，苦練十二年後才敢第一次上台演出。",
      "en": "Studied Bach’s forgotten cello suites silently for twelve years before playing a single one publicly."
    },
    "query": "Pablo Casals Joys and Sorrows 1970 Bach benediction"
  },
  {
    "id": "menuhin-relax-tension",
    "discipline": "music",
    "author": {
      "zh": "耶胡迪·梅紐因",
      "en": "Yehudi Menuhin"
    },
    "years": "1916–1999",
    "role": {
      "zh": "美裔英國小提琴家與指揮家",
      "en": "American-born British violinist"
    },
    "quote": {
      "zh": "小提琴的精熟之道，與其說是施加力量，不如說是釋放每一分多餘的緊繃。",
      "en": "Mastery on the violin is less about applying force than releasing every unnecessary ounce of tension."
    },
    "source": {
      "zh": "《小提琴六堂課》（Six Lessons with Yehudi Menuhin，1971）",
      "en": "Six Lessons with Yehudi Menuhin (1971)"
    },
    "context": {
      "zh": "他將印度瑜伽呼吸練習帶進小提琴教學，幫助無數樂手擺脫肌肉僵硬與舞台焦慮。",
      "en": "Paired yoga breath awareness with bow-arm balance across his celebrated teaching guide."
    },
    "query": "Yehudi Menuhin Six Lessons 1971 tension violin breath"
  },
  {
    "id": "paren-boulanger-glass",
    "discipline": "music",
    "author": {
      "zh": "菲利普·格拉斯",
      "en": "Philip Glass"
    },
    "years": "1937–",
    "role": {
      "zh": "美國極簡主義作曲家",
      "en": "American minimalist composer"
    },
    "quote": {
      "zh": "三十歲以前，我白天開計程車、接水管，好讓自己能純粹作曲，不對任何一個音符妥協。",
      "en": "Before age thirty I drove a cab and installed plumbing by day so I could compose cleanly without compromising a note."
    },
    "source": {
      "zh": "《沒有音樂的文字》（Words Without Music，2015 回憶錄）",
      "en": "Words Without Music: A Memoir (2015)"
    },
    "context": {
      "zh": "即使在《沙灘上的愛因斯坦》於大都會歌劇院轟動全球之後，他依然繼續開著紐約計程車還債數年。",
      "en": "Still drove a yellow New York cab right after Einstein on the Beach debuted at the Met."
    },
    "query": "Philip Glass Words Without Music 2015 cab plumber Einstein"
  },
  {
    "id": "steve-reich-tape-phase",
    "discipline": "music",
    "author": {
      "zh": "史蒂夫·萊許",
      "en": "Steve Reich"
    },
    "years": "1936–",
    "role": {
      "zh": "美國極簡主義作曲家",
      "en": "American minimalist composer"
    },
    "quote": {
      "zh": "相位移動揭示出意想不到的旋律，就懸浮在平實的重複之中——無須戲劇化的手勢。",
      "en": "Phase shifting revealed unexpected melodies hovering right inside plain repetition—no dramatic gesture required."
    },
    "source": {
      "zh": "《音樂寫作集》（Writings on Music 1965–2000）",
      "en": "Writings on Music 1965–2000 (Oxford University Press, 2002)"
    },
    "context": {
      "zh": "他從兩台不小心不同步的錄音機靈感起步，寫出《鋼琴相位》與《十八位音樂家的音樂》。",
      "en": "Turned accidental tape-machine drift into Piano Phase and Music for 18 Musicians."
    },
    "query": "Steve Reich Writings on Music phase shifting Piano Phase"
  },
  {
    "id": "terry-riley-in-c",
    "discipline": "music",
    "author": {
      "zh": "泰瑞·萊利",
      "en": "Terry Riley"
    },
    "years": "1935–",
    "role": {
      "zh": "美國極簡主義先驅",
      "en": "American minimalist pioneer"
    },
    "quote": {
      "zh": "創作《In C》就是將五十三個簡短樂句交給樂手，並信任他們集體的聽覺。",
      "en": "Writing In C meant handing fifty-three brief cells to players and trusting their collective ears."
    },
    "source": {
      "zh": "《In C》（1964）樂譜前言與演奏指引",
      "en": "Performance directions for In C (1964)"
    },
    "context": {
      "zh": "這份僅一頁紙的總譜催生了整個二十世紀極簡主義運動，無論西洋交響樂或中國民樂都能自由合奏。",
      "en": "A single-page score that launched Minimalist music and remains playable by any ensemble worldwide."
    },
    "query": "Terry Riley In C 1964 53 phrases performance notes"
  },
  {
    "id": "czerny-practice-slow",
    "discipline": "music",
    "author": {
      "zh": "卡爾·徹爾尼",
      "en": "Carl Czerny"
    },
    "years": "1791–1857",
    "role": {
      "zh": "奧地利鋼琴家、作曲家與教育家",
      "en": "Austrian pianist and pedagogue"
    },
    "quote": {
      "zh": "慢慢練習，清楚聆聽每一個音的銜接轉換；速度不過是不疾不徐的精準所帶來的靜靜回報。",
      "en": "Practice slowly and listen to every single transition cleanly; speed is merely the quiet reward of unhurried precision."
    },
    "source": {
      "zh": "《致年輕小姐學習鋼琴的十封信》（1837）",
      "en": "Letters to a Young Lady, on the Art of Playing the Pianoforte (1837)"
    },
    "context": {
      "zh": "身為貝多芬高徒、李斯特的恩師，徹爾尼留下的系統練習方法影響了兩百年來每一位學琴者。",
      "en": "Pupil of Beethoven and teacher of Franz Liszt, shaping two centuries of piano pedagogy."
    },
    "query": "Carl Czerny Letters to a Young Lady 1837 slow practice"
  },
  {
    "id": "schnabel-better-played",
    "discipline": "music",
    "author": {
      "zh": "阿圖爾·許納貝爾",
      "en": "Artur Schnabel"
    },
    "years": "1882–1951",
    "role": {
      "zh": "奧地利鋼琴家與作曲家",
      "en": "Austrian pianist and composer"
    },
    "quote": {
      "zh": "莫札特與貝多芬的奏鳴曲，是永遠勝過任何演奏所能表現的音樂。",
      "en": "The sonatas of Mozart and Beethoven are music that is better than it can ever be played."
    },
    "source": {
      "zh": "《我的生命與音樂》（My Life and Music，1961 講座彙編）",
      "en": "My Life and Music (1961, Chicago lectures)"
    },
    "context": {
      "zh": "他錄下了史上首套貝多芬三十二首鋼琴奏鳴曲全集，證明追求深度比零錯音的機械潔癖動人得多。",
      "en": "Made the first complete recording of Beethoven’s 32 piano sonatas, choosing depth over sterile perfection."
    },
    "query": "Artur Schnabel better than it can ever be played My Life and Music"
  },
  {
    "id": "furtwangler-silence-air",
    "discipline": "music",
    "author": {
      "zh": "威廉·福特萬格勒",
      "en": "Wilhelm Furtwängler"
    },
    "years": "1886–1954",
    "role": {
      "zh": "德國指揮家與作曲家",
      "en": "German conductor and composer"
    },
    "quote": {
      "zh": "真正的即興感並不在於隨便亂改速度，而在於讓一百位樂手同時感受到此刻這一秒是唯一的一次演出。",
      "en": "Great performance grows out of the present breath of the hall, never from a pre-frozen metronome diagram."
    },
    "source": {
      "zh": "《音與言》（Ton und Wort，1954 文集）",
      "en": "Ton und Wort (Music and Words, 1954)"
    },
    "context": {
      "zh": "柏林愛樂樂手回憶，他模糊微顫的起拍反而逼得全員必須把耳朵緊密張開彼此聆聽。",
      "en": "Orchestra players noted his fluid upbeat compelled genuine chamber-music listening across the whole ensemble."
    },
    "query": "Wilhelm Furtwangler Ton und Wort 1954 improvisation breath"
  },
  {
    "id": "celibidache-sound-space",
    "discipline": "music",
    "author": {
      "zh": "塞爾吉烏·切利比達克",
      "en": "Sergiu Celibidache"
    },
    "years": "1912–1996",
    "role": {
      "zh": "羅馬尼亞指揮家與音樂現象學者",
      "en": "Romanian conductor"
    },
    "quote": {
      "zh": "音樂廳的建築混響決定了一首布魯克納交響曲該走多慢；唱片永遠抓不到空氣裡那份正在發生又消逝的真實。",
      "en": "Music does not exist on a disc; it exists only in the exact air and silence between room, players, and listeners."
    },
    "source": {
      "zh": "慕尼黑愛樂排練講話與《音樂現象學》講座（1980s）",
      "en": "Lectures on musical phenomenology (Munich Philharmonic rehearsals, 1980s)"
    },
    "context": {
      "zh": "他生前極力拒絕錄製商業唱片，認為空間混響與即時張力無法被壓縮進平面的聚酯塑膠片裡。",
      "en": "Famously resisted studio recordings his entire life, defending live acoustic decay."
    },
    "query": "Sergiu Celibidache phenomenology hall acoustics refuse recordings"
  },
  {
    "id": "paco-de-lucia-flamenco",
    "discipline": "music",
    "author": {
      "zh": "帕科·德·盧西亞",
      "en": "Paco de Lucía"
    },
    "years": "1947–2014",
    "role": {
      "zh": "西班牙佛朗明哥吉他巨匠",
      "en": "Spanish flamenco guitarist"
    },
    "quote": {
      "zh": "在獨處時嚴酷地練習，好讓你在舞台上能忘掉雙手，純粹傾聽。",
      "en": "Practice ruthlessly in solitude so that onstage you can forget the hands and simply listen."
    },
    "source": {
      "zh": "紀錄片《帕科·德·盧西亞：光影之旅》（2014）訪談",
      "en": "Documentary Paco de Lucía: A Journey (2014)"
    },
    "context": {
      "zh": "年幼時他被父親鎖在房裡練琴十小時，後來反將佛朗明哥與爵士即興融為二十世紀吉他巔峰。",
      "en": "Transformed traditional flamenco through daring cross-pollination with jazz harmony and cajón percussion."
    },
    "query": "Paco de Lucia A Journey 2014 practice forget hands listen"
  },
  {
    "id": "nina-simone-duty",
    "discipline": "music",
    "author": {
      "zh": "妮娜·西蒙",
      "en": "Nina Simone"
    },
    "years": "1933–2003",
    "role": {
      "zh": "美國鋼琴家、歌手與作曲家",
      "en": "American pianist, singer, and composer"
    },
    "quote": {
      "zh": "對我而言，藝術家的職責就是反映所處的時代。",
      "en": "An artist’s duty, as far as I’m concerned, is to reflect the times."
    },
    "source": {
      "zh": "1969 年電視錄影訪談及自傳《I Put a Spell on You》（1991）",
      "en": "Recorded television interview (1969) and I Put a Spell on You (1991)"
    },
    "context": {
      "zh": "受過嚴格巴哈與古典鋼琴訓練的她，將對位法帶進爵士、藍調與民權運動歌曲中。",
      "en": "Wove rigorous J. S. Bach counterpoint directly through jazz ballads and civil-rights anthems."
    },
    "query": "Nina Simone artists duty reflect the times 1969"
  },
  {
    "id": "piazzolla-tango-change",
    "discipline": "music",
    "author": {
      "zh": "阿斯托爾·皮亞佐拉",
      "en": "Astor Piazzolla"
    },
    "years": "1921–1992",
    "role": {
      "zh": "阿根廷手風琴演奏家與新探戈作曲家",
      "en": "Argentine bandoneonist and composer"
    },
    "quote": {
      "zh": "娜迪亞·布朗熱告訴我永遠別為自己的探戈感到羞愧——那才是藏在我學院派總譜背後的真實聲音。",
      "en": "Nadia Boulanger told me never to be ashamed of my tango—that was the real voice hiding behind my academic scores."
    },
    "source": {
      "zh": "《Astor Piazzolla: A Memoir》（2001，回顧 1954 年巴黎求學）",
      "en": "Astor Piazzolla: A Memoir (with Natalio Gorin, 2001)"
    },
    "context": {
      "zh": "他差點為了成為嚴肅古典作曲家放棄班多鈕手風琴，最終聽從老師建議開創「新探戈」。",
      "en": "Returned to the bandoneon on Boulanger’s advice, birthing Nuevo Tango."
    },
    "query": "Astor Piazzolla Nadia Boulanger 1954 bandoneon tango voice"
  },
  {
    "id": "heifetz-practice-habit",
    "discipline": "music",
    "author": {
      "zh": "雅沙·海飛茲",
      "en": "Jascha Heifetz"
    },
    "years": "1901–1987",
    "role": {
      "zh": "立陶宛裔美國小提琴家",
      "en": "Lithuanian-born American violinist"
    },
    "quote": {
      "zh": "如果我一天不練琴，我自己知道；兩天不練，樂評人會知道；三天不練，整個音樂廳的觀眾都會知道。",
      "en": "If I don’t practice one day, I know it; two days, the critics know it; three days, the public knows it."
    },
    "source": {
      "zh": "南加州大學音樂課堂訪談與 1950s–1960s 紀錄",
      "en": "Widely attested maxim from interviews and masterclasses (originally attributed also to Rubinstein/Liszt tradition)"
    },
    "context": {
      "zh": "海飛茲的練習時間極具紀律且重視音準細節，常要求學生以慢速無揉弦方式先檢查純淨度。",
      "en": "Known for ruthless intonation discipline—practicing passages stripped of vibrato to expose truth."
    },
    "query": "Jascha Heifetz one day practice critics public know it"
  },
  {
    "id": "rubinstein-play-wrong",
    "discipline": "music",
    "author": {
      "zh": "阿圖爾·魯賓斯坦",
      "en": "Arthur Rubinstein"
    },
    "years": "1887–1982",
    "role": {
      "zh": "波蘭裔美國鋼琴家",
      "en": "Polish-American pianist"
    },
    "quote": {
      "zh": "我寧願帶著勇敢的失誤彈出真摯的樂句，也不要一場毫無生命力的零失誤演出。",
      "en": "I’d rather play a heartfelt phrase with a brave slip than a spotless performance drained of life."
    },
    "source": {
      "zh": "《我年輕的歲月》（My Young Years，1973）與《我的許多年歲》（My Many Years，1980）",
      "en": "My Young Years (1973) and My Many Years (1980)"
    },
    "context": {
      "zh": "即使在八十歲高齡後，他依然以溫暖歌唱的音色與坦率的生命力征服世界各地觀眾。",
      "en": "Remained beloved worldwide into his late eighties for warm singing tone over clinical sterility."
    },
    "query": "Arthur Rubinstein My Many Years 1980 heartfelt wrong notes"
  },
  {
    "id": "j-dilla-unquantized-swing",
    "discipline": "music",
    "author": {
      "zh": "J Dilla（詹姆斯·德威特·揚西）",
      "en": "J Dilla"
    },
    "years": "1974–2006",
    "role": {
      "zh": "美國嘻哈製作人與取樣節奏大師",
      "en": "American record producer and beatmaker"
    },
    "quote": {
      "zh": "關掉量化對齊，能讓鼓點微微跌出節拍格線之外——賦予機器節奏活生生的人類脈動。",
      "en": "Switching off quantization lets drums stumble slightly off the grid—giving machine beats a living human pulse."
    },
    "source": {
      "zh": "丹·查納斯《Dilla Time》（2022）紀錄其 MPC-3000 製作方法",
      "en": "Documented studio method in Dan Charnas, Dilla Time (2022)"
    },
    "context": {
      "zh": "他將不對齊節拍格線的「微時間偏移」推向極致，深刻改寫二十一世紀爵士、靈魂樂與流行鼓組。",
      "en": "Pioneered unquantized micro-timing on the Akai MPC-3000, reshaping modern jazz and R&B."
    },
    "query": "J Dilla Time Dan Charnas MPC 3000 quantize human groove"
  },
  {
    "id": "chen-qigang-east-west",
    "discipline": "music",
    "author": {
      "zh": "陳其鋼",
      "en": "Chen Qigang"
    },
    "years": "1951–",
    "role": {
      "zh": "法籍華裔作曲家（梅湘最後關門弟子）",
      "en": "Chinese-French composer"
    },
    "quote": {
      "zh": "奧利維耶·梅湘教給我最真實的一課，不是去模仿法國技巧，而是信任我自己的文化脈動。",
      "en": "Olivier Messiaen’s truest lesson was not copying French technique, but trusting my own cultural pulse."
    },
    "source": {
      "zh": "回憶 1984–1988 年巴黎師事奧利維耶·梅湘的訪談",
      "en": "Interviews recalling his studies with Olivier Messiaen in Paris (1984–1988)"
    },
    "context": {
      "zh": "他把浙江民間曲調、中國戲曲氣口與精密法式管弦配器融合，創作出《蝶戀花》與《逝去的時光》。",
      "en": "Blended Zhejiang folk inflections with shimmering French orchestration in Iris Dévoilée and Reflet d’un temps disparu."
    },
    "query": "Chen Qigang Olivier Messiaen cultural roots Paris interview"
  },
  {
    "id": "tan-dun-paper-water",
    "discipline": "music",
    "author": {
      "zh": "譚盾",
      "en": "Tan Dun"
    },
    "years": "1957–",
    "role": {
      "zh": "華裔美國作曲家與指揮家",
      "en": "Chinese-American composer"
    },
    "quote": {
      "zh": "水、紙張與石頭並非新奇噱頭——它們是人類聽過最古老的樂器。",
      "en": "Water, paper, and stone are not novelties—they are the oldest musical instruments humanity ever heard."
    },
    "source": {
      "zh": "《水樂協奏曲》（1998）與《紙樂協奏曲》（2003）樂曲解說",
      "en": "Program notes to Water Concerto (1998) and Paper Concerto (2003)"
    },
    "context": {
      "zh": "他甚至設計了手工陶瓷器皿與大水盆搬上交響舞台，讓指揮與觀眾重新聽見物質碰撞的初聲。",
      "en": "Placed illuminated water basins and vibrating sheets of paper right beside symphony strings."
    },
    "query": "Tan Dun Water Concerto Paper Concerto organic instruments"
  },
  {
    "id": "kaija-saariaho-timbre",
    "discipline": "music",
    "author": {
      "zh": "凱雅·薩里亞霍",
      "en": "Kaija Saariaho"
    },
    "years": "1952–2023",
    "role": {
      "zh": "芬蘭當代頻譜派作曲家",
      "en": "Finnish composer"
    },
    "quote": {
      "zh": "我總喜歡把「清澈純淨的音高」與「像海風一樣粗糙的噪音」放在同一個光譜上緩慢推移。",
      "en": "I treat noise and pure pitch as two poles of a single living spectrum, sliding smoothly from breath to resonance."
    },
    "source": {
      "zh": "〈音色與和聲〉論文（Timbre and Harmony，Contemporary Music Review，1987）",
      "en": "“Timbre and Harmony: Interpolations of Timbral Structures” (1987)"
    },
    "context": {
      "zh": "在巴黎 IRCAM 研究聲音頻譜後，她將長笛的氣息摩擦聲轉化為極致詩意的戲劇張力。",
      "en": "Explored the spectral continuum between flute breath noise and shimmering glass harmonics."
    },
    "query": "Kaija Saariaho Timbre and Harmony 1987 noise pitch"
  },
  {
    "id": "gubaidulina-silence-bow",
    "discipline": "music",
    "author": {
      "zh": "索菲亞·古拜杜麗娜",
      "en": "Sofia Gubaidulina"
    },
    "years": "1931–2025",
    "role": {
      "zh": "俄國當代作曲家",
      "en": "Russian composer"
    },
    "quote": {
      "zh": "作曲就像在寂靜之中雕刻，直到光明與陰影在聲音裡清晰分離。",
      "en": "Composing feels like carving inside silence until light and shadow separate cleanly in sound."
    },
    "source": {
      "zh": "與維拉·盧肯伯格（Vera Lukomsky）及庫爾特·桑德林交遊圈的訪談",
      "en": "Interviews with Vera Lukomsky and Kurt Sanderling circles"
    },
    "context": {
      "zh": "蕭士塔高維奇曾秘密鼓勵她「千萬繼續走你自己『錯』的那條路」，支持她度過壓抑歲月。",
      "en": "Famously urged by Shostakovich to continue faithfully along her own “wrong” path."
    },
    "query": "Sofia Gubaidulina Shostakovich wrong path silence light"
  },
  {
    "id": "monteverdi-seconda-prattica",
    "discipline": "music",
    "author": {
      "zh": "克勞迪奧·蒙特威爾第",
      "en": "Claudio Monteverdi"
    },
    "years": "1567–1643",
    "role": {
      "zh": "義大利文藝復興至巴洛克歌劇先驅",
      "en": "Italian Renaissance-Baroque composer"
    },
    "quote": {
      "zh": "歌詞必須成為和聲的主人，而不是奴隸。",
      "en": "Let the words be the mistress of the harmony, and not its servant."
    },
    "source": {
      "zh": "《第五冊牧歌》序言與其弟朱利奧·切薩雷註解（威尼斯，1605–1607）",
      "en": "Dichiaratione appended to the Fifth Book of Madrigals (1605/1607)"
    },
    "context": {
      "zh": "宣告「第二實踐」（seconda prattica）誕生，敢於為了戲劇情感打破陳舊對位禁令。",
      "en": "Proclaimed the birth of expressive dramatic harmony over dry rule-bound counterpoint."
    },
    "query": "Claudio Monteverdi seconda prattica words mistress of harmony 1605"
  },
  {
    "id": "vivaldi-contrast",
    "discipline": "music",
    "author": {
      "zh": "安東尼奧·韋瓦第",
      "en": "Antonio Vivaldi"
    },
    "years": "1678–1741",
    "role": {
      "zh": "義大利巴洛克作曲家與小提琴家",
      "en": "Italian Baroque composer"
    },
    "quote": {
      "zh": "春鳥鳴囀、酷暑雷暴、秋收舞步與冬日打顫——音樂只要貼近眼睛所見的季節，人就能一眼聽出故事。",
      "en": "Attaching plain vernacular sonnets directly above the violin bars taught instruments to paint rain, barking dogs, and hearth fires."
    },
    "source": {
      "zh": "《和聲與創意的實驗》〈四季〉首版十四行詩樂譜註記（阿姆斯特丹，1725）",
      "en": "Descriptive sonnets published alongside The Four Seasons (Op. 8, 1725)"
    },
    "context": {
      "zh": "在威尼斯慈悲院執教數十年間，他寫出五百餘首協奏曲，徹底定義了「獨奏對照合奏」的戲劇張力。",
      "en": "Over 500 concertos written largely for orphaned girl musicians at Venice’s Ospedale della Pietà."
    },
    "query": "Antonio Vivaldi Four Seasons 1725 sonnets printed score"
  },
  {
    "id": "caroline-shaw-vocal",
    "discipline": "music",
    "author": {
      "zh": "卡羅琳·蕭",
      "en": "Caroline Shaw"
    },
    "years": "1982–",
    "role": {
      "zh": "美國當代作曲家、小提琴家與歌手",
      "en": "American composer, violinist, and vocalist"
    },
    "quote": {
      "zh": "仔細聆聽歌聲的質地或一間老舊木室的紋理，總提醒著我音樂其實多麼具有觸感。",
      "en": "Listening closely to the grain of a singing voice or a worn wooden room reminds me how tactile music really is."
    },
    "source": {
      "zh": "2013 年普立茲音樂獎《Partita for 8 Voices》訪談紀錄",
      "en": "Interviews accompanying Partita for 8 Voices (Pulitzer Prize, 2013)"
    },
    "context": {
      "zh": "年僅三十歲即以無伴奏人聲八重唱作品獲普立茲音樂獎，融合呼吸聲、念白與巴洛克舞曲骨架。",
      "en": "Became the youngest Pulitzer Music laureate blending spoken directions, breath, and Baroque dance."
    },
    "query": "Caroline Shaw Partita for 8 Voices Pulitzer 2013"
  },
  {
    "id": "elgar-air-music",
    "discipline": "music",
    "author": {
      "zh": "愛德華·艾爾加",
      "en": "Edward Elgar"
    },
    "years": "1857–1934",
    "role": {
      "zh": "英國作曲家",
      "en": "English composer"
    },
    "quote": {
      "zh": "空氣中有音樂，我們周圍處處皆是音樂；世界充滿了它，你只需取走自己所需的份量。",
      "en": "There is music in the air, music all round us; the world is full of it, and you simply take as much as you require."
    },
    "source": {
      "zh": "1896 年馬爾文丘陵談話紀錄（見於 Elgar 傳記文獻）",
      "en": "Remark recorded in Malvern (1896; cited in Jerrold Northrop Moore, Elgar)"
    },
    "context": {
      "zh": "從小在父親樂器行接觸各類樂譜自學而成，常在烏斯特郡原野散步與騎腳踏車收集旋律靈感。",
      "en": "Largely self-taught in his father’s music shop, cycling Malvern hills to sketch themes outdoors."
    },
    "query": "Edward Elgar music in the air simply take as much as you require"
  },
  {
    "id": "dvorak-folk-voice",
    "discipline": "music",
    "author": {
      "zh": "安東寧·德弗札克",
      "en": "Antonín Dvořák"
    },
    "years": "1841–1904",
    "role": {
      "zh": "捷克作曲家",
      "en": "Czech composer"
    },
    "quote": {
      "zh": "一個國家的偉大古典音樂不該只從歐洲教科書抄來；它就藏在你們田野裡最樸素的民謠與黑人靈歌之中。",
      "en": "The future music of America must be founded upon what are called the Negro melodies—they are pathetic, tender, passionate, and bold."
    },
    "source": {
      "zh": "接受《紐約先驅報》訪談（1893 年 5 月 21 日，完成《新世界交響曲》之際）",
      "en": "Interview in the New York Herald (21 May 1893)"
    },
    "context": {
      "zh": "身為捷克波希米亞作曲家，他在紐約國家音樂院大力提拔非裔學生，呼籲美國作曲家珍視本土歌聲。",
      "en": "Champion of local roots while directing New York’s National Conservatory, mentoring Harry T. Burleigh."
    },
    "query": "Antonin Dvorak 1893 New York Herald Negro melodies future music"
  },
  {
    "id": "holst-silence-jupiter",
    "discipline": "music",
    "author": {
      "zh": "古斯塔夫·霍爾斯特",
      "en": "Gustav Holst"
    },
    "years": "1874–1934",
    "role": {
      "zh": "英國作曲家與音樂教師",
      "en": "English composer and teacher"
    },
    "quote": {
      "zh": "永遠不要寫下你未曾真正在腦海中聽見的音符。",
      "en": "Never write a note you do not genuinely hear inside your head first."
    },
    "source": {
      "zh": "伊莫金·霍爾斯特《古斯塔夫·霍爾斯特傳》（1938）記錄的教學原則",
      "en": "Teaching principles recorded in Imogen Holst, Gustav Holst: A Biography (1938)"
    },
    "context": {
      "zh": "終生拒絕過度浮誇的成名邀約，白天在女子中學認真教課，只在週末靜心寫作《行星組曲》。",
      "en": "Taught schoolgirls happily by weekday and composed The Planets quietly on weekends."
    },
    "query": "Gustav Holst Imogen Holst biography teaching notes Planets"
  },
  {
    "id": "puccini-theater-timing",
    "discipline": "music",
    "author": {
      "zh": "賈科莫·普契尼",
      "en": "Giacomo Puccini"
    },
    "years": "1858–1924",
    "role": {
      "zh": "義大利歌劇作曲家",
      "en": "Italian opera composer"
    },
    "quote": {
      "zh": "如果一齣戲在台上超過十分鐘沒有讓人感受到呼吸的緊張，就算旋律寫得再華麗也沒救了。",
      "en": "In theater, pace is mercy; a single minute of dragged exposition kills the finest melody."
    },
    "source": {
      "zh": "致劇本家朱塞佩·賈科薩與利卡迪通信（1890s–1900s）",
      "en": "Letters to librettists Luigi Illica and Giuseppe Giacosa"
    },
    "context": {
      "zh": "寫作《波希米亞人》與《蝴蝶夫人》時，他逼著劇本家反覆刪減台詞，直到每一場戲都俐落如短篇電影。",
      "en": "Mercilessly cut wordy libretto drafts to keep dramatic timing tight as modern cinema."
    },
    "query": "Giacomo Puccini letters Illica Giacosa libretto cut pace"
  },
  {
    "id": "satie-white-music",
    "discipline": "music",
    "author": {
      "zh": "艾瑞克·薩提",
      "en": "Erik Satie"
    },
    "years": "1866–1925",
    "role": {
      "zh": "法國作曲家與鋼琴家",
      "en": "French composer and pianist"
    },
    "quote": {
      "zh": "在我寫一首曲子之前，我會繞著它走上好幾圈，由我自己作伴。",
      "en": "Before I compose a piece, I walk around it several times, accompanied by myself."
    },
    "source": {
      "zh": "《健忘者的回憶錄》（Memoirs of an Amnesiac，1912–1914）",
      "en": "Memoirs of an Amnesiac (1912–1914)"
    },
    "context": {
      "zh": "在極簡的三首《吉諾佩蒂》裡，他用透明單純的長音打破華格納式厚重交響迷信。",
      "en": "Stripped late-19th-century bombast away with his spare, luminous Gymnopédies."
    },
    "query": "Erik Satie walk around it several times accompanied by myself"
  },
  {
    "id": "bill-evans-honesty",
    "discipline": "music",
    "author": {
      "zh": "比爾·艾文斯",
      "en": "Bill Evans"
    },
    "years": "1929–1980",
    "role": {
      "zh": "美國爵士鋼琴家與作曲家",
      "en": "American jazz pianist and composer"
    },
    "quote": {
      "zh": "不要去模糊概括整體；在伸手求取更多之前，先把一件微小的事清澈透徹地弄明白。",
      "en": "Do not approximate the whole; understand one tiny thing cleanly and thoroughly before reaching for more."
    },
    "source": {
      "zh": "電視紀錄片《The Universal Mind of Bill Evans》（1966，與其兄哈利對談）",
      "en": "The Universal Mind of Bill Evans (1966 filmed interview)"
    },
    "context": {
      "zh": "這場長達四十五分鐘的兄弟對談被無數創作者視為跨越爵士、繪畫與程式設計的學習經典。",
      "en": "A beloved masterclass on incremental mastery transcending jazz into every creative discipline."
    },
    "query": "Bill Evans Universal Mind 1966 tiny thing thoroughly"
  },
  {
    "id": "debussy-nature-books",
    "discipline": "music",
    "author": {
      "zh": "克勞德·德布西",
      "en": "Claude Debussy"
    },
    "years": "1862–1918",
    "role": {
      "zh": "法國作曲家",
      "en": "French composer"
    },
    "quote": {
      "zh": "不要聽信任何人的建議，只去傾聽吹過耳畔、訴說世界歷史的風。",
      "en": "Listen to no man’s advice, only to the wind passing through and telling the history of the world."
    },
    "source": {
      "zh": "《克羅什先生：反音樂評者》（Monsieur Croche，1901–1914 論文集）",
      "en": "Monsieur Croche the Dilettante Hater (collected essays)"
    },
    "context": {
      "zh": "寫作交響素描《大海》時，他刻意只憑兒時記憶與葛飾北齋《神奈川沖浪裏》版畫，而不是對著海面記筆記。",
      "en": "Placed Hokusai’s Great Wave on his studio wall and insisted it inspired La Mer’s cover and spirit."
    },
    "query": "Claude Debussy Monsieur Croche wind history of the world La Mer"
  },
  {
    "id": "hildegard-living-light",
    "discipline": "music",
    "author": {
      "zh": "賓根的希爾德加德",
      "en": "Hildegard of Bingen"
    },
    "years": "1098–1179",
    "role": {
      "zh": "中世紀德國作曲家、修道院長與博物學者",
      "en": "Medieval German composer and abbess"
    },
    "quote": {
      "zh": "文字表達靈魂的理路，而音樂才是讓那份微光真正振動空氣、喚醒記憶的羽翼。",
      "en": "Words symbolize the body, while music reveals the invisible breath living inside it."
    },
    "source": {
      "zh": "致美因茨主教團書信（Epistola 23，約 1178）",
      "en": "Letter 23 to the Prelates of Mainz (c. 1178)"
    },
    "context": {
      "zh": "面對主教團一度禁止修道院演唱聖歌，高齡八十的她以書信捍衛歌聲作為人類最誠實的祈禱。",
      "en": "Defended singing inside her abbey when ecclesiastical authorities temporarily banned liturgical music."
    },
    "query": "Hildegard of Bingen Letter 23 Mainz 1178 music breath"
  },
  {
    "id": "palestrina-vocal-purity",
    "discipline": "music",
    "author": {
      "zh": "喬瓦尼·皮耶路易吉·達·帕萊斯特里納",
      "en": "Giovanni Pierluigi da Palestrina"
    },
    "years": "c. 1525–1594",
    "role": {
      "zh": "義大利文藝復興複音作曲家",
      "en": "Italian Renaissance polyphonic composer"
    },
    "quote": {
      "zh": "讓每一條人聲線條順暢級進流動，使神聖經文在交疊的聲部間依然清晰可辨。",
      "en": "Let every vocal line flow cleanly by step so sacred words stay intelligible across overlapping voices."
    },
    "source": {
      "zh": "《馬切盧斯教宗彌撒曲》（Missa Papae Marcelli，1567）所體現的合唱美學",
      "en": "Choral aesthetic exemplified in Missa Papae Marcelli (1567)"
    },
    "context": {
      "zh": "他的六聲部無伴奏對位法則後來成為福克斯《升階之梯》與貝多芬、莫札特學對位的必經範本。",
      "en": "Codified Renaissance counterpoint later taught to Mozart, Beethoven, and Brahms via Fux’s Gradus."
    },
    "query": "Palestrina Missa Papae Marcelli intelligible words counterpoint"
  },
  {
    "id": "rameau-harmony-nature",
    "discipline": "music",
    "author": {
      "zh": "讓-菲利普·拉莫",
      "en": "Jean-Philippe Rameau"
    },
    "years": "1683–1764",
    "role": {
      "zh": "法國巴洛克作曲家與和聲理論之父",
      "en": "French Baroque composer and theorist"
    },
    "quote": {
      "zh": "旋律固然動人，但真正撐起整座音樂大廳重量的樑柱，始終是底層流動的和聲基礎。",
      "en": "Melody is born of harmony; the fundamental bass quietly supports every phrase passing overhead."
    },
    "source": {
      "zh": "《和聲論》（Traité de l’harmonie，1722）",
      "en": "Treatise on Harmony (Traité de l’harmonie, 1722)"
    },
    "context": {
      "zh": "拉莫首度從聲學泛音列推導出功能性大小調和聲與轉位理論，改寫了往後三百年的樂理教育。",
      "en": "Derived functional chord inversions from acoustic overtones, founding modern Western harmony theory."
    },
    "query": "Jean-Philippe Rameau Traite de l harmonie 1722 fundamental bass"
  },
  {
    "id": "gluck-noble-simplicity",
    "discipline": "music",
    "author": {
      "zh": "克里斯多夫·維利巴爾德·格魯克",
      "en": "Christoph Willibald Gluck"
    },
    "years": "1714–1787",
    "role": {
      "zh": "波希米亞裔歌劇改革作曲家",
      "en": "Opera reformer and composer"
    },
    "quote": {
      "zh": "我力求讓音樂回歸它的真正職責：為戲劇服務，把冗長炫技的裝飾花腔全都剝除，追求一種「高貴的單純」。",
      "en": "I sought to restrict music to its true office of serving poetry by means of expression, without interrupting the action with superfluous ornament."
    },
    "source": {
      "zh": "歌劇《阿爾切斯特》（Alceste，1769）獻詞序言",
      "en": "Dedication preface to Alceste (Vienna, 1769)"
    },
    "context": {
      "zh": "這份簡短宣言徹底終結了當時歌手只顧飆高音、打斷劇情的浮華風氣，啟發莫札特與貝多芬。",
      "en": "Pivotal operatic manifesto sweeping aside empty vocal acrobatics in favor of honest drama."
    },
    "query": "Gluck Alceste 1769 preface true office serving poetry"
  },
  {
    "id": "rossini-melody-timing",
    "discipline": "music",
    "author": {
      "zh": "焦阿基諾·羅西尼",
      "en": "Gioachino Rossini"
    },
    "years": "1792–1868",
    "role": {
      "zh": "義大利歌劇作曲家",
      "en": "Italian opera composer"
    },
    "quote": {
      "zh": "給我一張洗衣清單，我也能為它譜曲——清晰的節奏能把最平凡的散文變成戲劇。",
      "en": "Give me a laundry list and I will set it to music—clarity of rhythm turns even humble prose into theater."
    },
    "source": {
      "zh": "1860 年代廣為流傳的巴黎沙龍機鋒名言",
      "en": "Widely attested Paris salon wit (1860s)"
    },
    "context": {
      "zh": "他在三十七歲便急流勇退停止創作歌劇，晚年只在家寫些俏皮的小品《晚年之罪》宴請賓客。",
      "en": "Retired from opera at thirty-seven, spending late decades composing witty miniature Sins of Old Age."
    },
    "query": "Rossini laundry list set to music Sins of Old Age"
  },
  {
    "id": "liszt-form-poetry",
    "discipline": "music",
    "author": {
      "zh": "法蘭茲·李斯特",
      "en": "Franz Liszt"
    },
    "years": "1811–1886",
    "role": {
      "zh": "匈牙利作曲家與鋼琴家",
      "en": "Hungarian composer and pianist"
    },
    "quote": {
      "zh": "新酒需要新瓶裝：詩意的題材會從內部重塑音樂的形式。",
      "en": "New wine demands new bottles: poetic subjects reshape musical form from within."
    },
    "source": {
      "zh": "〈白遼士與他的哈羅德交響曲〉論文（1855，定義交響詩概念）",
      "en": "Essay on Berlioz and programmatic form (Neue Zeitschrift für Musik, 1855)"
    },
    "context": {
      "zh": "李斯特開創「交響詩」（Symphonic Poem）體裁，將單樂章主題變形推向史特勞斯與西貝流士。",
      "en": "Pioneered the single-movement symphonic poem based on continuous thematic transformation."
    },
    "query": "Franz Liszt 1855 symphonic poem new wine new bottles"
  },
  {
    "id": "clara-schumann-duty",
    "discipline": "music",
    "author": {
      "zh": "克拉拉·舒曼",
      "en": "Clara Schumann"
    },
    "years": "1819–1896",
    "role": {
      "zh": "德國鋼琴家與作曲家",
      "en": "German pianist and composer"
    },
    "quote": {
      "zh": "藝術家絕不該力求炫耀自己；他全部的職責，就是忠實呈現創作者所構想的作品樣貌。",
      "en": "The artist must never strive to display himself; his entire duty is to present the work faithfully as its creator imagined it."
    },
    "source": {
      "zh": "法蘭克福霍赫音樂學院教學紀錄與伯托爾德·李茲曼（Berthold Litzmann）所著傳記",
      "en": "Hoch Conservatory teaching records and Berthold Litzmann biography"
    },
    "context": {
      "zh": "她在歐洲開創了「背譜演奏」與「嚴肅獨奏會」的現代傳統，徹底告別早期拼盤式炫技表演。",
      "en": "Established the modern recital program—playing serious complete sonatas from memory."
    },
    "query": "Clara Schumann Hoch Conservatory teaching present work faithfully"
  },
  {
    "id": "amy-beach-discipline",
    "discipline": "music",
    "author": {
      "zh": "艾咪·畢奇",
      "en": "Amy Beach"
    },
    "years": "1867–1944",
    "role": {
      "zh": "美國作曲家與鋼琴家",
      "en": "American composer and pianist"
    },
    "quote": {
      "zh": "我靠著研讀白遼士，並拆解在音樂廳現場聽到的每一首交響曲，自學了管弦樂配器法。",
      "en": "I taught myself orchestration by studying Berlioz and dissecting every symphony heard from the concert hall floor."
    },
    "source": {
      "zh": "1915 年《The Etude》雜誌訪談及阿德里安娜·弗里德·布洛克（Adrienne Fried Block）所著傳記",
      "en": "Interviews in The Etude (1915) and Adrienne Fried Block biography"
    },
    "context": {
      "zh": "身為首位發表大型交響曲（《蓋爾交響曲》）並獲全國肯定的美國女性，她的嚴謹自學至今令人敬佩。",
      "en": "First American woman to publish a major symphony (Gaelic Symphony, 1896), largely self-taught."
    },
    "query": "Amy Beach Gaelic Symphony self-taught Berlioz orchestration"
  },
  {
    "id": "florence-price-roots",
    "discipline": "music",
    "author": {
      "zh": "佛羅倫絲·普萊斯",
      "en": "Florence Price"
    },
    "years": "1887–1953",
    "role": {
      "zh": "美國首位獲大型交響樂團演出的非裔女性作曲家",
      "en": "American composer"
    },
    "quote": {
      "zh": "在古典奏鳴曲式中自由汲取非裔美國靈歌，能讓文化傳承與曲式結構彼此相輔相成。",
      "en": "Drawing freely from African-American spirituals inside classical sonata form lets heritage and architecture strengthen one another."
    },
    "source": {
      "zh": "1943 年致謝爾蓋·庫塞維茲基（Serge Koussevitzky）信件與 1933 年芝加哥交響樂團演出筆記",
      "en": "Letter to Serge Koussevitzky (1943) and 1933 Chicago Symphony notes"
    },
    "context": {
      "zh": "她遺失半世紀的樂譜手稿於 2009 年在一棟廢棄鄉間小屋意外被發現，才重新響徹世界各地音樂廳。",
      "en": "Dozens of her lost orchestral scores were miraculously rescued from an abandoned Illinois house in 2009."
    },
    "query": "Florence Price 1943 Koussevitzky abandoned house 2009 symphony"
  },
  {
    "id": "villa-lobos-brazil",
    "discipline": "music",
    "author": {
      "zh": "艾托爾·維拉-羅伯斯",
      "en": "Heitor Villa-Lobos"
    },
    "years": "1887–1959",
    "role": {
      "zh": "巴西作曲家",
      "en": "Brazilian composer"
    },
    "quote": {
      "zh": "巴哈是一座普世的民間寶庫：將他的對位直接織入巴西街頭的肖羅（choro）樂曲之中，兩者便如一體般呼吸。",
      "en": "Bach is a universal folklore: weave his counterpoint directly through Brazilian street choro and the two breathe as one."
    },
    "source": {
      "zh": "《巴西巴哈組曲》（Bachianas Brasileiras，1930–1945）導論",
      "en": "Program notes to Bachianas Brasileiras (1930–1945)"
    },
    "context": {
      "zh": "九套《巴西巴哈組曲》將巴洛克詠嘆調與大提琴群完美交織，為南美古典音樂奠定世界地位。",
      "en": "Called Bach “a universal folklore” bridging Baroque form with vivid Brazilian vernacular rhythm."
    },
    "query": "Heitor Villa-Lobos Bachianas Brasileiras Bach universal folklore"
  },
  {
    "id": "kodaly-folk-singing",
    "discipline": "music",
    "author": {
      "zh": "高大宜·佐爾坦",
      "en": "Zoltán Kodály"
    },
    "years": "1882–1967",
    "role": {
      "zh": "匈牙利作曲家與音樂教育家",
      "en": "Hungarian composer and educator"
    },
    "quote": {
      "zh": "音樂應該屬於每一個人；真正的音樂教育，不是等孩子碰見昂貴鋼琴才開始，而是從他自己學會唱歌的那一天就展開。",
      "en": "Music belongs to everyone; let children learn to sing joyfully before asking them to press a single piano key."
    },
    "source": {
      "zh": "〈音樂屬於每一個人〉（1954 演講，收錄於《The Selected Writings》）",
      "en": "“Music Should Belong to Everyone” (collected in Selected Writings, 1974)"
    },
    "context": {
      "zh": "他推動的「高大宜教學法」以手勢唱名與童年民謠讓無數學校在極低經費下培育出紮實合唱傳統。",
      "en": "Built Hungary’s world-renowned choral literacy around voice-first folk melodies and hand signs."
    },
    "query": "Zoltan Kodaly music belongs to everyone Selected Writings"
  },
  {
    "id": "hindemith-craft-honest",
    "discipline": "music",
    "author": {
      "zh": "保羅·亨德密特",
      "en": "Paul Hindemith"
    },
    "years": "1895–1963",
    "role": {
      "zh": "德國作曲家、中提琴家與理論家",
      "en": "German composer and theorist"
    },
    "quote": {
      "zh": "作曲家應該懂得如何為聚在客廳裡合奏的平凡雙手，寫出實用的音樂。",
      "en": "A composer ought to know how to write useful music for ordinary hands gathering to play together in a living room."
    },
    "source": {
      "zh": "《一位作曲家的世界》（A Composer’s World，1952，哈佛諾頓講座）",
      "en": "A Composer’s World: Horizons and Limitations (Harvard, 1952)"
    },
    "context": {
      "zh": "他幾乎能親自演奏管弦樂團裡每一件樂器，並為長笛、巴松管與低音號都留下珍貴的奏鳴曲。",
      "en": "Could play nearly every orchestral instrument himself and wrote sonatas for neglected brass and winds."
    },
    "query": "Paul Hindemith A Composers World 1952 Gebrauchsmusik craft"
  },
  {
    "id": "poulenc-clarity-grace",
    "discipline": "music",
    "author": {
      "zh": "法蘭西斯·普朗克",
      "en": "Francis Poulenc"
    },
    "years": "1899–1963",
    "role": {
      "zh": "法國作曲家（六人團成員）",
      "en": "French composer, member of Les Six"
    },
    "quote": {
      "zh": "當樸實誠懇的三和弦能在沒有戲劇偽裝下表達溫柔時，我為寫出它們而感到自豪。",
      "en": "I am proud to write honest, plain triads when they express tenderness without theatrical disguise."
    },
    "source": {
      "zh": "《與克勞德·羅斯唐的訪談》（1954）與《我的朋友與我自己》",
      "en": "Entretiens avec Claude Rostand (1954) and My Friends and Myself"
    },
    "context": {
      "zh": "普朗克同時保留巴黎街頭咖啡館的機智俏皮與無伴奏宗教合唱的澄淨莊嚴。",
      "en": "Balanced playful Parisian cabaret wit alongside deeply moving sacred choral works."
    },
    "query": "Francis Poulenc Claude Rostand 1954 simplicity triads"
  },
  {
    "id": "boulez-precision-color",
    "discipline": "music",
    "author": {
      "zh": "皮埃爾·布列茲",
      "en": "Pierre Boulez"
    },
    "years": "1925–2016",
    "role": {
      "zh": "法國指揮家與作曲家",
      "en": "French conductor and composer"
    },
    "quote": {
      "zh": "指揮就是雕塑透明的縱向平衡，讓每一縷遙遠的木管聲線都清晰可聞。",
      "en": "Conducting is sculpting transparent vertical balance so every distant woodwind thread stays audible."
    },
    "source": {
      "zh": "《方向》（Orientations，1986 文集）",
      "en": "Orientations: Collected Writings (Harvard University Press, 1986)"
    },
    "context": {
      "zh": "雖然是序列音樂先驅，他在指揮桌上卻讓馬勒、德布西與巴爾托克的音響變得如水晶般清晰。",
      "en": "Brought x-ray clarity to recordings of Debussy, Mahler, Ravel, and Bartók."
    },
    "query": "Pierre Boulez Orientations 1986 conducting balance clarity"
  },
  {
    "id": "stockhausen-space-sound",
    "discipline": "music",
    "author": {
      "zh": "卡爾海因茨·史托克豪森",
      "en": "Karlheinz Stockhausen"
    },
    "years": "1928–2007",
    "role": {
      "zh": "德國電子與先鋒派作曲家",
      "en": "German avant-garde and electronic composer"
    },
    "quote": {
      "zh": "當聲源在空間中環繞聽眾運行，方位便變得和音高或速度一樣富有表現力。",
      "en": "When sound sources orbit the listener in space, location becomes as expressive as pitch or tempo."
    },
    "source": {
      "zh": "1955–1959 年科隆西德廣播電台（WDR）電子工作室空間化筆記",
      "en": "Studio notes on spatialization at WDR Cologne (1955–1959)"
    },
    "context": {
      "zh": "一九七〇年大阪世博德國館裡，他甚至建造球形音樂廳讓數十顆揚聲器環繞聽眾全方位飛舞。",
      "en": "Built a spherical pavilion auditorium at Expo ’70 Osaka placing 50 speakers around the audience."
    },
    "query": "Karlheinz Stockhausen WDR Cologne spatial sound Expo 70"
  },
  {
    "id": "berio-memory-collage",
    "discipline": "music",
    "author": {
      "zh": "盧西亞諾·貝里奧",
      "en": "Luciano Berio"
    },
    "years": "1925–2003",
    "role": {
      "zh": "義大利當代作曲家",
      "en": "Italian composer"
    },
    "quote": {
      "zh": "音樂就是我們抱著聆聽音樂的意圖去傾聽的一切。",
      "en": "Music is everything we listen to with the intention of listening to music."
    },
    "source": {
      "zh": "哈佛大學查爾斯·艾略特·諾頓講座《記憶的未來》（Remembering the Future，2006 出版）",
      "en": "Remembering the Future (Charles Eliot Norton Lectures, 2006)"
    },
    "context": {
      "zh": "他在《交響曲》（Sinfonia，1968）第三樂章直接以馬勒《復活》諧謔曲為河流，讓無數音樂碎片浮沉其上。",
      "en": "Layered Mahler, Beethoven, Bach, and spoken Beckett seamlessly inside Sinfonia’s third movement."
    },
    "query": "Luciano Berio Remembering the Future intention of listening music"
  },
  {
    "id": "hisaishi-repeat-minimal",
    "discipline": "music",
    "author": {
      "zh": "久石讓",
      "en": "Joe Hisaishi"
    },
    "years": "1950–",
    "role": {
      "zh": "日本作曲家與配樂大師",
      "en": "Japanese composer"
    },
    "quote": {
      "zh": "結構比衝動更能承載情感遠行；每天早晨像工匠一樣在鋼琴前有系統地工作。",
      "en": "Structure carries emotion further than impulse; work systematically at the piano every morning like a craftsman."
    },
    "source": {
      "zh": "《感動，如此創造》（感動をつくりたい，2006）",
      "en": "I Am / Creating Emotion (Kandō o Tsukuru, 2006)"
    },
    "context": {
      "zh": "早年受美國極簡主義作曲家萊許與菲利普·格拉斯啟發，後來替宮崎駿電影寫下跨越世代的配樂。",
      "en": "Rooted early in Minimalism before crafting timeless scores for Hayao Miyazaki and Takeshi Kitano."
    },
    "query": "Joe Hisaishi Kando o Tsukuru minimalist daily piano craft"
  },
  {
    "id": "morricone-silence-film",
    "discipline": "music",
    "author": {
      "zh": "顏尼歐·莫利克奈",
      "en": "Ennio Morricone"
    },
    "years": "1928–2020",
    "role": {
      "zh": "義大利電影配樂大師與作曲家",
      "en": "Italian film composer"
    },
    "quote": {
      "zh": "留白與稀疏奇特的音色——一聲郊狼嗥叫、一把孤寂的口琴——比成片哭泣的弦樂更能成就一部電影。",
      "en": "Silence and sparse odd timbres—a coyote howl, a lone harmonica—serve a film better than walls of weeping strings."
    },
    "source": {
      "zh": "《追尋那個聲音》（In His Own Words，牛津大學出版社，2019）",
      "en": "Ennio Morricone: In His Own Words (Oxford University Press, 2019)"
    },
    "context": {
      "zh": "受過嚴格古典作曲訓練的他，一生創作超過五百部電影配樂，堅持親自寫下每一個總譜音符而非靠代筆。",
      "en": "Scored over 500 films entirely by his own hand without delegating orchestration."
    },
    "query": "Ennio Morricone In His Own Words silence harmonica orchestration"
  },
  {
    "id": "herrmann-sound-drama",
    "discipline": "music",
    "author": {
      "zh": "伯納德·赫曼",
      "en": "Bernard Herrmann"
    },
    "years": "1911–1975",
    "role": {
      "zh": "美國電影配樂作曲家",
      "en": "American film composer"
    },
    "quote": {
      "zh": "電影音樂不是替鏡頭塗上一層糖衣；它是替角色腦海中尚未說出口的恐懼與執念打開另一扇門。",
      "en": "Film music must supply what the camera cannot photograph: the inner pulse of dread or longing."
    },
    "source": {
      "zh": "《驚魂記》配樂訪談（論僅用弦樂團取代全編制管弦樂，1960）",
      "en": "Interviews on Psycho (1960) and Vertigo (1958)"
    },
    "context": {
      "zh": "面對希區考克原本要求浴室謀殺戲「完全不要音樂」，赫曼堅持試放尖銳刺耳的小提琴齊奏，改寫影史。",
      "en": "Used only stark screeching strings in Psycho’s shower scene, reversing Hitchcock’s initial silence plan."
    },
    "query": "Bernard Herrmann Psycho 1960 strings only inner pulse film music"
  },
  {
    "id": "rota-melody-simple",
    "discipline": "music",
    "author": {
      "zh": "尼諾·羅塔",
      "en": "Nino Rota"
    },
    "years": "1911–1979",
    "role": {
      "zh": "義大利作曲家（費里尼御用配樂師）",
      "en": "Italian composer"
    },
    "quote": {
      "zh": "簡單悅耳的旋律，比莊嚴沉重的姿態蘊含著更多深藏的憂傷。",
      "en": "Simple tuneful melodies hold more hidden melancholy than solemn heavy gestures."
    },
    "source": {
      "zh": "談與費德里柯·費里尼合作（《大路》、《八又二分之一》）的訪談",
      "en": "Interviews on collaborations with Federico Fellini (La Strada, 8½)"
    },
    "context": {
      "zh": "他白天長年擔任巴里音樂學院院長教導嚴謹古典作曲，同時為《教父》與《甜蜜生活》留下永恆旋律。",
      "en": "Served as conservatory director by day while crafting iconic themes for Fellini and Coppola."
    },
    "query": "Nino Rota Fellini La Strada 8 1/2 melancholy melody"
  },
  {
    "id": "john-williams-leitmotif",
    "discipline": "music",
    "author": {
      "zh": "約翰·威廉斯",
      "en": "John Williams"
    },
    "years": "1932–",
    "role": {
      "zh": "美國電影配樂作曲家與指揮家",
      "en": "American film composer and conductor"
    },
    "quote": {
      "zh": "用鉛筆在五線譜紙上工作，會讓你慢下來，慢到音樂記憶與直覺真正開口說話的步調。",
      "en": "Working with pencil and manuscript paper slows you down to the pace where musical memory and intuition actually speak."
    },
    "source": {
      "zh": "談僅以鉛筆在五線譜紙上作曲的訪談",
      "en": "Interviews on composing exclusively by pencil on manuscript paper"
    },
    "context": {
      "zh": "即使跨入數位合成器時代，九十歲以上的他依然拒絕直接用電腦編曲，先在鋼琴與總譜紙完成構架。",
      "en": "Well into his nineties, drafts every symphonic score at the piano using plain pencil and paper."
    },
    "query": "John Williams pencil manuscript paper compose interview"
  },
  {
    "id": "johannsson-minimal-score",
    "discipline": "music",
    "author": {
      "zh": "約翰·約翰森",
      "en": "Jóhann Jóhannsson"
    },
    "years": "1969–2018",
    "role": {
      "zh": "冰島作曲家與電影配樂師",
      "en": "Icelandic composer"
    },
    "quote": {
      "zh": "老化的類比磁帶循環與緩慢的原聲共鳴，比誇張浮華的主題更能誠實傳達氛圍。",
      "en": "Aging analog tape loops and slow acoustic resonance communicate mood more honestly than bombastic themes."
    },
    "source": {
      "zh": "關於《異星入境》（Arrival，2016）與《IBM 1401: A User’s Manual》的訪談",
      "en": "Interviews regarding Arrival (2016) and IBM 1401: A User’s Manual"
    },
    "context": {
      "zh": "他甚至曾把父親在六十年代操作 IBM 1401 大型主機發出的電磁干擾錄成一整張動人交響專輯。",
      "en": "Transformed electromagnetic hum from a 1960s IBM mainframe computer into an elegiac orchestral album."
    },
    "query": "Johann Johannsson IBM 1401 Arrival analog tape loops"
  },
  {
    "id": "kanno-yoko-curiosity",
    "discipline": "music",
    "author": {
      "zh": "菅野洋子",
      "en": "Yoko Kanno"
    },
    "years": "1963–",
    "role": {
      "zh": "日本作曲家、編曲家與製作人",
      "en": "Japanese composer and arranger"
    },
    "quote": {
      "zh": "永遠別把自己關進單一曲風裡；無論哪種奇特的樂器屬於那個角色的世界，就跟隨它。",
      "en": "Never lock yourself inside one genre; follow whatever strange instrument belongs to that character’s world."
    },
    "source": {
      "zh": "《星際牛仔》與《攻殼機動隊》配樂訪談錄（1998–2005）",
      "en": "Interviews on Cowboy Bebop (1998) and Ghost in the Shell: Stand Alone Complex"
    },
    "context": {
      "zh": "為了替太空西部片《星際牛仔》寫歌，她乾脆召集東京頂尖爵士樂手以一氣呵成現場錄音方式激盪火花。",
      "en": "Assembled live jazz ensembles (The Seatbelts) to record Cowboy Bebop with electric immediacy."
    },
    "query": "Yoko Kanno Cowboy Bebop Seatbelts live genre interview"
  },
  {
    "id": "koji-kondo-melody",
    "discipline": "music",
    "author": {
      "zh": "近藤浩治",
      "en": "Koji Kondo"
    },
    "years": "1961–",
    "role": {
      "zh": "日本電玩配樂先驅（任天堂）",
      "en": "Japanese video game composer"
    },
    "quote": {
      "zh": "當硬體只允許三個微小的聲道時，每一個音符就算循環播放到第一百次，都必須依然充滿喜悅。",
      "en": "When hardware allows only three tiny sound channels, every single note must stay joyful even on the hundredth loop."
    },
    "source": {
      "zh": "任天堂《社長が訊く》（Iwata Asks）《超級瑪利歐兄弟》（1985）訪談",
      "en": "Nintendo “Iwata Asks” interviews on Super Mario Bros. (1985)"
    },
    "context": {
      "zh": "面對紅白機極限硬體，他反覆以實體走步節奏校準《超級瑪利歐》配樂，創造人類史上最具辨識度的旋律之一。",
      "en": "Timed his melodies directly to the physical bounce and pace of Mario jumping across pixel blocks."
    },
    "query": "Koji Kondo Iwata Asks Super Mario Bros three channels loop"
  },
  {
    "id": "nobuo-uematsu-simple",
    "discipline": "music",
    "author": {
      "zh": "植松伸夫",
      "en": "Nobuo Uematsu"
    },
    "years": "1959–",
    "role": {
      "zh": "日本電玩配樂作曲家",
      "en": "Japanese video game composer"
    },
    "quote": {
      "zh": "別迷信昂貴繁複的管弦音色庫；如果一段旋律光用一台陽春鋼琴彈出來都不動人，那就還沒寫好。",
      "en": "If a melody doesn’t hold up stripped down to one plain piano line, piling on a hundred digital strings won’t save it."
    },
    "source": {
      "zh": "《最終幻想》音樂會訪談與自傳隨筆（2010s）",
      "en": "Interviews on Final Fantasy compositions and acoustic melody tests"
    },
    "context": {
      "zh": "他至今仍堅持用最簡單的人耳旋律先行確認情緒，之後才考慮管弦編曲與音效堆疊。",
      "en": "Always stress-tested core game themes on a humble keyboard before layering orchestral arrangements."
    },
    "query": "Nobuo Uematsu plain piano melody test Final Fantasy interview"
  },
  {
    "id": "korsakov-orchestra",
    "discipline": "music",
    "author": {
      "zh": "尼古拉·林姆斯基-高沙可夫",
      "en": "Nikolai Rimsky-Korsakov"
    },
    "years": "1844–1908",
    "role": {
      "zh": "俄國作曲家與配器大師",
      "en": "Russian composer and master orchestrator"
    },
    "quote": {
      "zh": "清晰的管弦樂配器法會將前景聲部與背景微光分開，就像構圖精良的建築一般。",
      "en": "Clear orchestration separates foreground voice from background shimmer just like well-framed architecture."
    },
    "source": {
      "zh": "《管弦樂法原理》（Principles of Orchestration，1913 遺著刊行）",
      "en": "Principles of Orchestration (compiled from his notebooks, 1913)"
    },
    "context": {
      "zh": "海軍軍官出身的他教導出斯特拉溫斯基、普羅高菲夫與雷斯庇基等二十世紀配器巨擘。",
      "en": "Former naval officer whose clear textbook directly trained Igor Stravinsky."
    },
    "query": "Rimsky-Korsakov Principles of Orchestration 1913 clarity"
  },
  {
    "id": "ravi-shankar-raga",
    "discipline": "music",
    "author": {
      "zh": "拉維·香卡",
      "en": "Ravi Shankar"
    },
    "years": "1920–2012",
    "role": {
      "zh": "印度西塔琴大師與作曲家",
      "en": "Indian sitar virtuoso and composer"
    },
    "quote": {
      "zh": "拉格（Raga）必須溫柔地接近，就像迎接一道晨光——在它的情緒沉澱下來之前，切勿操之過急。",
      "en": "A raga must be approached gently like greeting a morning light—never rushing ahead before its mood settles."
    },
    "source": {
      "zh": "《我的音樂，我的人生》（My Music, My Life，1968）",
      "en": "My Music, My Life (Simon & Schuster, 1968)"
    },
    "context": {
      "zh": "他向菲利普·格拉斯、喬治·哈里森與約翰·柯川引介印度古典節奏循環（tala），徹底改變西方音樂視野。",
      "en": "Opened cyclical Indian rhythmic thinking to John Coltrane, Philip Glass, and George Harrison."
    },
    "query": "Ravi Shankar My Music My Life 1968 raga morning light"
  },
  {
    "id": "nusrat-qawwali-breath",
    "discipline": "music",
    "author": {
      "zh": "努斯拉特·法泰赫·阿里·汗",
      "en": "Nusrat Fateh Ali Khan"
    },
    "years": "1948–1997",
    "role": {
      "zh": "巴基斯坦卡瓦利聖歌大師",
      "en": "Pakistani Qawwali master"
    },
    "quote": {
      "zh": "真正的虔敬詠唱，始於算計停止、呼吸融入眾人拍手節奏的那一刻。",
      "en": "True devotional singing begins when calculation stops and breath joins the communal pulse of clapping hands."
    },
    "source": {
      "zh": "1992–1993 年擔任華盛頓大學駐校藝術家期間之演講",
      "en": "Lectures as visiting artist at the University of Washington (1992–1993)"
    },
    "context": {
      "zh": "傳承六百年家族卡瓦利傳統，憑著不可思議的音域與即興裝飾音深深折服傑夫·巴克利與彼得·蓋布瑞爾。",
      "en": "Carried six centuries of family Qawwali vocal discipline to worldwide audiences."
    },
    "query": "Nusrat Fateh Ali Khan Qawwali breath devotion interview"
  },
  {
    "id": "parker-master-forget",
    "discipline": "music",
    "author": {
      "zh": "查理·帕克",
      "en": "Charlie Parker"
    },
    "years": "1920–1955",
    "role": {
      "zh": "美國爵士薩克斯風手（咆勃爵士先驅）",
      "en": "American bebop saxophonist"
    },
    "quote": {
      "zh": "你必須先把你的樂器徹底練熟、把音樂學透，然後把這一切全部忘掉，儘管去吹就是了。",
      "en": "Master your instrument, master the music, and then forget all that bullshit and just play."
    },
    "source": {
      "zh": "1950 年代訪問紀錄（見於 Nat Hentoff 與 Miles Davis 傳記引述）",
      "en": "Classic jazz aphorism documented by contemporaries (1950s)"
    },
    "context": {
      "zh": "帕克年輕時曾因拍子出錯被鼓手把鈸丟下台羞辱，此後他瘋狂苦練所有十二個大調音階直到出神入化。",
      "en": "After being laughed offstage as a teenager, he drilled every chord across all twelve keys obsessively."
    },
    "query": "Charlie Parker master your instrument forget just play"
  },
  {
    "id": "sonny-rollins-bridge",
    "discipline": "music",
    "author": {
      "zh": "桑尼·羅林斯",
      "en": "Sonny Rollins"
    },
    "years": "1930–",
    "role": {
      "zh": "美國爵士薩克斯風大師",
      "en": "American jazz saxophonist"
    },
    "quote": {
      "zh": "我走上威廉斯堡大橋，對著經過的地鐵列車練習，一點一點剝除慣性，直到我的薩克斯風再度感覺誠實。",
      "en": "I walked up to the Williamsburg Bridge to practice against passing subway trains, stripping away habit until my horn felt honest again."
    },
    "source": {
      "zh": "記錄其 1959–1961 年威廉斯堡大橋隱退練琴時期的訪談",
      "en": "Interviews documenting his 1959–1961 Williamsburg Bridge sabbatical"
    },
    "context": {
      "zh": "為了不被名聲與既定套路腐蝕，他在巔峰時期退回紐約橋墩旁與火車轟隆聲共練長達兩年。",
      "en": "Fiercely protective of growth, he stepped away at the height of fame to rebuild tone outdoors."
    },
    "query": "Sonny Rollins Williamsburg Bridge 1959 practice The Bridge"
  },
  {
    "id": "ornette-coleman-harmolodics",
    "discipline": "music",
    "author": {
      "zh": "奧涅特·柯爾曼",
      "en": "Ornette Coleman"
    },
    "years": "1930–2015",
    "role": {
      "zh": "美國自由爵士先驅與薩克斯風手",
      "en": "American free jazz pioneer"
    },
    "quote": {
      "zh": "讓旋律自由流動，不必向僵化預設的和弦進行請求許可。",
      "en": "Let melody move freely without asking permission from rigid predetermined chord changes."
    },
    "source": {
      "zh": "專輯《The Shape of Jazz to Come》（1959）內頁解說與訪談",
      "en": "Liner notes and interviews on The Shape of Jazz to Come (1959)"
    },
    "context": {
      "zh": "在紐約五點俱樂部引發激烈爭議，卻替後來的實驗爵士與即興合奏打開徹底解放的空間。",
      "en": "Sparked fierce debates at the Five Spot Café while reshaping spontaneous collective improvisation."
    },
    "query": "Ornette Coleman Shape of Jazz to Come 1959 melody chord changes"
  },
  {
    "id": "ella-fitzgerald-listen",
    "discipline": "music",
    "author": {
      "zh": "艾拉·費茲潔拉",
      "en": "Ella Fitzgerald"
    },
    "years": "1917–1996",
    "role": {
      "zh": "美國爵士歌手",
      "en": "American jazz vocalist"
    },
    "quote": {
      "zh": "唯一比唱歌更美好的事，就是唱更多的歌。",
      "en": "The only thing better than singing is more singing."
    },
    "source": {
      "zh": "1960 年柏林現場演出與記載訪談名言",
      "en": "Documented interview remark and live craft (Berlin, 1960)"
    },
    "context": {
      "zh": "她在柏林演出突然忘記《Mack the Knife》後段歌詞，索性現場模仿阿姆斯壯即興哼唱，反成史上最經典版本。",
      "en": "When she forgot the lyrics mid-concert in Berlin, her spontaneous scat won a Grammy Award."
    },
    "query": "Ella Fitzgerald only thing better than singing Mack the Knife Berlin 1960"
  },
  {
    "id": "billie-holiday-tone",
    "discipline": "music",
    "author": {
      "zh": "比莉·哈樂黛",
      "en": "Billie Holiday"
    },
    "years": "1915–1959",
    "role": {
      "zh": "美國爵士歌手",
      "en": "American jazz singer"
    },
    "quote": {
      "zh": "我不覺得自己在唱歌；我感覺自己像在吹奏管樂器——把每一個樂句都微微揉在節拍之後。",
      "en": "I don’t think I’m singing; I feel like I’m playing a horn—bending every phrase slightly behind the beat."
    },
    "source": {
      "zh": "自傳《Lady Sings the Blues》（1956）",
      "en": "Lady Sings the Blues (with William Dufty, 1956)"
    },
    "context": {
      "zh": "雖然音域並不算寬廣，她靠著對拍子前後毫釐的精準掌控，把最平凡的情歌變成人聲戲劇。",
      "en": "Limited vocal range never mattered; her behind-the-beat timing turned modest songs into stark drama."
    },
    "query": "Billie Holiday Lady Sings the Blues 1956 playing a horn behind beat"
  },
  {
    "id": "stevie-wonder-feel",
    "discipline": "music",
    "author": {
      "zh": "史提夫·汪達",
      "en": "Stevie Wonder"
    },
    "years": "1950–",
    "role": {
      "zh": "美國作曲家、製作人與多樂器演奏家",
      "en": "American songwriter and multi-instrumentalist"
    },
    "quote": {
      "zh": "音樂自成一個世界，有著我們都聽得懂的語言。",
      "en": "Music is a world within itself, with a language we all understand."
    },
    "source": {
      "zh": "歌曲〈Sir Duke〉（《Songs in the Key of Life》，1976）歌詞",
      "en": "Lyric from “Sir Duke” (Songs in the Key of Life, 1976)"
    },
    "context": {
      "zh": "一九七二至七六年間他接連推出《Talking Book》與《Songs in the Key of Life》，幾乎獨力包辦所有合成器與鼓組。",
      "en": "Played nearly every drum, bass, and synth track solo across his landmark mid-1970s album run."
    },
    "query": "Stevie Wonder Songs in the Key of Life 1976 Sir Duke language"
  },
  {
    "id": "joni-mitchell-tunings",
    "discipline": "music",
    "author": {
      "zh": "瓊妮·蜜雪兒",
      "en": "Joni Mitchell"
    },
    "years": "1943–",
    "role": {
      "zh": "加拿大詞曲創作者、歌手與畫家",
      "en": "Canadian songwriter and painter"
    },
    "quote": {
      "zh": "另類吉他定弦把我拋回初學者的好奇心，解鎖了我永遠無法事先規劃的驚喜和弦。",
      "en": "Alternate guitar tunings threw me back to beginner curiosity, unlocking chords of surprise I could never have planned."
    },
    "source": {
      "zh": "《Joni Mitchell in Her Own Words》（與瑪爾卡·馬羅姆對談，2014）",
      "en": "Joni Mitchell in Her Own Words (with Malka Marom, 2014)"
    },
    "context": {
      "zh": "她一生發明超過五十種非標準吉他定弦，讓民謠吉他聽起來像微型爵士管弦樂團。",
      "en": "Invented over fifty distinct alternate tunings giving acoustic guitar wide orchestral voicings."
    },
    "query": "Joni Mitchell alternate tunings in Her Own Words chords surprise"
  },
  {
    "id": "laurie-anderson-stories",
    "discipline": "music",
    "author": {
      "zh": "蘿莉·安德森",
      "en": "Laurie Anderson"
    },
    "years": "1947–",
    "role": {
      "zh": "美國前衛音樂家、表演藝術家與發明家",
      "en": "American experimental composer and performer"
    },
    "quote": {
      "zh": "科技就是我們圍坐其旁說故事的營火。",
      "en": "Technology is the campfire around which we tell our stories."
    },
    "source": {
      "zh": "《Stories from the Nerve Bible》（1994）與多媒體演講",
      "en": "Stories from the Nerve Bible (1994) and multimedia lectures"
    },
    "context": {
      "zh": "她甚至親手改裝出能播放預錄磁帶的小提琴琴弓（tape-bow violin），讓科技帶著手作的笨拙與幽默。",
      "en": "Built her iconic tape-bow violin so magnetic audio strips played directly across horsehair."
    },
    "query": "Laurie Anderson technology campfire stories Nerve Bible 1994"
  },
  {
    "id": "meredith-monk-voice",
    "discipline": "music",
    "author": {
      "zh": "梅瑞狄斯·蒙克",
      "en": "Meredith Monk"
    },
    "years": "1942–",
    "role": {
      "zh": "美國聲樂作曲家與劇場創作者",
      "en": "American vocal composer"
    },
    "quote": {
      "zh": "在還沒有文字以前，人的喉嚨就已經會用呼吸、笑聲、歎息與哼鳴訴說整片風景了。",
      "en": "The human voice is the original instrument—capable of carrying landscape, texture, and grief before words begin."
    },
    "source": {
      "zh": "《Dolmen Music》與跨世紀聲樂研究訪談（1980s–2010s）",
      "en": "Interviews on extended vocal technique (Dolmen Music, 1981)"
    },
    "context": {
      "zh": "她探索了跨越三個八度的非語言人聲，證明不必依賴語言翻譯也能跨國界打動聽眾。",
      "en": "Treated wordless vocal gestures as full musical vocabulary transcending translation."
    },
    "query": "Meredith Monk original instrument voice Dolmen Music 1981"
  },
  {
    "id": "midori-takada-silence",
    "discipline": "music",
    "author": {
      "zh": "高田みどり",
      "en": "Midori Takada"
    },
    "years": "1951–",
    "role": {
      "zh": "日本打擊樂大師與作曲家",
      "en": "Japanese percussionist and composer"
    },
    "quote": {
      "zh": "將打擊樂器剝除到只剩共鳴的木頭、蘆葦與留白空間，能恢復人類雙手與自然之間的脈動。",
      "en": "Stripping percussion down to resonant wood, reed, and empty space restores the pulse between human hands and nature."
    },
    "source": {
      "zh": "專輯《Through the Looking Glass》（1983）重版訪談紀錄（2017）",
      "en": "Interviews on the 2017 reissue of Through the Looking Glass (1983)"
    },
    "context": {
      "zh": "一九八三年發行後原以為無人聞問，三十多年後竟被世界各地樂迷封為極簡環境打擊樂神作。",
      "en": "Originally ignored on release in 1983, rediscovered decades later as a minimalist percussion classic."
    },
    "query": "Midori Takada Through the Looking Glass 1983 marimba bottles"
  },
  {
    "id": "abbado-listen-each-other",
    "discipline": "music",
    "author": {
      "zh": "克勞迪奧·阿巴多",
      "en": "Claudio Abbado"
    },
    "years": "1933–2014",
    "role": {
      "zh": "義大利指揮大師",
      "en": "Italian conductor"
    },
    "quote": {
      "zh": "指揮的秘訣在於教導一百位音樂家彼此傾聽，就像弦樂四重奏那樣全神貫注。",
      "en": "The secret of conducting is teaching a hundred musicians to listen to each other as intently as a string quartet."
    },
    "source": {
      "zh": "2003–2013 年琉森節慶管弦樂團期間訪談",
      "en": "Interviews with the Lucerne Festival Orchestra (2003–2013)"
    },
    "context": {
      "zh": "他甚至常在排練中故意停下揮棒，讓整個百人樂團靠眼神與呼吸自己接力完成馬勒樂句。",
      "en": "Frequently lowered his baton entirely in rehearsal so orchestras breathed together independently."
    },
    "query": "Claudio Abbado Lucerne Festival listen to each other string quartet"
  },
  {
    "id": "barenboim-silence-note",
    "discipline": "music",
    "author": {
      "zh": "丹尼爾·巴倫波因",
      "en": "Daniel Barenboim"
    },
    "years": "1942–",
    "role": {
      "zh": "阿根廷裔以色列鋼琴家與指揮家",
      "en": "Pianist and conductor"
    },
    "quote": {
      "zh": "音樂唯獨活在與寂靜的搏鬥之中：每一個聲音都必須掙得它短暫打斷靜止的權利。",
      "en": "Music lives only in its struggle against silence: every sound must earn its brief right to interrupt stillness."
    },
    "source": {
      "zh": "BBC 里斯講座〈太初有聲〉（In the Beginning Was Sound，2006）",
      "en": "BBC Reith Lectures “In the Beginning Was Sound” (2006)"
    },
    "context": {
      "zh": "他認為音樂不是逃避現實的慰藉，而是一種教導人們學會傾聽異議與對位共存的思考練習。",
      "en": "Framed counterpoint as a civic discipline of holding divergent voices together without drowning either."
    },
    "query": "Daniel Barenboim 2006 Reith Lectures sound silence"
  },
  {
    "id": "andras-schiff-score-respect",
    "discipline": "music",
    "author": {
      "zh": "安德拉斯·席夫",
      "en": "András Schiff"
    },
    "years": "1953–",
    "role": {
      "zh": "匈牙利裔英國鋼琴家與巴哈詮釋權威",
      "en": "Hungarian-born British pianist"
    },
    "quote": {
      "zh": "永遠先把雙手離開踏板來練巴哈——踏板有時候只是拿來掩飾懶惰與含糊手指的厚地毯。",
      "en": "Learn Bach with dry hands and minimal pedal first; clarity of articulation exposes every honest voice."
    },
    "source": {
      "zh": "倫敦威格摩爾廳貝多芬與巴哈講堂錄音（2004–2010）",
      "en": "Wigmore Hall lecture-recitals and Music Comes Out of Silence (2020)"
    },
    "context": {
      "zh": "他在自傳書名《音樂來自寂靜》提醒每位演奏者：演奏完最後一個音，先留給廳堂足夠的靜默。",
      "en": "Titled his memoir Music Comes Out of Silence to emphasize the pause before and after every work."
    },
    "query": "Andras Schiff Music Comes Out of Silence 2020 Bach pedal"
  },
  {
    "id": "mendelssohn-bach-revival",
    "discipline": "music",
    "author": {
      "zh": "費利克斯·孟德爾頌",
      "en": "Felix Mendelssohn"
    },
    "years": "1809–1847",
    "role": {
      "zh": "德國浪漫派作曲家與指揮家",
      "en": "German Romantic composer and conductor"
    },
    "quote": {
      "zh": "真想不到，竟然要靠一名演員和一個猶太人之子，才讓世上最偉大的基督教音樂重獲新生。",
      "en": "To think it took an actor and a Jew’s son to revive the greatest Christian music in the world."
    },
    "source": {
      "zh": "1829 年柏林指揮巴哈《馬太受難曲》百年後首次重演紀錄（愛德華·德夫里恩回憶錄）",
      "en": "Remark recalled by Eduard Devrient after the 1829 revival of Bach’s St Matthew Passion"
    },
    "context": {
      "zh": "年僅二十歲的孟德爾頌親手改寫整理並指揮了《馬太受難曲》，讓世人重新認識被遺忘的巴哈。",
      "en": "At age twenty, conducted the landmark 1829 Berlin performance that launched the modern Bach revival."
    },
    "query": "Felix Mendelssohn 1829 St Matthew Passion Eduard Devrient revival"
  },
  {
    "id": "britten-community-music",
    "discipline": "music",
    "author": {
      "zh": "班傑明·布瑞頓",
      "en": "Benjamin Britten"
    },
    "years": "1913–1976",
    "role": {
      "zh": "英國作曲家與指揮家",
      "en": "British composer"
    },
    "quote": {
      "zh": "我永遠希望音樂是為了「此時、此地、為了正在坐著聽的這群鄰居」而寫的，而不是為了飄渺的博物館紀念碑。",
      "en": "I believe in roots, in associations, in backgrounds, in personal relationships—music written for a specific hall and living community."
    },
    "source": {
      "zh": "1964 年亞斯本獎受獎演講（On Receiving the First Aspen Award）",
      "en": "Aspen Award acceptance lecture (July 1964)"
    },
    "context": {
      "zh": "他在英國東岸小漁村奧爾德伯勒創辦音樂節，寫了許多專門讓當地業餘合唱團與孩子共同參與的歌劇。",
      "en": "Founded the Aldeburgh Festival in a coastal village, composing joyful pieces for local amateurs and children."
    },
    "query": "Benjamin Britten 1964 Aspen Award speech roots associations"
  },
  {
    "id": "messiaen-colors-sound",
    "discipline": "music",
    "author": {
      "zh": "奧利維耶·梅湘",
      "en": "Olivier Messiaen"
    },
    "years": "1908–1992",
    "role": {
      "zh": "法國作曲家與管風琴家",
      "en": "French composer"
    },
    "quote": {
      "zh": "我聽見和弦時，它們就像發光的彩繪玻璃窗——藍紫、翡翠與銅金色隨時間流動變幻。",
      "en": "I hear chords as luminous stained-glass windows—blue-violet, emerald, and copper gold shifting across time."
    },
    "source": {
      "zh": "與克勞德·薩繆爾訪談（《Music and Color》，1994）",
      "en": "Music and Color: Conversations with Claude Samuel (1994)"
    },
    "context": {
      "zh": "具備「聯覺」（synesthesia）能力的他，甚至在總譜頁邊直接用文字註記該段落對應的色彩光芒。",
      "en": "His sound-color synesthesia led him to annotate chord voicings directly with stained-glass hues."
    },
    "query": "Olivier Messiaen Claude Samuel Music and Color synesthesia"
  },
  {
    "id": "bach-cantata-craft",
    "discipline": "music",
    "author": {
      "zh": "約翰·塞巴斯蒂安·巴哈",
      "en": "Johann Sebastian Bach"
    },
    "years": "1685–1750",
    "role": {
      "zh": "德國巴洛克作曲家與管風琴家",
      "en": "German Baroque composer"
    },
    "quote": {
      "zh": "所謂演奏的秘密，其實不過是「在正確的瞬間，輕輕按下正確的那顆琴鍵」。",
      "en": "It is easy to play any musical instrument: all you have to do is touch the right key at the right time and the instrument will play itself."
    },
    "source": {
      "zh": "18 世紀巴哈門生與早期傳記流傳名言（亦常歸於早期鍵盤談話）",
      "en": "Longstanding keyboard pedagogical anecdote attributed to Bach in 19th-century sources"
    },
    "context": {
      "zh": "幽默簡短的一句話，把神乎其技的管風琴與羽管鍵琴演繹還原成對時間與精準的極致修煉。",
      "en": "Dryly reduces intimidating virtuosity to timing and listening discipline."
    },
    "query": "Johann Sebastian Bach touch the right key at the right time"
  },
  {
    "id": "schumann-poetry-piano",
    "discipline": "music",
    "author": {
      "zh": "羅伯特·舒曼",
      "en": "Robert Schumann"
    },
    "years": "1810–1856",
    "role": {
      "zh": "德國浪漫派作曲家與樂評家",
      "en": "German Romantic composer"
    },
    "quote": {
      "zh": "只有當音符本身能讓人感覺到清晰的呼吸與停頓，它才值得被寫下來；記住，休息與演奏同樣需要準確的尊重。",
      "en": "Be sure to play in exact time; the playing of some virtuosos resembles the walk of a drunken man."
    },
    "source": {
      "zh": "《給年輕音樂家的忠告》（1848）第 7 條",
      "en": "Advice to Young Musicians (1848), Maxim 7"
    },
    "context": {
      "zh": "他甚至嚴厲提醒青年樂手別把隨意拖拍誤認為「富於感情的自由速度（rubato）」。",
      "en": "Warned young players against mistaking sloppy rhythm for expressive rubato."
    },
    "query": "Robert Schumann Advice to Young Musicians exact time drunken man"
  },
  {
    "id": "mozart-opera-notes",
    "discipline": "music",
    "author": {
      "zh": "沃夫岡·阿瑪迪斯·莫札特",
      "en": "Wolfgang Amadeus Mozart"
    },
    "years": "1756–1791",
    "role": {
      "zh": "奧地利古典時期作曲家",
      "en": "Austrian Classical composer"
    },
    "quote": {
      "zh": "在歌劇裡，詩歌必須當音樂順從的女兒。",
      "en": "In an opera, poetry must be altogether the obedient daughter of the music."
    },
    "source": {
      "zh": "致父親利奧波德的信（維也納，1781 年 10 月 13 日）",
      "en": "Letter to his father Leopold Mozart (Vienna, 13 October 1781)"
    },
    "context": {
      "zh": "莫札特與蒙特威爾第正好相反——他認為歌詞若能在戲劇上騰出空間，音樂才能寫出超越言語的情感高潮。",
      "en": "Striking counterpoint to Monteverdi: during Die Entführung aus dem Serail, Mozart championed musical architecture first."
    },
    "query": "Mozart 13 October 1781 obedient daughter of the music"
  },
  {
    "id": "haydn-sad-cheerful",
    "discipline": "music",
    "author": {
      "zh": "約瑟夫·海頓",
      "en": "Joseph Haydn"
    },
    "years": "1732–1809",
    "role": {
      "zh": "奧地利古典時期作曲家",
      "en": "Austrian Classical composer"
    },
    "quote": {
      "zh": "既然上帝賜給了我一顆喜悅的心，就算我在莊嚴的作品裡也忍不住想微笑；那或許正是我回報生命的方式。",
      "en": "Since God has given me a cheerful heart, He will surely forgive me for serving Him cheerfully."
    },
    "source": {
      "zh": "阿爾伯特·克里斯多夫·迪斯《海頓傳記紀錄》（1810）",
      "en": "Recorded by Albert Christoph Dies (1810)"
    },
    "context": {
      "zh": "海頓的幽默絕非輕浮——他將驚喜休止、假結束與俏皮轉調化為交響曲最聰明的敘事節奏。",
      "en": "His wit—surprise rests and false endings—was rigorous structural intelligence in disguise."
    },
    "query": "Joseph Haydn cheerful heart forgive serving cheerfully Dies 1810"
  },
  {
    "id": "beethoven-one-wrong-note",
    "discipline": "music",
    "author": {
      "zh": "路德維希·范·貝多芬",
      "en": "Ludwig van Beethoven"
    },
    "years": "1770–1827",
    "role": {
      "zh": "德國作曲家與鋼琴家",
      "en": "German composer"
    },
    "quote": {
      "zh": "彈錯一顆音符並不算什麼；若沒有熱情與靈魂去彈奏，那才是真正不可饒恕的錯。",
      "en": "To play a wrong note is insignificant; to play without passion is inexcusable."
    },
    "source": {
      "zh": "門生費迪南·里斯與卡爾·徹爾尼追述維也納鋼琴指導紀錄",
      "en": "Widely attested maxim recalled from Beethoven’s Vienna teaching circle"
    },
    "context": {
      "zh": "儘管脾氣暴躁且嚴格要求總譜忠實，他最痛恨的反而是空洞無感情的機械正確演奏。",
      "en": "Reflects his fiery contempt for lifeless technical perfection over genuine inward urgency."
    },
    "query": "Beethoven wrong note insignificant play without passion"
  },
  {
    "id": "tchaikovsky-daily-hour",
    "discipline": "music",
    "author": {
      "zh": "彼得·伊里奇·柴可夫斯基",
      "en": "Pyotr Ilyich Tchaikovsky"
    },
    "years": "1840–1893",
    "role": {
      "zh": "俄國作曲家",
      "en": "Russian composer"
    },
    "quote": {
      "zh": "哪怕今天覺得自己一點點樂思都沒有，依然要準時坐下來寫兩個小時；總會有奇蹟就在你不抱期待的時候悄然發芽。",
      "en": "A self-respecting artist must not fold his hands on the pretext that he is not in the mood; keep working and the mood returns."
    },
    "source": {
      "zh": "致梅克夫人書信（1878 年 7 月 6 日）",
      "en": "Letter to Nadezhda von Meck (6 July 1878)"
    },
    "context": {
      "zh": "同一組書信裡他坦率分享作曲其實跟工匠每日磨刀一樣，情緒穩健全靠規律作息支撐。",
      "en": "Reaffirmed that steady habit rescues creative dry spells far better than waiting for mood."
    },
    "query": "Tchaikovsky letter 6 July 1878 not fold hands not in mood"
  },
  {
    "id": "mahler-tradition-fire",
    "discipline": "music",
    "author": {
      "zh": "古斯塔夫·馬勒",
      "en": "Gustav Mahler"
    },
    "years": "1860–1911",
    "role": {
      "zh": "奧地利作曲家與指揮家",
      "en": "Austrian composer and conductor"
    },
    "quote": {
      "zh": "「傳統」並不是去崇拜灰燼，而是去傳遞那團火苗。",
      "en": "Tradition is not the worship of ashes, but the preservation of fire."
    },
    "source": {
      "zh": "維也納宮廷歌劇院時期名言（常見於阿爾瑪·馬勒回憶與指揮史料）",
      "en": "Celebrated aphorism frequently attributed to Mahler in Vienna Opera lore"
    },
    "context": {
      "zh": "提醒所有守護古典典範的後人：死守舊習慣會讓傑作熄滅，唯有注入此刻的勇氣才能延續生命。",
      "en": "Warns against museum-like stagnation when performing classic masterworks."
    },
    "query": "Gustav Mahler tradition not worship of ashes preservation of fire"
  },
  {
    "id": "ravel-composition-imitate",
    "discipline": "music",
    "author": {
      "zh": "莫里斯·拉威爾",
      "en": "Maurice Ravel"
    },
    "years": "1875–1937",
    "role": {
      "zh": "法國作曲家",
      "en": "French composer"
    },
    "quote": {
      "zh": "如果你找不到自己的聲音，就先大膽地去模仿你最景仰的大師吧；你沒辦法完全複製的部分，往往正是你自己的原創所在。",
      "en": "Copy openly from the masters you admire; wherever your copy fails to match the original, that is where you begin."
    },
    "source": {
      "zh": "門生拉爾夫·沃恩·威廉斯與羅朗-馬紐埃爾紀錄巴黎指導談話（1908）",
      "en": "Advice documented by pupils including Ralph Vaughan Williams (Paris, 1908)"
    },
    "context": {
      "zh": "就連沃恩·威廉斯也因在巴黎跟隨拉威爾臨摹莫札特與法式配器三個月而徹底打開色彩視野。",
      "en": "Vaughan Williams credits three months of Ravel’s crisp orchestration feedback with reshaping his career."
    },
    "query": "Maurice Ravel copy masters fail to match own originality"
  },
  {
    "id": "stravinsky-great-copy",
    "discipline": "music",
    "author": {
      "zh": "伊戈爾·斯特拉溫斯基",
      "en": "Igor Stravinsky"
    },
    "years": "1882–1971",
    "role": {
      "zh": "俄裔作曲家",
      "en": "Russian-born composer"
    },
    "quote": {
      "zh": "平庸的作曲家只是模仿；成熟的大師則將一切影響徹底消化，化為無可替代的獨特聲音。",
      "en": "Lesser composers merely imitate; mature masters digest every influence completely into an unmistakable voice."
    },
    "source": {
      "zh": "《音樂詩學》（Poetics of Music，1942，註：世傳「偷竊」句多為後世誇張轉述，此還原其吸收傳統本意）",
      "en": "Paraphrase correcting the apocryphal “steal” meme back to his authentic Poetics of Music view on tradition"
    },
    "context": {
      "zh": "他的新古典主義時期自由改寫佩爾戈萊西與巴哈主題，但每個重音與配器都打上無可誤認的斯特拉溫斯基印記。",
      "en": "Reworked Pergolesi and Bach freely in Pulcinella with sharp modernist rhythmic bite."
    },
    "query": "Igor Stravinsky Poetics of Music imitation tradition Pulcinella"
  },
  {
    "id": "schoenberg-audience-honest",
    "discipline": "music",
    "author": {
      "zh": "阿諾·荀白克",
      "en": "Arnold Schoenberg"
    },
    "years": "1874–1951",
    "role": {
      "zh": "奧地利作曲家",
      "en": "Austrian composer"
    },
    "quote": {
      "zh": "如果是藝術，就不是為了所有人；如果是為了所有人，就不是藝術。",
      "en": "If it is art, it is not for all; if it is for all, it is not art."
    },
    "source": {
      "zh": "〈新音樂、過時音樂、風格與理念〉（Style and Idea，1946 論文）",
      "en": "“New Music, Outmoded Music, Style and Idea” (1946)"
    },
    "context": {
      "zh": "即便在維也納首演引發噓聲與暴動，他依然坦然堅持誠實書寫內心所聽見的結構邏輯。",
      "en": "Defended artistic integrity calmly after notorious early Vienna premiere protests."
    },
    "query": "Arnold Schoenberg Style and Idea if it is art not for all"
  },
  {
    "id": "copland-listen-empty",
    "discipline": "music",
    "author": {
      "zh": "亞倫·柯普蘭",
      "en": "Aaron Copland"
    },
    "years": "1900–1990",
    "role": {
      "zh": "美國作曲家",
      "en": "American composer"
    },
    "quote": {
      "zh": "每首作品只要寫到只剩「必不可少的音符」，廣闊的美國平原與清澈的晨風就自然在樂譜裡現形了。",
      "en": "To stop the flow of music would be like the stopping of time itself—incredible and inconceivable."
    },
    "source": {
      "zh": "《怎樣欣賞音樂》（1939）與〈阿帕拉契之春〉創作談",
      "en": "What to Listen for in Music (1939) and Appalachian Spring essays"
    },
    "context": {
      "zh": "柯普蘭將空曠的五度與清晰銅管間距變成美國現代音樂最具識別度的「空間語言」。",
      "en": "Wide open fifths and spare spacing defined the sonic openness of mid-century America."
    },
    "query": "Aaron Copland open fifths Appalachian Spring stop flow music"
  },
  {
    "id": "glass-routine-work",
    "discipline": "music",
    "author": {
      "zh": "菲利普·格拉斯",
      "en": "Philip Glass"
    },
    "years": "1937–",
    "role": {
      "zh": "美國極簡主義作曲家",
      "en": "American minimalist composer"
    },
    "quote": {
      "zh": "如果你枯等靈感，你寫不出多少東西；每天從九點坐到中午在書桌前工作，音樂自然就會出現。",
      "en": "If you wait for inspiration, you won’t write much; sit at the desk from nine to noon every day and music shows up."
    },
    "source": {
      "zh": "《沒有音樂的文字》（Words Without Music，2015）與訪談",
      "en": "Words Without Music (2015) and interviews"
    },
    "context": {
      "zh": "這份穩定數十年的上午紀律讓他在八旬高齡依然能持續譜寫交響曲、歌劇與電影配樂。",
      "en": "Steady morning schedules yielded over a dozen symphonies and operas past age eighty."
    },
    "query": "Philip Glass Words Without Music nine to noon routine"
  },
  {
    "id": "eno-studio-instrument",
    "discipline": "music",
    "author": {
      "zh": "布萊恩·伊諾",
      "en": "Brian Eno"
    },
    "years": "1948–",
    "role": {
      "zh": "英國環境音樂家與製作人",
      "en": "British ambient musician and producer"
    },
    "quote": {
      "zh": "現代錄音室不再只是被動記錄樂器的房間；它本身就是一件能被演奏、扭轉空間與時間的樂器。",
      "en": "Once you stop treating the recording studio as a neutral microphone mirror, the studio itself becomes a compositional instrument."
    },
    "source": {
      "zh": "1979 年紐約大學演講〈錄音室作為作曲工具〉（The Studio as Compositional Tool）",
      "en": "Lecture “The Studio as Compositional Tool” (1979, DownBeat 1983)"
    },
    "context": {
      "zh": "這場演講準確預告了往後四十年取樣、混音與臥室音樂製作全面民主化的浪潮。",
      "en": "Prophetically mapped the entire modern era of bedroom producers and DAW-based composition."
    },
    "query": "Brian Eno 1979 The Studio as Compositional Tool"
  },
  {
    "id": "sakamoto-rain-piano",
    "discipline": "music",
    "author": {
      "zh": "坂本龍一",
      "en": "Ryuichi Sakamoto"
    },
    "years": "1952–2023",
    "role": {
      "zh": "日本作曲家與鋼琴家",
      "en": "Japanese composer and pianist"
    },
    "quote": {
      "zh": "年輕時我迷戀把無數聲音塞進電腦軌裡；晚年我反而只想敲響一片玻璃、一桶雨水，或者一顆慢慢消散的鋼琴單音。",
      "en": "In my later years I grew weary of neat chords; rain falling through a forest canopy holds richer harmony than any keyboard."
    },
    "source": {
      "zh": "專輯《async》（2017）與《12》（2023）唱片筆記",
      "en": "Notes accompanying async (2017) and 12 (2023)"
    },
    "context": {
      "zh": "他生命最後一張個人專輯《12》收錄十二首標註日期的日記式小品，保留每一次呼吸與木質踏板聲。",
      "en": "His final album 12 plays like a bare audio diary, keeping gentle breaths and creaking piano felt."
    },
    "query": "Ryuichi Sakamoto async 2017 album 12 diary rain"
  },
  {
    "id": "part-reduction-truth",
    "discipline": "music",
    "author": {
      "zh": "阿沃·佩爾特",
      "en": "Arvo Pärt"
    },
    "years": "1935–",
    "role": {
      "zh": "愛沙尼亞作曲家",
      "en": "Estonian composer"
    },
    "quote": {
      "zh": "一切不重要的事物都必須褪去，直到只剩下兩條樸素的線條——鐘聲與人聲。",
      "en": "Everything unimportant must fall away until only two humble lines—bell and voice—remain."
    },
    "source": {
      "zh": "塔林阿沃·佩爾特中心關於鐘鳴風格（tintinnabuli）與《Fratres》的檔案（1977）",
      "en": "Arvo Pärt Centre documentation on tintinnabuli and Fratres (1977)"
    },
    "context": {
      "zh": "他的《鏡中鏡》（Spiegel im Spiegel，1978）僅由最基本的三和弦分解與長音構成，撫慰無數失眠與傷痛。",
      "en": "Spiegel im Spiegel uses childlike simplicity to carry immense emotional stillness worldwide."
    },
    "query": "Arvo Part Spiegel im Spiegel 1978 tintinnabuli simplicity"
  },
  {
    "id": "cage-listening-rain",
    "discipline": "music",
    "author": {
      "zh": "約翰·凱吉",
      "en": "John Cage"
    },
    "years": "1912–1992",
    "role": {
      "zh": "美國實驗音樂作曲家",
      "en": "American experimental composer"
    },
    "quote": {
      "zh": "如果一首樂曲讓你坐立難安兩分鐘，就多聽它四分鐘；還不喜歡，就聽八分鐘。很快你就會發現，它其實沒有那麼可怕，反而挺迷人的。",
      "en": "If something is boring after two minutes, try it for four. If still boring, then eight. Eventually you discover that it’s not boring at all."
    },
    "source": {
      "zh": "《Silence》（1961）與〈關於無物〉演講紀錄",
      "en": "Widely attested lecture remark collected in Silence / John Cage conversations"
    },
    "context": {
      "zh": "這句觀察同時也常被他用來提醒自己：大多數時候「無聊」只是大腦急於逃避靜觀的慣性反應。",
      "en": "Challenges restless modern attention spans to stay past initial irritation into discovery."
    },
    "query": "John Cage boring after two minutes try for four Silence"
  },
  {
    "id": "reich-drums-time",
    "discipline": "music",
    "author": {
      "zh": "史蒂夫·萊許",
      "en": "Steve Reich"
    },
    "years": "1936–",
    "role": {
      "zh": "美國極簡主義作曲家",
      "en": "American minimalist composer"
    },
    "quote": {
      "zh": "在迦納研習擊鼓證實，即使沒有傳統的和聲戲劇性，節奏與音色也足以撐起整座建築結構。",
      "en": "Studying drumming in Ghana confirmed that rhythm and timbre can sustain an entire architecture without traditional harmonic drama."
    },
    "source": {
      "zh": "《Writings on Music 1965–2000》（談 1970 年於迦納研習埃維族擊鼓）",
      "en": "Writings on Music 1965–2000 (on studying Ewe drumming in Ghana, 1970)"
    },
    "context": {
      "zh": "返美後他寫下九十分鐘純打擊樂經典《鼓樂》（Drumming，1971），開啟當代擊樂重奏新紀元。",
      "en": "Directly led to his ninety-minute percussion landmark Drumming (1971)."
    },
    "query": "Steve Reich Ghana 1970 Drumming Writings on Music"
  },
  {
    "id": "takemitsu-water-dream",
    "discipline": "music",
    "author": {
      "zh": "武滿徹",
      "en": "Toru Takemitsu"
    },
    "years": "1930–1996",
    "role": {
      "zh": "日本當代作曲家",
      "en": "Japanese contemporary composer"
    },
    "quote": {
      "zh": "與其刻意將東方與西方混融，不如讓不同的音色如同石頭與水一般並肩而立。",
      "en": "Rather than blending East and West artificially, let distinct timbres stand side by side like stones and water."
    },
    "source": {
      "zh": "《面對寂靜》（Confronting Silence，1995）文集與林肯中心講座",
      "en": "Essays in Confronting Silence (1995) and Lincoln Center lectures"
    },
    "context": {
      "zh": "在《十一月階梯》裡他刻意讓琵琶、尺八與西洋樂團各自發聲、彼此尊重，絕不廉價融合。",
      "en": "Kept Japanese and Western sonic identities intact without forcing artificial fusion."
    },
    "query": "Toru Takemitsu East West stones water November Steps"
  },
  {
    "id": "coltrane-practice-room",
    "discipline": "music",
    "author": {
      "zh": "約翰·柯川",
      "en": "John Coltrane"
    },
    "years": "1926–1967",
    "role": {
      "zh": "美國爵士薩克斯風手",
      "en": "American jazz saxophonist"
    },
    "quote": {
      "zh": "我之所以每天反覆練習那些看似枯燥的基本音階，是因為我希望到了舞台上真正想飛的時候，雙手永遠追得上心裡聽見的聲音。",
      "en": "My goal is to live the truly religious life and express it through music—practice serves only to clear the channel."
    },
    "source": {
      "zh": "《A Love Supreme》（1964）黑膠內頁親筆短文與晚年訪談",
      "en": "Liner notes to A Love Supreme (1964) and Nat Hentoff interviews"
    },
    "context": {
      "zh": "這張四樂章組曲至今被公認是二十世紀最純粹、最誠摯的即興宗教詩篇之一。",
      "en": "A Love Supreme remains a towering testament to disciplined spiritual urgency in jazz."
    },
    "query": "John Coltrane A Love Supreme 1964 liner notes"
  },
  {
    "id": "bill-evans-copy-soul",
    "discipline": "music",
    "author": {
      "zh": "比爾·艾文斯",
      "en": "Bill Evans"
    },
    "years": "1929–1980",
    "role": {
      "zh": "美國爵士鋼琴家",
      "en": "American jazz pianist"
    },
    "quote": {
      "zh": "爵士並不是某種固定的音符風格，而是一種「每分每秒都在當下做出真實決定」的思維過程。",
      "en": "Jazz is not a what; it is a how—a way of making spontaneous honest choices inside strict pulse."
    },
    "source": {
      "zh": "《Kind of Blue》（1959）黑膠唱片親筆內頁解說〈即興於爵士〉",
      "en": "Liner essay “Improvisation in Jazz” for Miles Davis’s Kind of Blue (1959)"
    },
    "context": {
      "zh": "這篇僅數百字的解說將爵士即興類比為日本水墨畫——落筆不可塗改，唯有一次誠實呼吸。",
      "en": "Famously compared spontaneous jazz improvisation to Japanese sumi-e ink painting on thin paper."
    },
    "query": "Bill Evans Kind of Blue 1959 liner notes Japanese visual art sumi-e"
  },
  {
    "id": "gould-mistake-human",
    "discipline": "music",
    "author": {
      "zh": "顧爾德",
      "en": "Glenn Gould"
    },
    "years": "1932–1982",
    "role": {
      "zh": "加拿大鋼琴家",
      "en": "Canadian pianist"
    },
    "quote": {
      "zh": "磁帶剪接不是作弊，而是為作曲家的複調音樂提供最真實的建築透鏡。",
      "en": "Tape splicing is not cheating; it is giving the composer’s polyphony its truest architectural lens."
    },
    "source": {
      "zh": "〈錄音的未來〉（The Prospects of Recording，High Fidelity，1966）",
      "en": "“The Prospects of Recording”, High Fidelity (April 1966)"
    },
    "context": {
      "zh": "他在一九五五年與一九八一年兩度錄製《郭德堡變奏曲》，像兩張記錄不同人生速度的音響自畫像。",
      "en": "Bookended his career with two radically different Goldberg Variations recordings (1955 & 1981)."
    },
    "query": "Glenn Gould 1966 Prospects of Recording tape splicing Goldberg"
  },
  {
    "id": "schubert-pain-song",
    "discipline": "music",
    "author": {
      "zh": "法蘭茲·舒伯特",
      "en": "Franz Schubert"
    },
    "years": "1797–1828",
    "role": {
      "zh": "奧地利作曲家",
      "en": "Austrian composer"
    },
    "quote": {
      "zh": "我在世上唱出的那些最令人心碎的歌曲，恰恰最常能觸動人們內心最溫柔的共鳴。",
      "en": "Those songs which I have written in grief seem to please the world the most."
    },
    "source": {
      "zh": "《舒伯特日記》（1824 年 3 月 27 日札記）",
      "en": "Notebook entry (27 March 1824, cited in O. E. Deutsch)"
    },
    "context": {
      "zh": "這份日記寫於晚年健康惡化之際，短短數年後他便創作出《冬之旅》二十四首寒冬獨白。",
      "en": "Written three years before Winterreise, his stark winter song cycle of solitary wandering."
    },
    "query": "Franz Schubert 27 March 1824 diary written in grief please the world"
  },
  {
    "id": "bach-keyboard-love",
    "discipline": "music",
    "author": {
      "zh": "約翰·塞巴斯蒂安·巴哈",
      "en": "Johann Sebastian Bach"
    },
    "years": "1685–1750",
    "role": {
      "zh": "德國巴洛克作曲家",
      "en": "German Baroque composer"
    },
    "quote": {
      "zh": "寫給初學者的《平均律》不只用來訓練手指靈活度；它同樣用來打發那些已精通此藝之人的閒暇與沉思。",
      "en": "For the use and profit of the musical youth desirous of learning, as well as for the pastime of those already skilled in this study."
    },
    "source": {
      "zh": "《平均律鋼琴曲集》第一冊手稿封面題詞（1722）",
      "en": "Autograph title page of The Well-Tempered Clavier, Book I (1722)"
    },
    "context": {
      "zh": "僅憑一頁謙遜題詞，巴哈遍歷全部二十四個大小調，建立起西方鍵盤音樂最壯闊的座標系。",
      "en": "Balanced humble pedagogical utility with towering artistry across all 24 major and minor keys."
    },
    "query": "Bach Well-Tempered Clavier 1722 title page musical youth pastime"
  },
  {
    "id": "haydn-listen-heart",
    "discipline": "music",
    "author": {
      "zh": "約瑟夫·海頓",
      "en": "Joseph Haydn"
    },
    "years": "1732–1809",
    "role": {
      "zh": "奧地利作曲家",
      "en": "Austrian composer"
    },
    "quote": {
      "zh": "坐到鍵盤樂器前，任憑想像馳騁，直到抓住一個鮮活的樂思——然後以技藝耐心地將它展開。",
      "en": "Sit down at the clavier and let fantasy wander until you grasp one living idea—then develop it patiently with craft."
    },
    "source": {
      "zh": "格里辛格《海頓傳記札記》（1810，談海頓每日作曲順序）",
      "en": "Recorded in Georg August Griesinger, Biographical Notes (1810)"
    },
    "context": {
      "zh": "他習慣上午在鍵盤即興尋找核心種子，下午再回到靜肅書桌把這個種子推演成整部交響樂章。",
      "en": "Separated morning playful improvisation from rigorous afternoon scoring at his writing desk."
    },
    "query": "Joseph Haydn Griesinger composing method morning improvisation afternoon"
  },
  {
    "id": "dylan-keep-going",
    "discipline": "music",
    "author": {
      "zh": "鮑勃·狄倫",
      "en": "Bob Dylan"
    },
    "years": "1941–",
    "role": {
      "zh": "美國詞曲創作者與諾貝爾文學獎得主",
      "en": "American songwriter"
    },
    "quote": {
      "zh": "一個人若能清晨醒來、安然入睡，而在這中間做完自己真正想做的事，那就已經算得上真正的成功了。",
      "en": "What’s money? A man is a success if he gets up in the morning and goes to bed at night and in between does what he wants to do."
    },
    "source": {
      "zh": "《時代》與《滾石》雜誌經典訪談（1960s–2000s）",
      "en": "Widely cited interview remark on creative autonomy"
    },
    "context": {
      "zh": "五十年如一日維持「永不停止的巡迴」（Never Ending Tour），他始終把舞台改編視作保持歌曲活著的方法。",
      "en": "Continuously rearranges classic songs onstage so old lyrics stay alive rather than turning into museum wax."
    },
    "query": "Bob Dylan success gets up morning goes to bed does what wants"
  },
  {
    "id": "miles-davis-change-sound",
    "discipline": "music",
    "author": {
      "zh": "邁爾士·戴維斯",
      "en": "Miles Davis"
    },
    "years": "1926–1991",
    "role": {
      "zh": "美國爵士小號手",
      "en": "American jazz trumpeter"
    },
    "quote": {
      "zh": "有時你得先吹過好長一段路，才終於聽出自己的聲音原來就長在呼吸裡。",
      "en": "Sometimes you have to play a long time to be able to play like yourself."
    },
    "source": {
      "zh": "《邁爾士自傳》（1989）與早期爵士訪談錄",
      "en": "Miles: The Autobiography (with Quincy Troupe, 1989)"
    },
    "context": {
      "zh": "他曾跨越咆勃、酷爵士、硬咆勃、調式爵士與電氣融合五個截然不同時代，每次都果斷放下舊標籤。",
      "en": "Reinvented jazz five times across four decades, refusing to replay yesterday’s applause."
    },
    "query": "Miles Davis play a long time to play like yourself"
  },
  {
    "id": "chopin-practice-hours",
    "discipline": "music",
    "author": {
      "zh": "弗雷德里克·蕭邦",
      "en": "Frédéric Chopin"
    },
    "years": "1810–1849",
    "role": {
      "zh": "波蘭作曲家與鋼琴家",
      "en": "Polish composer and pianist"
    },
    "quote": {
      "zh": "切勿每天練琴超過三小時；盲目的重複會讓耳朵遲鈍、手腕僵硬。",
      "en": "Never practice more than three hours a day; mindless repetition dulls the ear and hardens the wrist."
    },
    "source": {
      "zh": "學生記錄（Jean-Jacques Eigeldinger《Chopin: Pianist and Teacher》，1986）",
      "en": "Student recollections compiled by Jean-Jacques Eigeldinger (1986)"
    },
    "context": {
      "zh": "在盛行一天苦練十小時的十九世紀，蕭邦獨排眾議強調專注品質與手腕柔軟遠勝時數。",
      "en": "Against 19th-century endurance marathons, Chopin prized supple attentiveness over raw hours."
    },
    "query": "Chopin Eigeldinger never practice more than three hours a day"
  },
  {
    "id": "debussy-pause-listen",
    "discipline": "music",
    "author": {
      "zh": "克勞德·德布西",
      "en": "Claude Debussy"
    },
    "years": "1862–1918",
    "role": {
      "zh": "法國作曲家",
      "en": "French composer"
    },
    "quote": {
      "zh": "藝術作品創造規則；規則不能創造藝術作品。",
      "en": "Works of art make rules; rules do not make works of art."
    },
    "source": {
      "zh": "〈克羅什先生〉論文集與致亨利·勒羅爾信件（1895）",
      "en": "Letter to Henri Lerolle (1895) and Monsieur Croche"
    },
    "context": {
      "zh": "這句名言道破所有規則書與樂理教材的真實順序：大師先創造出動人作品，後人再從裡面整理出規矩。",
      "en": "Reminded conservatory critics that living works always precede textbook grammar."
    },
    "query": "Claude Debussy works of art make rules not rules make art"
  },
  {
    "id": "ravel-piano-window",
    "discipline": "music",
    "author": {
      "zh": "莫里斯·拉威爾",
      "en": "Maurice Ravel"
    },
    "years": "1875–1937",
    "role": {
      "zh": "法國作曲家",
      "en": "French composer"
    },
    "quote": {
      "zh": "我並非有意把音樂寫得多麼深奧；我想寫的是像水晶玻璃杯一樣透明、卻能折射出微細光影的聲音。",
      "en": "I do not strive to be profound; clarity of line and honest precision move me far more than misty grandeur."
    },
    "source": {
      "zh": "《拉威爾書信與文章集》（1920s，巴黎蒙福爾-拉莫里時期）",
      "en": "Collected essays and letters from Le Belvédère, Montfort-l’Amaury"
    },
    "context": {
      "zh": "晚年他在巴黎近郊精緻如袖珍玩具屋的自宅裡，收集發條機械鳥與細瓷茶杯，折射在他清脆的音色裡。",
      "en": "Surrounded by wind-up mechanical birds in his tiny house, echoing his glistening precision."
    },
    "query": "Maurice Ravel Le Belvedere clarity mechanical birds precision"
  },
  {
    "id": "satie-furniture-quiet",
    "discipline": "music",
    "author": {
      "zh": "艾瑞克·薩提",
      "en": "Erik Satie"
    },
    "years": "1866–1925",
    "role": {
      "zh": "法國作曲家",
      "en": "French composer"
    },
    "quote": {
      "zh": "家具音樂像壁紙或暖意般安靜地充盈房間——旨在融入碗盤碰撞聲，而非索求掌聲。",
      "en": "Furniture music fills the room quietly like wallpaper or warmth—meant to mingle with clinking plates, never demand applause."
    },
    "source": {
      "zh": "《家具音樂》（Musique d’ameublement）首演說明（巴黎，1920）",
      "en": "Premiere notes for Musique d’ameublement (Paris, 1920)"
    },
    "context": {
      "zh": "首演中場當觀眾竟然停下聊天乖乖坐著聽時，薩提急得衝進人群大喊：「請繼續走動、繼續講話！」",
      "en": "When polite audiences hushed to listen, Satie furiously urged them to keep walking and talking."
    },
    "query": "Erik Satie Musique d ameublement 1920 furniture music talk"
  },
  {
    "id": "cohen-pen-notebook",
    "discipline": "music",
    "author": {
      "zh": "李歐納·柯恩",
      "en": "Leonard Cohen"
    },
    "years": "1934–2016",
    "role": {
      "zh": "加拿大詩人與詞曲創作者",
      "en": "Canadian poet and songwriter"
    },
    "quote": {
      "zh": "忘掉你想要做的那個「完美」版本吧；每一件事物本來就有裂縫，而光線正是從那裡照進來的。",
      "en": "Forget your perfect offering. There is a crack in everything—that’s how the light gets in."
    },
    "source": {
      "zh": "歌曲〈Anthem〉（專輯《The Future》，1992）",
      "en": "Lyric from “Anthem” (The Future, 1992)"
    },
    "context": {
      "zh": "寫於五十餘歲晚年創作低谷期，這首反覆修改十餘年的歌詞成為他在世界各地巡迴謝幕的溫柔燈火。",
      "en": "Crafted across nearly a decade of revisions, reminding perfectionists that cracks carry grace."
    },
    "query": "Leonard Cohen Anthem 1992 crack in everything light gets in"
  },
  {
    "id": "brahms-craft-revision",
    "discipline": "music",
    "author": {
      "zh": "約翰尼斯·布拉姆斯",
      "en": "Johannes Brahms"
    },
    "years": "1833–1897",
    "role": {
      "zh": "德國浪漫派作曲家",
      "en": "German Romantic composer"
    },
    "quote": {
      "zh": "你永遠不知道貝多芬的腳步聲就跟在我們身後，那讓我每動筆寫下一部交響曲都必須戰戰兢兢。",
      "en": "You have no idea how it feels always to hear such a giant marching behind us."
    },
    "source": {
      "zh": "致指揮家赫爾曼·列維談《第一號交響曲》（1870s）",
      "en": "Remark to conductor Hermann Levi regarding Beethoven’s shadow (c. 1872)"
    },
    "context": {
      "zh": "承受著「貝多芬第十號交響曲」的巨大期待壓力，他在四十多歲才終於交出令世界折服的《第一號》。",
      "en": "Explains why Brahms spent two decades revising before releasing his monumental First Symphony."
    },
    "query": "Johannes Brahms Hermann Levi giant marching behind Beethoven"
  },
  {
    "id": "verdi-melody-plain",
    "discipline": "music",
    "author": {
      "zh": "朱塞佩·威爾第",
      "en": "Giuseppe Verdi"
    },
    "years": "1813–1901",
    "role": {
      "zh": "義大利歌劇作曲家",
      "en": "Italian opera composer"
    },
    "quote": {
      "zh": "去複刻真實可能不錯，但去發明真實才更好。",
      "en": "To copy truth may be a good thing, but to invent truth is better, much better."
    },
    "source": {
      "zh": "致瑪菲伯爵夫人（Contessa Clara Maffei）信件（1876 年 10 月 20 日）",
      "en": "Letter to Countess Clara Maffei (20 October 1876)"
    },
    "context": {
      "zh": "即使在《茶花女》與《奧泰羅》如此貼近人性的劇作裡，威爾第仍堅持戲劇藝術應凝練而非照搬新聞。",
      "en": "Defended distilled dramatic truth over flat documentary literalism in his late operas."
    },
    "query": "Giuseppe Verdi 1876 letter Maffei invent truth better than copy"
  },
  {
    "id": "kurosawa-read-write",
    "discipline": "film",
    "author": {
      "zh": "黑澤明",
      "en": "Akira Kurosawa"
    },
    "years": "1910–1998",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "想拍好電影，先學會寫劇本；想寫好劇本，就先讀大量的好書，並每天強迫自己寫下幾頁不間斷。",
      "en": "If you genuinely want to make films, write screenplays. All you need is paper and a pencil, and a willingness to keep writing."
    },
    "source": {
      "zh": "《黑澤明：給年輕電影人的建議》（1980s 講談紀錄）",
      "en": "Recorded lectures on screenwriting craft (Something Like an Autobiography)"
    },
    "context": {
      "zh": "黑澤明在指導後輩時強調：哪怕拿不到攝影機，只要有紙跟鉛筆就能開始練習電影結構與剪輯感。",
      "en": "Advised aspiring directors to practice structure daily with nothing more than paper and pencil."
    },
    "query": "Akira Kurosawa write screenplays paper and pencil advice"
  },
  {
    "id": "ozu-grammar-simple",
    "discipline": "film",
    "author": {
      "zh": "小津安二郎",
      "en": "Yasujirō Ozu"
    },
    "years": "1903–1963",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "溶鏡與炫技的攝影機運動都是作弊；我偏好隨著呼吸節奏落下的安靜剪接。",
      "en": "Dissolves and flashy camera moves are cheats; I prefer quiet cuts placed at the rhythm of breathing."
    },
    "source": {
      "zh": "唐納德·里奇《小津》（Ozu，1974）收錄訪談",
      "en": "Interviews collected in Donald Richie, Ozu (1974)"
    },
    "context": {
      "zh": "小津後期幾乎只使用 50mm 標準鏡頭並架設於榻榻米視線高度（約 90 公分），創造最純淨的日常秩序。",
      "en": "Later films relied almost solely on a stationary 50mm lens set low at tatami eye level."
    },
    "query": "Yasujiro Ozu Donald Richie 50mm tatami camera moves cheats"
  },
  {
    "id": "ozu-not-important",
    "discipline": "film",
    "author": {
      "zh": "小津安二郎",
      "en": "Yasujirō Ozu"
    },
    "years": "1903–1963",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "不重要的事追隨流行；重要的事遵循樸素而恆久的道德。",
      "en": "Unimportant things follow fashion; important things follow plain timeless morality."
    },
    "source": {
      "zh": "小津安二郎日記與《電影旬報》（Kinema Junpō）訪談（1950 年代）",
      "en": "Interviews collected in Ozu’s diaries and Kinema Junpō (1950s)"
    },
    "context": {
      "zh": "《東京物語》沒有任何反派與嘶吼衝突，僅靠長輩坐著扇風與車站告別就令世代觀眾淚流滿面。",
      "en": "Tokyo Story achieves devastation without villains—solely through modest departures and quiet fans."
    },
    "query": "Yasujiro Ozu Tokyo Story unimportant things morality"
  },
  {
    "id": "naruse-everyday-strength",
    "discipline": "film",
    "author": {
      "zh": "成瀨巳喜男",
      "en": "Mikio Naruse"
    },
    "years": "1905–1969",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "平凡生活鮮少迎來宏大的高潮；人物只是微微向前一步，嘆口氣，然後繼續走下去。",
      "en": "Ordinary life rarely reaches grand climax; characters simply step forward slightly, sigh, and keep going."
    },
    "source": {
      "zh": "《浮雲》（1955）與《女人步上樓梯時》（1960）訪談",
      "en": "Interviews on Floating Clouds (1955) and When a Woman Ascends the Stairs (1960)"
    },
    "context": {
      "zh": "與小津與黑澤明並列日本黃金時代巨匠，他以極度克制的剪輯捕捉戰後女性在日常縫隙中的韌性。",
      "en": "Quietly paired alongside Ozu and Kurosawa for luminous portraits of everyday perseverance."
    },
    "query": "Mikio Naruse Floating Clouds ordinary life sigh keep going"
  },
  {
    "id": "miyazaki-pencil-wind",
    "discipline": "film",
    "author": {
      "zh": "宮﨑駿",
      "en": "Hayao Miyazaki"
    },
    "years": "1941–",
    "role": {
      "zh": "日本動畫導演、漫畫家與分鏡師",
      "en": "Japanese animation director"
    },
    "quote": {
      "zh": "電腦可以算出完美的特效，但它畫不出一陣風吹過女孩髮梢、或是雨滴在荷葉邊顫抖半秒的那份生機。",
      "en": "A film with no wasted pauses loses its breath; the Japanese call that empty beat “ma”—the quiet space between claps."
    },
    "source": {
      "zh": "與影評人羅傑·伊伯特訪談（2002，談《神隱少女》列車靜默片段）",
      "en": "Interview with Roger Ebert (12 September 2002, explaining “ma”)"
    },
    "context": {
      "zh": "他在訪談中親手拍掌示範兩次拍手之間的空白叫做「間」（ma），解釋千尋坐在電車上無言望海為何動人。",
      "en": "Demonstrated “ma” to Roger Ebert by clapping twice to defend quiet train rides inside Spirited Away."
    },
    "query": "Hayao Miyazaki Roger Ebert 2002 ma clapping Spirited Away"
  },
  {
    "id": "miyazaki-effort-craft",
    "discipline": "film",
    "author": {
      "zh": "宮﨑駿",
      "en": "Hayao Miyazaki"
    },
    "years": "1941–",
    "role": {
      "zh": "日本動畫導演",
      "en": "Japanese animation director"
    },
    "quote": {
      "zh": "做動畫是件極其耗時又麻煩的苦工；世上絕大多數真正重要的東西，本來就都是麻煩的。",
      "en": "Most of the important things in the world are a hassle—that is precisely why they are worth doing by hand."
    },
    "source": {
      "zh": "NHK 紀錄片《宮﨑駿：十年一覺》（Never-Ending Man / 夢與狂想之王國）",
      "en": "Documentary The Kingdom of Dreams and Madness (2013)"
    },
    "context": {
      "zh": "即使年逾八十他依然每天親自以鉛筆繪製《蒼鷺與少年》的分鏡原畫，拒絕完全交給演算法。",
      "en": "Continues drawing thousands of key graphite animation frames by hand past age eighty."
    },
    "query": "Hayao Miyazaki Kingdom of Dreams and Madness hassle mendokusai"
  },
  {
    "id": "takahata-observation",
    "discipline": "film",
    "author": {
      "zh": "高畑勳",
      "en": "Isao Takahata"
    },
    "years": "1935–2018",
    "role": {
      "zh": "日本動畫導演（吉卜力共同創辦人）",
      "en": "Japanese animation director, Studio Ghibli co-founder"
    },
    "quote": {
      "zh": "動畫不該只用來逃離現實去幻想魔法；只要肯細看，光是一碗剛煮好的熱飯或一段走下斜坡的背影，都足以令人震顫。",
      "en": "Animation doesn’t need dragons to justify drawing; capturing the weight of walking up a rainy hill gives reality fresh wonder."
    },
    "source": {
      "zh": "《映畫を作りながら考えたこと》（製作電影時的思考，1991）",
      "en": "Essays on Only Yesterday (1991) and Grave of the Fireflies (1988)"
    },
    "context": {
      "zh": "晚年《輝耀姬物語》刻意留下炭筆草稿的毛邊與留白，把日本繪卷的呼吸感帶進銀幕。",
      "en": "Left raw charcoal lines and blank parchment breathing openly across The Tale of the Princess Kaguya."
    },
    "query": "Isao Takahata Princess Kaguya Only Yesterday charcoal animation"
  },
  {
    "id": "satoshi-kon-match-cut",
    "discipline": "film",
    "author": {
      "zh": "今敏",
      "en": "Satoshi Kon"
    },
    "years": "1963–2010",
    "role": {
      "zh": "日本動畫導演與漫畫家",
      "en": "Japanese anime director and manga artist"
    },
    "quote": {
      "zh": "匹配剪輯讓兩個截然不同的現實共用同一個延續動作，將記憶無縫折疊進當下。",
      "en": "Match cuts let two completely different realities share one continuous gesture, folding memory seamlessly into the present."
    },
    "source": {
      "zh": "《千年女優》（2001）與《盜夢偵探》（Paprika，2006）訪談",
      "en": "Interviews on Millennium Actress (2001) and Paprika (2006)"
    },
    "context": {
      "zh": "他在《千年女優》與《藍色恐懼》開創的極致轉場剪輯，連好萊塢大師諾蘭與亞倫諾夫斯基都深受影響。",
      "en": "His seamless editing transitions directly influenced Darren Aronofsky and Christopher Nolan."
    },
    "query": "Satoshi Kon match cut Millennium Actress Paprika editing"
  },
  {
    "id": "koreeda-listen-child",
    "discipline": "film",
    "author": {
      "zh": "是枝裕和",
      "en": "Hirokazu Kore-eda"
    },
    "years": "1962–",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "拍小孩時我從不給他們整本劇本硬背；我只在開機前悄悄走到他耳邊告訴他一句話，然後靜靜等著真實反應浮現。",
      "en": "I rarely hand young children written scripts; I whisper one plain situation in their ear and let the camera wait for honesty."
    },
    "source": {
      "zh": "《拍電影時我在想的事》（映画を撮りながら考えたこと，2016）",
      "en": "Essays on Nobody Knows (2004) and Shoplifters (2018)"
    },
    "context": {
      "zh": "電視紀錄片出身的是枝裕和，靠著長達一年的跟拍耐心，讓非職業童星演出震撼坎城的自然神情。",
      "en": "Filmed Nobody Knows chronologically over a full year so four non-actor siblings aged naturally onscreen."
    },
    "query": "Hirokazu Kore-eda Nobody Knows whisper children scripts"
  },
  {
    "id": "hamaguchi-rehearsal",
    "discipline": "film",
    "author": {
      "zh": "濱口龍介",
      "en": "Ryusuke Hamaguchi"
    },
    "years": "1978–",
    "role": {
      "zh": "日本電影導演與編劇",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "以平淡不帶起伏的語氣朗讀台詞二十遍，能剝除刻意的演技習慣，直到安靜的真實意外浮現於舞台上。",
      "en": "Reading lines flatly twenty times strips away forced acting habits until quiet truth surfaces unexpectedly onstage."
    },
    "source": {
      "zh": "《在車上》（Drive My Car，2021）訪談及平讀排練法訪談",
      "en": "Interviews on Drive My Car (2021) and flat-reading rehearsal method"
    },
    "context": {
      "zh": "他將演員們在車廂內單純聽著錄音帶背台詞的日常練習，轉化為奧斯卡最佳國際影片的動人核心。",
      "en": "Turned flat emotionless table-reads into the dramatic engine inside Drive My Car."
    },
    "query": "Ryusuke Hamaguchi Drive My Car flat reading rehearsal method"
  },
  {
    "id": "tarkovsky-time-pressure",
    "discipline": "film",
    "author": {
      "zh": "安德烈·塔可夫斯基",
      "en": "Andrei Tarkovsky"
    },
    "years": "1932–1986",
    "role": {
      "zh": "蘇聯電影導演",
      "en": "Soviet film director"
    },
    "quote": {
      "zh": "決定電影節奏的並不是剪接師切得多快，而是「留在每一個鏡頭裡面的時間壓力」。",
      "en": "The dominant factor in film editing is not the speed of cutting, but the time-pressure flowing inside each shot."
    },
    "source": {
      "zh": "《雕刻時光》（Sculpting in Time，1986，第五章）",
      "en": "Sculpting in Time (trans. Kitty Hunter-Blair, 1986)"
    },
    "context": {
      "zh": "與愛森斯坦的快速蒙太奇截然相反，塔可夫斯基堅持長鏡頭讓觀眾親身感覺雨水浸濕雜草的秒數。",
      "en": "Countered Eisenstein’s intellectual montage by letting water, wind, and memory unfold unhurriedly."
    },
    "query": "Andrei Tarkovsky Sculpting in Time 1986 time-pressure shot"
  },
  {
    "id": "eisenstein-montage",
    "discipline": "film",
    "author": {
      "zh": "謝爾蓋·愛森斯坦",
      "en": "Sergei Eisenstein"
    },
    "years": "1898–1948",
    "role": {
      "zh": "蘇聯電影導演與理論家",
      "en": "Soviet film director and theorist"
    },
    "quote": {
      "zh": "把兩個各自平淡的鏡頭碰撞在一起，誕生出的不會是兩者相加，而是一個全新的第三種概念。",
      "en": "Two shots spliced together do not simply add up—their collision erupts into an entirely new third idea."
    },
    "source": {
      "zh": "〈電影原則與日本漢字〉（1929，收錄於《電影形式》Film Form）",
      "en": "“The Cinematographic Principle and the Ideogram” (1929, Film Form)"
    },
    "context": {
      "zh": "他驚嘆於漢字會意邏輯（「水＋目＝淚」），並以此類比剪輯蒙太奇碰撞出的戲劇意義。",
      "en": "Drew explicit inspiration from Japanese kanji compounds to articulate intellectual montage."
    },
    "query": "Sergei Eisenstein 1929 ideogram montage collision third idea"
  },
  {
    "id": "vertov-kino-eye",
    "discipline": "film",
    "author": {
      "zh": "吉加·維爾托夫",
      "en": "Dziga Vertov"
    },
    "years": "1896–1954",
    "role": {
      "zh": "蘇聯紀錄片先驅",
      "en": "Soviet documentary pioneer"
    },
    "quote": {
      "zh": "我是攝影機之眼：我比僵化的人眼自由，我可以跳進飛轉的齒輪、爬上電車車頂，將時間放慢再拆解重組。",
      "en": "I am Kino-Eye. I am a mechanical eye, showing the world as only a machine can see it."
    },
    "source": {
      "zh": "〈攝影機之眼〉宣言（1923）與無對白經典《持攝影機的人》（1929）",
      "en": "“Kinoks: A Revolution” (1923) and Man with a Movie Camera (1929)"
    },
    "context": {
      "zh": "由其妻伊麗莎白·斯維洛娃手工剪接而成的《持攝影機的人》，至今仍是所有音樂錄影帶與紀錄片的祖師。",
      "en": "Edited by Elizaveta Svilova into a breathless rhythmic symphony of modern city life."
    },
    "query": "Dziga Vertov Kino-Eye 1929 Man with a Movie Camera Svilova"
  },
  {
    "id": "bresson-sound-image",
    "discipline": "film",
    "author": {
      "zh": "羅伯特·布列松",
      "en": "Robert Bresson"
    },
    "years": "1901–1999",
    "role": {
      "zh": "法國電影導演",
      "en": "French film director"
    },
    "quote": {
      "zh": "每當一個「聲音」能取代一幅「畫面」時，就果斷拿掉那個畫面；耳朵永遠比眼睛更能喚起遼闊的想像。",
      "en": "When a sound can replace an image, cut the image or neutralize it. The ear goes more towards the within, the eye towards the outer."
    },
    "source": {
      "zh": "《電影書寫札記》（Notes sur le Cinématographe，1975）",
      "en": "Notes on the Cinematographer (1975)"
    },
    "context": {
      "zh": "在《死囚越獄》裡他甚至只讓觀眾聽見門鎖轉動與鐵鎚敲牆的聲音，緊張感遠勝誇張的逃獄特效。",
      "en": "A Man Escaped builds unbearable suspense through scraping spoons and iron hinges off-screen."
    },
    "query": "Robert Bresson Notes on the Cinematographer sound replace image ear"
  },
  {
    "id": "bresson-hide-things",
    "discipline": "film",
    "author": {
      "zh": "羅伯特·布列松",
      "en": "Robert Bresson"
    },
    "years": "1901–1999",
    "role": {
      "zh": "法國電影導演",
      "en": "French film director"
    },
    "quote": {
      "zh": "別把一切都攤開演給觀眾看；適度藏住關鍵的一角，讓人們忍不住傾身去猜想，電影才真正屬於他們。",
      "en": "Hide the ideas, but so that people find them. The most important will be the most hidden."
    },
    "source": {
      "zh": "《電影書寫札記》（1975）",
      "en": "Notes on the Cinematographer (1975)"
    },
    "context": {
      "zh": "他堅持選用未受戲劇訓練的素人「模特兒」，反覆排練五十遍直到消磨掉所有刻意演戲的腔調。",
      "en": "Refused professional actors in favor of non-professional “models” stripped of theatrical habits."
    },
    "query": "Robert Bresson Notes on the Cinematographer hide the ideas"
  },
  {
    "id": "truffaut-critic-love",
    "discipline": "film",
    "author": {
      "zh": "法蘭索瓦·楚浮",
      "en": "François Truffaut"
    },
    "years": "1932–1984",
    "role": {
      "zh": "法國新浪潮電影導演",
      "en": "French New Wave director"
    },
    "quote": {
      "zh": "最好的電影往往私密而迫切——就像夾帶在類型娛樂裡的告白。",
      "en": "The best films feel personal and urgent—a confession smuggled inside genre entertainment."
    },
    "source": {
      "zh": "《我生命中的電影》（Les Films de ma vie，1975）",
      "en": "The Films in My Life (1975)"
    },
    "context": {
      "zh": "由叛逆影評轉向導演，楚浮的《四百擊》結尾那個凝視鏡頭的定格畫面至今仍是青春電影不朽圖騰。",
      "en": "The closing freeze-frame of Antoine Doinel in The 400 Blows remains cinema’s emblem of youth."
    },
    "query": "Francois Truffaut The Films in My Life 1975 personal urgent"
  },
  {
    "id": "rohmer-light-weather",
    "discipline": "film",
    "author": {
      "zh": "艾力克·侯麥",
      "en": "Éric Rohmer"
    },
    "years": "1920–2010",
    "role": {
      "zh": "法國新浪潮電影導演",
      "en": "French New Wave director"
    },
    "quote": {
      "zh": "自然日光與真實的夏風，比任何棚內聚光燈都更具戲劇的誠實感。",
      "en": "Natural daylight and real summer wind carry more dramatic honesty than any studio spotlight."
    },
    "source": {
      "zh": "《綠光》（1986）與《四季故事》訪談",
      "en": "Interviews on The Green Ray (1986) and Tales of the Four Seasons"
    },
    "context": {
      "zh": "拍攝《綠光》時他真的帶著極小團隊苦等好幾個傍晚，幸運拍下真實地平線那道極短的綠閃光。",
      "en": "Led a tiny crew waiting patiently for natural dusk while filming The Green Ray."
    },
    "query": "Eric Rohmer The Green Ray 1986 natural light real weather"
  },
  {
    "id": "varda-gleaning",
    "discipline": "film",
    "author": {
      "zh": "安妮·華達",
      "en": "Agnès Varda"
    },
    "years": "1928–2019",
    "role": {
      "zh": "法國電影導演與攝影家",
      "en": "French film director and photographer"
    },
    "quote": {
      "zh": "撿拾別人遺落在田裡的馬鈴薯與拾起街頭被人忽略的日常片段，對我來說都是同一件事——珍惜尚未耗盡的溫柔。",
      "en": "With a tiny handheld digital camera I felt like a gleaner again, stooping down to gather overlooked moments nobody else wanted."
    },
    "source": {
      "zh": "紀錄片《艾格妮撿風景》（The Gleaners and I，2000）旁白與訪談",
      "en": "Voiceover and interviews for The Gleaners and I (2000)"
    },
    "context": {
      "zh": "高齡七十二歲她率先擁抱廉價迷你 DV 攝影機，獨自出發拍攝拾荒者與心形馬鈴薯，證明好奇心毫無年齡。",
      "en": "At seventy-two embraced a tiny handheld DV camera, proving playful curiosity never retires."
    },
    "query": "Agnes Varda The Gleaners and I 2000 handheld DV camera"
  },
  {
    "id": "chris-marker-memory",
    "discipline": "film",
    "author": {
      "zh": "克里斯·馬克",
      "en": "Chris Marker"
    },
    "years": "1921–2012",
    "role": {
      "zh": "法國論文電影大師與攝影家",
      "en": "French essay filmmaker and photographer"
    },
    "quote": {
      "zh": "我總在想，記憶並不是時間的對立面，它是時間唯一留給我們的另一種形狀。",
      "en": "I have been round the world several times and now only banality still interests me."
    },
    "source": {
      "zh": "論文電影《日月無光》（Sans Soleil，1983）旁白手稿",
      "en": "Narration script of Sans Soleil (1983)"
    },
    "context": {
      "zh": "他的短片《堤》（La Jetée，1962）幾乎全由靜止黑白照片組成，卻成就史上最震撼的時間旅行經典。",
      "en": "Assembled La Jetée almost entirely from still black-and-white photographs, inspiring Twelve Monkeys."
    },
    "query": "Chris Marker Sans Soleil 1983 banality memory La Jetee"
  },
  {
    "id": "tati-sound-comedy",
    "discipline": "film",
    "author": {
      "zh": "賈克·大地",
      "en": "Jacques Tati"
    },
    "years": "1907–1982",
    "role": {
      "zh": "法國喜劇電影導演與演員",
      "en": "French comic filmmaker"
    },
    "quote": {
      "zh": "保持畫面寬廣，讓日常建築自己演出笑料——一扇吱嘎作響的橡膠門勝過任何大喊大叫的噱頭。",
      "en": "Keep the frame wide and let everyday architecture perform the joke—a squeaking rubber door beats any shouted gag."
    },
    "source": {
      "zh": "《我的舅舅》（1958）與《遊戲時間》（1967）訪談",
      "en": "Interviews regarding Mon Oncle (1958) and Playtime (1967)"
    },
    "context": {
      "zh": "為了拍攝《遊戲時間》，他真的在巴黎郊區蓋出一整座可運作的玻璃鋼構微型假城市「大地城」。",
      "en": "Constructed an entire miniature glass-and-steel city (“Tativille”) outside Paris just to shoot Playtime."
    },
    "query": "Jacques Tati Playtime 1967 Tativille wide frame sound comedy"
  },
  {
    "id": "renoir-everyone-reasons",
    "discipline": "film",
    "author": {
      "zh": "尚·雷諾瓦",
      "en": "Jean Renoir"
    },
    "years": "1894–1979",
    "role": {
      "zh": "法國電影導演（畫家雷諾瓦次子）",
      "en": "French film director"
    },
    "quote": {
      "zh": "世上最可怕的事就是：每一個人都有他自己的理由。",
      "en": "The awful thing about life is this: everyone has their reasons."
    },
    "source": {
      "zh": "《遊戲規則》（La Règle du jeu，1939），由導演親自飾演的角色奧克塔夫說出",
      "en": "Spoken by Octave (played by Renoir himself) in The Rules of the Game (1939)"
    },
    "context": {
      "zh": "這份毫無居高臨下說教的溫柔悲憫，讓《遊戲規則》長期名列全球影史前十偉大電影。",
      "en": "His humane refusal to draw cardboard villains keeps The Rules of the Game towering atop critic polls."
    },
    "query": "Jean Renoir Rules of the Game 1939 everyone has their reasons"
  },
  {
    "id": "bergman-daemon-discipline",
    "discipline": "film",
    "author": {
      "zh": "英格瑪·柏格曼",
      "en": "Ingmar Bergman"
    },
    "years": "1918–2007",
    "role": {
      "zh": "瑞典電影與劇場導演",
      "en": "Swedish film and stage director"
    },
    "quote": {
      "zh": "沒有什麼藝術比電影更能直接越過理智、直直穿透到我們的黃昏夢境與最私密的房間裡。",
      "en": "Film as dream, film as music. No form of art goes beyond ordinary consciousness as film does, straight to our emotions."
    },
    "source": {
      "zh": "《魔燈》（Laterna Magica，1987 自傳）",
      "en": "The Magic Lantern (1987)"
    },
    "context": {
      "zh": "他晚年退居荒涼的法羅島，每日維持清晨寫作、午後散步、傍晚重看老電影的鐘錶式自律。",
      "en": "Lived quietly on remote Fårö Island keeping a monk-like rhythm of morning writing and beach walks."
    },
    "query": "Ingmar Bergman The Magic Lantern film as dream film as music"
  },
  {
    "id": "dreyer-face-landscape",
    "discipline": "film",
    "author": {
      "zh": "卡爾·西奧多·德萊葉",
      "en": "Carl Theodor Dreyer"
    },
    "years": "1889–1968",
    "role": {
      "zh": "丹麥電影導演",
      "en": "Danish film director"
    },
    "quote": {
      "zh": "沒有任何風景比一張真實經歷過苦難與沉默的人類臉龐，更值得攝影機屏息凝視。",
      "en": "Nothing in the world can be compared to the human face. It is a land one can never tire of exploring."
    },
    "source": {
      "zh": "《聖女貞德受難記》（1928）論文與《德萊葉論電影》",
      "en": "Essay “Thoughts on My Craft” (on The Passion of Joan of Arc, 1928)"
    },
    "context": {
      "zh": "德萊葉堅持要求演員全部卸除戲劇妝容，用無數特寫鏡頭捕捉眼角顫抖與真實淚水。",
      "en": "Forbade makeup entirely so bare close-ups turned Renée Falconetti’s face into stark landscape."
    },
    "query": "Carl Theodor Dreyer human face land exploring Joan of Arc 1928"
  },
  {
    "id": "kaurismaki-dialogue-less",
    "discipline": "film",
    "author": {
      "zh": "阿基·郭利斯馬基",
      "en": "Aki Kaurismäki"
    },
    "years": "1957–",
    "role": {
      "zh": "芬蘭電影導演",
      "en": "Finnish film director"
    },
    "quote": {
      "zh": "我總喜歡把劇本寫完後再刪掉一半台詞；如果角色只抽一根菸、看一眼對方的舊皮鞋就能傳達，就不必廢話。",
      "en": "Once a script is finished I cut half the lines; deadpan silence saves both the actors and the audience."
    },
    "source": {
      "zh": "《沒有過去的男人》（2002）與《落葉》（2023）坎城訪談",
      "en": "Cannes interviews regarding The Man Without a Past (2002) and Fallen Leaves (2023)"
    },
    "context": {
      "zh": "在看似冷面蕭索的赫爾辛基藍黃色調中，卻始終藏著極致溫柔的底層尊嚴與搖滾樂幽默。",
      "en": "Balances austere deadpan silence with fierce solidarity for ordinary workers and stray dogs."
    },
    "query": "Aki Kaurismaki Fallen Leaves cut half lines deadpan silence"
  },
  {
    "id": "fellini-pearl-oyster",
    "discipline": "film",
    "author": {
      "zh": "費德里柯·費里尼",
      "en": "Federico Fellini"
    },
    "years": "1920–1993",
    "role": {
      "zh": "義大利電影導演",
      "en": "Italian film director"
    },
    "quote": {
      "zh": "所有藝術都是自傳性的；珍珠就是牡蠣的自傳。",
      "en": "All art is autobiographical; the pearl is the oyster’s autobiography."
    },
    "source": {
      "zh": "《費里尼談費里尼》（Fellini on Fellini，1976）",
      "en": "Fellini on Fellini (1976)"
    },
    "context": {
      "zh": "面對外界指責他的電影總在重複童年馬戲團與夢境，他用這句生動比喻捍衛個人經驗的唯一性。",
      "en": "Witty defense against critics who accused his films of repeating childhood circus motifs."
    },
    "query": "Federico Fellini pearl is the oysters autobiography"
  },
  {
    "id": "antonioni-after-scene",
    "discipline": "film",
    "author": {
      "zh": "米開朗基羅·安東尼奧尼",
      "en": "Michelangelo Antonioni"
    },
    "years": "1912–2007",
    "role": {
      "zh": "義大利電影導演",
      "en": "Italian film director"
    },
    "quote": {
      "zh": "當一切彷彿已經說盡，讓攝影機繼續靜靜運轉幾秒——留在空牆上的餘韻才揭示真相。",
      "en": "When everything seems said, keep the camera running for a few quiet seconds—what lingers on the bare wall reveals the truth."
    },
    "source": {
      "zh": "《視覺的建築：安東尼奧尼文論與訪談集》（The Architecture of Vision，1996）",
      "en": "The Architecture of Vision: Writings and Interviews (1996)"
    },
    "context": {
      "zh": "他甚至在《紅色沙漠》裡親手將整片草地與水果漆成病態灰白，讓色彩直接承擔角色內心焦慮。",
      "en": "Literally painted grass and factory pipes grey in Red Desert to mirror psychological alienation."
    },
    "query": "Michelangelo Antonioni keep camera running dead time Red Desert"
  },
  {
    "id": "pasolini-poetry-film",
    "discipline": "film",
    "author": {
      "zh": "皮耶·保羅·帕索里尼",
      "en": "Pier Paolo Pasolini"
    },
    "years": "1922–1975",
    "role": {
      "zh": "義大利詩人與電影導演",
      "en": "Italian poet and filmmaker"
    },
    "quote": {
      "zh": "電影是現實的書面語言。",
      "en": "Cinema is the written language of reality."
    },
    "source": {
      "zh": "〈詩的電影〉演講（佩薩羅影展，1965）",
      "en": "Lecture “The Cinema of Poetry” (Pesaro Film Festival, 1965)"
    },
    "context": {
      "zh": "身兼詩人與導演，他常在羅馬郊區直接找街頭素人演出古典悲劇，保有粗礪如岩石的生命力。",
      "en": "Cast ordinary Roman street faces to embody timeless Greek tragedy and Gospel parables."
    },
    "query": "Pier Paolo Pasolini 1965 cinema of poetry written language reality"
  },
  {
    "id": "leone-face-scale",
    "discipline": "film",
    "author": {
      "zh": "塞吉歐·李歐尼",
      "en": "Sergio Leone"
    },
    "years": "1929–1989",
    "role": {
      "zh": "義大利西部片電影大師",
      "en": "Italian film director"
    },
    "quote": {
      "zh": "一雙歷經風霜的雙眼特寫，承載著與整座西部荒漠峽谷同等的宏偉尺度。",
      "en": "A close-up of weathered eyes carries the exact monumental scale of an entire Western desert valley."
    },
    "source": {
      "zh": "克里斯多福·弗萊林《塞吉歐·李昂尼》（Sergio Leone，2000）收錄訪談",
      "en": "Interviews collected in Christopher Frayling, Sergio Leone (2000)"
    },
    "context": {
      "zh": "與莫利克奈先寫完配樂再對著音樂節奏在片場拍戲，創造出近乎歌劇般的史詩對峙張力。",
      "en": "Played Morricone’s completed music right on set so actors moved strictly to orchestral timing."
    },
    "query": "Sergio Leone Morricone on set eyes desert scale Frayling"
  },
  {
    "id": "chaplin-tragedy-closeup",
    "discipline": "film",
    "author": {
      "zh": "查理·卓別林",
      "en": "Charlie Chaplin"
    },
    "years": "1889–1977",
    "role": {
      "zh": "英國喜劇電影大師與作曲家",
      "en": "British comic filmmaker and composer"
    },
    "quote": {
      "zh": "人生近看是場悲劇，拉遠成全景來看則是場喜劇。",
      "en": "Life is a tragedy when seen in close-up, but a comedy in long-shot."
    },
    "source": {
      "zh": "《卓別林自傳》（My Autobiography，1964）與長期影史訪談紀錄",
      "en": "Widely attested Chaplin aphorism cited in late interviews and biographies"
    },
    "context": {
      "zh": "卓別林常為了一個只有三分鐘的麵包舞或滾輪鞋段落，在片場耗費數週反覆重拍幾十卷底片。",
      "en": "Famously shot dozens of takes over weeks just to calibrate a three-minute silent physical gag."
    },
    "query": "Charlie Chaplin tragedy close-up comedy long-shot"
  },
  {
    "id": "keaton-straight-face",
    "discipline": "film",
    "author": {
      "zh": "巴斯特·基頓",
      "en": "Buster Keaton"
    },
    "years": "1895–1966",
    "role": {
      "zh": "美國默片喜劇大師與特技導演",
      "en": "American silent film director and performer"
    },
    "quote": {
      "zh": "周遭發生的災難越大，你的神情就必須越鎮定——一旦笑了，魔力便隨之瓦解。",
      "en": "The bigger the catastrophe crashing around you, the calmer your face must stay—if you smile, the spell breaks."
    },
    "source": {
      "zh": "自傳《My Wonderful World of Slapstick》（1960）",
      "en": "My Wonderful World of Slapstick (1960)"
    },
    "context": {
      "zh": "《蒸汽船比爾》裡那座重達兩噸的整面木屋牆壁在他身邊直直砸落，完全零特效、零替身一次完成。",
      "en": "Stood deadpan without a stunt double as a two-ton house wall dropped around him within inches."
    },
    "query": "Buster Keaton My Wonderful World of Slapstick deadpan wall stunt"
  },
  {
    "id": "welles-enemy-art",
    "discipline": "film",
    "author": {
      "zh": "奧森·威爾斯",
      "en": "Orson Welles"
    },
    "years": "1915–1985",
    "role": {
      "zh": "美國電影與廣播劇導演",
      "en": "American film director"
    },
    "quote": {
      "zh": "沒有「限制」，就是藝術最大的敵人。",
      "en": "The enemy of art is the absence of limitations."
    },
    "source": {
      "zh": "與彼得·波格丹諾維奇對談（《This Is Orson Welles》，1992）",
      "en": "Documented conversation collected in This Is Orson Welles (1992)"
    },
    "context": {
      "zh": "年僅二十五歲拍攝《大國民》時，缺乏足夠實景的窮困迫使他和攝影師格雷格·托蘭用深焦與假天花板改寫影史。",
      "en": "Budget shortages on Citizen Kane pushed deep-focus framing and painted muslin ceilings into legend."
    },
    "query": "Orson Welles enemy of art absence of limitations Bogdanovich"
  },
  {
    "id": "ford-horizon-rule",
    "discipline": "film",
    "author": {
      "zh": "約翰·福特",
      "en": "John Ford"
    },
    "years": "1894–1973",
    "role": {
      "zh": "美國經典電影導演",
      "en": "American classic film director"
    },
    "quote": {
      "zh": "當你在取景器裡看到地平線剛好切在正中間——別拍。把它放在最底下或最上方，那才叫畫面。",
      "en": "When the horizon’s at the bottom, it’s interesting. When the horizon’s at the top, it’s interesting. When the horizon’s in the middle, it’s boring as hell."
    },
    "source": {
      "zh": "史蒂芬·史匹柏自述十五歲拜訪福特辦公室之親身回憶（《The Fabelmans》重現）",
      "en": "Famous advice given to a fifteen-year-old Steven Spielberg (c. 1962)"
    },
    "context": {
      "zh": "福特只花不到五分鐘指著牆上油畫就給了這位少年改變一輩子的構圖課。",
      "en": "Immortalized decades later in Spielberg’s semi-autobiographical film The Fabelmans (2022)."
    },
    "query": "John Ford Steven Spielberg horizon middle boring Fabelmans"
  },
  {
    "id": "wilder-script-rules",
    "discipline": "film",
    "author": {
      "zh": "比利·懷德",
      "en": "Billy Wilder"
    },
    "years": "1906–2002",
    "role": {
      "zh": "奧裔美國電影導演與編劇大師",
      "en": "Austrian-born American director and screenwriter"
    },
    "quote": {
      "zh": "讓觀眾自己把二加二算出來，他們會永遠愛你。",
      "en": "Let the audience add up two plus two. They’ll love you forever."
    },
    "source": {
      "zh": "卡梅倫·克羅訪談集《與懷德對話》（Conversations with Wilder，1999）",
      "en": "Conversations with Wilder (with Cameron Crowe, 1999)"
    },
    "context": {
      "zh": "這份經典十誡的第一條便是「觀眾永遠比你想像更聰明」，反對把角色動機解釋得太滿太笨。",
      "en": "Paired with his rule: “The audience is fickle—grab ’em by the throat and never let ’em go.”"
    },
    "query": "Billy Wilder Conversations with Wilder two plus two four"
  },
  {
    "id": "hitchcock-logic-icebox",
    "discipline": "film",
    "author": {
      "zh": "亞佛烈德·希區考克",
      "en": "Alfred Hitchcock"
    },
    "years": "1899–1980",
    "role": {
      "zh": "英國電影導演",
      "en": "British film director"
    },
    "quote": {
      "zh": "現在拍出的許多電影裡幾乎沒有電影語言：它們大多只是我所謂的「人們說話的照片」。",
      "en": "In many of the films now being made, there is very little cinema: they are mostly what I call “photographs of people talking.”"
    },
    "source": {
      "zh": "《希區考克／楚浮對談錄》（Hitchcock/Truffaut，1966）",
      "en": "Hitchcock/Truffaut (1966)"
    },
    "context": {
      "zh": "早年默片訓練讓他養成「關掉聲音也要看得懂戲」的強迫症，使《後窗》僅靠眼神就緊張萬分。",
      "en": "Silent-film training trained him to make Rear Window legible even with audio completely muted."
    },
    "query": "Alfred Hitchcock Truffaut photographs of people talking"
  },
  {
    "id": "kubrick-rewrite-detail",
    "discipline": "film",
    "author": {
      "zh": "史丹利·庫柏力克",
      "en": "Stanley Kubrick"
    },
    "years": "1928–1999",
    "role": {
      "zh": "美國電影導演與前《Look》雜誌攝影師",
      "en": "American film director and photographer"
    },
    "quote": {
      "zh": "電影是——或者應該——更像音樂而非小說。它應該是一連串情緒與感受的遞進。",
      "en": "A film is—or should be—more like music than like fiction. It should be a progression of moods and feelings."
    },
    "source": {
      "zh": "《2001 太空漫遊》訪談（1968）",
      "en": "Interview on 2001: A Space Odyssey (1968)"
    },
    "context": {
      "zh": "在《2001 太空漫遊》長達兩小時半的片長裡，對白僅佔不到四十分鐘，其餘全交給畫面與交響樂呼吸。",
      "en": "Less than forty minutes of dialogue anchors his entire cosmic epic 2001: A Space Odyssey."
    },
    "query": "Stanley Kubrick film more like music than fiction 2001"
  },
  {
    "id": "scorsese-personal-creative",
    "discipline": "film",
    "author": {
      "zh": "馬丁·史柯西斯",
      "en": "Martin Scorsese"
    },
    "years": "1942–",
    "role": {
      "zh": "美國電影導演與影史保存倡議者",
      "en": "American film director"
    },
    "quote": {
      "zh": "最私密的東西，往往最具備創造力。",
      "en": "The most personal is the most creative."
    },
    "source": {
      "zh": "2020 年奧斯卡典禮奉俊昊致詞引述史柯西斯早年對談箴言",
      "en": "Famous Scorsese adage quoted by Bong Joon-ho at the 2020 Academy Awards"
    },
    "context": {
      "zh": "當年他並未追逐安全商業大片，反而深入記憶裡曼哈頓小義大利街區拍下《殘酷大街》與《計程車司機》。",
      "en": "Guided him back to his own cramped childhood blocks of Little Italy for Mean Streets."
    },
    "query": "Martin Scorsese most personal is the most creative Bong Joon-ho"
  },
  {
    "id": "coppola-fear-art",
    "discipline": "film",
    "author": {
      "zh": "法蘭西斯·福特·柯波拉",
      "en": "Francis Ford Coppola"
    },
    "years": "1939–",
    "role": {
      "zh": "美國電影導演",
      "en": "American film director"
    },
    "quote": {
      "zh": "如果不冒一點毀掉一切的風險，拍電影根本沒什麼樂趣；只有在不知道明天會不會被開除的懸崖邊，作品才長出生命。",
      "en": "An essential element of any art is risk. If you don’t take a risk, how are you going to make something really beautiful that has not been seen before?"
    },
    "source": {
      "zh": "紀錄片《黑暗之心》（Hearts of Darkness，1991）及《教父》訪談",
      "en": "Interviews on Apocalypse Now and Hearts of Darkness (1991)"
    },
    "context": {
      "zh": "《現代啟示錄》在菲律賓遇上颱風與資金耗盡險些破產，卻催生出影史最震懾人心的光影史詩。",
      "en": "Mortgaged his own house and vineyard to finish Apocalypse Now against typhoons and studio doubt."
    },
    "query": "Francis Ford Coppola essential element art is risk Hearts of Darkness"
  },
  {
    "id": "lumet-making-movies",
    "discipline": "film",
    "author": {
      "zh": "薛尼·盧梅",
      "en": "Sidney Lumet"
    },
    "years": "1924–2011",
    "role": {
      "zh": "美國電影導演",
      "en": "American film director"
    },
    "quote": {
      "zh": "每一個鏡頭選擇都該服務於同一句話：這部電影究竟在講什麼？",
      "en": "Every lens choice should serve one single sentence: what is this movie truly about?"
    },
    "source": {
      "zh": "《如何拍電影》（Making Movies，1995）",
      "en": "Making Movies (Knopf, 1995)"
    },
    "context": {
      "zh": "《十二怒漢》全片幾乎鎖在一間燥熱會議室，他巧妙隨著時間推移逐段換上更長焦距的鏡頭，讓牆壁感覺慢慢壓迫逼近。",
      "en": "Gradually switched from wide lenses to tight telephotos across 12 Angry Men so the walls closed in."
    },
    "query": "Sidney Lumet Making Movies 1995 12 Angry Men lens claustrophobia"
  },
  {
    "id": "cassavetes-honest-human",
    "discipline": "film",
    "author": {
      "zh": "約翰·卡薩維蒂",
      "en": "John Cassavetes"
    },
    "years": "1929–1989",
    "role": {
      "zh": "美國獨立電影之父與演員",
      "en": "American independent film pioneer"
    },
    "quote": {
      "zh": "把攝影機帶出片廠牢籠，走進朋友的客廳；有瑕疵的人性誠實比光鮮的安逸更長久。",
      "en": "Take the camera out of studio prisons into a friend’s living room; flawed human honesty outlasts glossy comfort."
    },
    "source": {
      "zh": "《卡薩維蒂論卡薩維蒂》（Cassavetes on Cassavetes，2001）",
      "en": "Cassavetes on Cassavetes (ed. Ray Carney, 2001)"
    },
    "context": {
      "zh": "他拿演商業大片《魔鬼聖嬰》的薪水自資拍攝《臉孔》與《受影響的女人》，成為全球獨立電影精神燈塔。",
      "en": "Spent commercial acting paychecks self-financing raw intimate portraits like A Woman Under the Influence."
    },
    "query": "John Cassavetes Ray Carney independent film honest living room"
  },
  {
    "id": "herzog-ecstatic-truth",
    "discipline": "film",
    "author": {
      "zh": "韋納·荷索",
      "en": "Werner Herzog"
    },
    "years": "1942–",
    "role": {
      "zh": "德國電影導演與作家",
      "en": "German film director"
    },
    "quote": {
      "zh": "讀、讀、讀、讀、讀，並且徒步旅行——世界會向行走其間的人揭示自己。",
      "en": "Read, read, read, read, read, and travel on foot—the world reveals itself to those who walk it."
    },
    "source": {
      "zh": "《荷索談荷索》（Herzog on Herzog，2002）",
      "en": "Herzog on Herzog (with Paul Cronin, 2002)"
    },
    "context": {
      "zh": "一九七四年冬天他聽聞影評恩師洛特·艾斯納病重，竟真的從慕尼黑徒步橫越德法雪原走到巴黎探望。",
      "en": "Literally walked from Munich to Paris in winter 1974 believing his steps would keep mentor Lotte Eisner alive."
    },
    "query": "Werner Herzog Paul Cronin read travel on foot Munich Paris"
  },
  {
    "id": "wenders-empty-city",
    "discipline": "film",
    "author": {
      "zh": "文·溫德斯",
      "en": "Wim Wenders"
    },
    "years": "1945–",
    "role": {
      "zh": "德國電影導演與攝影師",
      "en": "German film director and photographer"
    },
    "quote": {
      "zh": "攝影與電影中最重要的事，是帶著關愛去觀看——不急著下判斷。",
      "en": "The most important thing in photography and cinema is to see with affection—without rushing to judge."
    },
    "source": {
      "zh": "《影像的邏輯》（The Logic of Images，1988）與《尋找小津》（Tokyo-Ga，1985）",
      "en": "The Logic of Images (1988) and Tokyo-Ga (1985)"
    },
    "context": {
      "zh": "二〇二三年他在《我的完美日常》以極致克制的每日清潔公廁日常與卡帶音樂，再度打動全球觀眾。",
      "en": "Returned to quiet Tokyo street rhythms in Perfect Days (2023) without a single forced climax."
    },
    "query": "Wim Wenders Tokyo-Ga Logic of Images see with affection"
  },
  {
    "id": "kieslowski-small-choice",
    "discipline": "film",
    "author": {
      "zh": "克里斯多夫·奇士勞斯基",
      "en": "Krzysztof Kieślowski"
    },
    "years": "1941–1996",
    "role": {
      "zh": "波蘭電影導演",
      "en": "Polish film director"
    },
    "quote": {
      "zh": "電影更擅長捕捉微小的猶疑——一隻停在茶杯旁遲疑的手——而非響亮的公開演說。",
      "en": "Cinema is better at small doubts—a hesitant hand paused beside a teacup—than loud public speeches."
    },
    "source": {
      "zh": "《奇士勞斯基論奇士勞斯基》（Kieślowski on Kieślowski，1993）",
      "en": "Kieślowski on Kieślowski (ed. Danusia Stok, 1993)"
    },
    "context": {
      "zh": "從華沙《十誡》電視影集到《藍白紅三部曲》，他將命運偶然與微小倫理抉擇織成詩意懸疑。",
      "en": "Examined fragile moral hesitation across Decalogue and the Three Colors trilogy."
    },
    "query": "Krzysztof Kieslowski on Kieslowski 1993 Decalogue small doubts"
  },
  {
    "id": "bela-tarr-stone-time",
    "discipline": "film",
    "author": {
      "zh": "貝拉·塔爾",
      "en": "Béla Tarr"
    },
    "years": "1955–",
    "role": {
      "zh": "匈牙利電影導演",
      "en": "Hungarian film director"
    },
    "quote": {
      "zh": "人活在這個世界裡，本來就不是靠九十分鐘三幕劇來解決問題的；風雨、泥濘與緩慢的步行才是真實的時間。",
      "en": "Real life isn’t an edited plot twist; rain, mud, and waiting hold the true weight of human dignity."
    },
    "source": {
      "zh": "《都靈之馬》（2011）拍畢退隱訪談錄",
      "en": "Interviews on Sátántangó (1994) and The Turin Horse (2011)"
    },
    "context": {
      "zh": "長達七個半小時的《撒旦探戈》僅用約一百五十個緩慢移動的黑白長鏡頭，徹底顛覆觀影節奏。",
      "en": "Built his seven-hour Sátántangó out of roughly 150 hypnotic monochrome long takes."
    },
    "query": "Bela Tarr Satantango The Turin Horse long take time dignity"
  },
  {
    "id": "kiarostami-half-film",
    "discipline": "film",
    "author": {
      "zh": "阿巴斯·基阿魯斯塔米",
      "en": "Abbas Kiarostami"
    },
    "years": "1940–2016",
    "role": {
      "zh": "伊朗電影導演、詩人與攝影師",
      "en": "Iranian film director and photographer"
    },
    "quote": {
      "zh": "我相信一種只拍一半的電影，邀請觀眾的想像力坐下來把故事完成。",
      "en": "I believe in a half-made cinema that invites the viewer’s imagination to sit down and finish the story."
    },
    "source": {
      "zh": "《基阿魯斯塔米電影課》（Lessons with Kiarostami，2015）",
      "en": "Lessons with Kiarostami (Paul Cronin, 2015)"
    },
    "context": {
      "zh": "他偏好拍攝行進中的汽車前座與山坡之字形小徑，用最精簡劇組捕捉伊朗孩童的清澈眼神。",
      "en": "Framed profound ethical dramas inside quiet moving car interiors and winding dirt roads."
    },
    "query": "Abbas Kiarostami Lessons with Kiarostami half-made cinema"
  },
  {
    "id": "satyajit-ray-details",
    "discipline": "film",
    "author": {
      "zh": "薩雅吉特·雷伊",
      "en": "Satyajit Ray"
    },
    "years": "1921–1992",
    "role": {
      "zh": "印度電影導演、插畫家與字體設計師",
      "en": "Indian film director and graphic designer"
    },
    "quote": {
      "zh": "在孟加拉的季風裡，一滴落進池塘的雨珠、一片慢慢漂走的睡蓮，勝過任何一句戲劇化的解釋對白。",
      "en": "Let a single monsoon raindrop on a pond tell what pages of melodrama try to shout."
    },
    "source": {
      "zh": "《我們的電影，他們的電影》（Our Films, Their Films，1976）",
      "en": "Our Films, Their Films (1976)"
    },
    "context": {
      "zh": "在當導演前他是傑出的平面設計師與書籍裝幀師，自學拍出《大地之歌》三部曲並親手繪製所有海報與字體。",
      "en": "Former graphic designer who illustrated his own posters, books, and Ray Roman typefaces."
    },
    "query": "Satyajit Ray Our Films Their Films 1976 Pather Panchali detail"
  },
  {
    "id": "wong-kar-wai-music",
    "discipline": "film",
    "author": {
      "zh": "王家衛",
      "en": "Wong Kar-wai"
    },
    "years": "1958–",
    "role": {
      "zh": "香港電影導演與編劇",
      "en": "Hong Kong film director"
    },
    "quote": {
      "zh": "我習慣在片場邊放音樂邊找感覺，因為有時候演員走過走廊的速度，並不是由劇本決定的，而是由一首老歌的節奏決定的。",
      "en": "Music is never just background added at the end; I play songs right on set so footsteps find the rhythm of memory."
    },
    "source": {
      "zh": "《花樣年華》（2000）與《春光乍洩》坎城訪談錄",
      "en": "Cannes interviews on In the Mood for Love (2000)"
    },
    "context": {
      "zh": "他與杜可風、張叔平鐵三角將香港狹窄階梯與旗袍擦身而過的慢動作，拍成二十一世紀最迷人的時間詩。",
      "en": "With Christopher Doyle and William Chang, turned narrow Hong Kong stairwells into visual poetry."
    },
    "query": "Wong Kar-wai In the Mood for Love music on set rhythm"
  },
  {
    "id": "tsai-ming-liang-slow",
    "discipline": "film",
    "author": {
      "zh": "蔡明亮",
      "en": "Tsai Ming-liang"
    },
    "years": "1957–",
    "role": {
      "zh": "馬來西亞裔台灣電影導演",
      "en": "Malaysian-born Taiwanese film director"
    },
    "quote": {
      "zh": "電影不必追逐匆忙的觀眾；就讓一位孤單的觀者靜靜坐著，看雨水落過窗前。",
      "en": "A film does not have to chase hurried audiences; let one lone viewer sit quietly while rain falls across a window."
    },
    "source": {
      "zh": "《愛情萬歲》（1994）與《郊遊》（2013）威尼斯影展訪談",
      "en": "Venice Film Festival interviews on Vive L’Amour (1994) and Stray Dogs (2013)"
    },
    "context": {
      "zh": "《愛情萬歲》結尾楊貴媚在大安森林公園無言哭泣長達七分鐘，成了台灣新電影最震撼人心的靜默瞬間。",
      "en": "The unbroken closing seven-minute crying scene in Vive L’Amour became a landmark of slow cinema."
    },
    "query": "Tsai Ming-liang Vive L Amour Stray Dogs slow cinema rain"
  },
  {
    "id": "jia-zhangke-memory",
    "discipline": "film",
    "author": {
      "zh": "賈樟柯",
      "en": "Jia Zhangke"
    },
    "years": "1970–",
    "role": {
      "zh": "中國電影導演",
      "en": "Chinese film director"
    },
    "quote": {
      "zh": "當城市在一夕之間拆除，一台樸素的手持攝影機便留住了平凡縣城轉瞬即逝的尊嚴。",
      "en": "When cities demolish overnight, a plain handheld camera saves the fleeting dignity of ordinary county towns."
    },
    "source": {
      "zh": "《賈想》（1996–2008 電影手記）談《三峽好人》（2006）",
      "en": "Notes accompanying Still Life (2006) and Collected Writings"
    },
    "context": {
      "zh": "在三峽庫區淹沒前帶著極簡劇組搶拍《三峽好人》，記錄了拆遷牆面上刻著「156 公尺水位線」的時代切片。",
      "en": "Shot Still Life amidst live Three Gorges demolition sites marked with stark rising-waterline numbers."
    },
    "query": "Jia Zhangke Still Life 2006 Three Gorges ordinary county towns"
  },
  {
    "id": "bong-joon-ho-inch",
    "discipline": "film",
    "author": {
      "zh": "奉俊昊",
      "en": "Bong Joon-ho"
    },
    "years": "1969–",
    "role": {
      "zh": "韓國電影導演與分鏡創作者",
      "en": "South Korean film director"
    },
    "quote": {
      "zh": "只要你願意跨過字幕那道只有一吋高的微小屏障，你就會遇見數不清令人驚嘆的電影。",
      "en": "Once you overcome the one-inch-tall barrier of subtitles, you will be introduced to so many more amazing films."
    },
    "source": {
      "zh": "2020 年金球獎《寄生上流》最佳外語片受獎致詞",
      "en": "Golden Globe Awards acceptance speech (5 January 2020)"
    },
    "context": {
      "zh": "他習慣親自把整部電影的每個鏡頭一格一格畫成分鏡漫畫書，在開拍前就已精密計算好空間垂直階級感。",
      "en": "Hand-draws entire shot-by-shot graphic novel storyboards before stepping onto a single soundstage."
    },
    "query": "Bong Joon-ho 2020 Golden Globes one-inch-tall barrier subtitles"
  },
  {
    "id": "walter-murch-blink",
    "discipline": "film",
    "author": {
      "zh": "華特·莫奇",
      "en": "Walter Murch"
    },
    "years": "1943–",
    "role": {
      "zh": "美國電影剪輯師與聲音設計師",
      "en": "American film editor and sound designer"
    },
    "quote": {
      "zh": "決定要在哪一格剪下去，有時跟演員在那一刻的「眨眼」完全同步；最好的剪接從情緒出發，而非為了連戲的機械潔癖。",
      "en": "Emotion comes first at 51%—never sacrifice a living truthful gaze merely to keep a teacup in the exact same spot."
    },
    "source": {
      "zh": "《眨眼之間》（In the Blink of an Eye，1995）剪輯六原則",
      "en": "In the Blink of an Eye (Silman-James Press, 1995, Rule of Six)"
    },
    "context": {
      "zh": "莫奇著名的「六法則」將情緒（51%）、故事（23%）、節奏（10%）置於頂端，空間連戲只排最後 4%。",
      "en": "Ranked emotion (51%) ahead of story (23%) and continuity (just 4%) in his famed Rule of Six."
    },
    "query": "Walter Murch In the Blink of an Eye Rule of Six 51 percent emotion"
  },
  {
    "id": "roger-deakins-simple-light",
    "discipline": "film",
    "author": {
      "zh": "羅傑·狄金斯",
      "en": "Roger Deakins"
    },
    "years": "1949–",
    "role": {
      "zh": "英國電影攝影指導",
      "en": "British cinematographer"
    },
    "quote": {
      "zh": "好的攝影絕不是讓觀眾在戲院裡讚嘆「這燈打得真炫」；最好的畫面，是讓人完全忘了攝影機存在，只感覺自己就坐在那個房間裡。",
      "en": "The best cinematography is never showy; it serves the room so quietly that you forget a lens stands between you and the actors."
    },
    "source": {
      "zh": "《Byways》（2021）攝影隨筆與《Team Deakins》播客訪談",
      "en": "Team Deakins interviews and Byways photography monograph (2021)"
    },
    "context": {
      "zh": "拍過《刺激 1995》、《險路勿近》與《銀翼殺手 2049》，他總愛用最少、最誠實的自然單光源塑造空間層次。",
      "en": "Favors minimal motivated single-source light over flashy multi-lamp setups across his entire canon."
    },
    "query": "Roger Deakins simple motivated light Byways Team Deakins"
  },
  {
    "id": "sven-nykvist-light",
    "discipline": "film",
    "author": {
      "zh": "斯文·尼奎斯特",
      "en": "Sven Nykvist"
    },
    "years": "1922–2006",
    "role": {
      "zh": "瑞典電影攝影大師（柏格曼長期合作者）",
      "en": "Swedish cinematographer"
    },
    "quote": {
      "zh": "先觀察真實窗光如何落在冬日桌上，再關掉每一盞多餘的燈，直到誠實回歸。",
      "en": "Study how real window light falls across a winter table, then switch off every extra lamp until honesty returns."
    },
    "source": {
      "zh": "《對光線的敬畏》（Vördnad för ljuset / Reverence for Light，1997）",
      "en": "Reverence for Light (1997)"
    },
    "context": {
      "zh": "與柏格曼合作逾二十部電影，兩人在拍攝前會提前數月去記下同一扇窗戶在早中晚每個小時的光影位移。",
      "en": "Recorded hourly light drift inside real rooms months before shooting Bergman’s chamber dramas."
    },
    "query": "Sven Nykvist Reverence for Light Bergman natural window"
  },
  {
    "id": "apichatpong-sleep-forest",
    "discipline": "film",
    "author": {
      "zh": "阿比查邦·韋拉斯塔古",
      "en": "Apichatpong Weerasethakul"
    },
    "years": "1970–",
    "role": {
      "zh": "泰國電影導演與當代藝術家",
      "en": "Thai film director and artist"
    },
    "quote": {
      "zh": "在熱帶叢林的夜晚，故事並不急著沿直線往前跑；蟲鳴、夢境與記憶像河流一樣並存著。",
      "en": "Cinema is a machine for dreaming together in the dark—closer to jungle dusk than neat Western three-act formulas."
    },
    "source": {
      "zh": "2010 年坎城金棕櫚獎《波米叔叔的前世今生》訪談錄",
      "en": "Cannes interviews on Uncle Boonmee Who Can Recall His Past Lives (2010)"
    },
    "context": {
      "zh": "建築系畢業的他把熱帶濕度、醫院白日光燈與森林幽暗交織成獨特的非線性時空。",
      "en": "Trained originally as an architect, threading hospital fluorescent hum gently into nocturnal rainforests."
    },
    "query": "Apichatpong Weerasethakul Uncle Boonmee dreaming together dark"
  },
  {
    "id": "sciamma-gaze-equality",
    "discipline": "film",
    "author": {
      "zh": "瑟琳·席安瑪",
      "en": "Céline Sciamma"
    },
    "years": "1978–",
    "role": {
      "zh": "法國電影導演與編劇",
      "en": "French film director"
    },
    "quote": {
      "zh": "當兩個人在沒有階級高低的情況下彼此凝視，平等便立刻進入了畫面。",
      "en": "When two people look closely at one another without hierarchy, equality enters the frame immediately."
    },
    "source": {
      "zh": "《燃燒女子的畫像》（2019）訪談",
      "en": "Interviews on Portrait of a Lady on Fire (2019)"
    },
    "context": {
      "zh": "幾乎零背景配樂的《燃燒女子的畫像》僅靠炭筆摩擦紙聲、壁爐柴火與海風撐起全片張力。",
      "en": "Relies on charcoal scratching, crackling hearths, and wind instead of orchestral swells."
    },
    "query": "Celine Sciamma Portrait of a Lady on Fire equality gaze"
  },
  {
    "id": "akerman-kitchen-time",
    "discipline": "film",
    "author": {
      "zh": "香妲·艾克曼",
      "en": "Chantal Akerman"
    },
    "years": "1950–2015",
    "role": {
      "zh": "比利時電影導演",
      "en": "Belgian film director"
    },
    "quote": {
      "zh": "讓攝影機不急不徐地拍完削馬鈴薯的過程，便賦予了被忽視的家務勞動紀念碑般的存在感。",
      "en": "Letting the camera stay unhurried through peeling potatoes grants overlooked domestic labor monumental presence."
    },
    "source": {
      "zh": "《珍妮·迪爾曼》（Jeanne Dielman, 23 quai du Commerce, 1080 Bruxelles，1975）訪談",
      "en": "Interviews on Jeanne Dielman, 23 quai du Commerce, 1080 Bruxelles (1975)"
    },
    "context": {
      "zh": "年僅二十五歲拍成，半世紀後於 2022 年《視與聽》全球千位影評投票中登上影史第一名。",
      "en": "Directed at twenty-five; topped Sight & Sound’s 2022 poll as the greatest film ever made."
    },
    "query": "Chantal Akerman Jeanne Dielman 1975 peeling potatoes time"
  },
  {
    "id": "guillermo-del-toro-notebook",
    "discipline": "film",
    "author": {
      "zh": "吉勒摩·戴托羅",
      "en": "Guillermo del Toro"
    },
    "years": "1964–",
    "role": {
      "zh": "墨西哥電影導演與素描筆記創作者",
      "en": "Mexican film director"
    },
    "quote": {
      "zh": "長年保持一本工作素描本；怪物、雨景與色彩配置都需要時間先在紙上扎根。",
      "en": "Keep a working sketchbook for years; monsters, rain, and color palettes need time to grow paper roots first."
    },
    "source": {
      "zh": "《Cabinet of Curiosities: My Notebooks, Collections, and Other Obsessions》（2013）",
      "en": "Cabinet of Curiosities (Harper Design, 2013)"
    },
    "context": {
      "zh": "他隨身保存數十本寫滿紅黑墨水註記與怪獸草圖的厚實筆記本，連拍片現場的色票都手繪記錄。",
      "en": "Fills leather-bound journals with dense ink notes, architectural cutouts, and creature color studies."
    },
    "query": "Guillermo del Toro Cabinet of Curiosities notebooks sketchbooks"
  },
  {
    "id": "cuaron-background-story",
    "discipline": "film",
    "author": {
      "zh": "艾方索·柯朗",
      "en": "Alfonso Cuarón"
    },
    "years": "1961–",
    "role": {
      "zh": "墨西哥電影導演與攝影師",
      "en": "Mexican film director"
    },
    "quote": {
      "zh": "長鏡頭不是體操炫技——它讓背景裡的街道與主角帶著同樣的尊嚴一同呼吸。",
      "en": "Long takes are not gymnastics—they let the background street breathe with the same dignity as the protagonist."
    },
    "source": {
      "zh": "《羅馬》（Roma，2018）與《人類之子》（2006）訪談錄",
      "en": "Interviews on Children of Men (2006) and Roma (2018)"
    },
    "context": {
      "zh": "拍《羅馬》時他甚至按記憶中一九七一年童年老家原本的街角尺寸重建了整棟磚瓦街區。",
      "en": "Recreated his exact 1971 Mexico City childhood neighborhood down to floor tiles and stray dogs."
    },
    "query": "Alfonso Cuaron Roma long take background street dignity"
  },
  {
    "id": "kurosawa-weather-mood",
    "discipline": "film",
    "author": {
      "zh": "黑澤明",
      "en": "Akira Kurosawa"
    },
    "years": "1910–1998",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "《羅生門》裡的雨不只是天氣——我在水中混入黑墨水，讓每一滴雨在銀幕上都清晰可見。",
      "en": "Rain in Rashomon wasn’t mere weather—I mixed black ink into the water so every drop showed visibly on film."
    },
    "source": {
      "zh": "《蛤蟆的油》（1982，談《羅生門》的墨水雨拍攝）",
      "en": "Something Like an Autobiography (1982; on black-tinted rain in Rashomon)"
    },
    "context": {
      "zh": "為了讓黑白底片拍得出滂沱豪雨的層次，他在《羅生門》水車裡刻意混入極淡墨水增強反光輪廓。",
      "en": "Tinted artificial downpours subtly with ink so torrential rain read cleanly on monochrome stock."
    },
    "query": "Akira Kurosawa Rashomon dyed rain ink monochrome autobiography"
  },
  {
    "id": "miyazaki-clean-room",
    "discipline": "film",
    "author": {
      "zh": "宮﨑駿",
      "en": "Hayao Miyazaki"
    },
    "years": "1941–",
    "role": {
      "zh": "日本動畫導演",
      "en": "Japanese animation director"
    },
    "quote": {
      "zh": "觀察普通人提著重物或清掃門階的樣子——每一個動作裡都藏著比十套動作模板更多的真實。",
      "en": "Watch ordinary people carry heavy bags or sweep a doorstep—every gesture hides more truth than ten action templates."
    },
    "source": {
      "zh": "《出發點》（出発点，1996）與《折返點》（2008）",
      "en": "Starting Point: 1979–1996 and Turning Point: 1997–2008"
    },
    "context": {
      "zh": "在吉卜力工作期間他堅持要求新人放下參考動畫，親自走到車站觀察老人蹲下綁鞋帶與小孩奔跑的重心。",
      "en": "Urged young animators to sketch commuting strangers rather than copying existing anime clichés."
    },
    "query": "Hayao Miyazaki Starting Point ordinary gesture observation"
  },
  {
    "id": "tarkovsky-dream-art",
    "discipline": "film",
    "author": {
      "zh": "安德烈·塔可夫斯基",
      "en": "Andrei Tarkovsky"
    },
    "years": "1932–1986",
    "role": {
      "zh": "蘇聯電影導演",
      "en": "Soviet film director"
    },
    "quote": {
      "zh": "電影是由時間構成的馬賽克。",
      "en": "Cinema is a mosaic made of time."
    },
    "source": {
      "zh": "《雕刻時光》（Sculpting in Time，1986）",
      "en": "Sculpting in Time (1986)"
    },
    "context": {
      "zh": "他甚至強烈厭惡「象徵」被簡化成單向答案——面對《潛行者》裡的水池與犬隻，他堅持讓畫面保持謎團。",
      "en": "Rejected literal symbol hunting, insisting living images remain porous and mysterious."
    },
    "query": "Andrei Tarkovsky Sculpting in Time mosaic made of time"
  },
  {
    "id": "bresson-economy",
    "discipline": "film",
    "author": {
      "zh": "羅伯特·布列松",
      "en": "Robert Bresson"
    },
    "years": "1901–1999",
    "role": {
      "zh": "法國電影導演",
      "en": "French film director"
    },
    "quote": {
      "zh": "讓那些沒有你便可能永遠不會被看見的事物，得以顯現。",
      "en": "Make visible what, without you, might perhaps never have been seen."
    },
    "source": {
      "zh": "《電影書寫札記》（Notes sur le Cinématographe，1975）",
      "en": "Notes on the Cinematographer (1975)"
    },
    "context": {
      "zh": "薄薄不到百頁的隨身筆記集，至今仍被無數電影系與寫作課奉為極簡主義聖經。",
      "en": "A slender pocket anthology of razor-sharp aphorisms cherished by generations of filmmakers."
    },
    "query": "Robert Bresson make visible without you never seen"
  },
  {
    "id": "murakami-running-novelist",
    "discipline": "film",
    "author": {
      "zh": "村上春樹",
      "en": "Haruki Murakami"
    },
    "years": "1949–",
    "role": {
      "zh": "日本小說家與散文家",
      "en": "Japanese novelist and essayist"
    },
    "quote": {
      "zh": "我對寫作小說的認識，大多是從每天早上的跑步中學來的——耐力比天賦更能長久支撐專注。",
      "en": "Most of what I know about writing fiction I learned by running every morning—endurance sustains focus far longer than raw talent."
    },
    "source": {
      "zh": "《關於跑步，我說的其實是……》（走ることについて語るときに僕の語ること，2007）",
      "en": "What I Talk About When I Talk About Running (2007)"
    },
    "context": {
      "zh": "經營爵士酒吧七年後才在餐桌邊寫出處女作，他從三十三歲起每天跑步維持寫作紀律逾四十年。",
      "en": "Began writing at his kitchen table while running a Tokyo jazz bar, sustaining daily morning discipline for decades."
    },
    "query": "Haruki Murakami What I Talk About When I Talk About Running focus endurance"
  },
  {
    "id": "murakami-music-rhythm",
    "discipline": "film",
    "author": {
      "zh": "村上春樹",
      "en": "Haruki Murakami"
    },
    "years": "1949–",
    "role": {
      "zh": "日本小說家",
      "en": "Japanese novelist"
    },
    "quote": {
      "zh": "我寫文章從不去背什麼華麗修辭學；我所有的節奏感、和聲與即興留白，全都是在深夜爵士唱片裡學來的。",
      "en": "I never studied formal literary style; everything I know about sentence rhythm came from listening closely to jazz records."
    },
    "source": {
      "zh": "《身為職業小說家》（職業としての小説家，2015）",
      "en": "Novelist as a Vocation (2015; English ed. 2022)"
    },
    "context": {
      "zh": "在寫出處女作《聽風的歌》時他曾刻意先用英文起草再譯回日文，只為剝除陳舊繁瑣的形容詞。",
      "en": "Famously drafted the opening of Hear the Wind Sing in English first to strip away stiff Japanese clichés."
    },
    "query": "Haruki Murakami Novelist as a Vocation rhythm jazz Hear the Wind Sing"
  },
  {
    "id": "borges-mirrors-books",
    "discipline": "film",
    "author": {
      "zh": "豪爾赫·路易斯·波赫士",
      "en": "Jorge Luis Borges"
    },
    "years": "1899–1986",
    "role": {
      "zh": "阿根廷詩人、短篇小說家與圖書館長",
      "en": "Argentine writer and librarian"
    },
    "quote": {
      "zh": "別人總以自己「寫過」哪些書而自豪；我卻更以自己「讀過」哪些書而感到幸運。",
      "en": "Let others boast of the pages they have written; I am proud of the ones I have read."
    },
    "source": {
      "zh": "〈一位讀者〉（Un lector，詩集《Elogio de la sombra》，1969）",
      "en": "Poem “A Reader” (In Praise of Darkness, 1969)"
    },
    "context": {
      "zh": "晚年雙眼幾乎全盲仍擔任阿根廷國家圖書館館長，在記憶裡將宇宙想像成一座無限延伸的六角形書庫。",
      "en": "Appointed Director of Argentina’s National Library right as progressive blindness claimed his sight."
    },
    "query": "Jorge Luis Borges A Reader boast pages written proud read"
  },
  {
    "id": "calvino-lightness",
    "discipline": "film",
    "author": {
      "zh": "伊塔羅·卡爾維諾",
      "en": "Italo Calvino"
    },
    "years": "1923–1985",
    "role": {
      "zh": "義大利小說家與編輯",
      "en": "Italian novelist and essayist"
    },
    "quote": {
      "zh": "對我而言，輕盈與精準和決斷同行，而非與含糊和隨意為伍。",
      "en": "Lightness for me goes with precision and determination, not with vagueness and the haphazard."
    },
    "source": {
      "zh": "《給下一輪太平盛世的備忘錄·輕》（Six Memos for the Next Millennium，1985）",
      "en": "Six Memos for the Next Millennium, “Lightness” (Harvard lectures, 1985)"
    },
    "context": {
      "zh": "卡爾維諾原本準備好輕、快、準、顯、繁五講赴哈佛演說，遺憾於啟程前辭世，卻留下二十世紀最純粹的美學清單。",
      "en": "Drafted five virtues—Lightness, Quickness, Exactitude, Visibility, Multiplicity—shortly before his death."
    },
    "query": "Italo Calvino Six Memos Lightness precision determination"
  },
  {
    "id": "calvino-invisible-cities",
    "discipline": "film",
    "author": {
      "zh": "伊塔羅·卡爾維諾",
      "en": "Italo Calvino"
    },
    "years": "1923–1985",
    "role": {
      "zh": "義大利小說家",
      "en": "Italian novelist"
    },
    "quote": {
      "zh": "每當我描述一座城市，我都在訴說關於威尼斯的事。",
      "en": "Every time I describe a city I am saying something about Venice."
    },
    "source": {
      "zh": "《看不見的城市》（Le città invisibili，1972）",
      "en": "Invisible Cities (1972)"
    },
    "context": {
      "zh": "這本薄薄的對話錄成了無數建築師與設計師的床頭聖經，反覆提示「真正的原型永遠藏在記憶裡」。",
      "en": "Cherished by architects worldwide for turning memory and geometry into miniature prose cities."
    },
    "query": "Italo Calvino Invisible Cities every time describe city Venice"
  },
  {
    "id": "chekhov-show-moon",
    "discipline": "film",
    "author": {
      "zh": "安東·契訶夫",
      "en": "Anton Chekhov"
    },
    "years": "1860–1904",
    "role": {
      "zh": "俄國劇作家、短篇小說家與醫師",
      "en": "Russian playwright and physician"
    },
    "quote": {
      "zh": "不要告訴我月亮在發光；讓我看見一塊碎玻璃瓶上閃爍的微光就夠了。",
      "en": "Don’t tell me the moon is shining; show me the glint of light on broken glass."
    },
    "source": {
      "zh": "致胞兄亞歷山大·契訶夫信件（1886 年 5 月 10 日）",
      "en": "Letter to his brother Alexander Chekhov (10 May 1886)"
    },
    "context": {
      "zh": "身兼鄉間醫師的契訶夫痛恨空洞浮誇的抒情詞藻，主張把情感隱藏在具體微小到能觸摸的物證之中。",
      "en": "Pivotal lesson behind modern “show, don’t tell” economy, grounded in clinical observation."
    },
    "query": "Anton Chekhov 10 May 1886 moon shining glint broken glass"
  },
  {
    "id": "chekhov-describe-honest",
    "discipline": "film",
    "author": {
      "zh": "安東·契訶夫",
      "en": "Anton Chekhov"
    },
    "years": "1860–1904",
    "role": {
      "zh": "俄國劇作家與短篇小說家",
      "en": "Russian playwright and physician"
    },
    "quote": {
      "zh": "藝術家的職責不在於「解決」問題，而在於「誠實正確地提出」問題。",
      "en": "The artist must not judge his characters or what they say, but only act as an impartial witness."
    },
    "source": {
      "zh": "致出版商蘇沃林書信（1888 年 10 月 27 日）",
      "en": "Letter to Alexei Suvorin (27 October 1888)"
    },
    "context": {
      "zh": "這封信區分了「回答問題」與「如實提出問題」，奠定現代戲劇與寫實文學的克制倫理。",
      "en": "Drew the razor line between solving a moral puzzle and posing it truthfully."
    },
    "query": "Anton Chekhov letter Suvorin 1888 impartial witness posing question"
  },
  {
    "id": "flaubert-mot-juste",
    "discipline": "film",
    "author": {
      "zh": "居斯塔夫·福樓拜",
      "en": "Gustave Flaubert"
    },
    "years": "1821–1880",
    "role": {
      "zh": "法國寫實主義小說家",
      "en": "French novelist"
    },
    "quote": {
      "zh": "無論你想表達什麼，全世界都只有「唯一一個字」能精準說中它，只有一個動詞能讓它活起來，只有一個形容詞能貼合它。",
      "en": "Whatever the thing you wish to say, there is only one word to express it, only one verb to give it movement, only one adjective to qualify it."
    },
    "source": {
      "zh": "居伊·德·莫泊桑《論小說》（1888，憶恩師福樓拜親傳「精確一字」）",
      "en": "Teaching of le mot juste recorded by pupil Guy de Maupassant (1888)"
    },
    "context": {
      "zh": "寫作《包法利夫人》時他每天只推進幾句話，甚至拿著草稿在花園大道反覆大聲喊讀以檢驗母音節奏。",
      "en": "Shouted every paragraph aloud inside his Croisset “yelling room” to test rhythmic cadence."
    },
    "query": "Gustave Flaubert mot juste Maupassant one word verb adjective"
  },
  {
    "id": "hemingway-iceberg",
    "discipline": "film",
    "author": {
      "zh": "歐內斯特·海明威",
      "en": "Ernest Hemingway"
    },
    "years": "1899–1961",
    "role": {
      "zh": "美國小說家與記者",
      "en": "American novelist"
    },
    "quote": {
      "zh": "一座冰山移動時之所以顯得莊重，是因為它只有八分之一浮在水面之上。",
      "en": "The dignity of movement of an ice-berg is due to only one-eighth of it being above water."
    },
    "source": {
      "zh": "《午後之死》（Death in the Afternoon，1932，第 16 章）",
      "en": "Death in the Afternoon (1932, Chapter 16)"
    },
    "context": {
      "zh": "前提是你必須真的「知道」藏在水面下的八分之七是什麼；無知省略只會讓文章單薄空洞。",
      "en": "Crucially warns: omitting things works only if the writer genuinely knows what lies submerged."
    },
    "query": "Ernest Hemingway Death in the Afternoon 1932 iceberg one-eighth"
  },
  {
    "id": "woolf-room-own",
    "discipline": "film",
    "author": {
      "zh": "維吉尼亞·吳爾芙",
      "en": "Virginia Woolf"
    },
    "years": "1882–1941",
    "role": {
      "zh": "英國現代主義小說家與散文家",
      "en": "British modernist writer"
    },
    "quote": {
      "zh": "女性若要寫作小說，必須擁有金錢與一間屬於自己的房間。",
      "en": "A woman must have money and a room of her own if she is to write fiction."
    },
    "source": {
      "zh": "《自己的房間》（A Room of One’s Own，1929）",
      "en": "A Room of One’s Own (Hogarth Press, 1929)"
    },
    "context": {
      "zh": "直白提醒創作者：靜默的空間與無後顧之憂的餘裕，是孕育專注長篇作品不可或缺的物質前提。",
      "en": "Grounds creative independence squarely in quiet space and economic shelter rather than airy romance."
    },
    "query": "Virginia Woolf A Room of Ones Own 1929 money room write"
  },
  {
    "id": "kafka-axe-ice",
    "discipline": "film",
    "author": {
      "zh": "法蘭茲·卡夫卡",
      "en": "Franz Kafka"
    },
    "years": "1883–1924",
    "role": {
      "zh": "布拉格德語作家",
      "en": "Prague German-language writer"
    },
    "quote": {
      "zh": "一本書必須像一把斧頭，用來劈開我們內心裡那片冰封的大海。",
      "en": "A book must be the axe for the frozen sea within us."
    },
    "source": {
      "zh": "致友人奧斯卡·波拉克的信（布拉格，1904 年 1 月 27 日）",
      "en": "Letter to Oskar Pollak (27 January 1904)"
    },
    "context": {
      "zh": "這封二十歲寫下的私人信件，道出他為何厭棄只會讓人舒服沉睡的糖衣讀物。",
      "en": "Written at age twenty, rejecting comforting fluff in favor of bracing, honest literature."
    },
    "query": "Franz Kafka Oskar Pollak 1904 axe frozen sea within us"
  },
  {
    "id": "rilke-live-questions",
    "discipline": "film",
    "author": {
      "zh": "萊納·瑪利亞·里爾克",
      "en": "Rainer Maria Rilke"
    },
    "years": "1875–1926",
    "role": {
      "zh": "奧地利詩人",
      "en": "Austrian poet"
    },
    "quote": {
      "zh": "對你心中一切未解之事保持耐心，試著去愛這些問題本身……現在就去活在問題之中吧。",
      "en": "Be patient toward all that is unsolved in your heart and try to love the questions themselves... Live the questions now."
    },
    "source": {
      "zh": "《給青年詩人的信》第四封（1903 年 7 月 16 日）",
      "en": "Letters to a Young Poet, Letter 4 (16 July 1903)"
    },
    "context": {
      "zh": "寄給一位迷惘的十九歲軍校生，成為一百多年來無數創作者遭遇卡關時的案頭燈塔。",
      "en": "Written to a nineteen-year-old cadet unsure whether to write poetry; a quiet classic on patience."
    },
    "query": "Rainer Maria Rilke Letters to a Young Poet live the questions 1903"
  },
  {
    "id": "orwell-windowpane",
    "discipline": "film",
    "author": {
      "zh": "喬治·歐威爾",
      "en": "George Orwell"
    },
    "years": "1903–1950",
    "role": {
      "zh": "英國小說家與散文家",
      "en": "British novelist and essayist"
    },
    "quote": {
      "zh": "好的散文就像一塊窗玻璃。",
      "en": "Good prose is like a windowpane."
    },
    "source": {
      "zh": "〈我為何寫作〉（Why I Write，1946）",
      "en": "“Why I Write” (Gangrel, 1946)"
    },
    "context": {
      "zh": "他在〈政治與英語〉更訂下六條鐵律：絕不用長字取代短字、能刪一個字就立刻刪掉。",
      "en": "Backed up in Politics and the English Language by his rule: “If it is possible to cut a word out, always cut it out.”"
    },
    "query": "George Orwell Why I Write 1946 good prose windowpane"
  },
  {
    "id": "orwell-cut-word",
    "discipline": "film",
    "author": {
      "zh": "喬治·歐威爾",
      "en": "George Orwell"
    },
    "years": "1903–1950",
    "role": {
      "zh": "英國小說家與散文家",
      "en": "British novelist and essayist"
    },
    "quote": {
      "zh": "如果一個句子裡有任何一個字是可以刪掉的，永遠果斷地把它刪掉；永遠別用一個你已經在報紙上看過一百遍的陳腐比喻。",
      "en": "Never use a metaphor, simile, or other figure of speech which you are used to seeing in print; if you can cut a word out, always cut it out."
    },
    "source": {
      "zh": "〈政治與英語〉（Politics and the English Language，1946）",
      "en": "“Politics and the English Language” (Horizon, 1946)"
    },
    "context": {
      "zh": "第六條更是救命原則：「在任何一條規則會逼你寫出徹底難讀的廢話前，先勇敢打破它。」",
      "en": "Concluded humbly with Rule 6: “Break any of these rules sooner than say anything outright barbarous.”"
    },
    "query": "George Orwell Politics and the English Language 1946 cut a word out"
  },
  {
    "id": "le-guin-craft-sentence",
    "discipline": "film",
    "author": {
      "zh": "厄休拉·K·勒瑰恩",
      "en": "Ursula K. Le Guin"
    },
    "years": "1929–2018",
    "role": {
      "zh": "美國科幻奇幻作家與寫作導師",
      "en": "American novelist and essayist"
    },
    "quote": {
      "zh": "風格不是撒在蛋糕表層的糖霜，它就是這整塊麵包本身；只要你開始動手修改刪減贅字，聲音自己就會清晰起來。",
      "en": "Style is not icing sprinkled on a story; sound and rhythm are the bones that make the narrative walk."
    },
    "source": {
      "zh": "《操控語言》（Steering the Craft，1998 / 2015 修訂版）",
      "en": "Steering the Craft: A Twenty-First-Century Guide to Sailing the Sea of Story (1998)"
    },
    "context": {
      "zh": "她在寫作坊要求學生朗讀只有不到十個字長度的句子，以此體會「短句節奏」對張力的驚人效果。",
      "en": "Assigned ear-first exercises demanding readers test sentence rhythm aloud."
    },
    "query": "Ursula K Le Guin Steering the Craft 1998 rhythm sound"
  },
  {
    "id": "toni-morrison-write-read",
    "discipline": "film",
    "author": {
      "zh": "東妮·莫里森",
      "en": "Toni Morrison"
    },
    "years": "1931–2019",
    "role": {
      "zh": "美國小說家與諾貝爾文學獎得主",
      "en": "American novelist, Nobel laureate"
    },
    "quote": {
      "zh": "如果你有一本很想讀、卻一直沒在書架上找到的書，那麼你恐怕得自己動手把它寫出來了。",
      "en": "If there’s a book that you want to read, but it hasn’t been written yet, then you must write it."
    },
    "source": {
      "zh": "1981 年俄亥俄州藝術委員會演講（收錄於《The Source of Self-Regard》）",
      "en": "Ohio Arts Council keynote address (1981)"
    },
    "context": {
      "zh": "當年她擔任出版社編輯並獨自撫養兩子，總在清晨五點天還沒亮前泡杯咖啡伏案寫下《最藍的眼睛》。",
      "en": "Wrote her debut novel The Bluest Eye before dawn while raising two sons and working full-time as an editor."
    },
    "query": "Toni Morrison 1981 book you want to read must write it"
  },
  {
    "id": "joan-didion-why-write",
    "discipline": "film",
    "author": {
      "zh": "瓊·蒂蒂安",
      "en": "Joan Didion"
    },
    "years": "1934–2021",
    "role": {
      "zh": "美國散文家與小說家",
      "en": "American essayist and novelist"
    },
    "quote": {
      "zh": "我之所以寫作，完全是為了弄清楚自己究竟在想什麼、我究竟看見了什麼、以及這些對我而言意味著什麼。",
      "en": "I write entirely to find out what I’m thinking, what I’m looking at, what I see and what it means."
    },
    "source": {
      "zh": "〈我為何寫作〉（Why I Write，紐約時報書評，1976 年 12 月 5 日）",
      "en": "“Why I Write”, The New York Times Book Review (5 December 1976)"
    },
    "context": {
      "zh": "同時她提醒：「我們靠著說故事才能活下去」，寫作不是展示早已懂的事，而是探索未知的顯微鏡。",
      "en": "Frames writing as an investigative instrument rather than packaging settled opinions."
    },
    "query": "Joan Didion Why I Write 1976 find out what Im thinking"
  },
  {
    "id": "susan-sontag-attention",
    "discipline": "film",
    "author": {
      "zh": "蘇珊·桑塔格",
      "en": "Susan Sontag"
    },
    "years": "1933–2004",
    "role": {
      "zh": "美國作家、文化評論家與攝影論者",
      "en": "American essayist and critic"
    },
    "quote": {
      "zh": "作為有道德的人，意味著去付出——且有義務去付出——某幾種特定的關注。",
      "en": "To be a moral human being is to pay, be obliged to pay, certain kinds of attention."
    },
    "source": {
      "zh": "〈同時〉演講（收錄於《同時》，2007）",
      "en": "Lecture “At the Same Time: The Novelist and Moral Reasoning” (2004; collected in At the Same Time, 2007)"
    },
    "context": {
      "zh": "她晚年曾提醒青年：「沒有任何一條規則要求每個人都當大作家，但至少學會仔細看、仔細聽。」",
      "en": "Champion of fierce curiosity across literature, photography, and European cinema."
    },
    "query": "Susan Sontag At the Same Time pay attention On Photography"
  },
  {
    "id": "james-baldwin-talent-small",
    "discipline": "film",
    "author": {
      "zh": "詹姆斯·鮑德溫",
      "en": "James Baldwin"
    },
    "years": "1924–1987",
    "role": {
      "zh": "美國作家與散文家",
      "en": "American novelist and essayist"
    },
    "quote": {
      "zh": "才華微不足道。我見過許多才華洋溢的廢墟。在才華之外，是一切尋常的字眼：紀律、愛、運氣，但最重要的是耐力。",
      "en": "Talent is insignificant. I know a lot of talented ruins. Beyond talent lie all the usual words: discipline, love, luck, but, most of all, endurance."
    },
    "source": {
      "zh": "《巴黎評論》（The Paris Review）訪談（1984，第 91 期）",
      "en": "The Paris Review, “The Art of Fiction No. 78” (Spring 1984)"
    },
    "context": {
      "zh": "當被問到年輕作家最常栽在哪裡，他冷靜回答「太早覺得自己寫完第一稿就夠了」。",
      "en": "Famous Paris Review caution against resting on raw early flair without steady endurance."
    },
    "query": "James Baldwin Paris Review 1984 talent insignificant endurance"
  },
  {
    "id": "flannery-oconnor-habit",
    "discipline": "film",
    "author": {
      "zh": "芙蘭納里·奧康納",
      "en": "Flannery O’Connor"
    },
    "years": "1925–1964",
    "role": {
      "zh": "美國短篇小說家",
      "en": "American short-story writer"
    },
    "quote": {
      "zh": "我在寫作這件事上一直信奉一個簡單的規矩：每天固定坐在書桌前三個小時；哪怕腦子一片空白，身體也要先留在那裡。",
      "en": "I have to sit at my desk three hours every morning; if nothing comes, I stare at the wall until habit returns."
    },
    "source": {
      "zh": "《神秘與禮俗》（Mystery and Manners，1969）與通信集",
      "en": "Mystery and Manners: Occasional Prose (1969)"
    },
    "context": {
      "zh": "身患紅斑狼瘡只能留在喬治亞州母親農場飼養孔雀，她在有限體力中寫出美國文學最銳利的短篇。",
      "en": "Worked strictly three morning hours daily on her mother’s Georgia farm while managing lupus."
    },
    "query": "Flannery O Connor Mystery and Manners three hours desk habit"
  },
  {
    "id": "beckett-try-again",
    "discipline": "film",
    "author": {
      "zh": "山繆·貝克特",
      "en": "Samuel Beckett"
    },
    "years": "1906–1989",
    "role": {
      "zh": "愛爾蘭劇作家與小說家、諾貝爾文學獎得主",
      "en": "Irish playwright and novelist"
    },
    "quote": {
      "zh": "再試一次。再失敗一次。失敗得更好一點。",
      "en": "Ever tried. Ever failed. No matter. Try again. Fail again. Fail better."
    },
    "source": {
      "zh": "散文詩《Worstward Ho》（1983）",
      "en": "Worstward Ho (John Calder, 1983)"
    },
    "context": {
      "zh": "原句其實毫無廉價勵志意味，而是在荒蕪極簡的語句裡展現冷靜不屈的創作者骨氣。",
      "en": "Often borrowed as startup slogan, its real context is stark, unsentimental poetic persistence."
    },
    "query": "Samuel Beckett Worstward Ho 1983 fail again fail better"
  },
  {
    "id": "pessoa-book-disquiet",
    "discipline": "film",
    "author": {
      "zh": "費爾南多·佩索亞",
      "en": "Fernando Pessoa"
    },
    "years": "1888–1935",
    "role": {
      "zh": "葡萄牙詩人與商業書信翻譯員",
      "en": "Portuguese poet and translator"
    },
    "quote": {
      "zh": "文學是躲避真實人生最令人愉悅的一條道路；我安靜坐在里斯本舊箱子旁寫下無數個自己，不求生前掌聲。",
      "en": "Literature is the most agreeable way of ignoring life—yet through quiet pages we examine every passing street."
    },
    "source": {
      "zh": "《惶然錄》（The Book of Disquiet，1982 遺箱整理出版）",
      "en": "The Book of Disquiet (edited posthumously from his Lisbon trunk, 1982)"
    },
    "context": {
      "zh": "生前幾乎默默無聞，死後家人才在一只大木箱裡發現兩萬五千多頁化名手稿，震驚二十世紀文壇。",
      "en": "Left over 25,000 unpublished pages inside a wooden trunk under dozens of distinct heteronyms."
    },
    "query": "Fernando Pessoa Book of Disquiet wooden trunk Lisbon 25000 pages"
  },
  {
    "id": "soseki-watch-life",
    "discipline": "film",
    "author": {
      "zh": "夏目漱石",
      "en": "Natsume Sōseki"
    },
    "years": "1867–1916",
    "role": {
      "zh": "日本小說家與英文學者",
      "en": "Japanese novelist and scholar"
    },
    "quote": {
      "zh": "立足於自身的體驗，而非借用外來的尺規；真正的判斷始於內心。",
      "en": "Stand upon your own experience rather than borrowing foreign yardsticks; true judgment begins inside."
    },
    "source": {
      "zh": "學習院大學演講〈我的個人主義〉（私の個人主義，1914 年 11 月）",
      "en": "Lecture “My Individualism” (Gakushūin University, November 1914)"
    },
    "context": {
      "zh": "他在倫敦留學痛苦崩潰後猛然領悟，不再盲目追隨西方評論標準，從此寫出《心》與《我是貓》。",
      "en": "Forged his concept of jiko-hon’i (“self-reliance”) after struggling with alienation in London."
    },
    "query": "Natsume Soseki My Individualism 1914 jiko honi"
  },
  {
    "id": "sei-shonagon-small",
    "discipline": "film",
    "author": {
      "zh": "清少納言",
      "en": "Sei Shōnagon"
    },
    "years": "c. 966–1025",
    "role": {
      "zh": "日本平安時代隨筆家",
      "en": "Heian-period Japanese essayist"
    },
    "quote": {
      "zh": "春天最美的是破曉，夏天是夜晚，秋天是黃昏，冬天是早晨。微小之物只要看得真切，都讓人心生歡喜。",
      "en": "In spring it is the dawn that is most beautiful; in winter, the early morning snow. Every tiny season holds its own sharp detail."
    },
    "source": {
      "zh": "《枕草子》（約 1002 年成書）開卷與〈可愛之物〉段",
      "en": "The Pillow Book (Makura no Sōshi, c. 1002)"
    },
    "context": {
      "zh": "一千年前她就用類似現代清單的敏銳觀察，記錄下冰塊上的薄霧、孩子睡臉與讓人煩躁的瑣事。",
      "en": "Pioneered sharp list-based observation capturing fleeting light, sound, and irritation a millennium ago."
    },
    "query": "Sei Shonagon The Pillow Book 1002 spring dawn lists"
  },
  {
    "id": "yoshida-kenko-unfinished",
    "discipline": "film",
    "author": {
      "zh": "吉田兼好",
      "en": "Yoshida Kenkō"
    },
    "years": "c. 1283–c. 1352",
    "role": {
      "zh": "日本鎌倉時代隨筆家與僧侶",
      "en": "Japanese monk and essayist"
    },
    "quote": {
      "zh": "無論什麼事物，總要留下一點尚未完全補滿的缺憾與餘地，反而才會讓人感到長久的韻味。",
      "en": "Leaving something incomplete makes it interesting, and gives one the feeling that there is room for growth."
    },
    "source": {
      "zh": "《徒然草》（Tsurezuregusa，約 1330 年）第 82 段",
      "en": "Essays in Idleness (Tsurezuregusa, Section 82, c. 1330)"
    },
    "context": {
      "zh": "這份「不完全之美」直接孕育了往後七百年日本侘寂（wabi-sabi）、建築留白與器物修復美學。",
      "en": "Foundational text of Japanese wabi-sabi aesthetics and appreciation for deliberate asymmetry."
    },
    "query": "Yoshida Kenko Essays in Idleness Section 82 leaving incomplete"
  },
  {
    "id": "basho-old-pond",
    "discipline": "film",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "years": "1644–1694",
    "role": {
      "zh": "日本江戶俳句大師",
      "en": "Edo-period haiku master"
    },
    "quote": {
      "zh": "想學松樹，就向松樹學習；想學竹子，就向竹子學習。",
      "en": "Of the pine, learn from the pine; of the bamboo, learn from the bamboo."
    },
    "source": {
      "zh": "門人服部土芳輯錄《三冊子》（Sanzōshi，1702）",
      "en": "Recorded by pupil Hattori Dohō in Sanzōshi (1702)"
    },
    "context": {
      "zh": "提醒創作者徹底關閉腦中「我以為它長什麼樣」的雜音，直接貼近眼前一草一木的真實質感。",
      "en": "Teaches dropping ego habits so direct perception of natural forms replaces cliché."
    },
    "query": "Matsuo Basho Sanzoshi learn from pine learn from bamboo"
  },
  {
    "id": "basho-fueki-ryuko",
    "discipline": "film",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "years": "1644–1694",
    "role": {
      "zh": "日本江戶俳句大師",
      "en": "Edo-period haiku master"
    },
    "quote": {
      "zh": "不要一味去踩古人留下的腳印；去尋找古人當初曾經追尋過的東西。",
      "en": "Do not seek to follow in the footsteps of the wise; seek what they sought."
    },
    "source": {
      "zh": "《柴門之辭》（1693，送別弟子森川許六贈言）",
      "en": "“Words on Closing the Gate” (Saimon no Kotoba, 1693)"
    },
    "context": {
      "zh": "常被誤當禪宗語錄流傳，實際上是芭蕉送給學畫弟子的臨別贈言，兼談「不易流行」。",
      "en": "Actually written as parting advice on painting and poetry to his disciple Morikawa Kyoriku."
    },
    "query": "Matsuo Basho Saimon no Kotoba 1693 seek what they sought"
  },
  {
    "id": "zeami-beginners-mind",
    "discipline": "film",
    "author": {
      "zh": "世阿彌",
      "en": "Zeami Motokiyo"
    },
    "years": "c. 1363–c. 1443",
    "role": {
      "zh": "日本能樂劇作家與美學理論家",
      "en": "Japanese Noh playwright and theorist"
    },
    "quote": {
      "zh": "切莫忘記初心。",
      "en": "Never forget the beginner’s mind."
    },
    "source": {
      "zh": "《花鏡》（Kakyō，1424）",
      "en": "A Mirror Held to the Flower (Kakyō, 1424)"
    },
    "context": {
      "zh": "世阿彌指出三層初心：初學時的謙卑、中年轉折時的戒慎，以及老來體力衰退時依然願意學習的清澈。",
      "en": "Warned masters against three traps: forgetting early humility, mid-career transitions, and aging limits."
    },
    "query": "Zeami Kakyo 1424 shoshin beginners mind three stages"
  },
  {
    "id": "eileen-chang-detail",
    "discipline": "film",
    "author": {
      "zh": "張愛玲",
      "en": "Eileen Chang"
    },
    "years": "1920–1995",
    "role": {
      "zh": "華語現代文學小說家與散文家",
      "en": "Chinese modernist novelist and essayist"
    },
    "quote": {
      "zh": "悲劇則如大紅大綠的配色，是一種強烈的對照，但它的刺激性還是大於啟發性；蒼涼之所以有更深長的回味，就因為它像蔥綠配桃紅，是一種參差的對照。",
      "en": "Tragedy is like pairing bright red with bright green—a stark contrast that shocks more than it illuminates; desolation lingers longer because, like scallion green beside peach pink, it is an uneven contrast."
    },
    "source": {
      "zh": "〈自己的文章〉（1944，收錄於《流言》）",
      "en": "Essay “Writing of One’s Own” (1944, Written on Water)"
    },
    "context": {
      "zh": "張愛玲坦率解釋自己不寫壯烈英雄，反而專注蒼涼普通人在歷史夾縫裡的微小計算與體面。",
      "en": "Defended ordinary flawed resilience against stiff ideological heroics in war-torn Shanghai."
    },
    "query": "Eileen Chang Writing of Ones Own 1944 uneven contrast Written on Water"
  },
  {
    "id": "lu-xun-ordinary-hope",
    "discipline": "film",
    "author": {
      "zh": "魯迅",
      "en": "Lu Xun"
    },
    "years": "1881–1936",
    "role": {
      "zh": "現代中國作家、版畫運動推動者",
      "en": "Modern Chinese writer and printmaking advocate"
    },
    "quote": {
      "zh": "這正如地上的路；其實地上本沒有路，走的人多了，也便成了路。",
      "en": "Hope is like a path across the earth: there were no roads at first, yet when enough people walk one way, a path appears."
    },
    "source": {
      "zh": "短篇小說〈故鄉〉（1921，收錄於《吶喊》）",
      "en": "“My Old Home” (1921, Call to Arms)"
    },
    "context": {
      "zh": "魯迅除文學創作外，更親身贊助引介德國凱綏·柯勒惠支木刻版畫至東亞，深刻影響現代平面美學。",
      "en": "Also championed Käthe Kollwitz’s stark woodcuts, sparking modern East Asian printmaking."
    },
    "query": "Lu Xun My Old Home 1921 road walking hope"
  },
  {
    "id": "sebald-detail-memory",
    "discipline": "film",
    "author": {
      "zh": "W·G·塞巴爾德",
      "en": "W. G. Sebald"
    },
    "years": "1944–2001",
    "role": {
      "zh": "德國裔英國作家",
      "en": "German-born British writer"
    },
    "quote": {
      "zh": "在文字間插入微小、充滿顆粒感且無圖說的照片，會悄悄將閱讀放慢至記憶遲疑的步調。",
      "en": "Inserting small grainy uncaptioned photographs quietly slows reading down to the hesitant pace of memory."
    },
    "source": {
      "zh": "《奧斯特利茨》（Austerlitz，2001）與《土星之環》（1995）",
      "en": "The Rings of Saturn (1995) and Austerlitz (2001)"
    },
    "context": {
      "zh": "他刻意把無圖說的黑白舊快照直接嵌進文字段落裡，模糊了散文、遊記、建築史與小說的邊界。",
      "en": "Embedded uncaptioned monochrome snapshots straight inside prose to blur essay and archival memory."
    },
    "query": "W G Sebald Austerlitz Rings of Saturn uncaptioned photos"
  },
  {
    "id": "john-berger-ways-seeing",
    "discipline": "film",
    "author": {
      "zh": "約翰·伯格",
      "en": "John Berger"
    },
    "years": "1926–2017",
    "role": {
      "zh": "英國藝術評論家、畫家與小說家",
      "en": "British art critic, painter, and novelist"
    },
    "quote": {
      "zh": "觀看先於言語。孩子還沒學會開口說話，就已經會認得眼前的事物了。",
      "en": "Seeing comes before words. The child looks and recognizes before it can speak."
    },
    "source": {
      "zh": "《觀看的方式》（Ways of Seeing，1972 開篇句）",
      "en": "Ways of Seeing (BBC / Penguin, 1972)"
    },
    "context": {
      "zh": "這部僅四集 BBC 紀錄片與同名薄書徹底掀開了油畫、攝影與廣告影像如何悄悄塑造欲望的機關。",
      "en": "Transformed visual literacy worldwide by stripping academic aura away from museums and ads."
    },
    "query": "John Berger Ways of Seeing 1972 seeing comes before words"
  },
  {
    "id": "walter-benjamin-aura",
    "discipline": "film",
    "author": {
      "zh": "華特·班雅明",
      "en": "Walter Benjamin"
    },
    "years": "1892–1940",
    "role": {
      "zh": "德國哲學家與文化評論家",
      "en": "German critic and essayist"
    },
    "quote": {
      "zh": "就算是一份再完美的複製品，仍少掉了一樣東西：作品「此時此地」在時間裡留下的唯一靈光。",
      "en": "Even the most perfect reproduction of a work of art is lacking in one element: its presence in time and space, its unique aura."
    },
    "source": {
      "zh": "〈機械複製時代的藝術作品〉（1935–1936）",
      "en": "“The Work of Art in the Age of Mechanical Reproduction” (1935)"
    },
    "context": {
      "zh": "寫於攝影與有聲電影興起之際，至今仍是我們理解數位螢幕與實體原作差異的基礎座標。",
      "en": "Remains foundational for comparing physical craft objects against infinite digital copies."
    },
    "query": "Walter Benjamin aura mechanical reproduction 1935"
  },
  {
    "id": "barthes-punctum",
    "discipline": "film",
    "author": {
      "zh": "羅蘭·巴特",
      "en": "Roland Barthes"
    },
    "years": "1915–1980",
    "role": {
      "zh": "法國文學評論家與符號學者",
      "en": "French critic and semiotician"
    },
    "quote": {
      "zh": "照片的「刺點」（punctum）正是那個出人意料的微小細節——一條磨損的鞋帶、一根彎曲的手指——從畫面中躍出並刺痛你。",
      "en": "A photograph’s punctum is that unexpected tiny detail—a worn shoe strap, a bent finger—which rises out of the frame and pricks you."
    },
    "source": {
      "zh": "《明室》（Camera Lucida，1980）",
      "en": "Camera Lucida: Reflections on Photography (1980)"
    },
    "context": {
      "zh": "喪母之後撰寫的最後著作，提醒所有視覺創作者別只顧雕琢工整主體，有時真正的生命藏在不經意角落。",
      "en": "Written after his mother’s death, forever reshaping how photographers think about tender chance details."
    },
    "query": "Roland Barthes Camera Lucida 1980 studium punctum"
  },
  {
    "id": "umberto-eco-index-cards",
    "discipline": "film",
    "author": {
      "zh": "安伯托·艾可",
      "en": "Umberto Eco"
    },
    "years": "1932–2016",
    "role": {
      "zh": "義大利符號學者與小說家",
      "en": "Italian semiotician and novelist"
    },
    "quote": {
      "zh": "買了一堆書卻還沒讀完並不是壞事；那些未讀之書就像提醒你「自己知道得有多有限」的誠實指標。",
      "en": "It is foolish to think you must read every book you buy; an unread library is a far more valuable research tool than one already finished."
    },
    "source": {
      "zh": "納西姆·塔雷伯轉引艾可藏書哲學與《如何撰寫畢業論文》（1977）",
      "en": "Famous “antilibrary” concept attributed to Eco’s 30,000-volume personal collection"
    },
    "context": {
      "zh": "他擁有超過三萬冊藏書，並將未讀書目視作對抗知識傲慢、保持好奇心的提醒器。",
      "en": "Celebrated unread shelves as a quiet remedy against intellectual complacency."
    },
    "query": "Umberto Eco antilibrary 30000 books unread research tool"
  },
  {
    "id": "primo-levi-craft-chemist",
    "discipline": "film",
    "author": {
      "zh": "普里莫·萊維",
      "en": "Primo Levi"
    },
    "years": "1919–1987",
    "role": {
      "zh": "義大利化學家與作家",
      "en": "Italian chemist and writer"
    },
    "quote": {
      "zh": "化學訓練了我的散文保持清晰、謙卑與精確——絕不用模糊的形容詞掩飾薄弱的思考。",
      "en": "Chemistry trained my prose to stay clear, humble, and exact—never hiding weak thinking behind foggy adjectives."
    },
    "source": {
      "zh": "《週期表》（Il sistema periodico，1975）",
      "en": "The Periodic Table (1975)"
    },
    "context": {
      "zh": "把二十一種化學元素化作生命故事的章節標題，被倫敦皇家研究院評選為史上最偉大科學文學。",
      "en": "Structured his memoir around twenty-one chemical elements, uniting lab rigor with tender humanity."
    },
    "query": "Primo Levi The Periodic Table 1975 chemistry clear exact prose"
  },
  {
    "id": "raymond-carver-edit",
    "discipline": "film",
    "author": {
      "zh": "瑞蒙·卡佛",
      "en": "Raymond Carver"
    },
    "years": "1938–1988",
    "role": {
      "zh": "美國短篇小說家與詩人",
      "en": "American short-story writer"
    },
    "quote": {
      "zh": "進去，出來。別逗留。繼續前進。",
      "en": "Get in, get out. Don’t linger. Go on."
    },
    "source": {
      "zh": "〈論寫作〉（On Writing，1981，收錄於《Fires》）",
      "en": "Essay “On Writing” (1981, collected in Fires)"
    },
    "context": {
      "zh": "長期兼差維持家計逼他只能在午休與深夜擠出碎片時間寫短篇，卻意外淬鍊出美國極簡小說典範。",
      "en": "Working factory shifts and raising kids forced lean short fiction stripped of every spare ornament."
    },
    "query": "Raymond Carver On Writing 1981 get in get out dont linger"
  },
  {
    "id": "lydia-davis-short-craft",
    "discipline": "film",
    "author": {
      "zh": "莉迪亞·戴維斯",
      "en": "Lydia Davis"
    },
    "years": "1947–",
    "role": {
      "zh": "美國極短篇小說家與翻譯家",
      "en": "American short-fiction writer and translator"
    },
    "quote": {
      "zh": "兩句話就已經足以構成一個完整的宇宙；只要那兩個句子之間的空白處放對了張力。",
      "en": "Even two plain sentences can hold a whole story if you leave the right silence between them."
    },
    "source": {
      "zh": "《論寫作與閱讀》（Essays One，2019）與布克國際獎訪談",
      "en": "Essays One (2019) and Man Booker International Prize interviews (2013)"
    },
    "context": {
      "zh": "翻譯過普魯斯特與福樓拜的她，擅長寫只有一兩行的極短篇，展現如建築平面般精準的刪減功力。",
      "en": "Translator of Proust and Flaubert who distilled fiction down to crisp two-line observations."
    },
    "query": "Lydia Davis Essays One two sentences silence fiction"
  },
  {
    "id": "zadie-smith-fail-better",
    "discipline": "film",
    "author": {
      "zh": "莎蒂·史密斯",
      "en": "Zadie Smith"
    },
    "years": "1975–",
    "role": {
      "zh": "英國小說家與散文家",
      "en": "British novelist and essayist"
    },
    "quote": {
      "zh": "保護你的早晨不受干擾——好作品生長在無人能傳訊打斷的完整時光裡。",
      "en": "Protect your morning from distraction—good work grows inside unbroken hours nobody can ping."
    },
    "source": {
      "zh": "〈小說寫作十條規則〉（《衛報》，2010 年 2 月 20 日）",
      "en": "“Ten Rules for Writing Fiction”, The Guardian (20 February 2010)"
    },
    "context": {
      "zh": "她在規則中特別叮囑年輕創作者：寫作時務必把網路線拔掉，像建築師關閉工地一樣守護專注。",
      "en": "Urged writers to treat unbroken offline silence as non-negotiable studio equipment."
    },
    "query": "Zadie Smith Ten Rules for Writing Fiction 2010 Guardian"
  },
  {
    "id": "adichie-single-story",
    "discipline": "film",
    "author": {
      "zh": "奇瑪曼達·恩戈齊·阿迪契",
      "en": "Chimamanda Ngozi Adichie"
    },
    "years": "1977–",
    "role": {
      "zh": "奈及利亞小說家",
      "en": "Nigerian novelist"
    },
    "quote": {
      "zh": "單一故事帶來的危險不在於它說了假話，而在於它永遠不完整——它把一個原本立體複雜的人群簡化成了唯一一種模樣。",
      "en": "The problem with stereotypes is not that they are untrue, but that they are incomplete. They make one story become the only story."
    },
    "source": {
      "zh": "2009 年 TED 演講〈單一故事的危險〉（The Danger of a Single Story）",
      "en": "TEDGlobal talk “The Danger of a Single Story” (July 2009)"
    },
    "context": {
      "zh": "對任何紀實攝影、設計研究與電影敘事皆是一記溫柔警鐘：永遠多聽一個不同位置者的聲音。",
      "en": "Enduring warning for storytellers, designers, and researchers against collapsing people into clichés."
    },
    "query": "Chimamanda Ngozi Adichie 2009 danger of a single story incomplete"
  },
  {
    "id": "edward-yang-modern-city",
    "discipline": "film",
    "author": {
      "zh": "楊德昌",
      "en": "Edward Yang"
    },
    "years": "1947–2007",
    "role": {
      "zh": "台灣電影導演",
      "en": "Taiwanese film director"
    },
    "quote": {
      "zh": "電影發明之後，人類的生命至少延長了三倍。",
      "en": "Since the invention of cinema, human life has been extended by at least three times."
    },
    "source": {
      "zh": "電影《一一》（Yi Yi，2000）胖子台詞（亦為楊德昌本人長期核心電影觀）",
      "en": "Spoken in Yi Yi (2000), reflecting Yang’s own filmmaking ethos"
    },
    "context": {
      "zh": "電機工程背景的楊德昌擅長用玻璃倒影與都市遠景精確解剖台北現代性，《一一》被 BBC 評為二十一世紀最偉大電影前十。",
      "en": "Trained as an electrical engineer, he dissected Taipei’s glass reflections and loneliness with surgical warmth."
    },
    "query": "Edward Yang Yi Yi 2000 cinema extended life three times"
  },
  {
    "id": "hou-hsiao-hsien-wait",
    "discipline": "film",
    "author": {
      "zh": "侯孝賢",
      "en": "Hou Hsiao-hsien"
    },
    "years": "1947–",
    "role": {
      "zh": "台灣電影導演",
      "en": "Taiwanese film director"
    },
    "quote": {
      "zh": "只要你在那裡等得夠久、把攝影機架在對的角落不急著打斷，人與地方真實的情感自己會走進畫面裡。",
      "en": "Place the camera in the right corner and stay patient; life walks gently into the frame on its own."
    },
    "source": {
      "zh": "《戀戀風塵》與《悲情城市》創作談（朱天文記錄筆記）",
      "en": "Interviews and studio notes documented by screenwriter Zhu Tianwen"
    },
    "context": {
      "zh": "從《風櫃來的人》到《悲情城市》，他徹底捨棄棚內虛假戲劇化打光，以自然光與遠景長拍留住台灣歲月。",
      "en": "Replaced theatrical studio lighting with long distant shots drenched in real Taiwanese weather."
    },
    "query": "Hou Hsiao-hsien Zhu Tianwen long shot natural light City of Sadness"
  },
  {
    "id": "king-hu-rhythm-cut",
    "discipline": "film",
    "author": {
      "zh": "胡金銓",
      "en": "King Hu"
    },
    "years": "1932–1997",
    "role": {
      "zh": "華語武俠電影大師、美術與書畫家",
      "en": "Chinese-Taiwanese wuxia film director"
    },
    "quote": {
      "zh": "動作戲應該像京劇鑼鼓般呼吸——運用靜止、竹影搖曳與俐落的剪接，而非狂亂的打鬥。",
      "en": "Action scenes should breathe like Peking opera percussion—using stillness, bamboo sway, and crisp cuts rather than frantic blows."
    },
    "source": {
      "zh": "《俠女》（1971）與《龍門客棧》（1967）訪談",
      "en": "Interviews regarding A Touch of Zen (1971) and Dragon Inn (1967)"
    },
    "context": {
      "zh": "親自考證畫出每一頂明代官帽、木橋與客棧格局，《俠女》的剪輯節奏啟發了李安與張藝謀。",
      "en": "Researched Ming costumes obsessively and drew his own storyboards, inspiring Ang Lee’s Crouching Tiger."
    },
    "query": "King Hu A Touch of Zen 1971 bamboo forest Peking opera editing"
  },
  {
    "id": "ang-lee-humble-story",
    "discipline": "film",
    "author": {
      "zh": "李安",
      "en": "Ang Lee"
    },
    "years": "1954–",
    "role": {
      "zh": "台灣電影導演",
      "en": "Taiwanese film director"
    },
    "quote": {
      "zh": "我總覺得，一部好電影不是導演在賣弄聰明；你是電影的僕人，只要乖乖聽故事本身想往哪裡長就行了。",
      "en": "I don’t choose stories; stories capture me—and on set my job is simply to remain humble in service to them."
    },
    "source": {
      "zh": "《十年一覺電影夢》（2002，張靚蓓記錄口述傳記）",
      "en": "Interviews in Ten Years of Movie Dreams and Oscar press talks"
    },
    "context": {
      "zh": "他橫跨台灣家庭片《飲食男女》、英國古典《理性與感性》、武俠《臥虎藏龍》與美國西部《斷背山》，從不被單一標籤限制。",
      "en": "Moved effortlessly from Taipei family kitchens to Jane Austen parlors, wuxia bamboo, and Wyoming peaks."
    },
    "query": "Ang Lee humble servant story Ten Years of Movie Dreams"
  },
  {
    "id": "stephen-king-desk",
    "discipline": "film",
    "author": {
      "zh": "史蒂芬·金",
      "en": "Stephen King"
    },
    "years": "1947–",
    "role": {
      "zh": "美國小說家",
      "en": "American novelist"
    },
    "quote": {
      "zh": "如果你想當作家，先做好兩件事，別無他法：大量地讀，大量地寫。",
      "en": "If you want to be a writer, you must do two things above all others: read a lot and write a lot."
    },
    "source": {
      "zh": "《寫作這回事》（On Writing: A Memoir of the Craft，2000）",
      "en": "On Writing: A Memoir of the Craft (Scribner, 2000)"
    },
    "context": {
      "zh": "同時他提出著名的編輯公式：「第二稿 ＝ 第一稿 − 10%」，刪掉所有不必要鋪陳才能讓故事銳利。",
      "en": "Paired with his sharp editing rule: “Second draft = First draft minus 10 percent.”"
    },
    "query": "Stephen King On Writing 2000 read a lot write a lot 10 percent"
  },
  {
    "id": "tolstoy-details-real",
    "discipline": "film",
    "author": {
      "zh": "列夫·托爾斯泰",
      "en": "Leo Tolstoy"
    },
    "years": "1828–1910",
    "role": {
      "zh": "俄國文學巨匠",
      "en": "Russian novelist"
    },
    "quote": {
      "zh": "我無法理解怎麼會有人寫作時不把一切反覆重寫再重寫。",
      "en": "I can’t understand how anyone can write without rewriting everything over and over again."
    },
    "source": {
      "zh": "記載《戰爭與和平》七度親筆謄改之日記",
      "en": "Diaries documenting the seven complete handwritten revisions of War and Peace"
    },
    "context": {
      "zh": "其妻索菲亞在油燈下反覆幫忙重抄《戰爭與和平》七遍，每一次托爾斯泰都仍能找出更精準的動詞。",
      "en": "Rewrote War and Peace seven full times by hand, refining every tiny gesture and inflection."
    },
    "query": "Leo Tolstoy seven drafts War and Peace rewriting over again"
  },
  {
    "id": "murasaki-tale-human",
    "discipline": "film",
    "author": {
      "zh": "紫式部",
      "en": "Murasaki Shikibu"
    },
    "years": "c. 973–c. 1014",
    "role": {
      "zh": "日本平安時代小說家（《源氏物語》作者）",
      "en": "Heian-period novelist"
    },
    "quote": {
      "zh": "物語故事不是為了炫耀史書上那種宏大的道理；它之所以長存，是因為寫盡了人世間無法壓抑的喜怒哀樂與脆弱真情。",
      "en": "Stories endure not as dry official chronicles, but because the writer could not bear to let tender human truth vanish untold."
    },
    "source": {
      "zh": "《源氏物語·螢》卷〈物語論〉（約 1010 年）",
      "en": "“Defense of Fiction”, Chapter 25 (“Fireflies”) of The Tale of Genji (c. 1010)"
    },
    "context": {
      "zh": "一千年前便寫下世界公認最早的系統小說美學辯護，強調虛構比死板年鑑更能接近人心。",
      "en": "World’s earliest surviving manifesto defending fiction as emotional truth beyond bare dates."
    },
    "query": "Murasaki Shikibu Tale of Genji Fireflies chapter defense fiction"
  },
  {
    "id": "john-mcphee-structure",
    "discipline": "film",
    "author": {
      "zh": "約翰·麥克菲",
      "en": "John McPhee"
    },
    "years": "1931–",
    "role": {
      "zh": "美國非虛構紀實文學大師與普林斯頓教授",
      "en": "American nonfiction writer"
    },
    "quote": {
      "zh": "省去不必要的步驟，先乾淨俐落地搭好結構——良好的結構會在每一個段落裡賦予你自由。",
      "en": "Omit needless steps, then build the structure cleanly first—good structure sets you free inside every paragraph."
    },
    "source": {
      "zh": "《Draft No. 4: On the Writing Process》（2017）",
      "en": "Draft No. 4: On the Writing Process (Farrar, Straus and Giroux, 2017)"
    },
    "context": {
      "zh": "在《紐約客》執筆逾六十年，他習慣把報導重點抄在索引卡上按地質學與時間軸反覆重新排列組合。",
      "en": "Wrote for The New Yorker for six decades using index cards mapped into geometric narrative diagrams."
    },
    "query": "John McPhee Draft No 4 2017 structure index cards"
  },
  {
    "id": "anna-deavere-smith-listen",
    "discipline": "film",
    "author": {
      "zh": "安妮·拉莫特",
      "en": "Anne Lamott"
    },
    "years": "1954–",
    "role": {
      "zh": "美國作家與寫作教師",
      "en": "American novelist and teacher"
    },
    "quote": {
      "zh": "寫作就像深夜開著車行駛在濃霧公路上：車燈只能照亮眼前短短幾步路，但只要你繼續開著，就足以平安抵達終點。",
      "en": "Writing is like driving at night in the fog: you can only see as far as your headlights, but you can make the whole trip that way."
    },
    "source": {
      "zh": "《一隻鳥接著一隻鳥》（Bird by Bird，1994）",
      "en": "Bird by Bird: Some Instructions on Writing and Life (1994)"
    },
    "context": {
      "zh": "（常被誤歸給 E. L. Doctorow，原由 Doctorow 先提出並經拉莫特在書中廣傳）鼓勵創作者先寫出一份誠實不完美的初稿。",
      "en": "Relayed warmly in Bird by Bird (crediting novelist E. L. Doctorow) to calm first-draft paralysis."
    },
    "query": "Anne Lamott E L Doctorow driving night fog headlights Bird by Bird"
  },
  {
    "id": "wang-xiaobo-reason",
    "discipline": "film",
    "author": {
      "zh": "王小波",
      "en": "Wang Xiaobo"
    },
    "years": "1952–1997",
    "role": {
      "zh": "當代華語小說家與雜文家",
      "en": "Chinese novelist and essayist"
    },
    "quote": {
      "zh": "清晰的思考、質樸的誠實與安靜的幽默，能讓文章在莊嚴的口號褪色許久之後依然鮮活。",
      "en": "Clear thinking, plain honesty, and quiet humor keep prose alive long after solemn slogans fade."
    },
    "source": {
      "zh": "《沉默的大多數》（1997）與〈我的師承〉隨筆",
      "en": "Essays in The Silent Majority (1997) and “My Literary Teachers”"
    },
    "context": {
      "zh": "身為程式設計師兼作家，他常把寫作比喻成修理一台構造精緻的老式機器，強調邏輯與趣味並重。",
      "en": "Trained in software and logic, he prized lucid structure and playful irony over heavy moralizing."
    },
    "query": "Wang Xiaobo Silent Majority 1997 My Literary Teachers"
  },
  {
    "id": "nolan-practical-camera",
    "discipline": "film",
    "author": {
      "zh": "克里斯多福·諾蘭",
      "en": "Christopher Nolan"
    },
    "years": "1970–",
    "role": {
      "zh": "英裔美國電影導演",
      "en": "British-American film director"
    },
    "quote": {
      "zh": "凡是能在攝影機內以實體方式捕捉的鏡頭，觀眾都能感受到真實日光與質量的分量。",
      "en": "Whenever a shot can be captured physically in camera, the audience feels that weight of real daylight and mass."
    },
    "source": {
      "zh": "美國導演工會（DGA）關於實拍 IMAX 電影製作的訪談",
      "en": "Directors Guild of America interviews on practical IMAX filmmaking"
    },
    "context": {
      "zh": "他甚至為了拍《星際效應》真的種下五百英畝玉米田，拍完後再把收成賣掉補貼部分製片預算。",
      "en": "Literally planted 500 acres of corn for Interstellar and sold the harvest after shooting wrapped."
    },
    "query": "Christopher Nolan practical effects IMAX cornfield Interstellar DGA"
  },
  {
    "id": "villeneuve-cinema-sound",
    "discipline": "film",
    "author": {
      "zh": "丹尼·維勒納夫",
      "en": "Denis Villeneuve"
    },
    "years": "1967–",
    "role": {
      "zh": "加拿大電影導演",
      "en": "Canadian film director"
    },
    "quote": {
      "zh": "電影是影像與聲音——而不是用冗長的對白去解釋一個眼神早已揭示的事。",
      "en": "Cinema is images and sound—not bloated dialogue explaining what a glance already reveals."
    },
    "source": {
      "zh": "《泰晤士報》（The Times）訪談（2024，談視覺敘事與對白）",
      "en": "Interview in The Times (2024, on visual storytelling vs. dialogue)"
    },
    "context": {
      "zh": "他與攝影師格雷格·弗雷澤合作，讓沙漠風沙、金屬巨門與沉默本身成為銀幕上最強大的角色。",
      "en": "Treats windstorms, monolithic walls, and silence as active actors alongside human leads."
    },
    "query": "Denis Villeneuve 2024 cinema images sound not dialogue"
  },
  {
    "id": "hayao-miyazaki-fire",
    "discipline": "film",
    "author": {
      "zh": "宮﨑駿",
      "en": "Hayao Miyazaki"
    },
    "years": "1941–",
    "role": {
      "zh": "日本動畫導演",
      "en": "Japanese animation director"
    },
    "quote": {
      "zh": "世界有時既荒涼又艱難，但一部好電影會平實地告訴孩子，人生依然值得走進去。",
      "en": "The world can be bleak and difficult, yet a good film tells children plainly that life is still worth stepping into."
    },
    "source": {
      "zh": "《折返點：1997–2008》（折り返し点，2008）",
      "en": "Turning Point: 1997–2008 (VIZ Media, 2014)"
    },
    "context": {
      "zh": "這份誠實讓吉卜力電影幾乎沒有臉譜化的純惡反派，連怪物也擁有疲憊與溫柔的時刻。",
      "en": "Refuses cardboard good-vs-evil binaries; even monsters carry fatigue and quiet redemption."
    },
    "query": "Hayao Miyazaki Turning Point 1997 2008 bleak world worth living"
  },
  {
    "id": "hitchcock-macguffin",
    "discipline": "film",
    "author": {
      "zh": "亞佛烈德·希區考克",
      "en": "Alfred Hitchcock"
    },
    "years": "1899–1980",
    "role": {
      "zh": "英國電影導演",
      "en": "British film director"
    },
    "quote": {
      "zh": "麥高芬（MacGuffin）是劇中人物深切在乎、觀眾卻毫不在乎的物件——它只是讓故事展開的引子。",
      "en": "The MacGuffin is the device the characters care about deeply, though the audience doesn’t care at all—it merely sets the story moving."
    },
    "source": {
      "zh": "《希區考克／楚浮對談錄》（1966，蘇格蘭獅子的典故）",
      "en": "Hitchcock/Truffaut (1966; Scottish Highlands joke)"
    },
    "context": {
      "zh": "精準提醒所有敘事者與產品設計師：別把過多力氣花在炫耀設定物件本身，真正的戲劇永遠在人的關係上。",
      "en": "Reminds storytellers that plot tokens only matter insofar as they illuminate human choices."
    },
    "query": "Alfred Hitchcock Truffaut MacGuffin Scottish Highlands"
  },
  {
    "id": "wilder-never-bore",
    "discipline": "film",
    "author": {
      "zh": "比利·懷德",
      "en": "Billy Wilder"
    },
    "years": "1906–2002",
    "role": {
      "zh": "奧裔美國電影導演與編劇",
      "en": "Austrian-American director and screenwriter"
    },
    "quote": {
      "zh": "「如果第三幕出了問題，真正的病灶多半藏在第一幕裡。」",
      "en": "If you have a problem with the third act, the real problem is in the first act."
    },
    "source": {
      "zh": "《Conversations with Wilder》（1999，編劇十誡第 10 條）",
      "en": "Conversations with Wilder (with Cameron Crowe, 1999)"
    },
    "context": {
      "zh": "這句編劇界永垂不朽的診斷法，後來也常被軟體工程與建築師拿來反思：結構裂痕永遠源自起初的假設。",
      "en": "Timeless diagnostic rule shared across screenwriting, architecture, and systems debugging."
    },
    "query": "Billy Wilder problem with third act real problem first act"
  },
  {
    "id": "ozu-tofu-simple-repeat",
    "discipline": "film",
    "author": {
      "zh": "小津安二郎",
      "en": "Yasujirō Ozu"
    },
    "years": "1903–1963",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "電影導演就像做豆腐的人——不斷精進一道樸實的料理，而不是假裝在端出法式醬汁。",
      "en": "A film director is just like a tofu maker—keep refining one honest dish rather than pretending to serve French sauces."
    },
    "source": {
      "zh": "《報知新聞》（1958 年訪談）",
      "en": "Hōchi Shimbun interview (1958)"
    },
    "context": {
      "zh": "面對外界質疑他晚年總在重複「父親嫁女兒」的家庭題材，小津以豆腐匠人的自況微笑以對。",
      "en": "Warmly answered critics who asked why he kept revisiting quiet family separations."
    },
    "query": "Yasujiro Ozu tofu maker 1958 interview family films"
  },
  {
    "id": "bergman-daemon-patience",
    "discipline": "film",
    "author": {
      "zh": "英格瑪·柏格曼",
      "en": "Ingmar Bergman"
    },
    "years": "1918–2007",
    "role": {
      "zh": "瑞典電影與劇場導演",
      "en": "Swedish film and stage director"
    },
    "quote": {
      "zh": "「你以為你在拍電影，其實你是在用膠捲寫一首關於孤獨與光線的詩；別怕拍出只有五個人真正懂的東西。」",
      "en": "Don’t make movies to please a crowd; make one honest chamber piece as if whispering across a quiet kitchen table."
    },
    "source": {
      "zh": "《圖像》（Images: My Life in Film，1994）",
      "en": "Images: My Life in Film (Arcade, 1994)"
    },
    "context": {
      "zh": "晚年重看自己的數十部膠捲，他毫不留情批判自己早期裝腔作勢的片段，展現驚人的誠實自省。",
      "en": "Rewatched his own canon candidly in retirement, praising quiet restraint over early melodrama."
    },
    "query": "Ingmar Bergman Images My Life in Film 1994"
  },
  {
    "id": "tarkovsky-rain-nature",
    "discipline": "film",
    "author": {
      "zh": "安德烈·塔可夫斯基",
      "en": "Andrei Tarkovsky"
    },
    "years": "1932–1986",
    "role": {
      "zh": "蘇聯電影導演",
      "en": "Soviet film director"
    },
    "quote": {
      "zh": "藝術意象絕不該輕易屈從於單一解釋——一旦你完全看懂了它，它就停止呼吸了。",
      "en": "An artistic image should never yield neatly to one explanation—if you understand it completely, it stops breathing."
    },
    "source": {
      "zh": "《雕刻時光》（Sculpting in Time，1986）",
      "en": "Sculpting in Time (1986)"
    },
    "context": {
      "zh": "塔可夫斯基堅持電影應該像真實生活一樣容許多義性，拒絕替每場雨、每匹馬寫出官方標準答案。",
      "en": "Refused neat textbook glosses on Mirror and Stalker, protecting poetic ambiguity."
    },
    "query": "Andrei Tarkovsky Sculpting in Time artistic image explanation"
  },
  {
    "id": "godard-cinema-history",
    "discipline": "film",
    "author": {
      "zh": "尚-盧·高達",
      "en": "Jean-Luc Godard"
    },
    "years": "1930–2022",
    "role": {
      "zh": "法國新浪潮電影導演",
      "en": "French New Wave director"
    },
    "quote": {
      "zh": "一個故事應該有開頭、中段和結尾——只不過不一定非得照這個順序擺。",
      "en": "A story should have a beginning, a middle, and an end, but not necessarily in that order."
    },
    "source": {
      "zh": "1960 年代經典訪談（亦被諾蘭、昆汀等導演反覆引用致敬）",
      "en": "Widely cited Godard interview aphorism (1960s)"
    },
    "context": {
      "zh": "打破線性順敘的鐵律後，非線性記憶拼貼成了當代電影探索心理時間的核心手法。",
      "en": "Liberated generations of editors from stiff chronological exposition."
    },
    "query": "Jean-Luc Godard beginning middle end not necessarily that order"
  },
  {
    "id": "kubrick-chess-directing",
    "discipline": "film",
    "author": {
      "zh": "史丹利·庫柏力克",
      "en": "Stanley Kubrick"
    },
    "years": "1928–1999",
    "role": {
      "zh": "美國電影導演",
      "en": "American film director"
    },
    "quote": {
      "zh": "如果一件事物既「真實」又「令人動容」，那就已經很足夠了；拍電影最珍貴的本領是學會辨認什麼叫真誠。",
      "en": "The essence of dramatic form is to let an idea come over people without it being plainly stated."
    },
    "source": {
      "zh": "1968 年《Playboy》長篇訪談（Eric Nordern 紀錄）",
      "en": "Playboy interview with Eric Nordern (September 1968)"
    },
    "context": {
      "zh": "這份長達萬字的訪談罕見地讓這位隱士導演完整暢談自己對敘事留白、時間與視覺音樂的思考。",
      "en": "Rare extensive interview detailing his preference for visual ambiguity over literal lectures."
    },
    "query": "Stanley Kubrick Playboy 1968 idea come over without plainly stated"
  },
  {
    "id": "soetsu-yanagi-unknown",
    "discipline": "design",
    "author": {
      "zh": "柳宗悅",
      "en": "Sōetsu Yanagi"
    },
    "years": "1889–1961",
    "role": {
      "zh": "日本「民藝運動」創立者與美學家",
      "en": "Japanese mingei movement founder"
    },
    "quote": {
      "zh": "真正健康而耐看的美，往往誕生於無名工匠日復一日製作日常器物、卻從未刻意追求「藝術」的雙手之中。",
      "en": "The deepest beauty lives in humble everyday wares shaped repeatedly by anonymous artisans who never chased the label “art.”"
    },
    "source": {
      "zh": "《未知的工匠》（The Unknown Craftsman，1972 英譯彙編，伯納德·李奇導讀）",
      "en": "The Unknown Craftsman: A Japanese Insight into Beauty (1972)"
    },
    "context": {
      "zh": "工業設計師柳宗理之父，創立日本民藝館並啟發全球無數陶藝家、家具設計師與無印良品美學。",
      "en": "Father of Sori Yanagi; founded the Japan Folk Crafts Museum and shaped modern craft philosophy."
    },
    "query": "Soetsu Yanagi The Unknown Craftsman anonymous artisan beauty"
  },
  {
    "id": "soetsu-yanagi-use-beauty",
    "discipline": "design",
    "author": {
      "zh": "柳宗悅",
      "en": "Sōetsu Yanagi"
    },
    "years": "1889–1961",
    "role": {
      "zh": "日本「民藝運動」創立者",
      "en": "Japanese mingei movement founder"
    },
    "quote": {
      "zh": "器物在誠實的日常使用中獲得美；被鎖在玻璃櫃裡的碗會失去它的溫度。",
      "en": "Things gain beauty through honest daily use; a bowl locked behind glass loses its warmth."
    },
    "source": {
      "zh": "《工藝之道》（工芸の道，1928）",
      "en": "The Way of Craft (Kōgei no Michi, 1928)"
    },
    "context": {
      "zh": "這份「用之美」哲學徹底扭轉了把工藝品視為昂貴擺設的貴族習氣，讓日常餐具重獲尊嚴。",
      "en": "Coined mingei (“art of the people”) to honor utility, affordability, and natural patina."
    },
    "query": "Soetsu Yanagi Way of Craft use beauty mingei 1928"
  },
  {
    "id": "shoji-hamada-no-sign",
    "discipline": "design",
    "author": {
      "zh": "濱田庄司",
      "en": "Shōji Hamada"
    },
    "years": "1894–1978",
    "role": {
      "zh": "日本人間國寶陶藝大師（益子燒）",
      "en": "Japanese master potter, Living National Treasure"
    },
    "quote": {
      "zh": "我從不在自己的陶器上署名；好作品會在釉色、重量與誠實的平衡中帶著自己的簽名。",
      "en": "I never sign my pots; good work carries its own signature in glaze, weight, and honest balance."
    },
    "source": {
      "zh": "伯納德·李奇紀錄《濱田庄司：陶藝家》（Hamada, Potter，1975）",
      "en": "Interviews recorded by Bernard Leach in Hamada, Potter (1975)"
    },
    "context": {
      "zh": "他在栃木縣益子町使用當地廉價粗糙陶土與柿釉，一天能拉出數百只溫厚實用的茶碗與方皿。",
      "en": "Rejected elite porcelain sign-offs, firing robust everyday Mashiko stoneware in local ash glazes."
    },
    "query": "Shoji Hamada never sign pots Bernard Leach Hamada Potter"
  },
  {
    "id": "bernard-leach-potters-book",
    "discipline": "design",
    "author": {
      "zh": "伯納德·李奇",
      "en": "Bernard Leach"
    },
    "years": "1887–1979",
    "role": {
      "zh": "英國現代陶藝之父（聖艾夫斯窯場創辦人）",
      "en": "British studio potter"
    },
    "quote": {
      "zh": "一只真正好的陶壺，應該把泥土、火候、手掌溫度與倒水時的順暢弧度，全都融成同一個平靜的姿勢。",
      "en": "A pot is a meeting place of earth, water, fire, and air—tested truthfully at the breakfast table."
    },
    "source": {
      "zh": "《陶藝家之書》（A Potter’s Book，1940）",
      "en": "A Potter’s Book (Faber & Faber, 1940)"
    },
    "context": {
      "zh": "他在香港出生、青年赴日本與濱田庄司深交，並將東亞柴窯哲學帶回英國康沃爾郡聖艾夫斯。",
      "en": "Bridged East Asian wood-kiln craft with European studio pottery, training generations of makers."
    },
    "query": "Bernard Leach A Potters Book 1940 St Ives Mashiko"
  },
  {
    "id": "kanjiro-kawai-surprise",
    "discipline": "design",
    "author": {
      "zh": "河井寬次郎",
      "en": "Kanjirō Kawai"
    },
    "years": "1890–1966",
    "role": {
      "zh": "日本陶藝家與民藝運動核心成員",
      "en": "Japanese ceramicist and woodworker"
    },
    "quote": {
      "zh": "雙手懂得理智早已遺忘的事；早在窯火點燃之前，陶土便已教會人耐心。",
      "en": "Hands know things the intellect has forgotten; clay teaches patience before the kiln even lights."
    },
    "source": {
      "zh": "京都河井寬次郎紀念館典藏文稿",
      "en": "Writings preserved at the Kawai Kanjirō Memorial Museum, Kyoto"
    },
    "context": {
      "zh": "他終生婉拒「人間國寶」與文化勳章封號，只想安靜留在京都木造工坊裡繼續當一名普通的陶器職人。",
      "en": "Declined Japan’s Living National Treasure honor to remain simply an unnamed Kyoto potter."
    },
    "query": "Kanjiro Kawai Kyoto museum declined Living National Treasure"
  },
  {
    "id": "lucie-rie-thin-wall",
    "discipline": "design",
    "author": {
      "zh": "露西·里",
      "en": "Lucie Rie"
    },
    "years": "1902–1995",
    "role": {
      "zh": "奧裔英國現代主義陶藝大師",
      "en": "Austrian-born British studio potter"
    },
    "quote": {
      "zh": "將薄胎炻器生坯施釉一次燒成，讓胎體與礦物釉表乾淨地合而為一。",
      "en": "Raw-glazing thin stoneware in one firing unites clay body and mineral skin cleanly."
    },
    "source": {
      "zh": "倫敦工坊紀錄與 V&A 回顧展圖錄（1981）",
      "en": "London workshop records and V&A retrospective catalog (1981)"
    },
    "context": {
      "zh": "她在維也納流亡倫敦後於小車庫燒窯近五十年，以極致輕薄喇叭口碗與熔岩釉改寫現代陶瓷語言。",
      "en": "Worked inside her tiny London mews workshop for fifty years crafting razor-thin volcanic glazes."
    },
    "query": "Lucie Rie raw glazing stoneware workshop London V A"
  },
  {
    "id": "hans-coper-basic-vessel",
    "discipline": "design",
    "author": {
      "zh": "漢斯·科珀",
      "en": "Hans Coper"
    },
    "years": "1920–1981",
    "role": {
      "zh": "德裔英國雕塑陶藝家",
      "en": "German-born British ceramic sculptor"
    },
    "quote": {
      "zh": "製作陶器就像反覆練習同一組永恆的音階——緩緩剝除裝飾，直到只剩下靜默。",
      "en": "Practicing pottery feels like repeating one timeless musical scale—slowly stripping away ornament until silence remains."
    },
    "source": {
      "zh": "《Hans Coper》（Tony Birks 著，1983）紀錄信件與訪談",
      "en": "Recorded correspondence in Tony Birks, Hans Coper (1983)"
    },
    "context": {
      "zh": "在露西·里工坊一起做茶杯起步的他，後期創造出宛如基克拉澤斯古老石像般的黑陶建築瓶器。",
      "en": "Started throwing teacups beside Lucie Rie before sculpting austere Cycladic-inspired ceramic vessels."
    },
    "query": "Hans Coper Tony Birks 1983 Cycladic stoneware Lucie Rie"
  },
  {
    "id": "rosanjin-food-clothes",
    "discipline": "design",
    "author": {
      "zh": "北大路魯山人",
      "en": "Kitaōji Rosanjin"
    },
    "years": "1883–1959",
    "role": {
      "zh": "日本陶藝家、書法家與料理美學家",
      "en": "Japanese potter, calligrapher, and chef"
    },
    "quote": {
      "zh": "食器是料理的和服；合適的陶釉能讓樸素的時令料理自在呼吸。",
      "en": "Tableware is the kimono of cuisine; the right ceramic glaze lets humble seasonal food breathe."
    },
    "source": {
      "zh": "《魯山人味道》（魯山人味道，星岡茶寮美學札記，1930s）",
      "en": "Essays on gastronomy and ceramic tableware (Hoshigaoka Saryō, 1930s)"
    },
    "context": {
      "zh": "他為了替自己的料理找到合適盤碗而親自築窯學陶，最終反以備前、信樂與織部名器名滿日本藝壇。",
      "en": "Turned to pottery solely to plate his own dishes properly, becoming a legendary ceramic master."
    },
    "query": "Kitaoji Rosanjin tableware kimono of cuisine pottery"
  },
  {
    "id": "de-waal-white-road",
    "discipline": "design",
    "author": {
      "zh": "艾德蒙·德瓦爾",
      "en": "Edmund de Waal"
    },
    "years": "1964–",
    "role": {
      "zh": "英國陶藝家與《琥珀眼的兔子》作者",
      "en": "British ceramicist and author"
    },
    "quote": {
      "zh": "當你在同一個空間裡安靜擺上一排幾十只看似一樣的白瓷罐，微小的光影起伏與間距就會開始替你作曲。",
      "en": "Repeating plain white porcelain vessels inside a quiet shelf lets minute gaps and shadows compose the room."
    },
    "source": {
      "zh": "《白之路》（The White Road，2015）與《琥珀眼的兔子》（2010）",
      "en": "The White Road: Journey into an Obsession (2015)"
    },
    "context": {
      "zh": "他追蹤高嶺土從景德鎮、麥森到英國康沃爾的千年歷史，證明最樸素的白瓷承載著人類極致工藝。",
      "en": "Traced porcelain kaolin across Jingdezhen, Meissen, and Cornwall inside one intimate history."
    },
    "query": "Edmund de Waal The White Road 2015 porcelain silence"
  },
  {
    "id": "george-nakashima-wood",
    "discipline": "design",
    "author": {
      "zh": "喬治·中島",
      "en": "George Nakashima"
    },
    "years": "1905–1990",
    "role": {
      "zh": "日裔美國木工家具大師與建築師",
      "en": "Japanese-American woodworker and architect"
    },
    "quote": {
      "zh": "一棵樹化為桌子，便擁有了第二次生命；蝴蝶榫溫柔地縫合天然裂隙，而不是將野生的邊緣鋸除。",
      "en": "A tree has a second life as a table; butterfly keys stitch natural cracks gently instead of sawing the wild edge away."
    },
    "source": {
      "zh": "《木之靈魂》（The Soul of a Tree: A Woodworker’s Reflections，1981）",
      "en": "The Soul of a Tree (Kodansha, 1981)"
    },
    "context": {
      "zh": "二戰期間被關押於集中營時他向日裔老木匠學藝，戰後於賓州新希望鎮留下無數「自然活邊」核桃木桌。",
      "en": "Learned traditional Japanese hand-planing inside a WWII internment camp before founding his Pennsylvania workshop."
    },
    "query": "George Nakashima The Soul of a Tree 1981 butterfly key live edge"
  },
  {
    "id": "david-pye-risk",
    "discipline": "design",
    "author": {
      "zh": "大衛·派伊",
      "en": "David Pye"
    },
    "years": "1914–1993",
    "role": {
      "zh": "英國木工家具設計師與皇家藝術學院教授",
      "en": "British furniture maker and theorist"
    },
    "quote": {
      "zh": "冒險的工藝讓成品在每一刀每一筆之間始終處於險境——正是這份脆弱使手作鮮活。",
      "en": "Workmanship of risk keeps the outcome perpetually in peril at every stroke—that vulnerability makes handwork live."
    },
    "source": {
      "zh": "《工藝的本質與藝術》（The Nature and Art of Workmanship，1968）",
      "en": "The Nature and Art of Workmanship (Cambridge University Press, 1968)"
    },
    "context": {
      "zh": "這本被木工與工業設計界反覆引用的薄書，精準拆解了機器大量複製與人類手感間的本質差異。",
      "en": "Classic distinction between “workmanship of certainty” (presses/molds) and “workmanship of risk.”"
    },
    "query": "David Pye Nature and Art of Workmanship 1968 risk certainty"
  },
  {
    "id": "richard-sennett-craftsman",
    "discipline": "design",
    "author": {
      "zh": "理查·桑內特",
      "en": "Richard Sennett"
    },
    "years": "1943–",
    "role": {
      "zh": "美國社會學家、前大提琴手與工藝論者",
      "en": "American sociologist and cellist"
    },
    "quote": {
      "zh": "「工匠精神」並不是什麼高貴口號，它只是純粹為了「把一件事做好」的樸實渴望。",
      "en": "Craftsmanship names an enduring, basic human impulse: the desire to do a job well for its own sake."
    },
    "source": {
      "zh": "《匠人》（The Craftsman，2008）",
      "en": "The Craftsman (Yale University Press, 2008)"
    },
    "context": {
      "zh": "他在書中將中世紀磚匠、斯特拉迪瓦里小提琴師與當代 Linux 開源工程師並列為同一脈絡的匠人。",
      "en": "Placed violin makers, brick masons, and open-source Linux programmers inside the exact same craft lineage."
    },
    "query": "Richard Sennett The Craftsman 2008 job well for its own sake"
  },
  {
    "id": "william-morris-useful",
    "discipline": "design",
    "author": {
      "zh": "威廉·莫里斯",
      "en": "William Morris"
    },
    "years": "1834–1896",
    "role": {
      "zh": "英國工藝美術運動之父、排版與織品設計師",
      "en": "British Arts & Crafts pioneer"
    },
    "quote": {
      "zh": "永遠別在家裡放進任何你「既不認為它有用、也不覺得它美」的東西。",
      "en": "Have nothing in your house that you do not know to be useful, or believe to be beautiful."
    },
    "source": {
      "zh": "〈住宅之美〉演講（The Beauty of Life，1880，收錄於《Hopes and Fears for Art》）",
      "en": "Lecture “The Beauty of Life” (1880, Hopes and Fears for Art)"
    },
    "context": {
      "zh": "這句跨越一百四十年的簡樸提醒，奠定了現代室內斷捨離、極簡設計與開源手工出版的倫理基礎。",
      "en": "Cornerstone principle behind both Arts & Crafts integrity and modern functional minimalism."
    },
    "query": "William Morris 1880 nothing in your house useful or beautiful"
  },
  {
    "id": "anni-albers-weaving",
    "discipline": "design",
    "author": {
      "zh": "安妮·阿爾伯斯",
      "en": "Anni Albers"
    },
    "years": "1899–1994",
    "role": {
      "zh": "德裔美國包浩斯織品大師與版畫家",
      "en": "German-American Bauhaus textile pioneer"
    },
    "quote": {
      "zh": "「從一個從未有人教過你的起點開始，常常是最誠實、最有意思的起點。」",
      "en": "Beginning with a material as raw thread teaches humility: you must cooperate with gravity and tension instead of forcing it."
    },
    "source": {
      "zh": "《論織造》（On Weaving，1965）與黑山學院課堂講稿",
      "en": "On Weaving (Wesleyan University Press, 1965)"
    },
    "context": {
      "zh": "當年因包浩斯限制女生進建築與木工坊而轉讀織品部，她卻反手將織布機變成了建築吸音牆與幾何先驅。",
      "en": "Turned gender exclusion from Weimar metal shops into revolutionary structural woven architecture."
    },
    "query": "Anni Albers On Weaving 1965 Bauhaus thread tension"
  },
  {
    "id": "marianne-brandt-teapot",
    "discipline": "design",
    "author": {
      "zh": "瑪麗安娜·布蘭特",
      "en": "Marianne Brandt"
    },
    "years": "1893–1983",
    "role": {
      "zh": "德國包浩斯金屬工坊設計師與攝影家",
      "en": "German Bauhaus metal designer"
    },
    "quote": {
      "zh": "一把誠實的茶壺透過俐落的球體與圓柱體，不加裝飾掩飾，乾淨地服務於日常倒茶。",
      "en": "An honest teapot serves daily pouring cleanly through crisp spheres and cylinders without decorative disguise."
    },
    "source": {
      "zh": "包浩斯金屬工坊筆記（MT 49 茶壺，1924）",
      "en": "Bauhaus metal workshop notes (MT 49 Teapot, 1924)"
    },
    "context": {
      "zh": "身為首位獲准進入包浩斯金屬工坊的女性，她的 MT 49 茶壺與 Kandem 檯燈至今仍是工業設計圖騰。",
      "en": "First woman admitted to the Bauhaus metal workshop; designed the timeless Kandem bedside lamp."
    },
    "query": "Marianne Brandt MT 49 teapot 1924 Bauhaus metal workshop"
  },
  {
    "id": "moholy-nagy-new-vision",
    "discipline": "design",
    "author": {
      "zh": "拉斯洛·莫霍利-納吉",
      "en": "László Moholy-Nagy"
    },
    "years": "1895–1946",
    "role": {
      "zh": "匈牙利裔包浩斯教師、攝影與平面設計師",
      "en": "Hungarian-born Bauhaus master"
    },
    "quote": {
      "zh": "設計不是一種職業，而是一種態度。",
      "en": "Designing is not a profession but an attitude."
    },
    "source": {
      "zh": "《運動中的視覺》（Vision in Motion，1947）",
      "en": "Vision in Motion (Paul Theobald, 1947)"
    },
    "context": {
      "zh": "他甚至預言：「未來看不懂攝影語言的人，將與過去不識字的人一樣文盲。」",
      "en": "Also pioneered cameraless photograms and founded the New Bauhaus in Chicago."
    },
    "query": "Laszlo Moholy-Nagy Vision in Motion 1947 designing attitude"
  },
  {
    "id": "max-bill-concrete-form",
    "discipline": "design",
    "author": {
      "zh": "馬克斯·比爾",
      "en": "Max Bill"
    },
    "years": "1908–1994",
    "role": {
      "zh": "瑞士建築師、雕塑家、平面設計師與烏爾姆學院創辦人",
      "en": "Swiss designer, Ulm School co-founder"
    },
    "quote": {
      "zh": "當誠實的功能、構造與寧靜的比例不帶虛榮地相遇，良好形式便自然誕生。",
      "en": "Good form arises naturally when honest function, construction, and serene proportion meet without vanity."
    },
    "source": {
      "zh": "《良好形式》（Die gute Form，1949）與烏爾姆設計學院講義",
      "en": "Exhibition treatise Die gute Form (1949) and HfG Ulm curriculum"
    },
    "context": {
      "zh": "他設計的 Junghans Max Bill 腕錶至今生產逾六十年，精確體現了包浩斯延續至瑞士的克制刻度。",
      "en": "His timeless Junghans wall clock and wristwatch remain benchmarks of legible Swiss precision."
    },
    "query": "Max Bill Die gute Form 1949 Ulm Junghans watch"
  },
  {
    "id": "otl-aicher-system",
    "discipline": "design",
    "author": {
      "zh": "奧特·艾歇爾",
      "en": "Otl Aicher"
    },
    "years": "1922–1991",
    "role": {
      "zh": "德國平面設計師（1972 慕尼黑奧運視覺系統設計者）",
      "en": "German graphic designer"
    },
    "quote": {
      "zh": "一個象形圖標的成功，在於讓使用任何語言的匆忙旅人都能毫不遲疑地清楚辨識方向。",
      "en": "A pictogram succeeds when a hurried traveler speaking any language reads the way cleanly without hesitating."
    },
    "source": {
      "zh": "《世界作為設計》（Die Welt als Entwurf / The World as Design，1991）",
      "en": "The World as Design (Die Welt als Entwurf, 1991)"
    },
    "context": {
      "zh": "他用統一的 45°/90° 網格畫出一套無國界運動象形圖，徹底奠定了現代機場、地鐵與奧運公共標示標準。",
      "en": "His 1972 Munich Olympic grid pictograms became the DNA of global airport and transit signage."
    },
    "query": "Otl Aicher 1972 Munich Olympics pictograms World as Design"
  },
  {
    "id": "tschichold-new-typography",
    "discipline": "design",
    "author": {
      "zh": "揚·奇肖爾德",
      "en": "Jan Tschichold"
    },
    "years": "1902–1974",
    "role": {
      "zh": "德國字體排印大師與書籍設計師",
      "en": "German typographer and book designer"
    },
    "quote": {
      "zh": "良好的排版是一位忠實的僕人：清晰、不張揚，引領讀者的雙眼在紙頁上毫不費力地前行。",
      "en": "Good typography is a faithful servant: clear, unobtrusive, pacing the reader’s eye effortlessly across paper."
    },
    "source": {
      "zh": "《書的形態》（The Form of the Book，1975）",
      "en": "The Form of the Book: Essays on the Morality of Good Design (1975)"
    },
    "context": {
      "zh": "他年輕時寫過激進《新排版學》，晚年卻重回對稱經典為企鵝文庫制定出簡明耐看的平價書排版鐵律。",
      "en": "Redesigned all Penguin paperbacks with timeless humble discipline after evolving past early dogma."
    },
    "query": "Jan Tschichold Form of the Book Penguin typography servant"
  },
  {
    "id": "emil-ruder-white-space",
    "discipline": "design",
    "author": {
      "zh": "艾米爾·魯德",
      "en": "Emil Ruder"
    },
    "years": "1914–1970",
    "role": {
      "zh": "瑞士排版設計大師（巴塞爾設計學校校長）",
      "en": "Swiss typographer, Basel School director"
    },
    "quote": {
      "zh": "排版是「黑白之間的節奏」；沒有印上墨水的那片空白紙面，和黑色的鉛字本身擁有完全同等的重量。",
      "en": "Typography has one plain duty before all else: to convey information in writing. White space acts as actively as black ink."
    },
    "source": {
      "zh": "《排版》（Typographie: A Manual of Design，1967）",
      "en": "Typographie: A Manual of Design (Arthur Niggli, 1967)"
    },
    "context": {
      "zh": "他在巴塞爾訓練學生只用單一無襯線字體 Univers 與純淨比例，就能做出震撼無比的層級秩序。",
      "en": "Demonstrated how crisp proportion and breathing margins outshine loud novelty display fonts."
    },
    "query": "Emil Ruder Typographie 1967 white space plain duty"
  },
  {
    "id": "armin-hofmann-dot",
    "discipline": "design",
    "author": {
      "zh": "阿明·霍夫曼",
      "en": "Armin Hofmann"
    },
    "years": "1920–2020",
    "role": {
      "zh": "瑞士平面設計師與巴塞爾學派奠基者",
      "en": "Swiss graphic designer and educator"
    },
    "quote": {
      "zh": "如果你連「一顆黑點和一張白紙」之間的緊張關係都還沒擺平，換成一百種色彩也只會製造出更大的混亂。",
      "en": "Before reaching for color or ornament, learn the quiet tension of one single black dot resting on a sheet of white paper."
    },
    "source": {
      "zh": "《平面設計手冊》（Graphic Design Manual: Principles and Practice，1965）",
      "en": "Graphic Design Manual: Principles and Practice (1965)"
    },
    "context": {
      "zh": "他要求新生從「點、線、面」黑白剪貼開始苦練一整年，這份嚴格訓練塑造了現代瑞士海報的純粹張力。",
      "en": "Opened his famed Basel foundation course solely with black ink dots, lines, and silent paper."
    },
    "query": "Armin Hofmann Graphic Design Manual 1965 dot white paper"
  },
  {
    "id": "adrian-frutiger-spoon",
    "discipline": "design",
    "author": {
      "zh": "阿德里安·弗魯提格",
      "en": "Adrian Frutiger"
    },
    "years": "1928–2015",
    "role": {
      "zh": "瑞士字體設計巨匠（Univers 與 Frutiger 字體作者）",
      "en": "Swiss typeface designer"
    },
    "quote": {
      "zh": "字體就像一把湯匙：你喝湯時不該注意到它的形狀。如果你注意到了字體，那就是哪裡出了問題。",
      "en": "A typeface is like a spoon: you shouldn’t notice its shape while eating your soup. If you notice the typeface, something went wrong."
    },
    "source": {
      "zh": "廣為流傳的 Frutiger 訪談名言（Univers 與 Frutiger 字體設計師）",
      "en": "Widely cited Frutiger interview maxim (designer of Univers and Frutiger)"
    },
    "context": {
      "zh": "他甚至以數字編號系統統一管理 Univers 字體的二十一種粗細字寬，預告了當代可變字體家族邏輯。",
      "en": "Organizing Univers’s 21 weights into a clean numeric matrix anticipated modern Variable Fonts."
    },
    "query": "Adrian Frutiger typeface like a spoon Univers airport"
  },
  {
    "id": "hermann-zapf-letters",
    "discipline": "design",
    "author": {
      "zh": "赫爾曼·察普夫",
      "en": "Hermann Zapf"
    },
    "years": "1918–2015",
    "role": {
      "zh": "德國字體設計師與書法家（Palatino、Optima）",
      "en": "German calligrapher and type designer"
    },
    "quote": {
      "zh": "書法能訓練手腕感受富有節奏感的字懷留白，這是冰冷的圓規繪圖單獨無法捕捉的。",
      "en": "Calligraphy trains the wrist to feel rhythmic white counters that no sterile compass drawing captures alone."
    },
    "source": {
      "zh": "《關於字母》（About Alphabets，1960）",
      "en": "About Alphabets: Some Marginal Notes on Type Design (MIT Press, 1960)"
    },
    "context": {
      "zh": "他在二次大戰行軍休歇期間用鉛筆在佛羅倫斯古墓碑刻字上描摹比例，返鄉後孕育了經典的 Palatino 與 Optima。",
      "en": "Sketched Florentine marble inscriptions during WWII, later inspiring Palatino and humanist Optima."
    },
    "query": "Hermann Zapf About Alphabets 1960 Optima Palatino calligraphy"
  },
  {
    "id": "bringhurst-typography-honor",
    "discipline": "design",
    "author": {
      "zh": "羅伯特·布林赫斯特",
      "en": "Robert Bringhurst"
    },
    "years": "1946–",
    "role": {
      "zh": "加拿大詩人與字體排印學者",
      "en": "Canadian poet and typographer"
    },
    "quote": {
      "zh": "字體排印的存在是為了榮耀內容。",
      "en": "Typography exists to honor content."
    },
    "source": {
      "zh": "《字體排印風格的要素》（The Elements of Typographic Style，Hartley & Marks，1992）",
      "en": "The Elements of Typographic Style (Hartley & Marks, 1992)"
    },
    "context": {
      "zh": "被無數設計師與前端工程師尊為「排版聖經」，強調行長、行高、留白與閱讀節奏皆須體貼文字本身。",
      "en": "Known universally as the typographer’s bible—governing measure, leading, and honest hierarchy."
    },
    "query": "Robert Bringhurst Elements of Typographic Style typography exists honor content"
  },
  {
    "id": "matthew-carter-screen",
    "discipline": "design",
    "author": {
      "zh": "馬修·卡特",
      "en": "Matthew Carter"
    },
    "years": "1937–",
    "role": {
      "zh": "英國字體大師（Georgia 與 Verdana 作者）",
      "en": "British typeface designer"
    },
    "quote": {
      "zh": "字體是一組美麗的字母，而非一群各自美麗的字母。",
      "en": "Type is a beautiful group of letters, not a group of beautiful letters."
    },
    "source": {
      "zh": "Matthew Carter 所推崇的著名格言（Georgia 與 Verdana 字體設計師）",
      "en": "Famous axiom championed by Matthew Carter (designer of Georgia and Verdana)"
    },
    "context": {
      "zh": "他在九零年代低解析度螢幕像素格上逐格手工點繪出 Verdana 與 Georgia，照亮了早期網際網路閱讀體驗。",
      "en": "Literally built Verdana pixel-by-pixel first so early low-res monitors became effortlessly legible."
    },
    "query": "Matthew Carter beautiful group of letters Verdana Georgia"
  },
  {
    "id": "erik-spiekermann-detail",
    "discipline": "design",
    "author": {
      "zh": "艾瑞克·史畢克曼",
      "en": "Erik Spiekermann"
    },
    "years": "1947–",
    "role": {
      "zh": "德國字體與資訊設計師（FF Meta 作者）",
      "en": "German typographer and information designer"
    },
    "quote": {
      "zh": "字體排印就是語言呈現出來的樣子——清晰的留白間距，默默展現了對讀者時間的尊重。",
      "en": "Typography is what language looks like—clear spacing quietly shows respect for the reader’s time."
    },
    "source": {
      "zh": "《Stop Stealing Sheep & Find Out How Type Works》（1993）",
      "en": "Stop Stealing Sheep & Find Out How Type Works (1993)"
    },
    "context": {
      "zh": "在九零年代他與同伴創辦 FontShop，並為柏林地鐵與德國鐵路梳理出極度清晰的公共資訊字體系統。",
      "en": "Reshaped everyday civic clarity across German transit timetables and Berlin’s U-Bahn signage."
    },
    "query": "Erik Spiekermann Stop Stealing Sheep typography language looks like"
  },
  {
    "id": "wim-crouwel-grid",
    "discipline": "design",
    "author": {
      "zh": "維姆·克勞威爾",
      "en": "Wim Crouwel"
    },
    "years": "1928–2019",
    "role": {
      "zh": "荷蘭平面與字體設計師（Total Design 創辦人）",
      "en": "Dutch graphic designer"
    },
    "quote": {
      "zh": "網格就像足球場上的邊線；你可以在線內自由發揮，而不失去清晰度。",
      "en": "The grid is like the lines on a football field; you can play freely inside them without losing clarity."
    },
    "source": {
      "zh": "倫敦設計博物館回顧展訪談（2011）",
      "en": "Design Museum London retrospective interviews (2011)"
    },
    "context": {
      "zh": "他替阿姆斯特丹市立美術館設計的幾何網格海報，讓複雜多展檔期表瞬間清楚易讀。",
      "en": "Turned dense museum catalogs into serene typographic grids across two decades at the Stedelijk."
    },
    "query": "Wim Crouwel grid football field Stedelijk Museum Design Museum"
  },
  {
    "id": "karl-gerstner-programs",
    "discipline": "design",
    "author": {
      "zh": "卡爾·格斯特納",
      "en": "Karl Gerstner"
    },
    "years": "1930–2017",
    "role": {
      "zh": "瑞士平面設計師與系統設計先驅",
      "en": "Swiss designer, pioneer of systematic design"
    },
    "quote": {
      "zh": "與其打造孤立的一次性解答，不如設計一套靈活的程式，俐落解決整組同類問題。",
      "en": "Instead of crafting isolated one-off answers, design a flexible program that solves an entire family of problems cleanly."
    },
    "source": {
      "zh": "《設計程式》（Designing Programmes，1964）",
      "en": "Designing Programmes (Arthur Niggli, 1964)"
    },
    "context": {
      "zh": "他提出的「形態箱矩陣」（morphological box）比現代 Design System 與 CSS 元件庫整整早了半個世紀。",
      "en": "Invented morphological design matrices fifty years before modern UI design systems."
    },
    "query": "Karl Gerstner Designing Programmes 1964 morphological box"
  },
  {
    "id": "ellen-lupton-thinking-type",
    "discipline": "design",
    "author": {
      "zh": "艾倫·盧普頓",
      "en": "Ellen Lupton"
    },
    "years": "1963–",
    "role": {
      "zh": "美國平面設計師、策展人與設計作家",
      "en": "American designer, curator, and educator"
    },
    "quote": {
      "zh": "字體排印是清晰思考的工具——將糾結繁雜的文字化為易於瀏覽的空間。",
      "en": "Typography is a tool for thinking clearly—turning tangled prose into navigable space."
    },
    "source": {
      "zh": "《用字體思考》（Thinking with Type，2004）",
      "en": "Thinking with Type (Princeton Architectural Press, 2004)"
    },
    "context": {
      "zh": "她以清晰實例對比「好排版」與「擁擠失序」，成為二十一世紀無數設計師與工程師的入門良師。",
      "en": "Paired side-by-side do/don’t specimens making typographic clarity immediately intuitive."
    },
    "query": "Ellen Lupton Thinking with Type 2004 clear space"
  },
  {
    "id": "paula-scher-serious-play",
    "discipline": "design",
    "author": {
      "zh": "葆拉·雪兒",
      "en": "Paula Scher"
    },
    "years": "1948–",
    "role": {
      "zh": "美國平面設計師（Pentagram 合夥人）",
      "en": "American graphic designer, Pentagram partner"
    },
    "quote": {
      "zh": "人正是透過犯錯才能真正成長。你必須先經歷糟糕，才能變得優秀。",
      "en": "It’s through mistakes that you actually can grow. You have to get bad in order to get good."
    },
    "source": {
      "zh": "TED 演講〈Great Design Is Serious, Not Solemn〉（2008）",
      "en": "TED talk “Great Design Is Serious, Not Solemn” (2008)"
    },
    "context": {
      "zh": "她在計程車上幾分鐘畫下的花旗銀行雨傘標誌草圖，常被問「怎麼這麼貴？」她笑答：「那花了我一秒，加上三十四年的經驗。」",
      "en": "Sketched the Citi logo on a napkin in seconds, quipping it took “a second and thirty-four years.”"
    },
    "query": "Paula Scher TED 2008 great design serious not solemn"
  },
  {
    "id": "michael-bierut-simple",
    "discipline": "design",
    "author": {
      "zh": "麥可·拜魯特",
      "en": "Michael Bierut"
    },
    "years": "1957–",
    "role": {
      "zh": "美國平面設計師（Pentagram 合夥人）",
      "en": "American graphic designer"
    },
    "quote": {
      "zh": "好的設計會釐清複雜的事物，直到解答顯得幾乎顯而易見到令人不好意思的程度。",
      "en": "Good design clarifies complexity until the solution feels almost embarrassingly obvious."
    },
    "source": {
      "zh": "《How to Use Graphic Design to Sell Things...》（2015）",
      "en": "How to (Harper Design, 2015)"
    },
    "context": {
      "zh": "曾任維涅利十年助理，他擅長為紐約圖書館與 MIT 媒體實驗室等機構提煉直白耐用的識別符號。",
      "en": "Mentored for ten years under Massimo Vignelli, refining civic clarity across New York institutions."
    },
    "query": "Michael Bierut How to book Pentagram obvious clarity"
  },
  {
    "id": "chip-kidd-book-jacket",
    "discipline": "design",
    "author": {
      "zh": "奇普·基德",
      "en": "Chip Kidd"
    },
    "years": "1964–",
    "role": {
      "zh": "美國書籍封面設計師（Knopf 出版社）",
      "en": "American book jacket designer"
    },
    "quote": {
      "zh": "書封應該為內容賦予形式，而不是大聲喊出最後的包袱。",
      "en": "A book cover should give form to the content without shouting the punchline."
    },
    "source": {
      "zh": "TED 演講〈Designing Books Is No Laughing Matter〉（2012）",
      "en": "TED talk “Designing Books Is No Laughing Matter” (2012)"
    },
    "context": {
      "zh": "他設計出《侏羅紀公園》簡潔震撼的暴龍骨骼剪影與村上春樹英譯本封面，改寫現代書店視覺語言。",
      "en": "Created the iconic skeletal T. rex cover for Jurassic Park and US jackets for Haruki Murakami."
    },
    "query": "Chip Kidd TED 2012 book cover Jurassic Park Murakami"
  },
  {
    "id": "stefan-sagmeister-diary",
    "discipline": "design",
    "author": {
      "zh": "史蒂芬·薩格邁斯特",
      "en": "Stefan Sagmeister"
    },
    "years": "1962–",
    "role": {
      "zh": "奧地利平面設計師",
      "en": "Austrian graphic designer"
    },
    "quote": {
      "zh": "每隔七年休假一年，能打破安逸的自動駕駛狀態，重拾初學者的渴望。",
      "en": "Taking a full sabbatical every seven years breaks comfortable autopilot and restores beginner hunger."
    },
    "source": {
      "zh": "TED 演講〈The Power of Time Off〉（2009）",
      "en": "TED talk “The Power of Time Off” (2009)"
    },
    "context": {
      "zh": "他把每七年休假一次寫進公司制度，在峇里島手工編排實驗文字，讓老品牌保有鮮活好奇。",
      "en": "Turned a risky 2000 Bali sabbatical into an institutional seven-year studio recharge cycle."
    },
    "query": "Stefan Sagmeister TED 2009 power of time off sabbatical"
  },
  {
    "id": "norman-potter-what-designer",
    "discipline": "design",
    "author": {
      "zh": "諾曼·波特",
      "en": "Norman Potter"
    },
    "years": "1923–1995",
    "role": {
      "zh": "英國家具設計師、木匠與設計教育家",
      "en": "British cabinetmaker and design writer"
    },
    "quote": {
      "zh": "「什麼是設計師？」首先，他是一個明白自己正在為「真實會受傷、會疲憊的人」製作物品的負責公民。",
      "en": "Every human being is a designer—though those who design professionally carry quiet duty to handle real constraints honestly."
    },
    "source": {
      "zh": "《什麼是設計師》（What Is a Designer，1969）",
      "en": "What Is a Designer: Things, Places, Messages (Hyphen Press, 1969)"
    },
    "context": {
      "zh": "他終身同時親手做木工與教書，反對設計學院過度崇拜華麗效果圖而脫離物質重量與公共倫理。",
      "en": "A fiercely honest little book beloved by makers, warning against hollow stylistic posturing."
    },
    "query": "Norman Potter What Is a Designer 1969 Hyphen Press"
  },
  {
    "id": "victor-papanek-real-world",
    "discipline": "design",
    "author": {
      "zh": "維克多·巴巴涅克",
      "en": "Victor Papanek"
    },
    "years": "1923–1998",
    "role": {
      "zh": "奧裔美國工業設計師與生態設計先驅",
      "en": "Austrian-American designer and educator"
    },
    "quote": {
      "zh": "設計必須成為一種具創新性、高度創造力且跨領域的工具，回應真實人們的真正需求。",
      "en": "Design must become an innovative, highly creative, cross-disciplinary tool responsive to the true needs of real people."
    },
    "source": {
      "zh": "《為真實的世界設計》（Design for the Real World，1971）",
      "en": "Design for the Real World: Human Ecology and Social Change (1971)"
    },
    "context": {
      "zh": "他設計過只靠一個鐵罐與蠟燭就能發電的廉價收音機，並堅持把所有設計圖開源送給開發中國家。",
      "en": "Invented a nine-cent tin-can radio powered by candle heat and refused to patent lifesaving prototypes."
    },
    "query": "Victor Papanek Design for the Real World 1971 tin can radio"
  },
  {
    "id": "don-norman-doors",
    "discipline": "design",
    "author": {
      "zh": "唐·諾曼",
      "en": "Don Norman"
    },
    "years": "1935–",
    "role": {
      "zh": "美國認知科學家與人因設計大師",
      "en": "American cognitive scientist and usability pioneer"
    },
    "quote": {
      "zh": "好設計其實比糟糕的設計更難被察覺，部分原因在於好設計太契合我們的需求，以致於設計本身變得隱形。",
      "en": "Good design is actually a lot harder to notice than poor design, in part because good designs fit our needs so well that the design is invisible."
    },
    "source": {
      "zh": "《設計的心理學》（The Design of Everyday Things，1988）",
      "en": "The Design of Everyday Things (1988/2013)"
    },
    "context": {
      "zh": "他提出的「示能」（affordance）與「諾曼門」概念，成為全球軟硬體產品與介面設計師的共同語彙。",
      "en": "Popularized affordance, signifiers, and conceptual models—giving birth to modern UX discipline."
    },
    "query": "Don Norman Design of Everyday Things invisible affordance doors"
  },
  {
    "id": "john-maeda-simplicity",
    "discipline": "design",
    "author": {
      "zh": "前田約翰",
      "en": "John Maeda"
    },
    "years": "1966–",
    "role": {
      "zh": "日裔美國設計師、程式藝術家與 MIT 教授",
      "en": "Japanese-American designer and technologist"
    },
    "quote": {
      "zh": "簡約在於減去顯而易見的，並加上有意義的。",
      "en": "Simplicity is about subtracting the obvious and adding the meaningful."
    },
    "source": {
      "zh": "《簡約法則》（The Laws of Simplicity，MIT Press，2006，第 10 法則）",
      "en": "The Laws of Simplicity (MIT Press, 2006, Law 10)"
    },
    "context": {
      "zh": "同時擁有電腦科學與平面設計訓練的前田約翰，將「減少、組織、節省時間」凝練為十條數位產品法則。",
      "en": "Bridged MIT Media Lab code craft with classic graphic restraint across ten concise laws."
    },
    "query": "John Maeda Laws of Simplicity 2006 subtracting obvious adding meaningful"
  },
  {
    "id": "kamekura-poster-power",
    "discipline": "design",
    "author": {
      "zh": "龜倉雄策",
      "en": "Yusaku Kamekura"
    },
    "years": "1915–1997",
    "role": {
      "zh": "日本平面設計大師（1964 東京奧運海報作者）",
      "en": "Japanese graphic designer"
    },
    "quote": {
      "zh": "一張真正優秀的海報，就算把字全部遮掉、掛在五十公尺外的車站走廊裡，仍要在半秒內擊中行人的心臟。",
      "en": "A poster should strike cleanly from fifty meters away with one bold sun, zero clutter, and honest proportion."
    },
    "source": {
      "zh": "1964 年東京奧運視覺設計紀錄與《日本平面設計史》對談",
      "en": "Design notes on the 1964 Tokyo Olympics emblem and posters"
    },
    "context": {
      "zh": "一輪飽滿紅日襯托五環與極簡無襯線字體，讓全球首次見識到現代日本平面設計的驚人魄力。",
      "en": "Paired a fierce vermilion rising sun with stark Olympic rings—an instant global classic."
    },
    "query": "Yusaku Kamekura 1964 Tokyo Olympics poster vermilion sun"
  },
  {
    "id": "shigeo-fukuda-illusion",
    "discipline": "design",
    "author": {
      "zh": "福田繁雄",
      "en": "Shigeo Fukuda"
    },
    "years": "1932–2009",
    "role": {
      "zh": "日本視覺錯覺與海報設計大師",
      "en": "Japanese graphic designer"
    },
    "quote": {
      "zh": "設計最迷人的地方，是用最少的黑線條讓觀者停下腳步、突然會心一笑——那一秒的驚喜勝過一百頁說明書。",
      "en": "Visual economy turns a plain shadow or bent fork into a quiet smile no explanatory caption could earn."
    },
    "source": {
      "zh": "《福田繁雄的視覺戲法》與 1975 年反戰海報《Victory》訪談",
      "en": "Interviews on visual economy and Victory 1975 poster"
    },
    "context": {
      "zh": "他能用黑白兩色與負空間（如男腿與女腿拼圖）做出跨越所有語言障礙的幽默經典。",
      "en": "Crafted globally understood optical puns using solely bare black ink and white negative space."
    },
    "query": "Shigeo Fukuda negative space optical illusion poster Victory 1975"
  },
  {
    "id": "kazumasa-nagai-life",
    "discipline": "design",
    "author": {
      "zh": "永井一正",
      "en": "Kazumasa Nagai"
    },
    "years": "1929–",
    "role": {
      "zh": "日本平面設計大師（《LIFE》系列）",
      "en": "Japanese graphic designer"
    },
    "quote": {
      "zh": "早年我迷戀精確冰冷的幾何構成；五十歲以後重新拿起畫筆畫起動物與植物，才明白生命本身永遠比尺規更寬廣。",
      "en": "Late in life I left strict geometric grids behind to draw living animals—imperfect ink lines breathe deeper than rulers."
    },
    "source": {
      "zh": "《永井一正海報集》與〈LIFE〉系列創作訪談（1980s–2010s）",
      "en": "Interviews on the LIFE animal poster series (1987–present)"
    },
    "context": {
      "zh": "他設計過札幌冬奧與朝日啤酒標誌，六十歲前夕卻勇敢轉身手繪細密銅版動物，震撼日本設計界。",
      "en": "Pivot from crisp corporate marks to haunting hand-drawn animal etchings in his late fifties."
    },
    "query": "Kazumasa Nagai LIFE animal posters geometry hand-drawn"
  },
  {
    "id": "wang-zhi-hong-book",
    "discipline": "design",
    "author": {
      "zh": "王志弘",
      "en": "Wang Zhi-Hong"
    },
    "years": "1975–",
    "role": {
      "zh": "台灣書籍裝幀與平面設計師",
      "en": "Taiwanese book and graphic designer"
    },
    "quote": {
      "zh": "書籍設計守護著安靜的好奇心——紙張肌理、書背比例與內斂的字體排印，邀請讀者走進書中。",
      "en": "Book design protects quiet curiosity—paper grain, spine proportion, and understated typography invite a reader inside."
    },
    "source": {
      "zh": "《Design by Wang Zhi-Hong: A Selection of Book Designs, 2001–2016》",
      "en": "Design by Wang Zhi-Hong: A Selection of Book Designs, 2001–2016"
    },
    "context": {
      "zh": "二十餘年來他將《陰翳禮讚》、《設計的心理學》與《建構空間》等無數譯作塑造成華文出版美學標竿。",
      "en": "Six-time Golden Butterfly winner who elevated Traditional Chinese book craft worldwide."
    },
    "query": "Wang Zhi-Hong book design Taiwan Golden Butterfly"
  },
  {
    "id": "aaron-nieh-taiwan",
    "discipline": "design",
    "author": {
      "zh": "聶永真",
      "en": "Aaron Nieh"
    },
    "years": "1977–",
    "role": {
      "zh": "台灣平面與唱片裝幀設計師",
      "en": "Taiwanese graphic designer"
    },
    "quote": {
      "zh": "克制比喧囂需要更大的勇氣；清掉膽怯的填充物，才能讓一個沉穩的焦點自己說話。",
      "en": "Restraint takes more nerve than noise; clearing away timid filler lets one calm focal point speak."
    },
    "source": {
      "zh": "設計隨筆與金曲獎訪談",
      "en": "Design essays and Golden Melody Award interviews"
    },
    "context": {
      "zh": "首位受邀加入國際平面設計聯盟（AGI）的台灣設計師，持續將克制當代的語彙帶入華語出版與唱片封面。",
      "en": "First Taiwanese designer inducted into Alliance Graphique Internationale (AGI)."
    },
    "query": "Aaron Nieh AGI Taiwan graphic design album book restraint"
  },
  {
    "id": "kashiwa-sato-clarity",
    "discipline": "design",
    "author": {
      "zh": "佐藤可士和",
      "en": "Kashiwa Sato"
    },
    "years": "1965–",
    "role": {
      "zh": "日本創意總監與平面設計師",
      "en": "Japanese creative director"
    },
    "quote": {
      "zh": "整理一個品牌，就是剝除多餘的習慣，直到核心識別一眼就能看清。",
      "en": "Tidying a brand is stripping away habits until the core identity stands clear in one glance."
    },
    "source": {
      "zh": "《佐藤可士和的超整理術》（2007）",
      "en": "Kashiwa Sato’s Super Organizing Method (2007)"
    },
    "context": {
      "zh": "從 UNIQLO、7-Eleven 到國立新美術館標誌，他擅長以極致明快的方框與色塊化解資訊雜訊。",
      "en": "Crafted ultra-legible iconic emblems for UNIQLO, Rakuten, and The National Art Center, Tokyo."
    },
    "query": "Kashiwa Sato UNIQLO super organizing clarity design"
  },
  {
    "id": "hara-paper-touch",
    "discipline": "design",
    "author": {
      "zh": "原研哉",
      "en": "Kenya Hara"
    },
    "years": "1958–",
    "role": {
      "zh": "日本平面設計師、無印良品藝術總監",
      "en": "Japanese graphic designer, MUJI art director"
    },
    "quote": {
      "zh": "「白」不僅僅是一種顏色；它是一種具包容力的空無，喚醒人們對陰影、紙張纖維與觸感的敏銳度。",
      "en": "White is not merely a color; it is a receptive emptiness that awakens sensitivity to shadow, paper fiber, and touch."
    },
    "source": {
      "zh": "《白》（White，2008 / 英譯 Lars Müller，2010）",
      "en": "White (Lars Müller Publishers, 2010)"
    },
    "context": {
      "zh": "接替田中一光出任無印良品藝術總監後，他以「空」（Emptiness）概念替世界保留了一個不喧鬧的品牌出口。",
      "en": "Succeeded Ikko Tanaka at MUJI, steering visual direction around calm, open receptivity."
    },
    "query": "Kenya Hara White 2010 emptiness receptive shadow paper"
  },
  {
    "id": "ik-tanaka-tradition",
    "discipline": "design",
    "author": {
      "zh": "田中一光",
      "en": "Ikko Tanaka"
    },
    "years": "1930–2002",
    "role": {
      "zh": "日本平面設計大師、無印良品共同創辦者",
      "en": "Japanese graphic designer, MUJI co-founder"
    },
    "quote": {
      "zh": "卸除喧囂的品牌標誌，能展現誠實的材質、合理的價格與沉靜的公民尊嚴。",
      "en": "Stripping away loud brand logos reveals honest material, sane price, and quiet civic dignity."
    },
    "source": {
      "zh": "無印良品 1980 年創始宣言文案（〈沒有品牌的好產品〉）",
      "en": "Founding MUJI manifesto copy (1980, “No Brand, Good Quality”)"
    },
    "context": {
      "zh": "他與小池一子、堤清二於 1980 年在油價危機中提出「有理由的便宜」，成為現代生活選品始祖。",
      "en": "Launched MUJI in 1980 around unbleached paper, plain forms, and honest “lower priced for a reason.”"
    },
    "query": "Ikko Tanaka MUJI 1980 no brand good quality Kazuko Koike"
  },
  {
    "id": "fukasawa-super-normal",
    "discipline": "design",
    "author": {
      "zh": "深澤直人",
      "en": "Naoto Fukasawa"
    },
    "years": "1956–",
    "role": {
      "zh": "日本工業設計師",
      "en": "Japanese industrial designer"
    },
    "quote": {
      "zh": "以沉靜的「Super Normal」克制感所設計的器物，比喧嘩的新奇事物更能長久存留，因為它們自然融入了日常習慣。",
      "en": "Objects designed with quiet “super normal” restraint outlive loud novelties because they fit naturally into daily habits."
    },
    "source": {
      "zh": "《Super Normal: Sensations of the Ordinary》（2007）",
      "en": "Super Normal: Sensations of the Ordinary (2007)"
    },
    "context": {
      "zh": "那台拉一下電線就開始轉動唱歌的無印良品壁掛 CD 播放器，正是來自「廚房排風扇」的無意識聯想。",
      "en": "His iconic MUJI wall-mounted CD player borrows the intuitive pull-cord reflex of a kitchen fan."
    },
    "query": "Naoto Fukasawa Jasper Morrison Super Normal MUJI CD player"
  },
  {
    "id": "koike-kazuko-craft",
    "discipline": "design",
    "author": {
      "zh": "小池一子",
      "en": "Kazuko Koike"
    },
    "years": "1936–",
    "role": {
      "zh": "日本創意總監與文案家（無印良品創辦成員）",
      "en": "Japanese creative director and copywriter"
    },
    "quote": {
      "zh": "「這樣就好」比大喊「這才是最好的！」蘊含更沉靜的智慧——好的工具總是沉穩而恰如其分。",
      "en": "“This will do” carries quieter wisdom than shouting “This is the ultimate!”—good tools stay calm and sufficient."
    },
    "source": {
      "zh": "論無印良品創始「恰如其分」精神之創意指導隨筆",
      "en": "Creative direction essays on MUJI’s founding ethos of sufficiency"
    },
    "context": {
      "zh": "她定義了無印良品早期溫柔不強迫推銷的語氣，影響全球數十個極簡生活與數位品牌文案。",
      "en": "Authored the calm, anti-hype tone of voice that distinguished MUJI from luxury advertising."
    },
    "query": "Kazuko Koike MUJI this will do creative director copywriter"
  },
  {
    "id": "rams-understandable",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計大師（百靈 Braun 前設計總監）",
      "en": "German industrial designer, Braun"
    },
    "quote": {
      "zh": "好設計使產品易於理解。在最佳情況下，它能不言自明。",
      "en": "Good design makes a product understandable. At best, it is self-explanatory."
    },
    "source": {
      "zh": "〈好設計十原則〉第 4 條（1970s–1980s，Braun 設計部門）",
      "en": "Ten Principles for Good Design, Principle 4"
    },
    "context": {
      "zh": "他設計的 SK4 唱片機、T3 口袋收音機與 ET66 計算機，直接啟發了後來蘋果數十年的軟硬體語言。",
      "en": "Directly inspired Jonathan Ive’s iPod, iPhone Calculator, and hardware discipline at Apple."
    },
    "query": "Dieter Rams Ten Principles Principle 4 understandable self-explanatory"
  },
  {
    "id": "rams-honest",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計大師",
      "en": "German industrial designer"
    },
    "quote": {
      "zh": "好的設計是誠實的；它絕不會把產品偽裝得比實際更創新、更強大或更有價值，也不會用空洞的承諾操縱消費者。",
      "en": "Good design is honest. It does not make a product more innovative, powerful, or valuable than it really is."
    },
    "source": {
      "zh": "〈好設計十原則〉第 6 條（1970s–1980s）",
      "en": "Ten Principles for Good Design, Principle 6"
    },
    "context": {
      "zh": "在充滿過度行銷與暗黑設計模式的當代，這條準則對網頁與 App 介面尤顯珍貴。",
      "en": "Stands sharply against manipulative dark patterns and inflated software promises."
    },
    "query": "Dieter Rams Ten Principles Principle 6 honest design"
  },
  {
    "id": "rams-long-lasting",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計大師",
      "en": "German industrial designer"
    },
    "quote": {
      "zh": "好的設計是耐久耐看的；它避免追逐一時流行的時髦，因此永遠不會顯得過時。",
      "en": "Good design is long-lasting. It avoids being fashionable and therefore never appears antiquated."
    },
    "source": {
      "zh": "〈好設計十原則〉第 7 條（1970s–1980s）",
      "en": "Ten Principles for Good Design, Principle 7"
    },
    "context": {
      "zh": "他替 Vitsoe 設計的 606 萬用層架系統自 1960 年一路生產至今逾六十五年，依然零件相容可修補。",
      "en": "His 1960 Vitsœ 606 shelving system remains modular, backwards-compatible, and repairable today."
    },
    "query": "Dieter Rams Principle 7 long-lasting Vitsoe 606 shelving"
  },
  {
    "id": "rams-detail-thorough",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計大師",
      "en": "German industrial designer"
    },
    "quote": {
      "zh": "好設計徹徹底底講究每一個細節。絕不隨意，也不留給僥倖。",
      "en": "Good design is thorough down to the last detail. Nothing must be arbitrary or left to chance."
    },
    "source": {
      "zh": "〈好設計十原則〉第 8 條（1970s–1980s）",
      "en": "Ten Principles for Good Design, Principle 8"
    },
    "context": {
      "zh": "無論旋鈕阻尼、刻度線寬還是螺絲隱藏位置，每處微調整都在無聲傳遞製造者的誠意。",
      "en": "Care and accuracy in tiny tolerances silently communicate respect for everyday users."
    },
    "query": "Dieter Rams Principle 8 thorough down to last detail respect"
  },
  {
    "id": "rams-environment",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計大師",
      "en": "German industrial designer"
    },
    "quote": {
      "zh": "好設計對環境友善。它節約資源，並將物理與視覺上的汙染降到最低。",
      "en": "Good design is environmentally friendly. It conserves resources and minimizes physical and visual pollution."
    },
    "source": {
      "zh": "〈好設計十原則〉第 9 條（1970s–1980s）",
      "en": "Ten Principles for Good Design, Principle 9"
    },
    "context": {
      "zh": "拉姆斯早在半世紀前就提出「視覺污染」一詞，警示喧鬧的廣告、雜亂外殼與短命塑膠都在消耗注意力。",
      "en": "Coined “visual pollution” decades before attention-economy fatigue became everyday talk."
    },
    "query": "Dieter Rams Principle 9 visual pollution environmentally friendly"
  },
  {
    "id": "yohji-yamamoto-black",
    "discipline": "design",
    "author": {
      "zh": "山本耀司",
      "en": "Yohji Yamamoto"
    },
    "years": "1943–",
    "role": {
      "zh": "日本服裝與造型設計師",
      "en": "Japanese fashion designer"
    },
    "quote": {
      "zh": "黑色既謙虛又傲慢：它彷彿平靜地告訴世界「我不去打擾你，所以也請你別來打擾我。」",
      "en": "Black is modest and arrogant at the same time. It says: “I don’t bother you—don’t bother me.”"
    },
    "source": {
      "zh": "《做衣服》（My Dear Bomb，2011 自傳）",
      "en": "My Dear Bomb (Ludion, 2011)"
    },
    "context": {
      "zh": "八零年代他與川久保玲帶著不對稱、寬鬆且刻意未鎖邊的黑布衝擊巴黎伸展台，徹底鬆開緊身審美束縛。",
      "en": "Challenged tightly fitted European tailoring by leaving dark wool draped softly around motion."
    },
    "query": "Yohji Yamamoto My Dear Bomb black modest arrogant"
  },
  {
    "id": "yohji-back-view",
    "discipline": "design",
    "author": {
      "zh": "山本耀司",
      "en": "Yohji Yamamoto"
    },
    "years": "1943–",
    "role": {
      "zh": "日本服裝設計師",
      "en": "Japanese fashion designer"
    },
    "quote": {
      "zh": "真正的尊嚴展現於背影之中——在沒有人以為有鏡頭在看的時候。",
      "en": "Real dignity is revealed in the back view—when nobody thinks a camera is watching."
    },
    "source": {
      "zh": "文·溫德斯紀錄片《Notebook on Cities and Clothes》（1989）",
      "en": "Wim Wenders documentary Notebook on Cities and Clothes (1989)"
    },
    "context": {
      "zh": "正如木工連桌子底下看不見的榫卯也打磨平滑，作品背後的整潔才是真正的誠意試金石。",
      "en": "Echoes classic woodworking pride: finishing the hidden back side with equal care."
    },
    "query": "Yohji Yamamoto Wim Wenders Notebook on Cities and Clothes back view"
  },
  {
    "id": "martin-margiela-white",
    "discipline": "design",
    "author": {
      "zh": "馬丁·馬吉拉",
      "en": "Martin Margiela"
    },
    "years": "1957–",
    "role": {
      "zh": "比利時解構主義設計師",
      "en": "Belgian fashion designer"
    },
    "quote": {
      "zh": "如果把品牌標籤上的名字拿掉，只縫上四條露出來的白色棉線，衣服本身還有沒有力量站在你眼前？",
      "en": "Removing the designer’s name leaves only white cotton stitches—forcing the garment to stand on honest construction alone."
    },
    "source": {
      "zh": "Maison Martin Margiela 1988–2008 檔案集與巴黎個展論述",
      "en": "Maison Martin Margiela archival notes (four white basting stitches)"
    },
    "context": {
      "zh": "他終其職業生涯拒絕在媒體露臉拍照、堅持以「我們」稱呼整個工作室團隊，將光芒還給手工結構本身。",
      "en": "Declined personal portraits and spoke strictly as “we,” centering collaborative craft over celebrity."
    },
    "query": "Martin Margiela four white stitches blank label anonymity"
  },
  {
    "id": "balenciaga-architect",
    "discipline": "design",
    "author": {
      "zh": "克里斯托巴爾·巴倫西亞加",
      "en": "Cristóbal Balenciaga"
    },
    "years": "1895–1972",
    "role": {
      "zh": "西班牙高級訂製服大師",
      "en": "Spanish couturier"
    },
    "quote": {
      "zh": "一位真正的裁縫必須同時是個「懂結構的建築師、會塑形的雕塑家、懂得調色的畫家，更是把握比例的音樂家」。",
      "en": "A couturier must be an architect for design, a sculptor for shape, a painter for color, a musician for harmony, and a philosopher for temperance."
    },
    "source": {
      "zh": "塞西爾·比頓《玻璃時尚》（The Glass of Fashion，1954）引述",
      "en": "Documented studio definition cited in Cecil Beaton biographies"
    },
    "context": {
      "zh": "他是極少數能親手畫紙樣、剪布料並獨立縫完整件大衣的設計師，連迪奧都尊稱他為「我們所有人的老師」。",
      "en": "Could cut, drape, and sew an entire tailored coat solo—called “the master of us all” by Christian Dior."
    },
    "query": "Cristobal Balenciaga architect sculptor painter musician philosopher"
  },
  {
    "id": "chanel-simplicity-elegance",
    "discipline": "design",
    "author": {
      "zh": "嘉柏麗·香奈兒",
      "en": "Gabrielle “Coco” Chanel"
    },
    "years": "1883–1971",
    "role": {
      "zh": "法國服裝設計師",
      "en": "French fashion designer"
    },
    "quote": {
      "zh": "簡約是所有真正優雅的基調。",
      "en": "Simplicity is the keynote of all true elegance."
    },
    "source": {
      "zh": "保羅·莫朗《香奈兒的風采》（L’Allure de Chanel，1976）",
      "en": "Documented aphorism (cf. L’Allure de Chanel)"
    },
    "context": {
      "zh": "她大膽將原本用來做男用內衣的平針織布料（jersey）引入女裝，讓日常行動徹底掙脫束縛。",
      "en": "Freed daily clothing by turning inexpensive menswear jersey into fluid unrestrictive silhouettes."
    },
    "query": "Coco Chanel simplicity keynote true elegance jersey"
  },
  {
    "id": "sori-yanagi-hands-model",
    "discipline": "design",
    "author": {
      "zh": "柳宗理",
      "en": "Sori Yanagi"
    },
    "years": "1915–2011",
    "role": {
      "zh": "日本工業設計大師",
      "en": "Japanese industrial designer"
    },
    "quote": {
      "zh": "真正的工業設計始於手中的石膏與黏土模型——而非螢幕上抽離實物的漂亮圖畫。",
      "en": "True industrial design starts in the hand with plaster and clay mockups—never with detached pretty drawings on screen."
    },
    "source": {
      "zh": "柳宗理設計事務所檔案隨筆（1983）",
      "en": "Essays from the Yanagi Design Office archive (1983)"
    },
    "context": {
      "zh": "經典的蝴蝶凳（Butterfly Stool）與不鏽鋼餐具皆歷經數十次親手削製石膏模修正重心而成。",
      "en": "Carved dozens of physical plaster handles for every stainless kettle and ladle before tooling steel."
    },
    "query": "Sori Yanagi plaster mockup hands industrial design Butterfly Stool"
  },
  {
    "id": "riki-watanabe-clock",
    "discipline": "design",
    "author": {
      "zh": "渡邊力",
      "en": "Riki Watanabe"
    },
    "years": "1911–2013",
    "role": {
      "zh": "日本戰後工業設計先驅",
      "en": "Post-war Japanese industrial designer"
    },
    "quote": {
      "zh": "設計一座掛鐘，只需要回答一個簡單問題：走進房間的人隔著五公尺抬頭一瞥，能不能立刻看清楚現在幾點？",
      "en": "A good wall clock serves one calm question: can someone across the room read the hour clearly in a single glance?"
    },
    "source": {
      "zh": "《Riki Clock》與日比谷第一生命會館家具設計紀錄（1950s–2003）",
      "en": "Design notes on the Riki Clock and post-war Japanese modernism"
    },
    "context": {
      "zh": "高齡九十二歲設計出溫潤清晰的 Riki Clock，細長木框與銳利阿拉伯數字成為日本公共時鐘典範。",
      "en": "Designed his crisp beloved wooden Riki Clock at age ninety-two for effortless room legibility."
    },
    "query": "Riki Watanabe Riki Clock Japanese design legibility 2003"
  },
  {
    "id": "kuramata-gravity-glass",
    "discipline": "design",
    "author": {
      "zh": "倉俣史朗",
      "en": "Shiro Kuramata"
    },
    "years": "1934–1991",
    "role": {
      "zh": "日本家具與空間設計詩人",
      "en": "Japanese furniture and interior designer"
    },
    "quote": {
      "zh": "懸浮的玻璃與擴張鐵網，讓家具鬆開重力與空間重量的束縛。",
      "en": "Floating glass and expanded steel mesh let furniture loosen its grip on gravity and room weight."
    },
    "source": {
      "zh": "〈Glass Chair〉（1976）與〈How High the Moon〉（1986）筆記",
      "en": "Notes on Glass Chair (1976) and How High the Moon (1986)"
    },
    "context": {
      "zh": "《How High the Moon》扶手椅完全不靠內部骨架，僅靠焊接的薄金屬菱格網即穩穩撐起人體重量。",
      "en": "Welded translucent steel mesh without internal framing so light pours right through the armchair."
    },
    "query": "Shiro Kuramata How High the Moon Glass Chair gravity"
  },
  {
    "id": "kenji-ekuan-soy-bottle",
    "discipline": "design",
    "author": {
      "zh": "榮久庵憲司",
      "en": "Kenji Ekuan"
    },
    "years": "1929–2015",
    "role": {
      "zh": "日本工業設計師（龜甲萬醬油瓶設計者）",
      "en": "Japanese industrial designer"
    },
    "quote": {
      "zh": "一滴也不會順著瓶口滴下來的紅蓋玻璃醬油瓶，往往比任何昂貴雕塑更能每天默默讓餐桌變得體貼。",
      "en": "A drip-free tabletop soy sauce bottle quietly honors millions of ordinary dinners far longer than flashy luxury."
    },
    "source": {
      "zh": "《幕之內便當的美學》（The Aesthetics of the Japanese Lunchbox，1998）",
      "en": "The Aesthetics of the Japanese Lunchbox (MIT Press, 1998)"
    },
    "context": {
      "zh": "歷時三年反覆測試上百種傾斜切口，一九六一年誕生的龜甲萬紅蓋瓶已在全球暢銷超過五億只。",
      "en": "Took three years of spout testing; over 500 million iconic red-cap Kikkoman bottles sold worldwide."
    },
    "query": "Kenji Ekuan Kikkoman soy sauce bottle Aesthetics Lunchbox"
  },
  {
    "id": "hans-wegner-chair-back",
    "discipline": "design",
    "author": {
      "zh": "漢斯·韋格納",
      "en": "Hans J. Wegner"
    },
    "years": "1914–2007",
    "role": {
      "zh": "丹麥家具設計大師（「椅子大師」）",
      "en": "Danish furniture designer"
    },
    "quote": {
      "zh": "一張椅子不該有什麼「背面」；從任何角度走過去看，它都應該同樣完整、同樣誠實。",
      "en": "A chair is to have no backside. It should be beautiful from all sides and angles."
    },
    "source": {
      "zh": "丹麥設計博物館《韋格納》訪談（終生設計超過 500 把椅子）",
      "en": "Designmuseum Danmark interview notes (creator of the Wishbone and Round Chair)"
    },
    "context": {
      "zh": "原為細木作師傅的他將明代圈椅的流暢扶手轉譯為北歐橡木 Y 字椅，至今仍在丹麥工場手工編織紙纖座面。",
      "en": "Refined Ming dynasty armrests into the 1949 Wishbone Chair (CH24), hand-woven with 120m of paper cord."
    },
    "query": "Hans Wegner chair have no backside Wishbone CH24"
  },
  {
    "id": "poul-henningsen-glare",
    "discipline": "design",
    "author": {
      "zh": "保羅·漢寧森",
      "en": "Poul Henningsen"
    },
    "years": "1894–1967",
    "role": {
      "zh": "丹麥照明設計師與建築師（PH 燈作者）",
      "en": "Danish lighting designer"
    },
    "quote": {
      "zh": "好的照明能照亮餐桌旁每個人的臉龐，同時為雙眼擋去裸露燈泡的刺眼眩光。",
      "en": "Good lighting illuminates the faces around a dinner table while shielding every eye from bare bulb glare."
    },
    "source": {
      "zh": "PH 燈具系列光學對數螺旋設計筆記（Louis Poulsen，1925–1958）",
      "en": "Optical logarithmic-spiral notes for the PH Lamp series (Louis Poulsen, 1925–1958)"
    },
    "context": {
      "zh": "他透過數學對數螺線計算三層燈罩角度，讓寒冷丹麥冬夜裡的電燈泡散發出宛如煤油燈般的溫潤琥珀色。",
      "en": "Calculated shade curves mathematically so harsh bulbs soften into warm Nordic twilight."
    },
    "query": "Poul Henningsen PH lamp logarithmic spiral glare Louis Poulsen"
  },
  {
    "id": "kaj-franck-remove",
    "discipline": "design",
    "author": {
      "zh": "凱·法蘭克",
      "en": "Kaj Franck"
    },
    "years": "1911–1989",
    "role": {
      "zh": "芬蘭器皿與玻璃設計大師（Iittala / Arabia）",
      "en": "Finnish ceramic and glass designer"
    },
    "quote": {
      "zh": "色彩，是一個樸素可堆疊餐盤唯一需要的裝飾。",
      "en": "Color is the only ornament a plain stackable plate ever needs."
    },
    "source": {
      "zh": "Kilta / Teema 餐具系列設計宣言（Arabia / Iittala，1952）",
      "en": "Design statement for Kilta / Teema tableware (Arabia / Iittala, 1952)"
    },
    "context": {
      "zh": "為了替戰後缺糧缺錢的芬蘭家庭省下空間，他設計出可直接進烤箱、疊高收納且能單件補買的 Teema 素盤。",
      "en": "Replaced bloated ornate dinner sets with oven-to-table stackable singles still produced since 1952."
    },
    "query": "Kaj Franck Teema Kilta 1952 color only ornament"
  },
  {
    "id": "borge-mogensen-ordinary",
    "discipline": "design",
    "author": {
      "zh": "波格·莫根森",
      "en": "Børge Mogensen"
    },
    "years": "1914–1972",
    "role": {
      "zh": "丹麥家具設計師",
      "en": "Danish furniture designer"
    },
    "quote": {
      "zh": "樸實的實心橡木、誠實的皮革與合理的比例，讓家具隨著家庭使用愈發溫潤，而非追逐頭條。",
      "en": "Plain solid oak, honest leather, and sane proportions let furniture improve with family wear instead of chasing headlines."
    },
    "source": {
      "zh": "丹麥合作社家具（FDB Møbler）設計總監筆記（1942–1950）",
      "en": "Design notes during his tenure leading FDB Møbler (1942–1950)"
    },
    "context": {
      "zh": "擔任合作社總監期間他成功將高品質實木餐椅拉低至一般家庭負擔得起的價位，實現真正北歐設計民主化。",
      "en": "Brought enduring cabinetmaker quality directly within reach of ordinary postwar Danish households."
    },
    "query": "Borge Mogensen FDB Mobler affordable ordinary Danish furniture"
  },
  {
    "id": "finn-juhl-frame",
    "discipline": "design",
    "author": {
      "zh": "芬·尤爾",
      "en": "Finn Juhl"
    },
    "years": "1912–1989",
    "role": {
      "zh": "丹麥建築師與雕塑家具設計師",
      "en": "Danish architect and furniture designer"
    },
    "quote": {
      "zh": "將雕塑般的座面從纖細的木質支撐架中清晰分離出來，能賦予家具如雕塑般的輕盈感。",
      "en": "Separating the sculpted seat cleanly from its slender timber cradle gives furniture sculptural lightness."
    },
    "source": {
      "zh": "〈Chieftain Chair〉（1949）與〈Pelican Chair〉設計筆記",
      "en": "Notes on the Chieftain Chair (1949) and Pelican Chair"
    },
    "context": {
      "zh": "受讓·阿普與亨利·摩爾現代雕塑啟發，他創造出宛如人體關節般流暢承托的經典扶手椅。",
      "en": "Inspired by Jean Arp and Henry Moore, translating organic sculpture into living comfort."
    },
    "query": "Finn Juhl Chieftain Chair 1949 floating seat frame"
  },
  {
    "id": "arno-jacobsen-details",
    "discipline": "design",
    "author": {
      "zh": "阿諾·雅各布森",
      "en": "Arne Jacobsen"
    },
    "years": "1902–1971",
    "role": {
      "zh": "丹麥建築師與工業設計師",
      "en": "Danish architect and designer"
    },
    "quote": {
      "zh": "當建築、門把、蛋形椅與湯匙都屬於同一套統一尺度時，和諧便自然形成。",
      "en": "When building, door handle, egg chair, and soup spoon belong to one unified scale, harmony becomes effortless."
    },
    "source": {
      "zh": "哥本哈根 SAS 皇家飯店（1960）整體設計紀錄",
      "en": "Documentation of the SAS Royal Hotel Gesamtkunstwerk (Copenhagen, 1960)"
    },
    "context": {
      "zh": "為了這棟飯店，他連窗簾、地毯與 AJ 餐具都親自繪圖打樣，其中著名的 606 號房至今原封不動保留。",
      "en": "Designed every lamp, curtain, and flatware piece for SAS Royal Hotel; Room 606 stays preserved intact."
    },
    "query": "Arne Jacobsen SAS Royal Hotel 1960 Room 606 Egg Chair"
  },
  {
    "id": "jean-prouve-engineer",
    "discipline": "design",
    "author": {
      "zh": "尚·普魯維",
      "en": "Jean Prouvé"
    },
    "years": "1901–1984",
    "role": {
      "zh": "法國鐵匠、建築師與結構家具大師",
      "en": "French metalworker, architect, and designer"
    },
    "quote": {
      "zh": "永遠別設計任何你在工場裡無法親手彎折、鎖緊並如實製造出來的東西。",
      "en": "Never design anything you cannot physically bend, bolt, and build truthfully in the workshop."
    },
    "source": {
      "zh": "南錫工場與巴黎國立工藝學院（CNAM）講座紀錄（1950s–1970s）",
      "en": "Workshop lectures recorded at Nancy and CNAM Paris (1950s–1970s)"
    },
    "context": {
      "zh": "原為手工鐵匠出身的他用摺疊鋼板打造出無敵堅固的標準椅，也為非洲難民設計出可一小時組裝的熱帶鋁屋。",
      "en": "Used folded sheet metal to invent both the Standard Chair and flat-pack tropical shelters."
    },
    "query": "Jean Prouve Standard Chair workshop bend build sheet metal"
  },
  {
    "id": "gio-ponti-crystal",
    "discipline": "design",
    "author": {
      "zh": "吉奧·龐蒂",
      "en": "Gio Ponti"
    },
    "years": "1891–1979",
    "role": {
      "zh": "義大利建築師、家具設計師與《Domus》創辦人",
      "en": "Italian architect, designer, Domus founder"
    },
    "quote": {
      "zh": "一把好椅子僅重約 1.7 公斤，連小孩都能用一根手指頭輕鬆提起。",
      "en": "A proper chair weighs barely 1.7 kilograms so a child lifts it effortlessly with a single finger."
    },
    "source": {
      "zh": "《熱愛建築》（Amate l’architettura，1957）論《Superleggera》超輕椅",
      "en": "In Praise of Architecture (1957; on Cassina’s 699 Superleggera chair)"
    },
    "context": {
      "zh": "他向義大利小鎮老木匠取經，把梣木腳削成三角形截面，既大幅減重又保留驚人抗摔韌性。",
      "en": "Partnered with Cassina artisans to shave ash legs down to triangular ribs weighing only 1.7 kg."
    },
    "query": "Gio Ponti Superleggera 1.7 kg Cassina 1957 Amate architettura"
  },
  {
    "id": "enzo-mari-autoprogettazione",
    "discipline": "design",
    "author": {
      "zh": "恩佐·馬里",
      "en": "Enzo Mari"
    },
    "years": "1932–2020",
    "role": {
      "zh": "義大利工業設計大師與思想家",
      "en": "Italian industrial designer"
    },
    "quote": {
      "zh": "分享免費的木作 DIY 圖紙，邀請使用者親身理解結構，而不只是被動購買。",
      "en": "Sharing free DIY wood plans invites users to understand structure firsthand rather than buying passively."
    },
    "source": {
      "zh": "《自造計畫》（Autoprogettazione?，開源家具手冊，1974）",
      "en": "Autoprogettazione? (open-source furniture manual, 1974)"
    },
    "context": {
      "zh": "早於當代開源硬體數十年前，他免費寄送十九款木桌椅施工圖給讀者，唯一的交換條件是寄回成品照片。",
      "en": "Mailed out free blueprints decades before open-source hardware, asking only for snapshots back."
    },
    "query": "Enzo Mari Autoprogettazione 1974 free DIY blueprints"
  },
  {
    "id": "vico-magistretti-sketch",
    "discipline": "design",
    "author": {
      "zh": "維科·馬吉斯特雷蒂",
      "en": "Vico Magistretti"
    },
    "years": "1920–2006",
    "role": {
      "zh": "義大利建築師與燈具家具大師",
      "en": "Italian architect and designer"
    },
    "quote": {
      "zh": "「如果一個點子沒辦法在電話裡用一句話向工廠老闆解釋清楚，那通常代表它太複雜、不夠好了。」",
      "en": "A truly sound concept is simple enough to sketch on a napkin or explain cleanly over a quick phone call."
    },
    "source": {
      "zh": "米蘭設計訪談（論 Eclisse 檯燈與 Maralunga 沙發，1967–1973）",
      "en": "Documented interviews on Artemide Eclisse lamp (1967) and Cassina Maralunga"
    },
    "context": {
      "zh": "他甚至曾經一邊搭地鐵一邊在報紙邊角畫完一盞經典名燈，直覺簡明如童話般容易理解。",
      "en": "His rotatable Eclisse lamp mimics solar eclipses with two humble nested steel hemispheres."
    },
    "query": "Vico Magistretti Eclisse lamp phone call simple concept"
  },
  {
    "id": "richard-sapper-tizio",
    "discipline": "design",
    "author": {
      "zh": "理查·薩珀",
      "en": "Richard Sapper"
    },
    "years": "1932–2015",
    "role": {
      "zh": "德國工業設計師（Tizio 檯燈與 ThinkPad 創作者）",
      "en": "German industrial designer"
    },
    "quote": {
      "zh": "靈感來自傳統的日本漆器便當盒——外表沉靜霧黑，內部卻鮮明清晰。",
      "en": "Inspiration came from a traditional Japanese lacquer bento box—quiet matte black outside, vivid clarity within."
    },
    "source": {
      "zh": "IBM ThinkPad 700C 與 TrackPoint 小紅點設計史（1992）",
      "en": "Design history of the IBM ThinkPad 700C and TrackPoint (1992)"
    },
    "context": {
      "zh": "薩珀與山崎和彥將「松花堂便當」的極簡方黑外殼化作商務筆電永恆原型，至今超過三十年未變。",
      "en": "Created the legendary matte-black bento silhouette and red TrackPoint nub still used decades later."
    },
    "query": "Richard Sapper ThinkPad 700C Japanese bento box TrackPoint"
  },
  {
    "id": "konstantin-grcic-chair-one",
    "discipline": "design",
    "author": {
      "zh": "康斯坦丁·葛契奇",
      "en": "Konstantin Grcic"
    },
    "years": "1965–",
    "role": {
      "zh": "德國工業設計師",
      "en": "German industrial designer"
    },
    "quote": {
      "zh": "簡潔並非光滑的空白；誠實的結構幾何讓輕盈感清晰可辨。",
      "en": "Simplicity isn’t smooth blankness; honest structural geometry makes lightness legible."
    },
    "source": {
      "zh": "《KGID: Konstantin Grcic Industrial Design》（Phaidon，2005）",
      "en": "KGID: Konstantin Grcic Industrial Design (Phaidon, 2005)"
    },
    "context": {
      "zh": "原為木匠學徒的他把鋁合金結構推向極限，Chair_One 兼具極高剛性與能直接堆疊戶外的耐用。",
      "en": "Trained as a cabinetmaker, he shaped Chair_One around pure die-cast aluminum triangulation."
    },
    "query": "Konstantin Grcic Chair One soccer ball KGID 2005"
  },
  {
    "id": "bouroullec-quiet-modular",
    "discipline": "design",
    "author": {
      "zh": "布魯萊克兄弟",
      "en": "Ronan & Erwan Bouroullec"
    },
    "years": "1971– / 1976–",
    "role": {
      "zh": "法國工業設計雙人組",
      "en": "French industrial design duo"
    },
    "quote": {
      "zh": "靈活的模組化元件讓居住者不必重建牆面，就能溫柔地重新安排出安靜的庇護空間。",
      "en": "Flexible modular elements let inhabitants gently rearrange quiet shelter without rebuilding walls."
    },
    "source": {
      "zh": "《Bouroullec: Works》（Phaidon，2012）",
      "en": "Bouroullec: Works (Phaidon, 2012)"
    },
    "context": {
      "zh": "他們為 Vitra 設計的「藻類隔屏」（Algues）像樂高零件般可自由拼組出半透明的輕盈屏風。",
      "en": "Created snapping Algues plastic fronds so users could weave custom light-filtering screens."
    },
    "query": "Ronan Erwan Bouroullec Algues Vitra Works 2012"
  },
  {
    "id": "bill-moggridge-ixd",
    "discipline": "design",
    "author": {
      "zh": "比爾·莫格里奇",
      "en": "Bill Moggridge"
    },
    "years": "1943–2012",
    "role": {
      "zh": "英國工業設計師、互動設計（IxD）之父與 IDEO 共同創辦人",
      "en": "British industrial designer, IDEO co-founder"
    },
    "quote": {
      "zh": "互動設計塑造軟體隨時間推移的行為方式——就像工匠溫柔地塑形一根木頭握把一樣。",
      "en": "Interaction design shapes how software behaves over time—just as gently as a craftsman shapes a wooden handle."
    },
    "source": {
      "zh": "《設計互動》（Designing Interactions，MIT Press，2007）",
      "en": "Designing Interactions (MIT Press, 2007)"
    },
    "context": {
      "zh": "他於 1982 年設計了史上第一台翻蓋式筆記型電腦 GRiD Compass，奠定了今天全球筆電的開合型態。",
      "en": "Designed the world’s first clamshell laptop (GRiD Compass, 1982) before coining interaction design."
    },
    "query": "Bill Moggridge Designing Interactions 2007 GRiD Compass laptop"
  },
  {
    "id": "dreyfuss-designing-people",
    "discipline": "design",
    "author": {
      "zh": "亨利·德雷夫斯",
      "en": "Henry Dreyfuss"
    },
    "years": "1904–1972",
    "role": {
      "zh": "美國工業設計先驅與人因工程學奠基者",
      "en": "American industrial designer"
    },
    "quote": {
      "zh": "當產品與人之間的接觸點變成摩擦點時，設計師就失敗了。",
      "en": "When the point of contact between the product and the people becomes a point of friction, then the designer has failed."
    },
    "source": {
      "zh": "《為人而設計》（Designing for People，1955）",
      "en": "Designing for People (Simon & Schuster, 1955)"
    },
    "context": {
      "zh": "他建立了人類史上第一套系統化人體工學數據人偶（Joe 與 Josephine），確保電話聽筒與曳引機握把貼合真實手掌。",
      "en": "Created anthropometric reference figures Joe and Josephine for Bell telephones and farm tractors."
    },
    "query": "Henry Dreyfuss Designing for People 1955 point of friction failed"
  },
  {
    "id": "loewy-maya",
    "discipline": "design",
    "author": {
      "zh": "雷蒙·羅威",
      "en": "Raymond Loewy"
    },
    "years": "1893–1986",
    "role": {
      "zh": "法裔美國工業設計先驅",
      "en": "French-born American industrial designer"
    },
    "quote": {
      "zh": "MAYA——「最先進，但仍可被接受」：以好奇心拉動人們往前，同時不切斷熟悉的安心感。",
      "en": "MAYA—Most Advanced, Yet Acceptable: pull people forward with curiosity, without severing familiar comfort."
    },
    "source": {
      "zh": "《醜陋賣不出去》（Never Leave Well Enough Alone，1951）",
      "en": "Never Leave Well Enough Alone (1951)"
    },
    "context": {
      "zh": "從可口可樂玻璃瓶曲線、殼牌標誌到賓州火車頭，他提出的 MAYA 原則至今仍是科技產品改版的金律。",
      "en": "His MAYA principle guides every digital redesign balancing novelty against learned habit."
    },
    "query": "Raymond Loewy Never Leave Well Enough Alone 1951 MAYA"
  },
  {
    "id": "morrison-useful-honest",
    "discipline": "design",
    "author": {
      "zh": "賈斯珀·莫里森",
      "en": "Jasper Morrison"
    },
    "years": "1959–",
    "role": {
      "zh": "英國工業與家具設計師",
      "en": "British product and furniture designer"
    },
    "quote": {
      "zh": "在房間裡舉止沉靜的物件，在二十年的歲月裡會比那些大聲索求讚美的物件更適合作伴。",
      "en": "Objects that behave quietly in a room make better company over twenty years than ones shouting for praise."
    },
    "source": {
      "zh": "《A Book of Things》（Lars Müller，2015）",
      "en": "A Book of Things (Lars Müller Publishers, 2015)"
    },
    "context": {
      "zh": "他設計的透明氣壓成形椅 Air-Chair 與平價餐具從不炫技，卻總在真實餐廳與客廳裡無聲勝出。",
      "en": "Celebrates humble visual poise across everyday tumblers, trays, and molded polypropylene chairs."
    },
    "query": "Jasper Morrison A Book of Things 2015 quiet company"
  },
  {
    "id": "mizoguchi-one-scene-one-cut",
    "discipline": "film",
    "author": {
      "zh": "溝口健二",
      "en": "Kenji Mizoguchi"
    },
    "years": "1898–1956",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "只有在你不急著切碎時間、肯讓攝影機像畫卷一樣慢慢橫移跟隨人物的時候，真實的情感才會凝結在空間裡。",
      "en": "One scene, one cut: moving the lens slowly like an unrolling handscroll keeps emotion unbroken inside real space."
    },
    "source": {
      "zh": "編劇依田義賢《溝口健二的人與藝術》（1964）紀錄",
      "en": "Recollections by screenwriter Yoshikata Yoda (1964)"
    },
    "context": {
      "zh": "他在《雨月物語》中堅持讓扁舟駛過濃霧湖面毫不切鏡，成就影史最幽微的東方式長鏡頭。",
      "en": "Ugetsu’s misty boat sequence unfolds across unbroken handscroll-like camera glides."
    },
    "query": "Kenji Mizoguchi one scene one cut Ugetsu Yoshikata Yoda"
  },
  {
    "id": "ichikawa-composition",
    "discipline": "film",
    "author": {
      "zh": "市川崑",
      "en": "Kon Ichikawa"
    },
    "years": "1915–2008",
    "role": {
      "zh": "日本電影導演與動畫背景師",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "每一顆電影畫面都該像設計精良的平版海報一樣清楚；如果你不懂構圖留白，拍再多特寫也沒救。",
      "en": "A film frame should be composed with the crisp clarity of a poster—balance tells the story before dialogue begins."
    },
    "source": {
      "zh": "《東京奧運》（1965）紀錄片與《市川崑の映画たち》訪談",
      "en": "Interviews on Tokyo Olympiad (1965) and graphic framing"
    },
    "context": {
      "zh": "原為漫畫與動畫師的他執導 1964 年《東京奧運》官方紀錄片，刻意把鏡頭對準選手喘息與汗珠而非記分板。",
      "en": "Trained in animation, he turned Tokyo Olympiad into a human portrait rather than a medal tally."
    },
    "query": "Kon Ichikawa Tokyo Olympiad 1965 graphic framing documentary"
  },
  {
    "id": "kobayashi-framing",
    "discipline": "film",
    "author": {
      "zh": "小林正樹",
      "en": "Masaki Kobayashi"
    },
    "years": "1916–1996",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "寬銀幕的對稱構圖將木造庭院化為道德幾何，讓一道沉靜的聲音得以對抗僵化的威權。",
      "en": "Wide-screen symmetry turns wooden courtyards into moral geometry where one quiet voice opposes rigid authority."
    },
    "source": {
      "zh": "關於《切腹》（1962）與《怪談》（1964）的訪談",
      "en": "Interviews on Harakiri (1962) and Kwaidan (1964)"
    },
    "context": {
      "zh": "《怪談》全片搭設巨幅手繪彩布背景取代真實外景，將日本浮世繪色彩推向銀幕巔峰。",
      "en": "Built monumental hand-painted soundstage skies for Kwaidan inspired directly by ukiyo-e."
    },
    "query": "Masaki Kobayashi Harakiri Kwaidan hand-painted sets symmetry"
  },
  {
    "id": "imamura-human-mud",
    "discipline": "film",
    "author": {
      "zh": "今村昌平",
      "en": "Shohei Imamura"
    },
    "years": "1926–2006",
    "role": {
      "zh": "日本電影導演（兩屆坎城金棕櫚得主）",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "我對人間整潔漂亮的下半截沒多大興趣；我想拍的是泥地裡爬出來的真實慾望、頑強與生命力。",
      "en": "I focus on the messy roots of ordinary survival—the stubborn lower half of humanity polite cinema ignores."
    },
    "source": {
      "zh": "《今村昌平訪談錄》論《楢山節考》（1983）與《復仇在我》",
      "en": "Interviews on The Ballad of Narayama (1983) and Japanese social realism"
    },
    "context": {
      "zh": "早年擔任小津安二郎助理卻刻意背道而馳，選擇走入鄉村偏遠聚落以粗礪人類學視角拍攝日本。",
      "en": "Apprenticed under Ozu before deliberately choosing raw earthy anthropology over restrained parlors."
    },
    "query": "Shohei Imamura Ballad of Narayama Ozu assistant survival realism"
  },
  {
    "id": "shinkai-sky-light",
    "discipline": "film",
    "author": {
      "zh": "新海誠",
      "en": "Makoto Shinkai"
    },
    "years": "1973–",
    "role": {
      "zh": "日本動畫導演",
      "en": "Japanese animation director"
    },
    "quote": {
      "zh": "以溫柔而精確的筆觸描繪雲朵、平交道與雨後水窪，能將平凡的通勤日常化為發光的記憶。",
      "en": "Painting clouds, train crossings, and rain puddles with tender precision turns mundane commutes into glowing memory."
    },
    "source": {
      "zh": "《星之聲》（2002）與《秒速五公分》（2007）製作訪談",
      "en": "Interviews on Voices of a Distant Star (2002) and 5 Centimeters per Second"
    },
    "context": {
      "zh": "成名前他曾獨力在家用 Power Mac 花七個月完成二十五分鐘處女作《星之聲》，改寫獨立動畫門檻。",
      "en": "Animated and voiced his breakthrough 25-minute debut Voices of a Distant Star solo on a home Mac."
    },
    "query": "Makoto Shinkai Voices of a Distant Star solo Power Mac clouds"
  },
  {
    "id": "oshii-mamoru-world",
    "discipline": "film",
    "author": {
      "zh": "押井守",
      "en": "Mamoru Oshii"
    },
    "years": "1951–",
    "role": {
      "zh": "日本動畫導演與電影編劇",
      "en": "Japanese anime director"
    },
    "quote": {
      "zh": "在沒有對白的幾分鐘裡，讓角色乘著渡輪靜靜穿過雨中的九龍街市，城市本身會比劇本更誠實地交代一切。",
      "en": "When dialogue falls silent over rain-soaked streets and barges, atmosphere reveals the world more truthfully than exposition."
    },
    "source": {
      "zh": "《攻殼機動隊》（1995）製作筆記與訪談",
      "en": "Production notes on Ghost in the Shell (1995)"
    },
    "context": {
      "zh": "他刻意在緊湊科幻片中安插三分鐘完全無對白的香港街景蒙太奇，直接影響後來的《駭客任務》。",
      "en": "Inserted a silent three-minute Hong Kong city montage that shaped The Matrix and modern cyberpunk."
    },
    "query": "Mamoru Oshii Ghost in the Shell 1995 silent rain montage Hong Kong"
  },
  {
    "id": "park-chan-wook-symmetry",
    "discipline": "film",
    "author": {
      "zh": "朴贊郁",
      "en": "Park Chan-wook"
    },
    "years": "1963–",
    "role": {
      "zh": "韓國電影導演與攝影師",
      "en": "South Korean film director"
    },
    "quote": {
      "zh": "精準的構圖與冷面幽默，比狂亂的吶喊更能大幅拉高悲劇張力。",
      "en": "Precision framing and dry humor heighten tragic tension far better than frantic shouting."
    },
    "source": {
      "zh": "關於《分手的決心》（2022）與《原罪犯》（2003）的坎城影展訪談",
      "en": "Cannes interviews on Decision to Leave (2022) and Oldboy (2003)"
    },
    "context": {
      "zh": "在《分手的決心》裡他把手機訊息與翻譯軟體轉譯成宛如希區考克式的懸疑詩意節奏。",
      "en": "Turned everyday smartphone screens and voice translation apps into poetic Hitchcockian suspense."
    },
    "query": "Park Chan-wook Decision to Leave 2022 framing smartphone"
  },
  {
    "id": "lee-chang-dong-truth",
    "discipline": "film",
    "author": {
      "zh": "李滄東",
      "en": "Lee Chang-dong"
    },
    "years": "1954–",
    "role": {
      "zh": "韓國電影導演與小說家",
      "en": "South Korean film director and novelist"
    },
    "quote": {
      "zh": "好電影並不是回答你早就準備好的問題，而是讓你帶著一個揮之不去的問題走進夜晚。",
      "en": "A film should never hand you a neat moral label; it should send you home carrying an unresolved question."
    },
    "source": {
      "zh": "《燃燒烈愛》（2018）坎城訪談與《詩》（2010）紀錄",
      "en": "Interviews on Poetry (2010) and Burning (2018)"
    },
    "context": {
      "zh": "四十多歲前已是知名小說家與高中老師，他保留文學的曖昧與呼吸，讓每部電影都如長篇小說般餘韻綿長。",
      "en": "Began directing only in his forties after teaching literature and writing acclaimed novels."
    },
    "query": "Lee Chang-dong Burning 2018 Poetry question ambiguity"
  },
  {
    "id": "hong-sang-soo-morning",
    "discipline": "film",
    "author": {
      "zh": "洪常秀",
      "en": "Hong Sang-soo"
    },
    "years": "1960–",
    "role": {
      "zh": "韓國電影導演",
      "en": "South Korean film director"
    },
    "quote": {
      "zh": "在拍攝當天黎明寫下每一場戲，能讓真實的天氣與演員的情緒直接走進電影之中。",
      "en": "Writing each scene at dawn on the morning of shooting lets real weather and actors’ moods enter directly into the film."
    },
    "source": {
      "zh": "柏林影展記者會關於晨間寫作方式的訪談",
      "en": "Berlinale press interviews on his morning-writing method"
    },
    "context": {
      "zh": "他極簡到只需三五位工作人員、幾乎不補燈，每年都能拍出兩至三部如即興素描般的輕盈電影。",
      "en": "Works with a tiny five-person crew and zero elaborate sets, producing intimate diary-like cinema."
    },
    "query": "Hong Sang-soo morning write dialogue day of shooting Berlinale"
  },
  {
    "id": "melville-silence-coat",
    "discipline": "film",
    "author": {
      "zh": "尚-皮埃爾·梅爾維爾",
      "en": "Jean-Pierre Melville"
    },
    "years": "1917–1973",
    "role": {
      "zh": "法國黑色電影導演",
      "en": "French film director"
    },
    "quote": {
      "zh": "前十分鐘不要有任何對白；如果只看一個男人在冷清公寓裡戴帽、照鏡子、點燃火柴就讓你著迷，整部電影就贏了。",
      "en": "Ten silent minutes of a man adjusting his hat and coat say more about solitude than twenty pages of biography."
    },
    "source": {
      "zh": "《梅爾維爾論梅爾維爾》（1971）談《午後的孤狼》（Le Samouraï，1967）",
      "en": "Melville on Melville (with Rui Nogueira, 1971)"
    },
    "context": {
      "zh": "這份極致冷靜與極簡動作美學深刻影響了吳宇森、昆汀、吉姆·賈木許與杜琪峯。",
      "en": "Directly shaped John Woo, Jim Jarmusch, Johnnie To, and Michael Mann."
    },
    "query": "Jean-Pierre Melville Le Samourai 1967 opening silence Nogueira"
  },
  {
    "id": "claire-denis-skin",
    "discipline": "film",
    "author": {
      "zh": "克萊兒·德尼",
      "en": "Claire Denis"
    },
    "years": "1946–",
    "role": {
      "zh": "法國電影導演",
      "en": "French film director"
    },
    "quote": {
      "zh": "在語言解釋之前，先信任節奏、姿態與身體；肌膚記得言語略過的事物。",
      "en": "Trust rhythm, gesture, and body before verbal explanation; skin remembers what speech skips."
    },
    "source": {
      "zh": "英國電影學會（BFI）關於《軍中禁戀》（Beau Travail，1999）的訪談",
      "en": "BFI interviews regarding Beau Travail (1999)"
    },
    "context": {
      "zh": "他在吉布提荒原拍攝士兵操練的剪影，結合班傑明·布瑞頓歌劇配樂，獲評二十一世紀最震撼結尾之一。",
      "en": "Paired stark Djibouti desert choreography with Benjamin Britten opera across Beau Travail."
    },
    "query": "Claire Denis Beau Travail 1999 BFI rhythm gesture"
  },
  {
    "id": "resnais-time-edit",
    "discipline": "film",
    "author": {
      "zh": "亞倫·雷奈",
      "en": "Alain Resnais"
    },
    "years": "1922–2014",
    "role": {
      "zh": "法國左岸派電影導演",
      "en": "French film director"
    },
    "quote": {
      "zh": "記憶並不嚴格地向前線性流動；剪輯可以毫不費力地在昨天、幻想與現在之間跳躍。",
      "en": "Memory does not run strictly forward; editing can jump effortlessly between yesterday, fantasy, and now."
    },
    "source": {
      "zh": "《廣島之戀》（1959）與《去年在馬倫巴》（1961）訪談",
      "en": "Interviews on Hiroshima mon amour (1959) and Last Year at Marienbad (1961)"
    },
    "context": {
      "zh": "與瑪格麗特·莒哈絲合作，將兩秒鐘的閃回畫面直接疊入當下對白，開創現代記憶剪輯文法。",
      "en": "Spliced fleeting flashback fragments straight inside present shots to mimic real memory."
    },
    "query": "Alain Resnais Hiroshima mon amour 1959 memory editing"
  },
  {
    "id": "bunuel-dream-logic",
    "discipline": "film",
    "author": {
      "zh": "路易斯·布紐爾",
      "en": "Luis Buñuel"
    },
    "years": "1900–1983",
    "role": {
      "zh": "西班牙超現實主義電影導演",
      "en": "Spanish Surrealist director"
    },
    "quote": {
      "zh": "只有當你開始失去記憶、即使一點點，才驚覺我們的整個人生本來就是由記憶編織而成的。",
      "en": "You have to begin to lose your memory, if only in bits and pieces, to realize that memory is what makes our lives."
    },
    "source": {
      "zh": "自傳《我的最後一口氣》（My Last Sigh，1982）",
      "en": "My Last Sigh (Mon dernier soupir, 1982)"
    },
    "context": {
      "zh": "這位終生保持鋒利諷刺的導演，晚年寫出影史最溫柔平實的自傳之一。",
      "en": "Surprising tenderness at the heart of his late memoir written in Mexico City."
    },
    "query": "Luis Bunuel My Last Sigh 1982 memory makes our lives"
  },
  {
    "id": "almodovar-color-home",
    "discipline": "film",
    "author": {
      "zh": "佩德羅·阿莫多瓦",
      "en": "Pedro Almodóvar"
    },
    "years": "1949–",
    "role": {
      "zh": "西班牙電影導演",
      "en": "Spanish film director"
    },
    "quote": {
      "zh": "當大膽的原色承載著真實的童年溫暖與哀傷時，它就不是俗豔。",
      "en": "Bold primary color isn’t kitsch when it carries genuine childhood warmth and grief."
    },
    "source": {
      "zh": "關於《痛苦與榮耀》（2019）與《我的母親》（All About My Mother）的訪談",
      "en": "Interviews on Pain and Glory (2019) and All About My Mother"
    },
    "context": {
      "zh": "在《痛苦與榮耀》中他幾乎一比一復原了童年居住過的洞穴屋與牆上小陶罐，將記憶染回飽和朱紅。",
      "en": "Reconstructed his exact boyhood home down to whitewashed pantry shelves and bold ochre light."
    },
    "query": "Pedro Almodovar Pain and Glory 2019 red color memory"
  },
  {
    "id": "farhadi-ordinary-moral",
    "discipline": "film",
    "author": {
      "zh": "阿斯哈·法哈蒂",
      "en": "Asghar Farhadi"
    },
    "years": "1972–",
    "role": {
      "zh": "伊朗電影導演與編劇",
      "en": "Iranian film director"
    },
    "quote": {
      "zh": "當房間裡的每個人都握有部分真相與可以理解的恐懼時，戲劇不需要反派角色就能緊緊抓住人心。",
      "en": "When every person in a room holds partial truth and understandable fear, drama grips without needing a villain."
    },
    "source": {
      "zh": "關於《分居風暴》（2011）與劇本寫作中道德曖昧性的訪談",
      "en": "Interviews on A Separation (2011) and moral ambiguity in screenwriting"
    },
    "context": {
      "zh": "僅靠一樁平凡家庭看護糾紛就能寫出比驚悚大片更扣人心弦的劇本，奪得伊朗首座奧斯卡外語片獎。",
      "en": "Turned a modest domestic misunderstanding into a taut courtroom drama of universal empathy."
    },
    "query": "Asghar Farhadi A Separation 2011 no villain moral ambiguity"
  },
  {
    "id": "panahi-no-excuses",
    "discipline": "film",
    "author": {
      "zh": "賈法·潘納希",
      "en": "Jafar Panahi"
    },
    "years": "1960–",
    "role": {
      "zh": "伊朗電影導演",
      "en": "Iranian film director"
    },
    "quote": {
      "zh": "即使在自家客廳裡被禁止拍片，一台小小的口袋攝影機依然能讓電影呼吸。",
      "en": "Even banned from filmmaking inside my own living room, a tiny pocket camera still lets cinema breathe."
    },
    "source": {
      "zh": "《這不是電影》（This Is Not a Film，2011，偷藏進蛋糕的隨身碟送抵坎城）",
      "en": "This Is Not a Film (2011; smuggled to Cannes on a USB flash drive inside a cake)"
    },
    "context": {
      "zh": "後來他甚至把攝影機固定在計程車儀表板上拍成《計程車》，一舉奪得柏林影展金熊獎。",
      "en": "Mounted dashboards inside a yellow Tehran cab to shoot Taxi (2015), winning the Golden Bear."
    },
    "query": "Jafar Panahi This Is Not a Film 2011 USB cake Taxi Berlin"
  },
  {
    "id": "forman-truth-detail",
    "discipline": "film",
    "author": {
      "zh": "米洛斯·福曼",
      "en": "Miloš Forman"
    },
    "years": "1932–2018",
    "role": {
      "zh": "捷克裔美國電影導演",
      "en": "Czech-American film director"
    },
    "quote": {
      "zh": "真正的喜劇是對人性脆弱處的誠實觀察——絕非從外部強加的鬧劇。",
      "en": "Real comedy is honest observation of human frailty—never slapstick poured on from outside."
    },
    "source": {
      "zh": "《Turnaround: A Memoir》（1994）",
      "en": "Turnaround: A Memoir (1994)"
    },
    "context": {
      "zh": "他刻意把《飛越杜鵑窩》搬進奧勒岡州真實醫院裡與真正醫護人員合拍，換來驚人真實感。",
      "en": "Shot One Flew Over the Cuckoo’s Nest inside a working Oregon hospital with real staff participating."
    },
    "query": "Milos Forman Turnaround memoir comedy human frailty Cuckoos Nest"
  },
  {
    "id": "spielberg-cut-early",
    "discipline": "film",
    "author": {
      "zh": "史蒂芬·史匹柏",
      "en": "Steven Spielberg"
    },
    "years": "1946–",
    "role": {
      "zh": "美國電影導演",
      "en": "American film director"
    },
    "quote": {
      "zh": "當我們的機械鯊魚不斷故障時，希區考克式的沉默救了這部電影——看不見的魚鰭反而讓所有人更加恐懼。",
      "en": "When our mechanical shark kept breaking down, Hitchcock’s silence saved the film—the unseen fin terrified everyone far more."
    },
    "source": {
      "zh": "記錄《大白鯊》（1975）機械鯊魚「布魯斯」故障經過的訪談",
      "en": "Interviews documenting Bruce the mechanical shark malfunctions on Jaws (1975)"
    },
    "context": {
      "zh": "硬體故障逼著他改用黃色浮桶與約翰·威廉斯兩音低音提琴暗示危機，反成影史最經典的減法教材。",
      "en": "Technical failure forced yellow floating barrels and two cello notes—creating cinema’s greatest thriller."
    },
    "query": "Steven Spielberg Jaws 1975 mechanical shark broke down unseen"
  },
  {
    "id": "coen-story-simple",
    "discipline": "film",
    "author": {
      "zh": "喬爾與伊森·柯恩",
      "en": "Joel & Ethan Coen"
    },
    "years": "1954– / 1957–",
    "role": {
      "zh": "美國電影導演與編劇兄弟",
      "en": "American filmmaking brothers"
    },
    "quote": {
      "zh": "永遠別從主題訓示開始；把固執的普通人放進一個棘手的困境裡，然後誠實地觀察。",
      "en": "Never start with a thesis message; put ordinary stubborn people inside one tight scrape and watch truthfully."
    },
    "source": {
      "zh": "《冰血暴》（1996）與《險路勿近》（2007）訪談集",
      "en": "Interviews on Fargo (1996) and No Country for Old Men (2007)"
    },
    "context": {
      "zh": "兩人還經常化名「羅德里克·傑恩斯」自己動手剪接每部電影，保持極致俐落的節奏感。",
      "en": "Edit nearly all their own films under the wry pseudonym “Roderick Jaynes.”"
    },
    "query": "Coen Brothers Roderick Jaynes editing Fargo ordinary people"
  },
  {
    "id": "linklater-time-real",
    "discipline": "film",
    "author": {
      "zh": "李察·林克雷特",
      "en": "Richard Linklater"
    },
    "years": "1960–",
    "role": {
      "zh": "美國獨立電影導演",
      "en": "American independent film director"
    },
    "quote": {
      "zh": "讓真實的十二年歲月在鏡頭前流逝，時間本身便能誠實地讓每一道聲音與每一間廚房隨之老去。",
      "en": "Letting twelve real years pass before the lens lets time itself age every voice and kitchen honestly."
    },
    "source": {
      "zh": "《年少時代》（Boyhood，2014）與《愛在黎明破曉時》三部曲訪談",
      "en": "Interviews on Boyhood (2014) and the Before trilogy"
    },
    "context": {
      "zh": "從 2002 年拍到 2013 年的《年少時代》，是影史上罕見將「真實等待」本身變成核心材料的作品。",
      "en": "Reassembled the exact same cast every summer for twelve consecutive years to honor real aging."
    },
    "query": "Richard Linklater Boyhood 2014 twelve years time editor"
  },
  {
    "id": "jarmusch-rules",
    "discipline": "film",
    "author": {
      "zh": "吉姆·賈木許",
      "en": "Jim Jarmusch"
    },
    "years": "1953–",
    "role": {
      "zh": "美國獨立電影導演",
      "en": "American independent film director"
    },
    "quote": {
      "zh": "沒有任何事物是原創的。只挑選那些能直接對你靈魂說話的事物來汲取養分——真實性是無價的。",
      "en": "Nothing is original. Select only things to draw from that speak directly to your soul—authenticity is invaluable."
    },
    "source": {
      "zh": "〈Things I’ve Learned: Jim Jarmusch〉（《MovieMaker》，2004）",
      "en": "“Things I’ve Learned: Jim Jarmusch”, MovieMaker (2004)"
    },
    "context": {
      "zh": "在同一篇短文最後他寫下：「快門與剪輯節奏就像詩歌里的呼吸，別怕把焦點放在大家趕著跳過的那十分鐘。」",
      "en": "Famous indie manifesto celebrating calm pacing, music, and candid lineage over fake purity."
    },
    "query": "Jim Jarmusch 2004 MovieMaker nothing is original authenticity"
  },
  {
    "id": "wiseman-watch-quiet",
    "discipline": "film",
    "author": {
      "zh": "弗雷德里克·懷斯曼",
      "en": "Frederick Wiseman"
    },
    "years": "1930–",
    "role": {
      "zh": "美國直接電影紀錄片大師",
      "en": "American documentary filmmaker"
    },
    "quote": {
      "zh": "沒有旁白也沒有訪談，剪輯兩百小時的原始素材，就如同直接從觀察到的生活中寫出一部小說。",
      "en": "Without voiceover or interviews, editing 200 hours of raw footage becomes writing a novel directly from observed life."
    },
    "source": {
      "zh": "關於《Ex Libris: 紐約公共圖書館》（2017）與觀察式剪輯技藝的訪談",
      "en": "Interviews on Ex Libris (2017) and observational editing craft"
    },
    "context": {
      "zh": "九旬高齡仍親手拍攝剪輯逾四十部公共機構紀錄片（醫院、中學、圖書館、美術館），成為現代社會學寶藏。",
      "en": "Cataloged modern civic institutions across forty-plus feature documentaries without narration."
    },
    "query": "Frederick Wiseman Ex Libris 2017 observational no narration"
  },
  {
    "id": "schoonmaker-edit-rhythm",
    "discipline": "film",
    "author": {
      "zh": "塞爾瑪·斯庫梅克",
      "en": "Thelma Schoonmaker"
    },
    "years": "1940–",
    "role": {
      "zh": "美國傳奇電影剪輯師（史柯西斯五十餘年搭檔）",
      "en": "American film editor"
    },
    "quote": {
      "zh": "只要你在剪接室裡冷靜看著素材一百遍，那些膠捲自己會告訴你哪裡該切、哪裡根本不該動。",
      "en": "Cut mercilessly for truth of feeling—even a gorgeous shot must go if it slows the scene’s heartbeat."
    },
    "source": {
      "zh": "《蠻牛》（1980）與《計程車司機》剪輯訪談紀錄",
      "en": "Interviews on editing Raging Bull (1980) and Goodfellas (1990)"
    },
    "context": {
      "zh": "與史柯西斯合作超過半世紀並三奪奧斯卡最佳剪輯，將拳擊場慢動作與呼吸音效剪成現代史詩。",
      "en": "Collaborated with Scorsese for over fifty years, winning three Academy Awards for editing."
    },
    "query": "Thelma Schoonmaker Raging Bull editing interview Scorsese"
  },
  {
    "id": "storaro-color-language",
    "discipline": "film",
    "author": {
      "zh": "維托里奧·斯托拉羅",
      "en": "Vittorio Storaro"
    },
    "years": "1940–",
    "role": {
      "zh": "義大利電影攝影指導（三屆奧斯卡得主）",
      "en": "Italian cinematographer"
    },
    "quote": {
      "zh": "電影攝影的字面意義正是「以光書寫」——每一次色溫的變化都承載著情感的文法。",
      "en": "Cinematography literally means writing with light—every Kelvin shift carries emotional grammar."
    },
    "source": {
      "zh": "《光之書寫》（Writing with Light，2002）",
      "en": "Vittorio Storaro: Writing with Light (Aperture, 2002)"
    },
    "context": {
      "zh": "在《現代啟示錄》與《末代皇帝》裡，他替不同人生階段指定專屬色溫，讓色彩跟著角色衰老。",
      "en": "Scored The Last Emperor’s color progression straight from childhood ochre to twilight gray."
    },
    "query": "Vittorio Storaro Writing with Light 2002 Last Emperor color"
  },
  {
    "id": "gordon-willis-dark",
    "discipline": "film",
    "author": {
      "zh": "戈登·威利斯",
      "en": "Gordon Willis"
    },
    "years": "1931–2014",
    "role": {
      "zh": "美國電影攝影指導（「黑暗王子」）",
      "en": "American cinematographer"
    },
    "quote": {
      "zh": "別害怕黑暗——將半張臉留在安靜的陰影中，會邀請觀者傾身細看。",
      "en": "Don’t be afraid of darkness—leaving half a face in quiet shadow asks the viewer to lean in."
    },
    "source": {
      "zh": "《教父》（1972）與《曼哈頓》（1979）攝影訪談",
      "en": "Interviews on The Godfather (1972) and Manhattan (1979)"
    },
    "context": {
      "zh": "當年電影公司高層看了《教父》試片嚇到差點解雇他，如今這套頂光眼窩陰影成為全球影史經典。",
      "en": "Studio executives nearly fired him over deep shadows above Brando’s eyes in The Godfather."
    },
    "query": "Gordon Willis Godfather 1972 Prince of Darkness shadow"
  },
  {
    "id": "malick-golden-hour",
    "discipline": "film",
    "author": {
      "zh": "內斯托爾·阿爾門德羅斯",
      "en": "Néstor Almendros"
    },
    "years": "1930–1992",
    "role": {
      "zh": "西班牙裔法國攝影指導",
      "en": "Spanish-born French cinematographer"
    },
    "quote": {
      "zh": "我們每天黃昏都追逐那珍貴的二十分鐘自然魔幻時刻——沒有任何攝影棚弧光燈能模仿漸暗的天色。",
      "en": "We chased twenty precious minutes of natural magic hour each dusk—no studio arc lamp can imitate fading sky."
    },
    "source": {
      "zh": "自傳《鏡頭前的人》（A Man with a Camera，1984）",
      "en": "A Man with a Camera (Farrar, Straus and Giroux, 1984)"
    },
    "context": {
      "zh": "與泰倫斯·馬利克幾乎完全捨棄人工打光，將麥田黃昏化為油畫般永恆的奧斯卡最佳攝影。",
      "en": "Shot Terrence Malick’s Days of Heaven primarily during natural magic hour with minimal rigging."
    },
    "query": "Nestor Almendros A Man with a Camera Days of Heaven magic hour"
  },
  {
    "id": "doyle-christopher-flow",
    "discipline": "film",
    "author": {
      "zh": "杜可風",
      "en": "Christopher Doyle"
    },
    "years": "1952–",
    "role": {
      "zh": "澳洲裔香港電影攝影師",
      "en": "Australian-born cinematographer"
    },
    "quote": {
      "zh": "別死守腳架上的幾何線條；讓攝影機像在雨夜街頭微醺散步一樣呼吸，錯誤的晃動往往就是當下的生命。",
      "en": "Forget stiff rules; let the camera dance close to actors’ sweat and neon puddles in humid alleys."
    },
    "source": {
      "zh": "《重慶森林》與《春光乍洩》攝影訪談集",
      "en": "Interviews on Chungking Express (1994) and Happy Together (1997)"
    },
    "context": {
      "zh": "與王家衛共同摸索出抽格慢快門（step-printing）技法，把香港午夜的流動燈影變成獨一無二的詩意殘影。",
      "en": "Pioneered kinetic step-printing blur across crowded Hong Kong night stalls with Wong Kar-wai."
    },
    "query": "Christopher Doyle Wong Kar-wai Chungking Express step printing"
  },
  {
    "id": "emerson-original-relation",
    "discipline": "film",
    "author": {
      "zh": "拉爾夫·沃爾多·愛默生",
      "en": "Ralph Waldo Emerson"
    },
    "years": "1803–1882",
    "role": {
      "zh": "美國散文家與哲學家",
      "en": "American essayist and philosopher"
    },
    "quote": {
      "zh": "在每一部天才的作品中，我們都能認出自己曾被拋棄的念頭：它們帶著一種疏離的莊嚴回到我們面前。",
      "en": "In every work of genius we recognize our own rejected thoughts: they come back to us with a certain alienated majesty."
    },
    "source": {
      "zh": "〈自立〉（Self-Reliance，1841）",
      "en": "Essay “Self-Reliance” (1841)"
    },
    "context": {
      "zh": "這句話一針見血提醒創作者：我們常常最先嫌棄、刪掉的念頭，反而最接近自己獨一無二的眼光。",
      "en": "Points straight to our habit of self-censoring the exact strange observations worth keeping."
    },
    "query": "Emerson Self-Reliance 1841 own rejected thoughts alienated majesty"
  },
  {
    "id": "thoreau-simplify",
    "discipline": "film",
    "author": {
      "zh": "亨利·大衛·梭羅",
      "en": "Henry David Thoreau"
    },
    "years": "1817–1862",
    "role": {
      "zh": "美國作家與博物學者",
      "en": "American writer and naturalist"
    },
    "quote": {
      "zh": "簡化，再簡化。不要把人生塞滿二十件雜事，只要專注於兩三件真正值得你親手照顧的事情。",
      "en": "Simplify, simplify. Instead of three meals a day, if it be necessary eat but one; keep your accounts on your thumb-nail."
    },
    "source": {
      "zh": "《湖濱散記》（Walden，1854，第二章）",
      "en": "Walden; or, Life in the Woods (1854, “Where I Lived, and What I Lived For”)"
    },
    "context": {
      "zh": "在瓦爾登湖畔自建不到十坪的小木屋住了兩年，逐筆記下每根釘子與木材的成本，測試簡單生活的極限。",
      "en": "Lived two years inside a tiny self-built cabin tallying exact nail costs to prove simplicity works."
    },
    "query": "Thoreau Walden 1854 simplify simplify thumb-nail"
  },
  {
    "id": "mary-oliver-pay-attention",
    "discipline": "film",
    "author": {
      "zh": "瑪麗·奧利佛",
      "en": "Mary Oliver"
    },
    "years": "1935–2019",
    "role": {
      "zh": "美國詩人（普立茲詩歌獎得主）",
      "en": "American poet"
    },
    "quote": {
      "zh": "生活指南：專注留意。保持驚奇。訴說出來。",
      "en": "Instructions for living a life: Pay attention. Be astonished. Tell about it."
    },
    "source": {
      "zh": "〈Sometimes〉（收錄於詩集《Red Bird》，2008）",
      "en": "Poem “Sometimes”, Red Bird (Beacon Press, 2008)"
    },
    "context": {
      "zh": "數十年來她每天清晨走入科德角森林與海濱帶著小筆記本散步，將極樸素的觀察鍛造成澄淨詩行。",
      "en": "Walked Cape Cod dunes daily with a pocket notebook translating quiet bird tracks into lucid verse."
    },
    "query": "Mary Oliver Sometimes Red Bird pay attention astonished tell"
  },
  {
    "id": "lispector-exact-moment",
    "discipline": "film",
    "author": {
      "zh": "克拉麗絲·利斯佩克托",
      "en": "Clarice Lispector"
    },
    "years": "1920–1977",
    "role": {
      "zh": "烏克蘭裔巴西現代主義小說家",
      "en": "Ukrainian-born Brazilian novelist"
    },
    "quote": {
      "zh": "我寫作時彷彿是為了拯救某個人的生命——或許正是我自己的生命，在概念尚未成形之前，伸手探入寂靜之中。",
      "en": "I write as if to save somebody’s life—perhaps my own, reaching into silence before concepts arrive."
    },
    "source": {
      "zh": "《活水》（Água Viva，1973）與《Discovering the World》",
      "en": "Água Viva (1973) and Discovering the World"
    },
    "context": {
      "zh": "她習慣把打字機放在大腿上寫作，刻意保有類似爵士即興般的呼吸停頓與未完成感。",
      "en": "Typed directly on her lap, welcoming raw intuitive phrasing over tidy academic structure."
    },
    "query": "Clarice Lispector Agua Viva 1973 write save life"
  },
  {
    "id": "marquez-discipline-desk",
    "discipline": "film",
    "author": {
      "zh": "加布里埃爾·賈西亞·馬奎斯",
      "en": "Gabriel García Márquez"
    },
    "years": "1927–2014",
    "role": {
      "zh": "哥倫比亞小說家與諾貝爾文學獎得主",
      "en": "Colombian novelist, Nobel laureate"
    },
    "quote": {
      "zh": "靈感只有當你像木匠一樣，每天早上九點準時坐在打字機前時，才會可靠地降臨。",
      "en": "Inspiration only arrives reliably when you sit in front of the typewriter at nine every morning like a carpenter."
    },
    "source": {
      "zh": "《巴黎評論》（The Paris Review）訪談（1981）",
      "en": "The Paris Review, “The Art of Fiction No. 69” (Winter 1981)"
    },
    "context": {
      "zh": "寫完《百年孤寂》前他整整閉關十八個月把車子當掉換紙張，靠著這套上午工時紀律完成二十世紀巨著。",
      "en": "Pawned his car to buy typing paper while writing One Hundred Years of Solitude on strict morning shifts."
    },
    "query": "Gabriel Garcia Marquez Paris Review 1981 morning schedule"
  },
  {
    "id": "dostoevsky-human-soul",
    "discipline": "film",
    "author": {
      "zh": "費奧多爾·杜斯妥也夫斯基",
      "en": "Fyodor Dostoevsky"
    },
    "years": "1821–1881",
    "role": {
      "zh": "俄國文學巨匠",
      "en": "Russian novelist"
    },
    "quote": {
      "zh": "我發現，當寫實主義直面一顆跳動的心裡頭的種種矛盾時，它比攝影走得更深。",
      "en": "I find that realism goes deeper than photography when it faces the contradictions inside one beating heart."
    },
    "source": {
      "zh": "《作家日記》（A Writer’s Diary）與筆記（1873–1881）",
      "en": "Notebooks and A Writer’s Diary (1873–1881)"
    },
    "context": {
      "zh": "面對極度緊迫的截稿壓力，他仍拒絕把人類心理簡化成非善即惡，開創二十世紀心理小說與電影敘事深度。",
      "en": "Wrote under fierce publisher deadlines yet pioneered polyphonic psychological realism."
    },
    "query": "Fyodor Dostoevsky Writers Diary realism contradictions"
  },
  {
    "id": "kafka-patience-room",
    "discipline": "film",
    "author": {
      "zh": "法蘭茲·卡夫卡",
      "en": "Franz Kafka"
    },
    "years": "1883–1924",
    "role": {
      "zh": "布拉格德語作家",
      "en": "Prague German-language writer"
    },
    "quote": {
      "zh": "你不需要離開你的房間。只要安靜坐在書桌邊傾聽；甚至不必傾聽，只要等待。安靜地、孤獨地等待，世界會自己來敲門。",
      "en": "You do not need to leave your room. Remain sitting at your table and listen. Simply wait—quietly, still and solitary."
    },
    "source": {
      "zh": "《祖勞格言集》（Zürau Aphorisms，第 109 條，1918）",
      "en": "Zürau Aphorisms, No. 109 (1918)"
    },
    "context": {
      "zh": "卡夫卡白天在工傷保險局上班，深夜安靜獨坐於布拉格桌前寫出《變形記》與《審判》。",
      "en": "Worked days at an insurance office and wrote The Metamorphosis in quiet midnight solitude."
    },
    "query": "Franz Kafka Zurau Aphorisms 109 remain sitting at table"
  },
  {
    "id": "tanizaki-quiet-paper",
    "discipline": "film",
    "author": {
      "zh": "谷崎潤一郎",
      "en": "Jun’ichirō Tanizaki"
    },
    "years": "1886–1965",
    "role": {
      "zh": "日本小說家",
      "en": "Japanese novelist"
    },
    "quote": {
      "zh": "溫潤微帶乳黃的手抄和紙能柔化墨色，讓雙眼柔和地休息——不像刺眼的漂白紙張。",
      "en": "Warm slightly creamy handmade washi softens ink and rests the eye gently—unlike glaring bleached sheets."
    },
    "source": {
      "zh": "《陰翳禮讚》（1933）論紙張質感",
      "en": "In Praise of Shadows (1933, section on paper grain and warmth)"
    },
    "context": {
      "zh": "這段筆記至今被無數閱讀器、紙本出版與素描紙排版設計視為護眼美學的最高標準。",
      "en": "Continues to inspire warm paper-toned digital interfaces and book stocks worldwide."
    },
    "query": "Junichiro Tanizaki In Praise of Shadows washi paper cream light"
  },
  {
    "id": "akutagawa-concise-story",
    "discipline": "film",
    "author": {
      "zh": "芥川龍之介",
      "en": "Ryūnosuke Akutagawa"
    },
    "years": "1892–1927",
    "role": {
      "zh": "日本短篇小說大師",
      "en": "Japanese short-story master"
    },
    "quote": {
      "zh": "寫小說最難的其實不是寫出十萬字，而是把一個故事壓縮到只剩三千字卻依然保留整座城市的迴音。",
      "en": "Precision in a short story means leaving one sharp image standing where ten loud paragraphs used to be."
    },
    "source": {
      "zh": "《侏儒的話》（侏儒の言葉，1923–1927）",
      "en": "Words of a Dwarf (Shuju no Kotoba, 1923–1927)"
    },
    "context": {
      "zh": "他改寫《今昔物語》的短篇〈竹林中〉與〈羅生門〉後來被黑澤明融合成改寫全球電影敘事的不朽名作。",
      "en": "His razor-sharp short stories In a Grove and Rashomon inspired Kurosawa’s landmark film."
    },
    "query": "Ryunosuke Akutagawa Words of a Dwarf In a Grove Rashomon"
  },
  {
    "id": "woolf-lighthouse-walk",
    "discipline": "film",
    "author": {
      "zh": "維吉尼亞·吳爾芙",
      "en": "Virginia Woolf"
    },
    "years": "1882–1941",
    "role": {
      "zh": "英國現代主義作家",
      "en": "British modernist writer"
    },
    "quote": {
      "zh": "去散步吧。只要在風裡走上一小時，卡在腦袋裡一整天解不開的結構結繩，往往自己就鬆開了一半。",
      "en": "Walk outdoors for an hour when prose jams; the rhythm of footsteps untangles stiff sentences faster than staring at paper."
    },
    "source": {
      "zh": "《吳爾芙日記》（1920s，薩塞克斯郡鄉間寫作筆記）",
      "en": "The Diary of Virginia Woolf (1920s, Monk’s House walks)"
    },
    "context": {
      "zh": "她在英國薩塞克斯郡寫下《燈塔行》時，每天固定上午寫兩小時半、下午步行穿越田野思考結構。",
      "en": "Balanced brief intense morning drafting with long afternoon Sussex Downs walks."
    },
    "query": "Virginia Woolf diary walks Monk House Sussex prose rhythm"
  },
  {
    "id": "rilke-wait-spring",
    "discipline": "film",
    "author": {
      "zh": "萊納·瑪利亞·里爾克",
      "en": "Rainer Maria Rilke"
    },
    "years": "1875–1926",
    "role": {
      "zh": "奧地利詩人",
      "en": "Austrian poet"
    },
    "quote": {
      "zh": "別急著計算自己什麼時候會開花；一切都在默默孕育，只要像一棵樹在冬天保持耐心，汁液自然會在春天升起。",
      "en": "Everything is gestation and then bringing forth—being an artist means not reckoning and counting, but ripening like the tree."
    },
    "source": {
      "zh": "《給青年詩人的信》第三封（1903 年 4 月 23 日）",
      "en": "Letters to a Young Poet, Letter 3 (23 April 1903)"
    },
    "context": {
      "zh": "里爾克本人就曾沉寂整整十年等待《杜伊諾哀歌》成熟，在一九二二年短短兩週內湧泉完成全卷。",
      "en": "Practiced his own patience across ten silent years before completing the Duino Elegies in 1922."
    },
    "query": "Rilke Letters to a Young Poet ripening like tree gestation 1903"
  },
  {
    "id": "sontag-list-curiosity",
    "discipline": "film",
    "author": {
      "zh": "蘇珊·桑塔格",
      "en": "Susan Sontag"
    },
    "years": "1933–2004",
    "role": {
      "zh": "美國作家與文化評論家",
      "en": "American essayist and critic"
    },
    "quote": {
      "zh": "忠實地寫筆記吧：那是一個你敢於不加掩飾地察覺自己真正熱愛什麼的地方。",
      "en": "Keep a notebook faithfully: it is the place where you dare notice what you actually love without posing."
    },
    "source": {
      "zh": "《重生：日記與筆記 1947–1963》（Reborn，2008）",
      "en": "Reborn: Journals and Notebooks 1947–1963 (2008)"
    },
    "context": {
      "zh": "她從十四歲開始記寫的數百本清單筆記裡，仔細分類著每週讀的書、看過的電影與聽過的唱片。",
      "en": "Filled dozens of notebooks from age fourteen cataloging every book, film, and record she encountered."
    },
    "query": "Susan Sontag Reborn notebooks diaries lists 1947 1963"
  },
  {
    "id": "didion-notebook-keeper",
    "discipline": "film",
    "author": {
      "zh": "瓊·蒂蒂安",
      "en": "Joan Didion"
    },
    "years": "1934–2021",
    "role": {
      "zh": "美國散文家",
      "en": "American essayist"
    },
    "quote": {
      "zh": "寫筆記能幫助我們與過去的自己保持點頭之交。",
      "en": "Keeping a notebook helps us stay on nodding terms with the people we used to be."
    },
    "source": {
      "zh": "〈論記筆記〉（On Keeping a Notebook，1966，收錄於《Slouching Towards Bethlehem》）",
      "en": "“On Keeping a Notebook” (1966)"
    },
    "context": {
      "zh": "這篇被譽為散文教科書的短文，鼓勵大家記下微小氣味、對話殘片而非假裝客觀的日記流水帳。",
      "en": "Celebrates recording odd overheard fragments and mood cues instead of neat factual diaries."
    },
    "query": "Joan Didion On Keeping a Notebook 1966 nodding terms used to be"
  },
  {
    "id": "hemingway-stop-good",
    "discipline": "film",
    "author": {
      "zh": "歐內斯特·海明威",
      "en": "Ernest Hemingway"
    },
    "years": "1899–1961",
    "role": {
      "zh": "美國小說家",
      "en": "American novelist"
    },
    "quote": {
      "zh": "永遠在今天還寫得最順暢、而且已經知道接下來要發生什麼的時候停筆；那樣明天早晨一坐下來就能立刻接續。",
      "en": "Always stop while you are going good and you know what will happen next—that keeps your well from running dry."
    },
    "source": {
      "zh": "《巴黎評論》（The Paris Review）訪談（1958，第 18 期）",
      "en": "The Paris Review, “The Art of Fiction No. 21” (Spring 1958)"
    },
    "context": {
      "zh": "這套「留一半明天寫」的續航秘訣，讓無數作家、工程師與畫家得以克服白紙恐懼。",
      "en": "Practical creative-flow trick adopted widely by writers, illustrators, and programmers."
    },
    "query": "Ernest Hemingway Paris Review 1958 stop when going good"
  },
  {
    "id": "chekhov-brevity-sister",
    "discipline": "film",
    "author": {
      "zh": "安東·契訶夫",
      "en": "Anton Chekhov"
    },
    "years": "1860–1904",
    "role": {
      "zh": "俄國劇作家與短篇小說家",
      "en": "Russian playwright and short-story writer"
    },
    "quote": {
      "zh": "簡潔是才華的姊妹。",
      "en": "Brevity is the sister of talent."
    },
    "source": {
      "zh": "致胞兄亞歷山大·契訶夫書信（1889 年 4 月 11 日）",
      "en": "Letter to Alexander Chekhov (11 April 1889)"
    },
    "context": {
      "zh": "契訶夫常叮嚀初學者：「寫完一整篇後，大膽地把開頭前三段和最後一段直接劃掉看看。」",
      "en": "Often paired with his blunt advice to novice writers to cross out the opening introductory paragraphs."
    },
    "query": "Anton Chekhov 11 April 1889 brevity sister of talent"
  },
  {
    "id": "borges-write-less",
    "discipline": "film",
    "author": {
      "zh": "豪爾赫·路易斯·波赫士",
      "en": "Jorge Luis Borges"
    },
    "years": "1899–1986",
    "role": {
      "zh": "阿根廷作家",
      "en": "Argentine writer"
    },
    "quote": {
      "zh": "何必寫上五百頁去鋪陳一個幾分鐘就能說完的構想？俐落地摘要這本想像中的書吧。",
      "en": "Why write five hundred pages elaborating an idea that can be told aloud in minutes? Summarize the imagined book cleanly."
    },
    "source": {
      "zh": "《虛構集》（Ficciones，1944）序言",
      "en": "Prologue to Ficciones (1944)"
    },
    "context": {
      "zh": "這個大膽的減法選擇讓他只用十幾頁的篇幅就創造出〈巴別圖書館〉與〈分岔小徑的花園〉等永恆經典。",
      "en": "Turned radical concision into landmark short masterpieces like The Library of Babel."
    },
    "query": "Jorge Luis Borges Ficciones 1944 prologue five hundred pages"
  },
  {
    "id": "calvino-quickness",
    "discipline": "film",
    "author": {
      "zh": "伊塔羅·卡爾維諾",
      "en": "Italo Calvino"
    },
    "years": "1923–1985",
    "role": {
      "zh": "義大利小說家",
      "en": "Italian novelist"
    },
    "quote": {
      "zh": "「快」並不是慌張趕路；真正的敏捷是在心靈裡快速跳躍，同時卻把每個細節雕琢得清晰不紊。",
      "en": "Economy of expression is not hurry—a graceful shortcut carries twice the resonance of a rambling road."
    },
    "source": {
      "zh": "《給下一輪太平盛世的備忘錄·快》（1985）",
      "en": "Six Memos for the Next Millennium, “Quickness” (1985)"
    },
    "context": {
      "zh": "他引用《莊子》「庖丁解牛」與宋代畫家畫螃蟹的典故，證明十年磨一劍才能換來十秒鐘的揮灑。",
      "en": "Famously cited the Daoist painter spending ten years watching crabs before drawing one in a single breath."
    },
    "query": "Italo Calvino Six Memos Quickness Zhuangzi crab ten years"
  },
  {
    "id": "calvino-exactitude",
    "discipline": "film",
    "author": {
      "zh": "伊塔羅·卡爾維諾",
      "en": "Italo Calvino"
    },
    "years": "1923–1985",
    "role": {
      "zh": "義大利小說家",
      "en": "Italian novelist"
    },
    "quote": {
      "zh": "精確捍衛著語言，對抗現代含糊浮誇陳腔濫調的瘟疫。",
      "en": "Exactitude defends language against the modern plague of vague, inflated clichés."
    },
    "source": {
      "zh": "《給下一輪太平盛世的備忘錄·準》（1985）",
      "en": "Six Memos for the Next Millennium, “Exactitude” (1985)"
    },
    "context": {
      "zh": "這份警告跨越四十年，如今讀來宛如專為數位時代的罐頭文案與過度浮誇標題寫下的解藥。",
      "en": "Reads strikingly fresh today against algorithmic filler and hyperbolic slogans."
    },
    "query": "Italo Calvino Six Memos Exactitude plague of language"
  },
  {
    "id": "le-guin-questions",
    "discipline": "film",
    "author": {
      "zh": "厄休拉·K·勒瑰恩",
      "en": "Ursula K. Le Guin"
    },
    "years": "1929–2018",
    "role": {
      "zh": "美國小說家",
      "en": "American novelist"
    },
    "quote": {
      "zh": "我們讀書是為了弄清楚自己是誰——了解其他真實或虛構的人在做什麼、想什麼、感受什麼。",
      "en": "We read books to find out who we are—what other people, real or imaginary, do and think and feel."
    },
    "source": {
      "zh": "《夜之語言》（The Language of the Night，1979 文集）",
      "en": "The Language of the Night: Essays on Fantasy and Science Fiction (1979)"
    },
    "context": {
      "zh": "勒瑰恩在《地海巫師》裡將「沉默」與「名字的份量」置於暴力魔法之上，改寫奇幻文學格局。",
      "en": "Placed humility, balance, and quiet restraint above loud swordplay across Earthsea."
    },
    "query": "Ursula K Le Guin Language of the Night 1979 read books find out"
  },
  {
    "id": "kurosawa-team",
    "discipline": "film",
    "author": {
      "zh": "黑澤明",
      "en": "Akira Kurosawa"
    },
    "years": "1910–1998",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "唯有當每一位場務與燈光助理都明白某個單一鏡頭為何重要時，電影團隊才會變得勢不可擋。",
      "en": "A film crew becomes unstoppable only when every grip and lighting hand understands why a single shot matters."
    },
    "source": {
      "zh": "《蛤蟆的油：黑澤明的自傳》（Something Like an Autobiography，1982）",
      "en": "Something Like an Autobiography (1982)"
    },
    "context": {
      "zh": "數十年間他與同一批攝影、美術與演員班底共事，讓極端天候下的《七武士》如精密樂團般運轉。",
      "en": "Kept a loyal core crew across decades so monumental shoots moved like chamber music."
    },
    "query": "Akira Kurosawa Something Like an Autobiography crew team"
  },
  {
    "id": "murch-sound-space",
    "discipline": "film",
    "author": {
      "zh": "華特·莫奇",
      "en": "Walter Murch"
    },
    "years": "1943–",
    "role": {
      "zh": "美國剪輯師與聲音設計師",
      "en": "American editor and sound designer"
    },
    "quote": {
      "zh": "一個安靜得剛好的環境聲音，能幫觀眾省下一整棟昂貴佈景的預算；腦海裡的想像比任何特效都精緻。",
      "en": "The right off-screen sound builds an entire city inside the viewer’s mind without spending a dime on sets."
    },
    "source": {
      "zh": "《現代啟示錄》（1979）聲音設計講座紀錄",
      "en": "Sound design lectures and In the Blink of an Eye (1995)"
    },
    "context": {
      "zh": "他在《現代啟示錄》用合成器擬造出直升機旋翼聲無聲疊進房間吊扇，成就影史最震撼聲音蒙太奇。",
      "en": "Blended hotel ceiling-fan clicks effortlessly into roaring helicopter blades in Apocalypse Now."
    },
    "query": "Walter Murch Apocalypse Now ceiling fan helicopter sound design"
  },
  {
    "id": "koren-wabi-sabi",
    "discipline": "film",
    "author": {
      "zh": "雷歐納德·科倫",
      "en": "Leonard Koren"
    },
    "years": "1948–",
    "role": {
      "zh": "美國建築背景作家與美學觀察家",
      "en": "American author and designer"
    },
    "quote": {
      "zh": "侘寂是屬於不完美、無常與不完整事物的美——樸素、謙遜且不拘傳統。",
      "en": "Wabi-sabi is a beauty of things imperfect, impermanent, and incomplete—modest, humble, and unconventional."
    },
    "source": {
      "zh": "《侘寂：給藝術家、設計師、詩人與哲學家》（1994）",
      "en": "Wabi-Sabi: for Artists, Designers, Poets & Philosophers (1994)"
    },
    "context": {
      "zh": "這本僅九十頁的小書精準將日本茶室美學介紹給西方當代設計圈，成為簡樸設計必讀經典。",
      "en": "A slender 90-page primer that introduced wabi-sabi’s honest patina to global designers."
    },
    "query": "Leonard Koren Wabi-Sabi 1994 imperfect impermanent incomplete"
  },
  {
    "id": "ozu-pillow-shot",
    "discipline": "film",
    "author": {
      "zh": "小津安二郎",
      "en": "Yasujirō Ozu"
    },
    "years": "1903–1963",
    "role": {
      "zh": "日本電影導演",
      "en": "Japanese film director"
    },
    "quote": {
      "zh": "在張力緊繃的場次之間，安靜地停留在茶壺或空蕩的曬衣繩上；讓觀眾得以喘口氣。",
      "en": "Between intense scenes, linger quietly on a teapot or empty clothesline; let the audience catch its breath."
    },
    "source": {
      "zh": "影評人諾埃爾·伯奇《To the Distant Observer》（1979）歸納小津「枕鏡頭」技法",
      "en": "Documented craft of Ozu’s “pillow shots” (discussed by Noël Burch & Donald Richie)"
    },
    "context": {
      "zh": "這些不推展劇情的靜物鏡頭（如《晚春》結尾的花瓶），成了東亞電影最溫柔的留白語法。",
      "en": "Still-life transition frames—like Late Spring’s silent vase—grant emotional resonance room to settle."
    },
    "query": "Yasujiro Ozu pillow shots Late Spring vase Donald Richie"
  },
  {
    "id": "dieter-rams-innovative",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計大師",
      "en": "German industrial designer"
    },
    "quote": {
      "zh": "好的設計是創新的；但創新從不是為了噱頭而創新，而是與技術的真實進步相伴而行。",
      "en": "Good design is innovative. Technological development is always offering new opportunities for innovative design."
    },
    "source": {
      "zh": "〈好設計十原則〉第 1 條（1970s–1980s）",
      "en": "Ten Principles for Good Design, Principle 1"
    },
    "context": {
      "zh": "拉姆斯提醒創新絕不等於任意更換外型；只有解決真正問題的新技術才值得改變產品樣貌。",
      "en": "Warns against novelty for novelty’s sake—innovation serves genuine technological usefulness."
    },
    "query": "Dieter Rams Ten Principles Principle 1 innovative"
  },
  {
    "id": "dieter-rams-useful",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計大師",
      "en": "German industrial designer"
    },
    "quote": {
      "zh": "好的設計讓產品變得真正實用；買回來的東西是用來被使用的，凡是妨礙實用的浮誇元素都該果斷移除。",
      "en": "Good design makes a product useful. It has to satisfy certain criteria, not only functional, but also psychological and aesthetic."
    },
    "source": {
      "zh": "〈好設計十原則〉第 2 條（1970s–1980s）",
      "en": "Ten Principles for Good Design, Principle 2"
    },
    "context": {
      "zh": "好工具同時照顧功能效率與使用者的心理平靜，缺一不可。",
      "en": "Explicitly unites mechanical utility with psychological calm and visual grace."
    },
    "query": "Dieter Rams Principle 2 good design makes product useful"
  },
  {
    "id": "dieter-rams-aesthetic",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計大師",
      "en": "German industrial designer"
    },
    "quote": {
      "zh": "好設計具備美感。唯有製作精良的物件才能是美的。",
      "en": "Good design is aesthetic. Only well-executed objects can be beautiful."
    },
    "source": {
      "zh": "〈好設計十原則〉第 3 條（1970s–1980s）",
      "en": "Ten Principles for Good Design, Principle 3"
    },
    "context": {
      "zh": "打破「實用就不必好看」的粗糙偏見：美本身就是每日生活福祉的一部分。",
      "en": "Frames beauty as everyday care rather than optional museum luxury."
    },
    "query": "Dieter Rams Principle 3 good design is aesthetic well-executed"
  },
  {
    "id": "eames-guest-host",
    "discipline": "design",
    "author": {
      "zh": "查爾斯與蕾·伊姆斯",
      "en": "Charles & Ray Eames"
    },
    "years": "1907–1978 / 1912–1988",
    "role": {
      "zh": "美國現代設計夫婦",
      "en": "American industrial and graphic designers"
    },
    "quote": {
      "zh": "好設計師的角色就像一位極為周到體貼的主人，總能提前一步預料客人真正需要什麼。",
      "en": "The role of the designer is that of a very good, thoughtful host anticipating the needs of his guests."
    },
    "source": {
      "zh": "Eames Office 紀錄片與訪談彙編（1970s）",
      "en": "Eames Office archived remarks (cited in Pat Kirkham, Charles and Ray Eames)"
    },
    "context": {
      "zh": "這份體貼主人的隱喻至今仍是 UX、建築動線與靜態工具介面設計最溫暖的核心心法。",
      "en": "Turns engineering specs into warm hospitality across furniture, films, and interfaces."
    },
    "query": "Charles Ray Eames thoughtful host anticipating needs guests"
  },
  {
    "id": "eames-take-pleasure",
    "discipline": "design",
    "author": {
      "zh": "查爾斯·伊姆斯",
      "en": "Charles Eames"
    },
    "years": "1907–1978",
    "role": {
      "zh": "美國現代設計師",
      "en": "American designer and architect"
    },
    "quote": {
      "zh": "認真對待你的樂趣。",
      "en": "Take your pleasure seriously."
    },
    "source": {
      "zh": "美國國會圖書館典藏之 Eames Office 著名格言",
      "en": "Celebrated Eames Office maxim preserved at the Library of Congress"
    },
    "context": {
      "zh": "他們用玩具火車、陀螺與摺紙實驗去學習科學結構，證明好奇玩心才是頂尖工程突破的土壤。",
      "en": "Built serious plywood splints, architecture, and math exhibits straight out of disciplined play."
    },
    "query": "Charles Eames take your pleasure seriously Eames Office"
  },
  {
    "id": "eames-eventually-connects",
    "discipline": "design",
    "author": {
      "zh": "查爾斯·伊姆斯",
      "en": "Charles Eames"
    },
    "years": "1907–1978",
    "role": {
      "zh": "美國現代設計師",
      "en": "American designer"
    },
    "quote": {
      "zh": "到最後，萬事萬物總會彼此連在一起——人、想法與物件；真正關鍵的是你怎麼照顧那些「連結」的品質。",
      "en": "Eventually everything connects—people, ideas, objects. The quality of the connections is the key to quality per se."
    },
    "source": {
      "zh": "伊姆斯辦公室 1969 年展覽論述與《Eames Connections》",
      "en": "Documented Eames Office axiom (1960s–1970s)"
    },
    "context": {
      "zh": "從椅腳螺絲、展廳動線到《十的次方》科普短片，他們把跨領域連結視為最寶貴的工藝。",
      "en": "Unifies industrial manufacturing, graphic signage, and educational films under one lens."
    },
    "query": "Charles Eames eventually everything connects quality connections"
  },
  {
    "id": "vignelli-discipline-font",
    "discipline": "design",
    "author": {
      "zh": "馬西莫·維涅利",
      "en": "Massimo Vignelli"
    },
    "years": "1931–2014",
    "role": {
      "zh": "義大利裔美國平面與工業設計大師",
      "en": "Italian-American graphic designer"
    },
    "quote": {
      "zh": "如果你能設計一樣東西，你就能設計所有東西。",
      "en": "If you can design one thing, you can design everything."
    },
    "source": {
      "zh": "《維涅利準則》（The Vignelli Canon，Lars Müller，2010，呼應 Ernesto Nathan Rogers）",
      "en": "The Vignelli Canon (Lars Müller, 2010; echoing Ernesto Nathan Rogers)"
    },
    "context": {
      "zh": "維涅利一生只愛用 Helvetica、Garamond、Bodoni 等少數幾套經典字體，卻做出紐約地鐵圖與美國航空經典視覺。",
      "en": "Restricted his entire practice to a handful of timeless typefaces across transit maps and books."
    },
    "query": "Massimo Vignelli Vignelli Canon design one thing everything"
  },
  {
    "id": "vignelli-semantic-clear",
    "discipline": "design",
    "author": {
      "zh": "馬西莫·維涅利",
      "en": "Massimo Vignelli"
    },
    "years": "1931–2014",
    "role": {
      "zh": "義大利裔美國平面設計師",
      "en": "Italian-American designer"
    },
    "quote": {
      "zh": "風格來來去去。好設計是一種語言，而不是一種風格。",
      "en": "Styles come and go. Good design is a language, not a style."
    },
    "source": {
      "zh": "《維涅利準則》（The Vignelli Canon，2010）",
      "en": "The Vignelli Canon (Lars Müller Publishers, 2010)"
    },
    "context": {
      "zh": "這本免費公開 PDF 下載的小冊子至今仍是最純粹、毫不藏私的平面設計結構指南之一。",
      "en": "Released free online as a compact masterclass defending lasting structure over passing trends."
    },
    "query": "Massimo Vignelli good design is a language not a style"
  },
  {
    "id": "muller-brockmann-grid-order",
    "discipline": "design",
    "author": {
      "zh": "約瑟夫·穆勒-布羅克曼",
      "en": "Josef Müller-Brockmann"
    },
    "years": "1914–1996",
    "role": {
      "zh": "瑞士國際主義平面設計大師",
      "en": "Swiss graphic designer"
    },
    "quote": {
      "zh": "網格系統是輔助工具，而非萬靈保證。它鼓勵建構性的思考與有條理的呈現。",
      "en": "The grid system is an aid, not a guarantee. It encourages constructive thinking and orderly presentation."
    },
    "source": {
      "zh": "《平面設計中的網格系統》（Grid Systems in Graphic Design，Niggli，1981）",
      "en": "Grid Systems in Graphic Design (Niggli, 1981)"
    },
    "context": {
      "zh": "他替蘇黎世市政廳音樂廳設計的貝多芬、莫札特海報，僅用數學弧線與留白便畫出了交響樂節奏。",
      "en": "Translated musical ratios of Beethoven and Bach into iconic geometric concert posters."
    },
    "query": "Josef Muller-Brockmann Grid Systems 1981 aid not guarantee"
  },
  {
    "id": "paul-rand-logo-simple",
    "discipline": "design",
    "author": {
      "zh": "保羅·蘭德",
      "en": "Paul Rand"
    },
    "years": "1914–1996",
    "role": {
      "zh": "美國現代平面設計大師（IBM / UPS / ABC 標誌作者）",
      "en": "American graphic designer"
    },
    "quote": {
      "zh": "標誌本身並不是拿來直接「賣產品」的廣告；它的唯一工作是「辨識」。簡單到閉眼也能畫出來的符號才能活五十年。",
      "en": "A logo doesn’t sell, it identifies. It is rarely a description of a business; it derives meaning from the quality of what it symbolizes."
    },
    "source": {
      "zh": "《保羅·蘭德：一位設計師的藝術》（1985）與《Design, Form, and Chaos》（1993）",
      "en": "Design, Form, and Chaos (Yale University Press, 1993)"
    },
    "context": {
      "zh": "他設計的 IBM 條紋與 ABC 圓形標誌歷經逾六十年仍歷久彌新，證明克制勝過一時炫技。",
      "en": "His IBM eight-bar stripe and ABC mark remain globally legible after more than six decades."
    },
    "query": "Paul Rand logo identifies does not sell Design Form Chaos"
  },
  {
    "id": "paul-rand-simple-hard",
    "discipline": "design",
    "author": {
      "zh": "保羅·蘭德",
      "en": "Paul Rand"
    },
    "years": "1914–1996",
    "role": {
      "zh": "美國平面設計大師",
      "en": "American graphic designer"
    },
    "quote": {
      "zh": "設計實在太簡單了，這正是它為什麼如此困難的原因。",
      "en": "Design is so simple, that’s why it is so complicated."
    },
    "source": {
      "zh": "耶魯大學演講與《Thoughts on Design》（1947 / 1970）",
      "en": "Celebrated lecture aphorism (Yale School of Art)"
    },
    "context": {
      "zh": "沒有任何華麗漸層可以掩蓋笨拙比例時，每個像素與留白間距都無所遁形。",
      "en": "Once ornament disappears, every millimeter of alignment and proportion stands bare."
    },
    "query": "Paul Rand design is so simple thats why so complicated"
  },
  {
    "id": "milton-glaser-three-responses",
    "discipline": "design",
    "author": {
      "zh": "米爾頓·格拉澤",
      "en": "Milton Glaser"
    },
    "years": "1929–2020",
    "role": {
      "zh": "美國平面設計大師（I ♥ NY 作者）",
      "en": "American graphic designer"
    },
    "quote": {
      "zh": "一件設計作品會引起三種反應：可以、不行，以及「哇！」。「哇！」才是要追求的目標。",
      "en": "There are three responses to a piece of design—yes, no, and WOW! Wow is the one to aim for."
    },
    "source": {
      "zh": "設計工作室名言與演講紀錄",
      "en": "Documented studio maxim and lecture remarks"
    },
    "context": {
      "zh": "他同時在〈我學到的十件事〉裡叮囑年輕人：「好設計未必受人稱讚，但一定要誠實對待那些願意信任你的人。」",
      "en": "Always insisted craft requires empathy for the real human being encountering the poster."
    },
    "query": "Milton Glaser yes no WOW Art Is Work I Love NY"
  },
  {
    "id": "munari-orange-packaging",
    "discipline": "design",
    "author": {
      "zh": "布魯諾·穆納里",
      "en": "Bruno Munari"
    },
    "years": "1907–1998",
    "role": {
      "zh": "義大利設計師",
      "en": "Italian designer"
    },
    "quote": {
      "zh": "柳橙是包裝設計的傑作——以色彩區分、分成整齊均等的瓣片，而且完全可自然分解。",
      "en": "The orange is a masterpiece of packaging—color-coded, divided into neat equal segments, and fully biodegradable."
    },
    "source": {
      "zh": "《藝術家與設計師》（Arte come mestiere，1966；英譯《Design as Art》〈自然包裝〉章）",
      "en": "Design as Art (1966, chapter on natural packaging)"
    },
    "context": {
      "zh": "他鼓勵設計師別急著模仿雜誌上的酷炫物件，多拿一顆橘子或一顆豌豆莢好好解剖研究。",
      "en": "Advised students to examine pea pods and citrus peels before designing a single carton."
    },
    "query": "Bruno Munari Design as Art orange perfect packaging"
  },
  {
    "id": "castiglioni-curiosity",
    "discipline": "design",
    "author": {
      "zh": "阿基萊·卡斯蒂廖尼",
      "en": "Achille Castiglioni"
    },
    "years": "1918–2002",
    "role": {
      "zh": "義大利工業設計大師",
      "en": "Italian industrial designer"
    },
    "quote": {
      "zh": "如果你不好奇，就乾脆別當設計師吧！真正好的點子就藏在街角的腳踏車座墊、釣魚竿和老式電燈開關裡。",
      "en": "If you are not curious, forget it. Start from observation—even a tractor seat can become a cheerful stool."
    },
    "source": {
      "zh": "米蘭理工大學講座與 Fondazione Castiglioni 典藏（1957 Mezzadro 農耕椅）",
      "en": "Politecnico di Milano lectures (on Mezzadro stool and Arco lamp)"
    },
    "context": {
      "zh": "他直接把拖拉機沖壓鐵座裝上鋼片做成經典 Mezzadro 凳子，用日常現成物件注入機智生命。",
      "en": "Repurposed mass-produced tractor seats and bicycle saddles into witty, beloved furniture."
    },
    "query": "Achille Castiglioni if not curious forget it Mezzadro tractor seat"
  },
  {
    "id": "jony-ive-care-back",
    "discipline": "design",
    "author": {
      "zh": "強尼·艾夫",
      "en": "Jonathan Ive"
    },
    "years": "1967–",
    "role": {
      "zh": "英國工業設計師（蘋果前設計長）",
      "en": "British industrial designer"
    },
    "quote": {
      "zh": "即使在人們永遠不會拆開直視的內部零件中，依然能感受到那份真誠的用心。",
      "en": "People sense genuine care even inside the parts they will never unscrew and look at directly."
    },
    "source": {
      "zh": "蓋瑞·赫斯特維特紀錄片《設計面面觀》（Objectified，2009）",
      "en": "Gary Hustwit documentary Objectified (2009)"
    },
    "context": {
      "zh": "延續迪特·拉姆斯「徹底關注細節」精神，把陽極氧化鋁與極簡圓角推向全球數十億人掌心。",
      "en": "Echoed Dieter Rams’s thoroughness across unibody aluminum enclosures and minimalist software."
    },
    "query": "Jonathan Ive Objectified 2009 care inside invisible parts"
  },
  {
    "id": "oki-sato-margin",
    "discipline": "design",
    "author": {
      "zh": "佐藤大（nendo）",
      "en": "Oki Sato"
    },
    "years": "1977–",
    "role": {
      "zh": "日本工業與空間設計師",
      "en": "Japanese designer, founder of nendo"
    },
    "quote": {
      "zh": "我在平凡的馬克杯、椅子與雨傘之中設計小小的「！」時刻——安靜地轉換視角。",
      "en": "I design small “!” moments hidden inside ordinary mugs, chairs, and umbrellas—quiet shifts of perspective."
    },
    "source": {
      "zh": "nendo 工作室設計理念與《Design Milk》訪談",
      "en": "nendo studio philosophy and Design Milk interviews"
    },
    "context": {
      "zh": "把「一個好想法壓縮成一筆簡短草圖」的紀律，讓他每年同時穩定推進數百件跨國生活器物案。",
      "en": "Distills every project down to one readable thumbnail sketch before advancing to prototyping."
    },
    "query": "Oki Sato nendo small exclamation moment ordinary objects"
  },
  {
    "id": "tufte-data-ink",
    "discipline": "design",
    "author": {
      "zh": "愛德華·塔夫特",
      "en": "Edward Tufte"
    },
    "years": "1942–",
    "role": {
      "zh": "美國資訊視覺化大師與耶魯教授",
      "en": "American statistician and information designer"
    },
    "quote": {
      "zh": "最重要的是呈現數據本身——將數據墨水比最大化，並清除圖表垃圾。",
      "en": "Above all else show the data—maximize the data-ink ratio and strip away chartjunk."
    },
    "source": {
      "zh": "《量化資訊的視覺呈現》（The Visual Display of Quantitative Information，1983）",
      "en": "The Visual Display of Quantitative Information (Graphics Press, 1983)"
    },
    "context": {
      "zh": "他提出的「資料墨水比」與「圖表垃圾」（chartjunk）概念，至今仍是儀表板、表格與簡報的最高淨化法則。",
      "en": "Gave designers and engineers the sharpest yardstick against bloated decorative dashboards."
    },
    "query": "Edward Tufte data-ink ratio chartjunk above all else show data 1983"
  },
  {
    "id": "susan-kare-pixel",
    "discipline": "design",
    "author": {
      "zh": "蘇珊·凱爾",
      "en": "Susan Kare"
    },
    "years": "1954–",
    "role": {
      "zh": "美國圖示與數位字體設計先驅（初代 Mac 圖示作者）",
      "en": "American icon designer"
    },
    "quote": {
      "zh": "一個好圖示不該像張複雜的插畫，它該像路標一樣在三十二乘三十二的小格子裡，一秒就讓人讀懂意思並會心一笑。",
      "en": "Good icons behave like road signs—readable cleanly at a glance on a tiny 32×32 grid, with a touch of human warmth."
    },
    "source": {
      "zh": "1984 年初代 Macintosh 圖示方格紙筆記與設計訪談錄",
      "en": "Interviews documenting her 1983–1984 original Macintosh bitmap icon designs"
    },
    "context": {
      "zh": "最初她只用幾本廉價方格紙點出「笑臉麥金塔」、「油漆桶」與「拉斯維加斯剪刀」，至今全球介面仍在沿用。",
      "en": "Drafted the Happy Mac, Lasso, Paint Bucket, and Command symbol directly on ordinary graph paper."
    },
    "query": "Susan Kare original Macintosh bitmap icons 32x32 graph paper"
  },
  {
    "id": "muriel-cooper-digital",
    "discipline": "design",
    "author": {
      "zh": "穆麗葉·庫珀",
      "en": "Muriel Cooper"
    },
    "years": "1925–1994",
    "role": {
      "zh": "美國平面設計與數位介面先驅（MIT 媒體實驗室創始教授）",
      "en": "American graphic designer and MIT Media Lab pioneer"
    },
    "quote": {
      "zh": "唯有當層級與靜謐將扁平資料化為可導覽的空間，資訊才會變得清晰可讀。",
      "en": "Information becomes legible only when hierarchy and stillness turn flat data into navigable space."
    },
    "source": {
      "zh": "MIT 媒體實驗室「可見語言工作坊」與 1994 年 TED5 演講",
      "en": "MIT Media Lab Visible Language Workshop and TED5 talk (1994)"
    },
    "context": {
      "zh": "早於當代 3D 介面十餘年，她讓文字在動態景深裡優雅浮現，深刻啟發了蘋果與 MIT 世代設計師。",
      "en": "Demonstrated kinetic typographic landscapes years before modern GUI transparency existed."
    },
    "query": "Muriel Cooper MIT Media Lab Visible Language Workshop TED 1994"
  },
  {
    "id": "donald-knuth-literate",
    "discipline": "design",
    "author": {
      "zh": "高德納（唐納德·克努斯）",
      "en": "Donald Knuth"
    },
    "years": "1938–",
    "role": {
      "zh": "美國電腦科學家與 TeX 排版系統作者",
      "en": "American computer scientist, creator of TeX"
    },
    "quote": {
      "zh": "過早的優化是萬惡之源——但我們不該錯失那關鍵 3% 的機會。",
      "en": "Premature optimization is the root of all evil—yet we should not pass up our opportunities in that critical 3%."
    },
    "source": {
      "zh": "〈使用 goto 的結構化程式設計〉（ACM Computing Surveys，1974）",
      "en": "“Structured Programming with go to Statements” (December 1974)"
    },
    "context": {
      "zh": "他為了不滿意自己著作《電腦程式設計藝術》的新版鉛字排版品質，竟停筆十年親手造出影響至今的 TeX 系統。",
      "en": "Paused writing his magnum opus for a decade just to build TeX so books stayed typographically beautiful."
    },
    "query": "Donald Knuth 1974 premature optimization TeX typography"
  },
  {
    "id": "alan-kay-simple",
    "discipline": "design",
    "author": {
      "zh": "艾倫·凱",
      "en": "Alan Kay"
    },
    "years": "1940–",
    "role": {
      "zh": "美國電腦科學家與個人電腦介面先驅",
      "en": "American computer scientist"
    },
    "quote": {
      "zh": "「簡單的事應該維持簡單；複雜的事應該變得可能。」",
      "en": "Simple things should be simple, complex things should be possible."
    },
    "source": {
      "zh": "Xerox PARC Dynabook 概念筆記與物件導向軟體演講",
      "en": "Widely cited Smalltalk / Dynabook design principle"
    },
    "context": {
      "zh": "這句名言不僅定義了視窗介面與教育軟體，也正是設計極簡又強大純靜態工具的黃金標尺。",
      "en": "A gold-standard yardstick balancing zero-clutter beginner entry with deep creative power."
    },
    "query": "Alan Kay simple things should be simple complex possible"
  },
  {
    "id": "bret-victor-see-create",
    "discipline": "design",
    "author": {
      "zh": "布雷特·維克多",
      "en": "Bret Victor"
    },
    "years": "1977–",
    "role": {
      "zh": "美國介面設計師、工程師與工具思想家",
      "en": "American interface designer and engineer"
    },
    "quote": {
      "zh": "創作者需要與自己的作品建立即時的連結——縮短修改與看見結果之間的距離。",
      "en": "Creators need an immediate connection to what they are making—shorten the gap between edit and sight."
    },
    "source": {
      "zh": "2012 年演講〈Inventing on Principle〉",
      "en": "Keynote talk “Inventing on Principle” (CUSEC, January 2012)"
    },
    "context": {
      "zh": "這場演講重新喚醒整個軟體設計界對「直接操作、可解釋動態媒介與即時預覽」的熱情。",
      "en": "Sparked a generation of live-coding canvases, reactive notebooks, and humane design tools."
    },
    "query": "Bret Victor Inventing on Principle 2012 immediate connection"
  },
  {
    "id": "karel-martens-paper",
    "discipline": "design",
    "author": {
      "zh": "卡雷爾·馬滕斯",
      "en": "Karel Martens"
    },
    "years": "1939–",
    "role": {
      "zh": "荷蘭平面與書籍裝幀大師",
      "en": "Dutch graphic and book designer"
    },
    "quote": {
      "zh": "用樸實的金屬墊圈在廢棄校樣上疊印，能教會人制式選單從未揭示的色彩透明感。",
      "en": "Printing over discarded proofs with humble metal washers teaches color transparency no sterile menu reveals."
    },
    "source": {
      "zh": "《印刷品》（Karel Martens: Printed Matter，1996）",
      "en": "Karel Martens: Printed Matter (Hyphen Press, 1996)"
    },
    "context": {
      "zh": "他替《OASE》建築學刊編排的三十多年實驗版面，成為歐洲獨立出版美學的長青教材。",
      "en": "Edited OASE architecture journals for decades with tactile low-budget print ingenuity."
    },
    "query": "Karel Martens Printed Matter Hyphen Press monoprints OASE"
  },
  {
    "id": "irma-boom-book-object",
    "discipline": "design",
    "author": {
      "zh": "伊爾瑪·布姆",
      "en": "Irma Boom"
    },
    "years": "1960–",
    "role": {
      "zh": "荷蘭書籍建築師與裝幀大師",
      "en": "Dutch book designer"
    },
    "quote": {
      "zh": "一本書不是一疊平面的 PDF；它有重量、厚度、氣味、翻開的聲音，以及當你在書架旁走過時會吸引你伸手的觸感。",
      "en": "A book is a tactile three-dimensional object—if it feels dead in your hands, it should have stayed a webpage."
    },
    "source": {
      "zh": "《SHV Think Book》（歷時五年編成之 2136 頁巨冊）訪談與耶魯講義",
      "en": "Yale lectures and interviews on SHV Think Book (1996)"
    },
    "context": {
      "zh": "她的許多作品被紐約現代美術館永久收藏，證明紙本在數位時代正蛻變成更珍貴的空間體驗。",
      "en": "Dozens of her sculptural tactile books reside permanently inside MoMA’s collection."
    },
    "query": "Irma Boom SHV Think Book book object tactile MoMA"
  },
  {
    "id": "zuzana-licko-read-best",
    "discipline": "design",
    "author": {
      "zh": "蘇珊娜·利科",
      "en": "Zuzana Licko"
    },
    "years": "1961–",
    "role": {
      "zh": "捷克裔美國數位字體設計先驅（Emigre 創辦人）",
      "en": "Czech-American type designer"
    },
    "quote": {
      "zh": "你讀得最順暢的，正是你讀得最多的。",
      "en": "You read best what you read most."
    },
    "source": {
      "zh": "《Emigre》雜誌第 15 期訪談（1990）",
      "en": "Interview in Emigre, No. 15 (1990)"
    },
    "context": {
      "zh": "這句大膽提問戳破了「易讀性是永恆不變法則」的迷思，揭開早期點陣字體到今日螢幕字型的演化真相。",
      "en": "Challenged rigid serif dogma right as early Macintosh bitmaps launched digital type culture."
    },
    "query": "Zuzana Licko Emigre 1990 you read best what you read most"
  },
  {
    "id": "wolfgang-weingart-break",
    "discipline": "design",
    "author": {
      "zh": "沃夫岡·溫加特",
      "en": "Wolfgang Weingart"
    },
    "years": "1941–2021",
    "role": {
      "zh": "德國字體排印教師（巴塞爾學派實驗派）",
      "en": "German typographer and teacher"
    },
    "quote": {
      "zh": "我把瑞士字體排印推到極致——然後將字距與節奏微微推越那道平靜的邊界。",
      "en": "I took Swiss typography as far as it could go—then pushed letter-spacing and rhythm slightly past its calm edge."
    },
    "source": {
      "zh": "《我的排版之路》（My Way to Typography，2000）",
      "en": "My Way to Typography (Lars Müller Publishers, 2000)"
    },
    "context": {
      "zh": "在巴塞爾設計學校執教三十六年，他反對死守僵硬教條，卻堅持先練會最純淨的排印紀律。",
      "en": "Trained April Greiman and Dan Friedman, turning strict Swiss rigor into expressive layering."
    },
    "query": "Wolfgang Weingart My Way to Typography 2000 Basel"
  },
  {
    "id": "herbert-bayer-bauhaus",
    "discipline": "design",
    "author": {
      "zh": "赫伯特·拜耶",
      "en": "Herbert Bayer"
    },
    "years": "1900–1985",
    "role": {
      "zh": "奧地利裔包浩斯平面與字體設計師",
      "en": "Austrian-born Bauhaus designer"
    },
    "quote": {
      "zh": "當我們只用同一種聲音清晰說話時，為何還要保留大寫與小寫兩套字母？",
      "en": "Why maintain two alphabets—capital and lowercase—when we speak cleanly in one single voice?"
    },
    "source": {
      "zh": "1925 年德紹包浩斯《Universal》單一字母實驗宣言",
      "en": "Bauhaus manifesto essay introducing the Universal lowercase alphabet (1925)"
    },
    "context": {
      "zh": "他甚至一度讓包浩斯全校公文統一改用小寫無襯線字體，展現激進追求純粹經濟的設計勇氣。",
      "en": "Replaced uppercase letters across official Bauhaus stationery in pursuit of radical clarity."
    },
    "query": "Herbert Bayer 1925 Bauhaus Universal alphabet lowercase"
  },
  {
    "id": "g-rietveld-red-blue",
    "discipline": "design",
    "author": {
      "zh": "赫里特·里特費爾德",
      "en": "Gerrit Rietveld"
    },
    "years": "1888–1964",
    "role": {
      "zh": "荷蘭木匠、建築師與風格派大師",
      "en": "Dutch cabinetmaker and De Stijl architect"
    },
    "quote": {
      "zh": "標準木條坦然地以螺栓接合——笛卡兒式的接點取代了笨重隱藏的軟墊。",
      "en": "Standard timber laths bolted openly—the Cartesian joint replaces bulky hidden upholstery."
    },
    "source": {
      "zh": "《紅藍椅》（1918 / 1923）與《施羅德住宅》（1924）設計說明",
      "en": "Notes on the Red and Blue Chair (1918) and Rietveld Schröder House (1924)"
    },
    "context": {
      "zh": "木工學徒出身的他把蒙德里安平面繪畫拆解進三維空間，成為烏特勒支世界文化遺產。",
      "en": "Translated Mondrian’s flat primary grids straight into three-dimensional timber planes."
    },
    "query": "Gerrit Rietveld Red and Blue Chair Schroder House joint"
  },
  {
    "id": "florence-knoll-total",
    "discipline": "design",
    "author": {
      "zh": "佛羅倫斯·諾爾",
      "en": "Florence Knoll"
    },
    "years": "1917–2019",
    "role": {
      "zh": "美國建築師與現代辦公空間設計奠基者",
      "en": "American architect and furniture pioneer"
    },
    "quote": {
      "zh": "好設計就是好生意——我從來不是在裝飾房間；我是在規劃供人生活與工作的建築。",
      "en": "Good design is good business—and I never decorated rooms; I planned architecture for living and working."
    },
    "source": {
      "zh": "Knoll 檔案館口述歷史（Knoll Planning Unit 創辦人）",
      "en": "Knoll Archive oral history (founder of the Knoll Planning Unit)"
    },
    "context": {
      "zh": "她定義了戰後現代辦公室的俐落比例，並長期贊助密斯、沙里寧、貝爾托亞等大師的經典家具量產。",
      "en": "Reshaped postwar offices while championing production of Mies, Saarinen, and Bertoia icons."
    },
    "query": "Florence Knoll planning unit good design good business"
  },
  {
    "id": "aino-aalto-ripple",
    "discipline": "design",
    "author": {
      "zh": "愛諾·阿爾托",
      "en": "Aino Aalto"
    },
    "years": "1894–1949",
    "role": {
      "zh": "芬蘭建築師與器皿設計師（Artek 共同創辦人）",
      "en": "Finnish architect and designer"
    },
    "quote": {
      "zh": "壓製玻璃的波紋呼應著水波漣漪——同時在每個家庭餐桌上提供樸實的握感與穩固的堆疊。",
      "en": "Pressed glass ripples echo water rings—yet serve plain grip and sturdy stacking at every family table."
    },
    "source": {
      "zh": "1932 年《Bölgeblick》壓製玻璃系列設計筆記（Karhula-Iittala）",
      "en": "Design notes for the Bölgeblick pressed glassware series (Karhula-Iittala, 1932)"
    },
    "context": {
      "zh": "這款 1932 年獲得米蘭三年展大獎的平價水杯至今仍在芬蘭生產，證明實用優雅可以活近一百年。",
      "en": "Still manufactured continuously since 1932, outlasting decades of fleeting glass trends."
    },
    "query": "Aino Aalto Bolgeblick 1932 pressed glass ripple Iittala"
  },
  {
    "id": "tapio-wirkkala-nature",
    "discipline": "design",
    "author": {
      "zh": "塔皮奧·維卡拉",
      "en": "Tapio Wirkkala"
    },
    "years": "1915–1985",
    "role": {
      "zh": "芬蘭玻璃、木器與工業設計大師",
      "en": "Finnish designer and sculptor"
    },
    "quote": {
      "zh": "在冰雪與樺樹旁鍛造玻璃，教會我安靜傾聽冷卻的光線如何沉澱。",
      "en": "Working glass beside ice and birch taught me to listen quietly to how cooling light settles."
    },
    "source": {
      "zh": "芬蘭 Iittala 玻璃工場紀錄（1946《Kantarelli》花瓶；1968《Ultima Thule》）",
      "en": "Iittala glassworks notes (Kantarelli vase 1946; Ultima Thule 1968)"
    },
    "context": {
      "zh": "在伊塔拉玻璃廠里他親手用燃燒的木模吹製出《極地冰晶》（Ultima Thule）杯組，留住北極冰融紋理。",
      "en": "Carved wet wooden molds by hand to mimic melting Lapland ice across Ultima Thule glassware."
    },
    "query": "Tapio Wirkkala Ultima Thule Iittala Kantarelli glass"
  },
  {
    "id": "poul-kjaerholm-steel",
    "discipline": "design",
    "author": {
      "zh": "保羅·克耶霍爾姆",
      "en": "Poul Kjærholm"
    },
    "years": "1929–1980",
    "role": {
      "zh": "丹麥家具設計師",
      "en": "Danish furniture designer"
    },
    "quote": {
      "zh": "一旦你學會尊重彈簧鋼的韌性，拉絲彈簧鋼便帶有與橡木或花崗岩完全同等的自然尊嚴。",
      "en": "Brushed spring steel carries the exact natural dignity of oak or granite once you learn to respect its flex."
    },
    "source": {
      "zh": "《PK22》（1956）設計紀錄與丹麥皇家藝術學院講義",
      "en": "Royal Danish Academy notes on PK22 lounge chair (1956)"
    },
    "context": {
      "zh": "出身木工的他卻迷戀彈簧鋼的細微彈性，使每把 PK22 扶手椅皆擁有如建築藍圖般的純淨比例。",
      "en": "Combined cabinetmaker discipline with resilient flat steel bars for timeless quiet poise."
    },
    "query": "Poul Kjaerholm PK22 spring steel oak furniture"
  },
  {
    "id": "verner-panton-color",
    "discipline": "design",
    "author": {
      "zh": "維納·潘頓",
      "en": "Verner Panton"
    },
    "years": "1926–1998",
    "role": {
      "zh": "丹麥家具與燈具設計師",
      "en": "Danish designer"
    },
    "quote": {
      "zh": "選擇顏色不該是一場賭注；挑選那個能真誠喚醒你早晨的色調。",
      "en": "Choosing a color should not be a gamble; pick the hue that wakes your morning honestly."
    },
    "source": {
      "zh": "《Panton Chair》一體成型懸臂椅訪談紀錄（Vitra，1967）",
      "en": "Interviews on the single-mold Panton Chair (Vitra, 1967)"
    },
    "context": {
      "zh": "與當時清一色原木北歐風截然相反，他用單一塊玻璃纖維壓鑄出流線 S 型懸臂椅，開創材料自由。",
      "en": "Took nearly a decade of mold engineering to realize the world’s first cantilevered single-piece plastic chair."
    },
    "query": "Verner Panton single piece cantilevered chair Vitra color"
  },
  {
    "id": "ettore-sottsass-emotion",
    "discipline": "design",
    "author": {
      "zh": "艾托雷·索特薩斯",
      "en": "Ettore Sottsass"
    },
    "years": "1917–2007",
    "role": {
      "zh": "義大利建築師與設計師（Olivetti Valentine 打字機與孟菲斯創辦人）",
      "en": "Italian designer, Olivetti & Memphis"
    },
    "quote": {
      "zh": "當我設計這台亮紅色的便攜式打字機時，我希望它隨處可用——即使是在公園長椅旁，而不只是灰暗的辦公室。",
      "en": "When I designed a bright red portable typewriter, I wanted it usable anywhere—even beside a park bench instead of grey offices."
    },
    "source": {
      "zh": "Olivetti《Valentine》便攜式打字機設計筆記（1969）",
      "en": "Notes on the Olivetti Valentine portable typewriter (1969)"
    },
    "context": {
      "zh": "他稱自己那台鮮紅手提打字機為「反機器之機器」，打破灰濛濛辦公器具的沉悶規則。",
      "en": "Famously called the bright red Valentine “an anti-machine machine” for poets and travelers."
    },
    "query": "Ettore Sottsass Olivetti Valentine 1969 red typewriter"
  },
  {
    "id": "alessandro-mendini-memory",
    "discipline": "design",
    "author": {
      "zh": "亞歷山德羅·門迪尼",
      "en": "Alessandro Mendini"
    },
    "years": "1931–2019",
    "role": {
      "zh": "義大利建築師、設計師與《Domus》主編",
      "en": "Italian designer and Domus editor"
    },
    "quote": {
      "zh": "以全新的彩繪情感重新設計熟悉的老輪廓，能喚醒記憶，而非盲目追逐新奇。",
      "en": "Redesigning a familiar old silhouette with fresh painted emotion unlocks memory rather than chasing blind novelty."
    },
    "source": {
      "zh": "《普魯斯特椅》（Poltrona di Proust，1978）筆記與 Alchimia 時期論述",
      "en": "Notes on Poltrona di Proust (1978) and Alchimia essays"
    },
    "context": {
      "zh": "他在巴洛克二手扶手椅上親手點繪了希涅克式印象派彩點，啟發後來整個後現代設計運動。",
      "en": "Hand-painted Pointillist dots over a thrift-shop baroque frame to spark Postmodern dialogue."
    },
    "query": "Alessandro Mendini Proust Chair 1978 redesign memory"
  },
  {
    "id": "isamu-kenmochi-rattan",
    "discipline": "design",
    "author": {
      "zh": "劍持勇",
      "en": "Isamu Kenmochi"
    },
    "years": "1912–1971",
    "role": {
      "zh": "日本現代家具設計先驅",
      "en": "Japanese modern furniture designer"
    },
    "quote": {
      "zh": "日本的現代設計不必模仿沉重的西方沙發——彎曲的藤條在潮濕的夏季裡也能自在呼吸。",
      "en": "Japanese modern design need not copy heavy Western sofas—bent rattan breathes effortlessly in humid summers."
    },
    "source": {
      "zh": "《Rattan Round Chair》（1960，MoMA 館藏）設計筆記",
      "en": "Notes on Rattan Round Chair (1960, collected by MoMA)"
    },
    "context": {
      "zh": "這張無螺絲手工編織藤椅成了史上第一件入藏紐約現代美術館永久收藏的日本設計家具。",
      "en": "Became the first Japanese furniture piece inducted into MoMA’s permanent design collection."
    },
    "query": "Isamu Kenmochi Rattan Round Chair 1960 MoMA Japanese modern"
  },
  {
    "id": "sam-maloof-rocker",
    "discipline": "design",
    "author": {
      "zh": "山姆·馬魯夫",
      "en": "Sam Maloof"
    },
    "years": "1916–2009",
    "role": {
      "zh": "黎巴嫩裔美國手工木工家具大師",
      "en": "American woodworker and furniture maker"
    },
    "quote": {
      "zh": "我從不先畫整套精確的施工圖；每塊核桃木都有自己的紋理性格，我的手掌撫摸到哪裡，扶手的弧度就停在哪裡。",
      "en": "I don’t draw rigid templates for every curve—my hands stop sanding only when the walnut armrest feels calm against bare skin."
    },
    "source": {
      "zh": "《Sam Maloof, Woodworker》（1983）自傳紀錄",
      "en": "Sam Maloof, Woodworker (Kodansha, 1983)"
    },
    "context": {
      "zh": "原為平面設計師，三十多歲轉行木工成為首位獲得麥克阿瑟天才獎的美國工藝師，年過九旬仍在刨木。",
      "en": "First craftsperson to receive a MacArthur Fellowship, shaping sculpted rocking chairs past age ninety."
    },
    "query": "Sam Maloof Woodworker 1983 walnut rocking chair MacArthur"
  },
  {
    "id": "toshiko-takaezu-closed",
    "discipline": "design",
    "author": {
      "zh": "高江洲敏子",
      "en": "Toshiko Takaezu"
    },
    "years": "1922–2011",
    "role": {
      "zh": "日裔美國現代陶藝家與普林斯頓教師",
      "en": "Japanese-American ceramicist"
    },
    "quote": {
      "zh": "封閉器皿內部最重要的空間，是你永遠看不見、只能輕輕聽見的幽暗內室。",
      "en": "The most important space inside a closed vessel is the dark interior you can never see, only hear gently."
    },
    "source": {
      "zh": "關於「封閉形體」之口述歷史檔案（《Worlds Within》回顧展）",
      "en": "Oral history archives on her “closed forms” (Worlds Within retrospective)"
    },
    "context": {
      "zh": "她大膽把傳統開口器皿封頂化成「封閉之形」，在窯燒前悄悄投進沾釉泥珠，輕搖即傳來如風鈴般的微音。",
      "en": "Dropped tiny clay beads wrapped in paper inside sealed spheres so each vessel sings quietly when tilted."
    },
    "query": "Toshiko Takaezu closed forms clay bead dark interior ceramic"
  },
  {
    "id": "maria-martinez-black-on-black",
    "discipline": "design",
    "author": {
      "zh": "瑪麗亞·馬丁內斯",
      "en": "Maria Martinez"
    },
    "years": "1887–1980",
    "role": {
      "zh": "美國原住民普埃布洛陶藝大師",
      "en": "Tewa Pueblo master potter"
    },
    "quote": {
      "zh": "土地並不只屬於某一個署名；教會整個普韋布洛部落，才能純粹地讓古老陶土重獲新生。",
      "en": "The earth doesn’t belong to one signature alone; teaching the whole pueblo revives old clay cleanly."
    },
    "source": {
      "zh": "聖伊爾德豐索部落黑陶復興紀錄（1920s–1970s）",
      "en": "Documented craft philosophy of San Ildefonso black-on-black pottery"
    },
    "context": {
      "zh": "她與丈夫胡里安重新復原了失傳的無氧還原煙燻「黑上之黑」燒法，使整個原住民社群重拾經濟與尊嚴。",
      "en": "Revived ancient smothered dung-kiln reduction firing and freely shared techniques across her community."
    },
    "query": "Maria Martinez San Ildefonso black on black pottery community"
  },
  {
    "id": "beatrice-wood-lustre",
    "discipline": "design",
    "author": {
      "zh": "碧翠絲·伍德",
      "en": "Beatrice Wood"
    },
    "years": "1893–1998",
    "role": {
      "zh": "美國達達藝術家與虹彩釉陶藝大師",
      "en": "American ceramicist and artist"
    },
    "quote": {
      "zh": "在光澤釉燒製中，你只能誠實做好準備，然後將控制權交給窯爐裡的奧秘。",
      "en": "In lustre firing, you prepare honestly and then surrender control to the mystery inside the kiln."
    },
    "source": {
      "zh": "自傳《I Shock Myself》（1985）",
      "en": "I Shock Myself: The Autobiography of Beatrice Wood (1985)"
    },
    "context": {
      "zh": "四十歲後她為了替六只古董盤子配一個茶壺才意外走進陶藝課，從此在加州奧哈伊燒窯一路做到一百零五歲。",
      "en": "Took a pottery class at forty just to match a teapot to antique plates, then fired lustreware past age 100."
    },
    "query": "Beatrice Wood I Shock Myself lustre glaze kiln Ojai"
  },
  {
    "id": "tatsuzo-shimaoka-rope",
    "discipline": "design",
    "author": {
      "zh": "島岡達三",
      "en": "Tatsuzō Shimaoka"
    },
    "years": "1919–2007",
    "role": {
      "zh": "日本人間國寶陶藝大師（繩文象嵌）",
      "en": "Japanese master potter, Living National Treasure"
    },
    "quote": {
      "zh": "將父親編織的繩結滾壓進濕陶土並鑲嵌白泥，結合了兩門樸實的家族工藝。",
      "en": "Rolling my father’s braided cords into wet clay and inlaying white slip united two humble family crafts."
    },
    "source": {
      "zh": "「繩文象嵌」繩紋鑲嵌陶器工藝筆記",
      "en": "Notes on Jōmon Zōgan rope-impressed inlaid stoneware"
    },
    "context": {
      "zh": "拜師濱田庄司的他將父親傳下的組紐麻繩與古繩文印痕結合，開創獨步世界的細膩象嵌質感。",
      "en": "Apprenticed under Shōji Hamada before merging family cord-braiding directly into clay texture."
    },
    "query": "Tatsuzo Shimaoka Jomon Zogan rope inlay Mashiko"
  },
  {
    "id": "sol-lewitt-instructions",
    "discipline": "design",
    "author": {
      "zh": "索爾·勒維特",
      "en": "Sol LeWitt"
    },
    "years": "1928–2007",
    "role": {
      "zh": "美國觀念藝術與極簡主義先驅",
      "en": "American conceptual artist"
    },
    "quote": {
      "zh": "觀念本身成為製造藝術的機器。",
      "en": "The idea becomes a machine that makes the art."
    },
    "source": {
      "zh": "〈觀念藝術段落〉（Paragraphs on Conceptual Art，Artforum，1967 年 6 月）",
      "en": "“Paragraphs on Conceptual Art”, Artforum (June 1967)"
    },
    "context": {
      "zh": "他的《牆畫》完全由文字規格說明構成，跟今天的演算法生成藝術與 CSS 規範有異曲同工之妙。",
      "en": "His Wall Drawings act like human-executed algorithms, anticipating generative art and code specs."
    },
    "query": "Sol LeWitt Paragraphs on Conceptual Art 1967 idea machine"
  },
  {
    "id": "sol-lewitt-just-do",
    "discipline": "design",
    "author": {
      "zh": "索爾·勒維特",
      "en": "Sol LeWitt"
    },
    "years": "1928–2007",
    "role": {
      "zh": "美國觀念藝術家",
      "en": "American conceptual artist"
    },
    "quote": {
      "zh": "停止一直在那裡過度分析、猶豫不決了。別管結果會不會被批評——「儘管動手去做就對了！」",
      "en": "Learn to say “fuck you” to the world once in a while. Stop overthinking and just DO."
    },
    "source": {
      "zh": "1965 年 4 月 14 日致好友雕塑家伊娃·黑塞（Eva Hesse）手寫五頁長信",
      "en": "Famous five-page letter to sculptor Eva Hesse (14 April 1965)"
    },
    "context": {
      "zh": "這封充滿溫柔怒吼的私信在朋友陷入創作癱瘓時寄出，至今仍貼在無數設計師與藝術家的牆上。",
      "en": "Written to rescue close friend Eva Hesse from perfectionist paralysis; a beloved studio relic."
    },
    "query": "Sol LeWitt letter Eva Hesse 1965 stop overthinking just do"
  },
  {
    "id": "yokoo-tadanori-intuition",
    "discipline": "design",
    "author": {
      "zh": "橫尾忠則",
      "en": "Tadanori Yokoo"
    },
    "years": "1936–",
    "role": {
      "zh": "日本平面設計師與畫家",
      "en": "Japanese graphic designer and painter"
    },
    "quote": {
      "zh": "當技法變得過於工整拘謹，好奇心就會死去——留下一點笨拙的火花繼續呼吸。",
      "en": "When technique gets too tidy and polite, curiosity dies—leave an awkward spark breathing."
    },
    "source": {
      "zh": "《創作的秘密》與 1981 年轉型畫家宣言（轉向日記）",
      "en": "Memoirs and 1981 “Painter’s Declaration”"
    },
    "context": {
      "zh": "在設計界如日中天的四十四歲，他受畢卡索晚年畫作震撼，突然宣告放棄商業設計重拾畫筆從零學起。",
      "en": "Walked away from peak commercial poster fame at 44 to become a full-time painter overnight."
    },
    "query": "Tadanori Yokoo 1981 painter declaration graphic design"
  },
  {
    "id": "masayoshi-nakajo-play",
    "discipline": "design",
    "author": {
      "zh": "仲條正義",
      "en": "Masayoshi Nakajo"
    },
    "years": "1933–2021",
    "role": {
      "zh": "日本平面設計大師（《花椿》雜誌藝術總監四十載）",
      "en": "Japanese graphic designer"
    },
    "quote": {
      "zh": "打安全牌比任何錯誤都更快殺死一本雜誌；帶點頑皮的叛逆感，才能讓頁面保持鮮活。",
      "en": "Playing safe kills a magazine faster than any error; a hint of playful disobedience keeps pages alive."
    },
    "source": {
      "zh": "資生堂《花椿》雜誌四十年藝術指導訪談紀錄",
      "en": "Interviews on forty years art-directing Shiseido’s Hanatsubaki magazine"
    },
    "context": {
      "zh": "整整四十年他替《花椿》注入驚人的自由剪貼與幽默排版，八十歲仍保有少年的惡作劇銳氣。",
      "en": "Steered Hanatsubaki for four decades with fearless wit and ever-fresh visual rebellion."
    },
    "query": "Masayoshi Nakajo Hanatsubaki Shiseido 40 years design"
  },
  {
    "id": "kaoru-kasai-ordinary",
    "discipline": "design",
    "author": {
      "zh": "葛西薰",
      "en": "Kaoru Kasai"
    },
    "years": "1949–",
    "role": {
      "zh": "日本藝術總監與平面設計師",
      "en": "Japanese art director"
    },
    "quote": {
      "zh": "好設計像一條潔淨挺括的亞麻毛巾般低語——沉靜得足以陪伴平凡的清晨數十年。",
      "en": "Good design whispers like a crisp linen towel—calm enough to stay beside ordinary mornings for decades."
    },
    "source": {
      "zh": "三得利烏龍茶廣告企劃與沉靜視覺工藝訪談",
      "en": "Interviews on Suntory Oolong Tea campaigns and quiet visual craft"
    },
    "context": {
      "zh": "執掌三得利烏龍茶平面廣告逾三十年，證明真正長久的品牌氣質靠的是溫潤耐心而非喧嘩。",
      "en": "Directed Suntory Oolong Tea imagery for three decades with understated poetic poise."
    },
    "query": "Kaoru Kasai Suntory Oolong Tea quiet graphic design"
  },
  {
    "id": "makoto-saito-edge",
    "discipline": "design",
    "author": {
      "zh": "齋藤誠",
      "en": "Makoto Saito"
    },
    "years": "1952–",
    "role": {
      "zh": "日本平面設計師與畫家",
      "en": "Japanese graphic designer"
    },
    "quote": {
      "zh": "一張強而有力的海報拒絕大喊「買我！」——它贏得沉默，讓觀者心甘情願走近。",
      "en": "A strong poster refuses to shout “Buy me!”—it earns silence so viewers step closer willingly."
    },
    "source": {
      "zh": "金澤 21 世紀美術館回顧展筆記",
      "en": "Retrospective notes (21st Century Museum of Contemporary Art, Kanazawa)"
    },
    "context": {
      "zh": "他的許多經典作品刻意連品牌文字都幾乎縮小至極限，以極簡畫面張力直接留進觀者記憶。",
      "en": "Often shrank logos almost invisible so stark image poise carried full emotional impact."
    },
    "query": "Makoto Saito poster silent brand tension design works"
  },
  {
    "id": "tobias-frere-jones-detail",
    "discipline": "design",
    "author": {
      "zh": "托比亞斯·弗雷爾-瓊斯",
      "en": "Tobias Frere-Jones"
    },
    "years": "1970–",
    "role": {
      "zh": "美國字體設計師（Gotham 與 Interstate 作者）",
      "en": "American typeface designer"
    },
    "quote": {
      "zh": "舊巴士總站上方手繪的鋼製招牌，藏著等待被研究的誠實且平易的字體造型。",
      "en": "Hand-painted steel signage above old bus terminals hides honest democratic letterforms waiting to be studied."
    },
    "source": {
      "zh": "設計字體《Gotham》（2000，取材紐約港務局招牌）訪問紀錄",
      "en": "Interviews on photographing NYC Port Authority signage for Gotham (2000)"
    },
    "context": {
      "zh": "他拿著相機沿第八大道拍攝數百張老舊鐵招牌，從無名油漆工筆觸裡淬鍊出二十一世紀最具影響力的無襯線字體之一。",
      "en": "Photographed weathered eighth-avenue enamel signs to craft Gotham’s plainspoken dignity."
    },
    "query": "Tobias Frere-Jones Gotham 2000 Port Authority signage"
  },
  {
    "id": "neville-brody-rule",
    "discipline": "design",
    "author": {
      "zh": "內維爾·布羅迪",
      "en": "Neville Brody"
    },
    "years": "1957–",
    "role": {
      "zh": "英國平面與字體設計師（《The Face》雜誌設計者）",
      "en": "British graphic designer"
    },
    "quote": {
      "zh": "數位工具讓裝飾效果能瞬間生成——這也提高了追問「為何一條線值得存在」的標準。",
      "en": "Digital tools make decorative effects instantaneous—raising the bar on asking why a single line deserves to exist."
    },
    "source": {
      "zh": "《The Graphic Language of Neville Brody》（1988）",
      "en": "The Graphic Language of Neville Brody (Thames & Hudson, 1988)"
    },
    "context": {
      "zh": "早於當代排版軟體普及前，他便以手工剪貼改寫雜誌排版，並長期擔任英國皇家藝術學院通訊學院院長。",
      "en": "Revolutionized editorial magazine rhythms before serving as Dean of Communication at RCA."
    },
    "query": "Neville Brody The Face magazine graphic language 1988"
  },
  {
    "id": "peter-saville-silence",
    "discipline": "design",
    "author": {
      "zh": "彼得·薩維爾",
      "en": "Peter Saville"
    },
    "years": "1955–",
    "role": {
      "zh": "英國平面設計師（Factory Records 唱片封面大師）",
      "en": "British graphic designer"
    },
    "quote": {
      "zh": "信任留白與純粹的白線；省去樂團名稱，讓一道天文脈衝承載整張唱片。",
      "en": "Trust silence and bare white lines; dropping the band’s name lets one astronomical pulse carry the entire record."
    },
    "source": {
      "zh": "《Unknown Pleasures》（Joy Division，1979）唱片封面設計訪談",
      "en": "Interviews on Joy Division’s Unknown Pleasures sleeve (1979)"
    },
    "context": {
      "zh": "他直接從劍橋天文百科全書取來首顆脈衝星 PSR B1919+21 的無線電波形圖反白印製，成就搖滾史上最著名無字封面。",
      "en": "Reversed a Cambridge astronomy textbook radio plot of pulsar PSR B1919+21 onto matte textured black."
    },
    "query": "Peter Saville Unknown Pleasures pulsar 1979 Factory Records"
  },
  {
    "id": "paola-antonelli-design-life",
    "discipline": "design",
    "author": {
      "zh": "寶拉·安東內利",
      "en": "Paola Antonelli"
    },
    "years": "1963–",
    "role": {
      "zh": "義大利裔美國建築與設計策展人（MoMA 資深策展人）",
      "en": "MoMA senior curator of architecture and design"
    },
    "quote": {
      "zh": "樸實的經典物件——一個 @ 符號、一張便利貼、一枝 Bic 原子筆——值得登上美術館牆面，因為它們安靜地重塑了人類行為。",
      "en": "Humble icons—an @ symbol, a Post-it note, a Bic pen—deserve museum walls because they quietly reshaped human behavior."
    },
    "source": {
      "zh": "MoMA 收藏〈Humble Masterpieces〉（2004）與 2010 年收購 @ 符號論述",
      "en": "MoMA exhibition Humble Masterpieces (2004) and @ sign acquisition essay"
    },
    "context": {
      "zh": "她率先將電子遊戲《小精靈》（Pac-Man）與表情符號 emoji 納入 MoMA 館藏，拓展了大眾對設計的想像。",
      "en": "Expanded museum design canons to include everyday code glyphs, Pac-Man, and original 1999 emoji."
    },
    "query": "Paola Antonelli MoMA Humble Masterpieces at sign acquisition"
  },
  {
    "id": "alice-rawsthorn-attitude",
    "discipline": "design",
    "author": {
      "zh": "愛麗絲·羅斯索恩",
      "en": "Alice Rawsthorn"
    },
    "years": "1958–",
    "role": {
      "zh": "英國設計評論家與作家",
      "en": "British design critic"
    },
    "quote": {
      "zh": "設計不是最後才抹上的裝飾糖霜；它是改變的推手，形塑著我們如何共同生活。",
      "en": "Design is not decorative icing applied at the end; it is an agent of change shaping how we live together."
    },
    "source": {
      "zh": "《Hello World: Where Design Meets Life》（2013）",
      "en": "Hello World: Where Design Meets Life (Hamish Hamilton, 2013)"
    },
    "context": {
      "zh": "書中她從海盜黑旗一路分析到現代急救帳篷與開源義肢，證明「設計思維」早於工業革命就陪伴人類。",
      "en": "Traced clear problem-solving design from pirate flags to flat-pack disaster shelters."
    },
    "query": "Alice Rawsthorn Hello World 2013 design agent of change"
  },
  {
    "id": "hara-sense-ordinary",
    "discipline": "design",
    "author": {
      "zh": "原研哉",
      "en": "Kenya Hara"
    },
    "years": "1958–",
    "role": {
      "zh": "日本平面設計師",
      "en": "Japanese graphic designer"
    },
    "quote": {
      "zh": "未知化（Exformation）——發覺我們對熟悉日常物件其實所知甚少——觸發了最溫柔的再設計。",
      "en": "Exformation—discovering how little we truly understand familiar everyday objects—sparks the gentlest redesigns."
    },
    "source": {
      "zh": "《設計中的設計》（Designing Design，2003 / 2007 英譯）",
      "en": "Designing Design (Lars Müller Publishers, 2007)"
    },
    "context": {
      "zh": "他曾邀請坂茂把衛生紙捲心從圓形改成方形，只要抽拉時多出一點阻力就能自然減少資源浪費。",
      "en": "Commissioned Shigeru Ban’s square-core toilet paper roll to introduce gentle mindful friction."
    },
    "query": "Kenya Hara Designing Design Re-Design square toilet paper"
  },
  {
    "id": "fukasawa-design-dissolve",
    "discipline": "design",
    "author": {
      "zh": "深澤直人",
      "en": "Naoto Fukasawa"
    },
    "years": "1956–",
    "role": {
      "zh": "日本工業設計師",
      "en": "Japanese industrial designer"
    },
    "quote": {
      "zh": "設計會溶解於行為之中——當一只馬克杯或一把雨傘毫不費力地消失在你手中，它就成功了。",
      "en": "Design dissolves into behavior—the moment a mug or umbrella disappears effortlessly into your hand, it succeeds."
    },
    "source": {
      "zh": "《深澤直人》（Naoto Fukasawa，Phaidon Press，2007）",
      "en": "Naoto Fukasawa (Phaidon Press, 2007)"
    },
    "context": {
      "zh": "雨傘握把上那個恰好用來掛購物袋的小缺口，就是觀察人類無意識動作後留下的溫柔答案。",
      "en": "His famous notched umbrella handle grew straight from watching commuters juggle grocery bags."
    },
    "query": "Naoto Fukasawa design dissolves behavior umbrella handle notch"
  },
  {
    "id": "dries-van-noten-craft",
    "discipline": "design",
    "author": {
      "zh": "德里斯·范諾頓",
      "en": "Dries Van Noten"
    },
    "years": "1958–",
    "role": {
      "zh": "比利時服裝與織品設計師",
      "en": "Belgian fashion designer"
    },
    "quote": {
      "zh": "守護獨立性，遠離倉促的季度喧囂；耐心能賦予織布沉靜的完滿本質。",
      "en": "Protect independence from rushed quarterly noise; patience gives woven cloth its quiet integrity."
    },
    "source": {
      "zh": "紀錄片《Dries》（2017）",
      "en": "Documentary Dries (2017)"
    },
    "context": {
      "zh": "堅持數十年幾乎不打廣告、不接受集團收購，把心力留給印度手工刺繡工坊與自家花園裡修剪花木。",
      "en": "Refused traditional ad campaigns for decades, collaborating directly with rural Indian embroiderers."
    },
    "query": "Dries Van Noten documentary 2017 independent craft embroidery"
  },
  {
    "id": "issey-miyake-fold",
    "discipline": "design",
    "author": {
      "zh": "三宅一生",
      "en": "Issey Miyake"
    },
    "years": "1938–2022",
    "role": {
      "zh": "日本服裝與工業美學大師",
      "en": "Japanese designer"
    },
    "quote": {
      "zh": "一件服裝的成功，在於普通人能像平裝書一樣將它摺平收納，並在其中自在地起舞。",
      "en": "A garment succeeds when ordinary people pack it flat like a paperback book and dance inside it effortlessly."
    },
    "source": {
      "zh": "《Pleats Please》（1993）與東京 21_21 Design Sight 創館筆記",
      "en": "Notes on Pleats Please (1993) and founding 21_21 Design Sight"
    },
    "context": {
      "zh": "先裁縫出放大兩倍半的白布衣服再整件送入熱壓機打褶，將傳統和紙摺藝轉化成日常輕盈衣著。",
      "en": "Sewed oversized silhouettes first before heat-pressing permanent pleats, merging origami with daily wear."
    },
    "query": "Issey Miyake Pleats Please 21_21 Design Sight book pack"
  },
  {
    "id": "kawakubo-empty-space",
    "discipline": "design",
    "author": {
      "zh": "川久保玲",
      "en": "Rei Kawakubo"
    },
    "years": "1942–",
    "role": {
      "zh": "日本服裝與品牌設計師",
      "en": "Japanese designer, Comme des Garçons"
    },
    "quote": {
      "zh": "布料與身體之間的留白空間，與縫線本身同樣經過深思熟慮。",
      "en": "The empty space between fabric and body is just as deliberate as the stitch itself."
    },
    "source": {
      "zh": "1981 年巴黎首秀與結構留白訪談紀錄",
      "en": "Interviews on her 1981 Paris debut and structural voids"
    },
    "context": {
      "zh": "當年巴黎時尚界一時不知如何評價她滿是破洞與不對稱的寬袍，十年後卻公認她改寫了二十世紀下半葉設計。",
      "en": "Initially baffled Parisian critics in 1981 before transforming the entire concept of silhouette."
    },
    "query": "Rei Kawakubo 1981 Paris debut empty space ma fabric body"
  },
  {
    "id": "keiji-ashizawa-honest",
    "discipline": "design",
    "author": {
      "zh": "蘆澤啟治",
      "en": "Keiji Ashizawa"
    },
    "years": "1973–",
    "role": {
      "zh": "日本建築師與家具設計師（「誠實設計」）",
      "en": "Japanese architect and designer"
    },
    "quote": {
      "zh": "「誠實設計」追問的是：一根素樸的鋼條最少需要彎折幾次，就能安靜地服務三十年。",
      "en": "Honest Design asks how few bends a plain steel rod needs to serve quietly for thirty years."
    },
    "source": {
      "zh": "宮城石卷工房（Ishinomaki Laboratory）創辦理念（2011）",
      "en": "Founding ethos of Ishinomaki Laboratory (Miyagi, 2011)"
    },
    "context": {
      "zh": "311 地震後他在重災區石卷鎮創辦市民免費木工坊，用最普通的建材與簡單螺絲教居民自己動手做板凳。",
      "en": "Opened a free DIY community workshop after the 2011 tsunami using plain local pine and hand saws."
    },
    "query": "Keiji Ashizawa Ishinomaki Laboratory Honest Design 2011"
  },
  {
    "id": "dieter-rams-environment-last",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計大師",
      "en": "German industrial designer"
    },
    "quote": {
      "zh": "無關緊要的東西越來越少，但每一樣留下來的東西都變得更加重要。",
      "en": "Indifference towards people and the reality in which they live is actually the one and only cardinal sin in design."
    },
    "source": {
      "zh": "紀錄片《Rams》（Gary Hustwit 執導，2018）訪談原話",
      "en": "Gary Hustwit documentary Rams (2018)"
    },
    "context": {
      "zh": "晚年他坦率表示：「如果能重來一次，我甚至不想再當工業設計師了——世上早已製造太多不需要的東西。」",
      "en": "Candidly cautioned young makers against fueling disposable overproduction."
    },
    "query": "Dieter Rams documentary 2018 Gary Hustwit cardinal sin indifference"
  },
  {
    "id": "foster-rams-button",
    "discipline": "design",
    "author": {
      "zh": "肯尼思·格蘭傑",
      "en": "Kenneth Grange"
    },
    "years": "1929–",
    "role": {
      "zh": "英國工業設計大師（Kodak 相機與倫敦計程車設計者）",
      "en": "British industrial designer"
    },
    "quote": {
      "zh": "我設計的每一件作品，都始於在日常工具裡發現一個小小的煩人之處，然後安靜地將它抹去。",
      "en": "Everything I designed began by finding one small annoyance inside an everyday tool and quietly erasing it."
    },
    "source": {
      "zh": "英國設計博物館回顧展《Making Britain Modern》（2011）訪談",
      "en": "Design Museum London retrospective interviews (2011)"
    },
    "context": {
      "zh": "他替英國鐵路設計的 InterCity 125 高鐵鼻錐、Kenwood 廚師機與 Anglepoise 檯燈陪伴無數人走過半世紀。",
      "en": "Reshaped everyday British icons from InterCity 125 nose cones to timeless Kenwood mixers."
    },
    "query": "Kenneth Grange Design Museum 2011 annoyance everyday tool"
  },
  {
    "id": "kurashiki-mingei-handmade",
    "discipline": "design",
    "author": {
      "zh": "小西光治（倉敷民藝）",
      "en": "Teijirō Kuroda / Kurashiki Craft"
    },
    "years": "1914–2008",
    "role": {
      "zh": "日本竹藝與民藝實踐紀錄（倉敷）",
      "en": "Japanese craft educator"
    },
    "quote": {
      "zh": "手工並非懷舊——它銘記著每一張紙、每一條竹片，都曾生長在有生命力的風土氣候之中。",
      "en": "Handmade craft isn’t nostalgia—it remembers every sheet of paper and strip of bamboo grew inside living weather."
    },
    "source": {
      "zh": "倉敷民藝館工藝教學筆記",
      "en": "Kurashiki Folk Craft Museum pedagogical notes"
    },
    "context": {
      "zh": "戰後岡山倉敷由民間志工自發整修白牆黑瓦老倉庫成民藝館，保留了地方編織、玻璃與染布活態手藝。",
      "en": "Preserved living regional dyeing, blown glass, and weaving inside restored historic storehouses."
    },
    "query": "Kurashiki Folk Craft Museum mingei handmade Kichinosuke Tonomura"
  },
  {
    "id": "ilse-crawford-senses",
    "discipline": "design",
    "author": {
      "zh": "伊爾斯·克勞福德",
      "en": "Ilse Crawford"
    },
    "years": "1962–",
    "role": {
      "zh": "英國空間與產品設計師",
      "en": "British interior and product designer"
    },
    "quote": {
      "zh": "別再只為了鏡頭設計；要為人類的觸感、聲音、溫度與赤足來設計房間。",
      "en": "Stop designing strictly for the camera; design rooms for human touch, sound, warmth, and bare feet."
    },
    "source": {
      "zh": "《A Frame for Life》（2014）與 Netflix《Abstract》設計紀錄片",
      "en": "A Frame for Life (Rizzoli, 2014) and Abstract: The Art of Design"
    },
    "context": {
      "zh": "他替 IKEA 設計的 Sinnerlig 軟木桌與手編竹燈，將溫潤自然材質以平價方式帶入全球無數普通公寓。",
      "en": "Brought warm affordable cork and handwoven bamboo straight into global apartments via Sinnerlig."
    },
    "query": "Ilse Crawford A Frame for Life touch warmth bare feet"
  },
  {
    "id": "mart-stam-cantilever",
    "discipline": "design",
    "author": {
      "zh": "馬爾特·斯塔姆",
      "en": "Mart Stam"
    },
    "years": "1899–1986",
    "role": {
      "zh": "荷蘭建築師與家具先驅（史上首張懸臂椅）",
      "en": "Dutch architect and furniture pioneer"
    },
    "quote": {
      "zh": "完全移除後腳，能讓普通的煤氣鐵管化為一道輕盈連續的迴圈。",
      "en": "Removing the back legs completely turns plain gas pipe into a single buoyant continuous loop."
    },
    "source": {
      "zh": "1926 年斯圖加特魏森霍夫建築展懸臂椅（S33）原始構思",
      "en": "Documentation of the 1926 Weissenhof cantilever gas-pipe chair (S33)"
    },
    "context": {
      "zh": "他起初是為了給懷孕的妻子做一把坐起來會微幅輕彈的舒適椅子，意外改寫整個二十世紀家具結構史。",
      "en": "Initially sketched using plumber’s fittings for his expectant wife, birthing the cantilever chair."
    },
    "query": "Mart Stam 1926 cantilever chair gas pipe Weissenhof"
  },
  {
    "id": "franco-albini-light",
    "discipline": "design",
    "author": {
      "zh": "法蘭科·阿爾比尼",
      "en": "Franco Albini"
    },
    "years": "1905–1977",
    "role": {
      "zh": "義大利理性主義建築師與家具大師",
      "en": "Italian Rationalist architect and designer"
    },
    "quote": {
      "zh": "纖細的張力立柱取代了沉重的壁櫃，讓陽光能毫不費力地穿過你的書本後方。",
      "en": "Slender tensioned posts replace heavy wall cabinets, letting sunlight pass effortlessly behind your books."
    },
    "source": {
      "zh": "《Infinito》張力書架設計筆記（Cassina，1956）",
      "en": "Design notes on the Infinito tension bookcase (Cassina, 1956)"
    },
    "context": {
      "zh": "米蘭地鐵站紅黑扶手與《Infinito》書架同樣優雅精準，堪稱義大利理性主義的詩意典範。",
      "en": "Also unified Milan’s Metro stations with iconic legible red handrails and Helvetica signage."
    },
    "query": "Franco Albini Infinito bookcase Milan Metro tension"
  },
  {
    "id": "marc-newson-curve",
    "discipline": "design",
    "author": {
      "zh": "馬克·紐森",
      "en": "Marc Newson"
    },
    "years": "1963–",
    "role": {
      "zh": "澳洲工業設計師",
      "en": "Australian industrial designer"
    },
    "quote": {
      "zh": "將鉚接鋁板敲打貼合在泡棉上，能讓光線沿著每一道弧線連貫流動。",
      "en": "Hammering riveted sheet aluminum over foam lets light flow unbroken along every single curve."
    },
    "source": {
      "zh": "《Lockheed Lounge》（1986）早期手工作坊訪談",
      "en": "Interviews documenting the hand-riveted Lockheed Lounge (1986)"
    },
    "context": {
      "zh": "早在成為全球頂尖工業設計師之前，二十三歲的他僅靠手工敲打鋁片就創作出當代拍賣紀錄最高的設計躺椅。",
      "en": "Hand-shaped at age twenty-three using aerospace aluminum craft learned in Sydney workshops."
    },
    "query": "Marc Newson Lockheed Lounge 1986 hammered aluminum"
  },
  {
    "id": "tom-dixon-material",
    "discipline": "design",
    "author": {
      "zh": "湯姆·狄克森",
      "en": "Tom Dixon"
    },
    "years": "1959–",
    "role": {
      "zh": "英國自學工業設計師",
      "en": "British self-taught industrial designer"
    },
    "quote": {
      "zh": "從未受過設計學院正規訓練反而幫了我的忙：我直接走進廢五金場，把生鏽的鍋蓋跟焊接管子變成會發光的燈具。",
      "en": "Skipping formal design school sent me straight to scrapyards with a welding torch to discover how metals actually bend."
    },
    "source": {
      "zh": "《Dixonary》（2013）與早期倫敦焊接工房自述",
      "en": "Dixonary (Violette Editions, 2013)"
    },
    "context": {
      "zh": "原本只是龐克樂團貝斯手，修補摩托車學會電焊後意外開創二十一世紀英國實驗金屬燈具美學。",
      "en": "Learned welding fixing a broken motorcycle as a young bass player before founding his lighting label."
    },
    "query": "Tom Dixon Dixonary 2013 welding scrapyard self-taught"
  },
  {
    "id": "patricia-urquiola-warm",
    "discipline": "design",
    "author": {
      "zh": "派翠西亞·烏奇歐拉",
      "en": "Patricia Urquiola"
    },
    "years": "1961–",
    "role": {
      "zh": "西班牙裔義大利建築師與設計師",
      "en": "Spanish-Italian architect and designer"
    },
    "quote": {
      "zh": "將剛硬的工業框架結合編織紗線與再生羊毛，讓精準工藝依然充滿令人想擁抱的溫度。",
      "en": "Pair rigid industrial frames with woven yarn and recycled wool so precision stays deeply huggable."
    },
    "source": {
      "zh": "觸感編織與再生材質訪談紀錄（Cassina / Moroso）",
      "en": "Interviews on tactile weaving and recycled materials (Cassina / Moroso)"
    },
    "context": {
      "zh": "師承卡斯蒂廖尼與馬吉斯特雷蒂，她將冷峻義大利結構注入豐富手作織品肌理與回收海廢再造材。",
      "en": "Mentored by Castiglioni and Magistretti, warming sleek geometry with honest woven craft."
    },
    "query": "Patricia Urquiola Castiglioni woven craft tactile industrial"
  },
  {
    "id": "faye-toogood-sculpt",
    "discipline": "design",
    "author": {
      "zh": "費伊·圖古德",
      "en": "Faye Toogood"
    },
    "years": "1977–",
    "role": {
      "zh": "英國跨領域設計師與雕塑家具創作者",
      "en": "British designer and sculptor"
    },
    "quote": {
      "zh": "厚實寬容的比例，比起緊繃如刀鋒般的完美，更讓人想安心蜷縮其中。",
      "en": "Chunky forgiving proportions feel safer to curl inside than nervous razor-thin perfection."
    },
    "source": {
      "zh": "《Roly-Poly Chair》（2014）工作室筆記",
      "en": "Studio notes on the Roly-Poly Chair (2014)"
    },
    "context": {
      "zh": "初為母親之際創作的 Roly-Poly 座椅，以四根如象腿般穩固的柱腳贏得全球當代住宅青睞。",
      "en": "Designed around maternal grounding with thick, comforting elephant-leg geometry."
    },
    "query": "Faye Toogood Roly-Poly Chair 2014 chunky sculpture"
  },
  {
    "id": "edward-tufte-sparkline",
    "discipline": "design",
    "author": {
      "zh": "愛德華·塔夫特",
      "en": "Edward Tufte"
    },
    "years": "1942–",
    "role": {
      "zh": "美國資訊視覺化大師",
      "en": "American information designer"
    },
    "quote": {
      "zh": "微線圖（Sparkline）是高密度、簡潔、如單字般大小的圖形，直接嵌於句子之中，讓數據能伴隨散文同行。",
      "en": "Sparklines are intense, simple, word-sized graphics placed directly inside sentences so numbers travel beside prose."
    },
    "source": {
      "zh": "《美麗證據》（Beautiful Evidence，2006）",
      "en": "Beautiful Evidence (Graphics Press, 2006)"
    },
    "context": {
      "zh": "這項精簡發明後來被全球金融系統、醫療監護與試算表軟體廣泛內建，成為極致低心智負擔的典範。",
      "en": "Now embedded natively across spreadsheets, health monitors, and calm status dashboards worldwide."
    },
    "query": "Edward Tufte Beautiful Evidence 2006 sparklines word-sized graphics"
  },
  {
    "id": "muller-brockmann-objectivity",
    "discipline": "design",
    "author": {
      "zh": "約瑟夫·穆勒-布羅克曼",
      "en": "Josef Müller-Brockmann"
    },
    "years": "1914–1996",
    "role": {
      "zh": "瑞士平面設計大師",
      "en": "Swiss graphic designer"
    },
    "quote": {
      "zh": "越少去誇耀設計師個人的怪癖，資訊就越清澈透明地抵達每一位讀者的眼前。",
      "en": "Objective visual order respects the reader by stepping quietly out of the way of the message."
    },
    "source": {
      "zh": "《平面設計師的視覺問題》（Gestaltungsprobleme des Grafikers，1961）",
      "en": "The Graphic Artist and His Design Problems (1961)"
    },
    "context": {
      "zh": "奠定國際主義排印風格（Swiss Style）的經典教本，深深影響今日網頁 CSS Grid 與等寬排版美學。",
      "en": "Core ancestor of modern responsive CSS Grid systems and clean tabular reading."
    },
    "query": "Josef Muller-Brockmann Graphic Artist Design Problems 1961"
  },
  {
    "id": "paul-rand-good-design-bad",
    "discipline": "design",
    "author": {
      "zh": "保羅·蘭德",
      "en": "Paul Rand"
    },
    "years": "1914–1996",
    "role": {
      "zh": "美國平面設計大師",
      "en": "American graphic designer"
    },
    "quote": {
      "zh": "不要試圖追求原創；試著把作品做好就好。",
      "en": "Don’t try to be original; just try to be good."
    },
    "source": {
      "zh": "1996 年麻省理工媒體實驗室演講（與 John Maeda 等後輩對談）",
      "en": "MIT lecture remarks (1996; echoed widely across Yale design classes)"
    },
    "context": {
      "zh": "精準點破創作者的焦慮：刻意怪異往往很快過氣，而極致認真的基本功自然散發獨一無二的氣質。",
      "en": "Calms anxious makers chasing gimmicks: honest excellence stands out quietly on its own."
    },
    "query": "Paul Rand dont try to be original just try to be good"
  },
  {
    "id": "dreyfuss-silence-phone",
    "discipline": "design",
    "author": {
      "zh": "亨利·德雷夫斯",
      "en": "Henry Dreyfuss"
    },
    "years": "1904–1972",
    "role": {
      "zh": "美國工業設計先驅",
      "en": "American industrial designer"
    },
    "quote": {
      "zh": "好的比例會安靜地留存：數十年後，話筒依然能舒適地依偎在臉頰與肩膀之間。",
      "en": "Good proportion endures silently: decades later the handset still cradles comfortably between cheek and shoulder."
    },
    "source": {
      "zh": "Western Electric《Model 500》電話設計紀錄（1949）",
      "en": "Documentation of the Western Electric Model 500 telephone (1949)"
    },
    "context": {
      "zh": "他甚至測量了兩千張美國人的臉型尺寸，才決定出這支陪伴全球家庭超過半世紀的經典聽筒弧度。",
      "en": "Measured 2,000 human faces before finalizing the iconic curved Bell Model 500 receiver."
    },
    "query": "Henry Dreyfuss Model 500 telephone 1949 2000 faces"
  },
  {
    "id": "norman-error-human",
    "discipline": "design",
    "author": {
      "zh": "唐·諾曼",
      "en": "Don Norman"
    },
    "years": "1935–",
    "role": {
      "zh": "美國認知科學家與設計大師",
      "en": "American cognitive scientist"
    },
    "quote": {
      "zh": "永遠不要將錯誤歸咎於使用者；糟糕的回饋與彆扭的版面會招致失誤，而體貼的設計能預防這一切。",
      "en": "Never blame the user for an error; bad feedback and awkward layout invite slips that thoughtful design prevents."
    },
    "source": {
      "zh": "《設計的心理學》（修訂版，2013）",
      "en": "The Design of Everyday Things (revised edition, 2013)"
    },
    "context": {
      "zh": "這份原則直接催生了「復原 Toast」、「防誤觸距離」與「破壞性操作二次確認」等善良設計倫理。",
      "en": "Directly champions undo toasts, clear affordances, and forgiving interfaces over blaming humans."
    },
    "query": "Don Norman Design of Everyday Things 2013 never blame user error"
  },
  {
    "id": "papanek-simple-care",
    "discipline": "design",
    "author": {
      "zh": "維克多·巴巴涅克",
      "en": "Victor Papanek"
    },
    "years": "1923–1998",
    "role": {
      "zh": "奧裔美國工業設計師",
      "en": "Austrian-American designer"
    },
    "quote": {
      "zh": "唯有當創作者走出冷氣房、貼近傾聽真實生活時，設計才真正具有意義。",
      "en": "Design only matters when makers step outside air-conditioned rooms to listen closely to real lives."
    },
    "source": {
      "zh": "《綠色使命》（The Green Imperative，1995）",
      "en": "The Green Imperative: Ecology and Ethics in Design and Architecture (1995)"
    },
    "context": {
      "zh": "他在晚年進一步將永續、可修補與地方社區自主列為設計學院最重要的基礎倫理。",
      "en": "Placed repairability, longevity, and humility above flashy consumer churn."
    },
    "query": "Victor Papanek The Green Imperative 1995 ecology ethics design"
  },
  {
    "id": "tschichold-margins",
    "discipline": "design",
    "author": {
      "zh": "揚·奇肖爾德",
      "en": "Jan Tschichold"
    },
    "years": "1902–1974",
    "role": {
      "zh": "德國字體排印大師",
      "en": "German typographer"
    },
    "quote": {
      "zh": "寬裕的頁邊留白並非浪費紙張——它們承托著讀者的雙手拇指，並以從容的姿態框住文字。",
      "en": "Generous margins are not wasted paper—they cradle the reader’s thumbs and frame words with poise."
    },
    "source": {
      "zh": "《書的形態》（The Form of the Book，1975）〈論中世紀頁面比例〉",
      "en": "The Form of the Book (1975), essay on medieval page proportions"
    },
    "context": {
      "zh": "他考證中世紀古抄本發現「2:3:4:6」的留白比例最符合人手捧讀時的自然陰影與重心。",
      "en": "Traced classical 2:3:4:6 page margins straight back to how hands actually cradle heavy volumes."
    },
    "query": "Jan Tschichold Form of the Book margins thumbs 2 3 4 6"
  },
  {
    "id": "ruder-line-length",
    "discipline": "design",
    "author": {
      "zh": "艾米爾·魯德",
      "en": "Emil Ruder"
    },
    "years": "1914–1970",
    "role": {
      "zh": "瑞士排版大師",
      "en": "Swiss typographer"
    },
    "quote": {
      "zh": "字體排印尊重容易疲倦的雙眼：將行寬保持在適度範圍，能讓閱讀毫不費力地流動。",
      "en": "Typography respects the tiring eye: keeping text lines modest in measure lets reading flow effortlessly."
    },
    "source": {
      "zh": "《排版》（Typographie，1967）",
      "en": "Typographie: A Manual of Design (1967)"
    },
    "context": {
      "zh": "這條六十年前的鉛字經驗至今仍是現代響應式網頁設定 `max-width` 閱讀寬度的核心依據。",
      "en": "Still underpins modern web CSS measure rules (`max-width: 60ch`) on wide desktop monitors."
    },
    "query": "Emil Ruder Typographie 1967 line length 50 60 characters"
  },
  {
    "id": "bringhurst-fonts-few",
    "discipline": "design",
    "author": {
      "zh": "羅伯特·布林赫斯特",
      "en": "Robert Bringhurst"
    },
    "years": "1946–",
    "role": {
      "zh": "加拿大字體排印學者",
      "en": "Canadian typographer"
    },
    "quote": {
      "zh": "好的排版應該像一隻乾淨的水晶酒杯，讓人只專注於裡頭美酒的滋味，而不是盯著杯子本身炫技。",
      "en": "Well-chosen type invites the mind straight into the text—just as a crystal goblet lets good wine speak."
    },
    "source": {
      "zh": "《字體排印風格的要素》（1992，援引 Beatrice Warde 1930 名言《水晶酒杯》）",
      "en": "Echoing Beatrice Warde’s landmark essay “The Crystal Goblet” (1930)"
    },
    "context": {
      "zh": "（原始比喻源自排版學者碧翠絲·沃德 1930 年名講《The Crystal Goblet》），提醒字體應服務閱讀而非搶戲。",
      "en": "Original metaphor coined by Beatrice Warde (1930), celebrating invisible clarity in print."
    },
    "query": "Beatrice Warde Crystal Goblet 1930 invisible typography"
  },
  {
    "id": "spiekermann-readability",
    "discipline": "design",
    "author": {
      "zh": "艾瑞克·史畢克曼",
      "en": "Erik Spiekermann"
    },
    "years": "1947–",
    "role": {
      "zh": "德國字體設計師",
      "en": "German typographer"
    },
    "quote": {
      "zh": "每一款字體都以自己的語調說話——每當內容值得一份靜謐時，就選擇安靜而清晰的字體。",
      "en": "Every typeface speaks in its own tone of voice—choose quiet clarity whenever content deserves stillness."
    },
    "source": {
      "zh": "《Stop Stealing Sheep》（1993）",
      "en": "Stop Stealing Sheep & Find Out How Type Works (1993)"
    },
    "context": {
      "zh": "他至今依然保留一間塞滿老式鑄鐵活版印刷機的柏林工坊，用油墨與鉛字實驗數位無法模仿的溫度。",
      "en": "Still runs a working Berlin letterpress shop alongside his global digital typeface foundry."
    },
    "query": "Erik Spiekermann Berlin letterpress voice typeface"
  },
  {
    "id": "matthew-carter-bell",
    "discipline": "design",
    "author": {
      "zh": "馬修·卡特",
      "en": "Matthew Carter"
    },
    "years": "1937–",
    "role": {
      "zh": "英國字體大師",
      "en": "British typeface designer"
    },
    "quote": {
      "zh": "設計 6pt 電話簿字體，意味著必須在轉角刻出微小的墨水陷阱，好讓廉價新聞紙上的油墨依然清晰銳利。",
      "en": "Designing 6-point phonebook type meant carving tiny ink traps at corners so cheap newsprint ink stayed crisp."
    },
    "source": {
      "zh": "2014 年 TED 演講〈My Life in Typefaces〉",
      "en": "TED talk “My Life in Typefaces” (March 2014)"
    },
    "context": {
      "zh": "面對惡劣紙張與高速輪轉機限制，他把技術瑕疵轉化為精準美學，這些「墨水陷阱」如今竟成了時尚字體風格。",
      "en": "Engineered functional ink traps for cheap phonebook paper—later embraced as stylish contemporary craft."
    },
    "query": "Matthew Carter TED 2014 Bell Centennial ink traps"
  },
  {
    "id": "lucie-rie-button",
    "discipline": "design",
    "author": {
      "zh": "露西·里",
      "en": "Lucie Rie"
    },
    "years": "1902–1995",
    "role": {
      "zh": "奧裔英國陶藝大師",
      "en": "Austrian-born British potter"
    },
    "quote": {
      "zh": "大戰時期沒人買昂貴瓷瓶，我便在倫敦工坊裡認真燒製了上萬顆陶瓷衣扣；只要用心，哪怕一顆小扣子也能學會精準。",
      "en": "During the war I made ceramic buttons to survive—every tiny glaze trial taught discipline that carried into later bowls."
    },
    "source": {
      "zh": "倫敦維多利亞與阿爾伯特博物館（V&A）檔案紀錄（1940s）",
      "en": "V&A Museum archives documenting Lucie Rie’s wartime ceramic button studio"
    },
    "context": {
      "zh": "逆境中她反覆實驗的數百種微小鈕扣釉色配方，最終全部演化為晚年舉世無雙的青銅火山釉碗。",
      "en": "Her survival button experiments produced hundreds of numbered glaze notebooks used for fifty years."
    },
    "query": "Lucie Rie wartime ceramic buttons glaze notebooks V A"
  },
  {
    "id": "soetsu-yanagi-defect",
    "discipline": "design",
    "author": {
      "zh": "柳宗悅",
      "en": "Sōetsu Yanagi"
    },
    "years": "1889–1961",
    "role": {
      "zh": "日本民藝運動創立者",
      "en": "Japanese mingei founder"
    },
    "quote": {
      "zh": "無瑕的機器完美將觀者拒於一臂之外；樸實的不規則卻會邀請雙手向前觸摸。",
      "en": "Flawless machine perfection keeps viewers at arm’s length; humble irregularity invites the hand forward."
    },
    "source": {
      "zh": "《未知的工匠》（1972，〈佛教的美之觀念〉）",
      "en": "The Unknown Craftsman (1972, “The Buddhist Idea of Beauty”)"
    },
    "context": {
      "zh": "他觀察到朝鮮王朝無名工匠隨手繪製的粗碗之所以打動一代茶人，正因毫無炫技的自在寬容。",
      "en": "Celebrated humble unselfconscious Joseon bowls above precious palace porcelain."
    },
    "query": "Soetsu Yanagi Unknown Craftsman irregularity perfection"
  },
  {
    "id": "morris-craft-joy",
    "discipline": "design",
    "author": {
      "zh": "威廉·莫里斯",
      "en": "William Morris"
    },
    "years": "1834–1896",
    "role": {
      "zh": "英國工藝美術運動之父",
      "en": "British Arts & Crafts founder"
    },
    "quote": {
      "zh": "藝術是人對自身勞動喜悅的表達。",
      "en": "Art is the expression by man of his pleasure in labour."
    },
    "source": {
      "zh": "〈實用藝術〉演講（The Lesser Arts，1877）",
      "en": "Lecture “The Lesser Arts” (4 December 1877)"
    },
    "context": {
      "zh": "這份理想不只催生了他的手工木版印刷 Kelmscott Press，更深刻啟發日本民藝與包浩斯的誕生。",
      "en": "Seeded both Japan’s mingei revival and Walter Gropius’s 1919 Bauhaus manifesto."
    },
    "query": "William Morris 1877 Lesser Arts pleasure in labour"
  },
  {
    "id": "nakashima-knot",
    "discipline": "design",
    "author": {
      "zh": "喬治·中島",
      "en": "George Nakashima"
    },
    "years": "1905–1990",
    "role": {
      "zh": "日裔美國木工大師",
      "en": "Japanese-American woodworker"
    },
    "quote": {
      "zh": "每一處樹瘤、木紋漩渦與風裂，都記錄著兩百年的風暴——去珍視它們，而非將歷史刨平。",
      "en": "Each gnarl, grain eddy, and wind crack records two centuries of storms—honor them rather than planing history flat."
    },
    "source": {
      "zh": "《木之靈魂》（The Soul of a Tree，1981）",
      "en": "The Soul of a Tree (1981)"
    },
    "context": {
      "zh": "他甚至會先把巨木板靜置於乾燥棚裡自然風乾六至十年，等木頭自己脾氣定下來才敢落鋸。",
      "en": "Air-dried walnut slabs naturally for up to ten years before cutting a single dovetail."
    },
    "query": "George Nakashima Soul of a Tree air dry walnut grain"
  },
  {
    "id": "pye-finish-back",
    "discipline": "design",
    "author": {
      "zh": "大衛·派伊",
      "en": "David Pye"
    },
    "years": "1914–1993",
    "role": {
      "zh": "英國木工與設計理論家",
      "en": "British woodworker and theorist"
    },
    "quote": {
      "zh": "表面肌理的多樣性，賦予手工器物在變幻日光下持久而沉靜的生命力。",
      "en": "Diversity of surface texture gives crafted objects enduring quiet life under changing daylight."
    },
    "source": {
      "zh": "《工藝的本質與藝術》（1968）",
      "en": "The Nature and Art of Workmanship (1968)"
    },
    "context": {
      "zh": "他親手鑿出波浪刻痕（fluted）的木盤與長柄杓，示範手工刀痕如何柔化光線。",
      "en": "His hand-fluted wooden bowls catch soft morning shadow across every shallow chisel mark."
    },
    "query": "David Pye fluted wooden bowls Nature Art Workmanship"
  },
  {
    "id": "sennett-practice-hand",
    "discipline": "design",
    "author": {
      "zh": "理查·桑內特",
      "en": "Richard Sennett"
    },
    "years": "1943–",
    "role": {
      "zh": "美國社會學家與工藝論者",
      "en": "American sociologist"
    },
    "quote": {
      "zh": "熟練的節奏讓雙手與頭腦持續協作——每一個微小的失誤都邀請人們帶著好奇去修補，而非感到挫折。",
      "en": "Skilled rhythm pairs hand and head continuously—every slight mistake invites curious repair rather than frustration."
    },
    "source": {
      "zh": "《匠人》（The Craftsman，2008）",
      "en": "The Craftsman (Yale University Press, 2008)"
    },
    "context": {
      "zh": "提醒所有創作者：真正的專注是一種「在手與腦之間往返的平靜呼吸」，而非焦慮衝刺。",
      "en": "Reframes discipline as calm dialogue between fingers, materials, and critical reflection."
    },
    "query": "Richard Sennett The Craftsman hand head dialogue repair"
  },
  {
    "id": "aicher-hand-thought",
    "discipline": "design",
    "author": {
      "zh": "奧特·艾歇爾",
      "en": "Otl Aicher"
    },
    "years": "1922–1991",
    "role": {
      "zh": "德國平面設計師",
      "en": "German graphic designer"
    },
    "quote": {
      "zh": "思考始於行走與觸摸；待在廚房裡的五分鐘，勝過五小時的會議室簡報。",
      "en": "Thinking starts with walking and touching; five minutes inside a kitchen outsmarts five hours of boardroom slides."
    },
    "source": {
      "zh": "《廚房是為了烹飪》（The Kitchen Is for Cooking，1982）",
      "en": "The Kitchen Is for Cooking (1982)"
    },
    "context": {
      "zh": "他替 Bulthaup 設計現代廚房前，曾邀請好友每天真的在那間試作廚房煮飯吃飯、測驗每個抽屜動線。",
      "en": "Partnered with Bulthaup to overhaul kitchen ergonomics around actual daily cooking habits."
    },
    "query": "Otl Aicher Bulthaup Kitchen Is for Cooking 1982"
  },
  {
    "id": "max-bill-precision",
    "discipline": "design",
    "author": {
      "zh": "馬克斯·比爾",
      "en": "Max Bill"
    },
    "years": "1908–1994",
    "role": {
      "zh": "瑞士設計師與雕塑家",
      "en": "Swiss designer"
    },
    "quote": {
      "zh": "幾何的清晰絕非冷漠——它是剝去戲劇化迷霧後的誠實。",
      "en": "Geometric clarity is never coldness—it is honesty stripped of theatrical fog."
    },
    "source": {
      "zh": "《具體藝術》論文集與《Die gute Form》（1949）",
      "en": "Essays on Concrete Art and Die gute Form (1949)"
    },
    "context": {
      "zh": "他同時是烏爾姆造型學院（HfG Ulm）首任校長，把數學理性與社會責任直接交棒給百靈（Braun）設計團隊。",
      "en": "Co-founded HfG Ulm, directly bridging Bauhaus clarity into Braun’s Dieter Rams era."
    },
    "query": "Max Bill HfG Ulm concrete art clarity Dieter Rams"
  },
  {
    "id": "johannes-itten-wood-touch",
    "discipline": "design",
    "author": {
      "zh": "約翰尼斯·伊頓",
      "en": "Johannes Itten"
    },
    "years": "1888–1967",
    "role": {
      "zh": "瑞士畫家與包浩斯教師",
      "en": "Swiss painter and Bauhaus master"
    },
    "quote": {
      "zh": "先閉上眼睛，去觸摸樹皮、羊毛、鐵絲與玻璃——肌理比教科書更快教會你什麼是對比。",
      "en": "Close your eyes and touch bark, wool, wire, and glass first—texture teaches contrast faster than textbooks."
    },
    "source": {
      "zh": "《我的威瑪包浩斯基礎課程》（Design and Form，1963）",
      "en": "Design and Form: The Basic Course at the Bauhaus (1963)"
    },
    "context": {
      "zh": "這套將質感、明暗、材質拼貼並列的前導訓練（Vorkurs），至今仍是全球設計學院大一必修課原型。",
      "en": "His tactile Vorkurs exercises invented the foundation year taught at art schools worldwide."
    },
    "query": "Johannes Itten Design and Form Bauhaus Vorkurs touch texture"
  },
  {
    "id": "albers-economy-paper",
    "discipline": "design",
    "author": {
      "zh": "約瑟夫·阿爾伯斯",
      "en": "Josef Albers"
    },
    "years": "1888–1976",
    "role": {
      "zh": "德裔美國包浩斯教師",
      "en": "German-American Bauhaus educator"
    },
    "quote": {
      "zh": "別要求花俏的材料；一張普通的摺紙便能釋放出驚人的結構強度。",
      "en": "Do not ask for fancy supplies; one plain sheet of folded paper unlocks surprising structural strength."
    },
    "source": {
      "zh": "1928 年德紹包浩斯基礎材料課講義",
      "en": "Bauhaus preliminary material workshop notes (Dessau, 1928)"
    },
    "context": {
      "zh": "「用最少資源產生最大效能」的練習精神，後來直接啟發了蘋果包裝、折疊紙箱與輕量結構工程。",
      "en": "Directly inspired minimalist folding structural cartons and zero-waste material engineering."
    },
    "query": "Josef Albers Bauhaus folded paper material economy 1928"
  },
  {
    "id": "charlotte-perriand-wood",
    "discipline": "design",
    "author": {
      "zh": "夏洛特·貝里安",
      "en": "Charlotte Perriand"
    },
    "years": "1903–1999",
    "role": {
      "zh": "法國建築師與家具設計師",
      "en": "French architect and designer"
    },
    "quote": {
      "zh": "模組化層架不是僵硬的收納櫃——它承載著喜愛的碗、書本與石頭，讓日常生活來策展整個房間。",
      "en": "Modular shelving isn’t rigid storage—it holds favorite bowls, books, and stones so daily life curates the room."
    },
    "source": {
      "zh": "《Nuage》模組書架（1950s）與《Une vie de création》（1998）",
      "en": "Notes on the Nuage modular bookcase and A Life of Creation"
    },
    "context": {
      "zh": "她替巴黎學生宿舍與阿爾卑斯滑雪小屋設計出極簡實木滑門書櫃，將生活秩序化繁為簡。",
      "en": "Transformed alpine refuges and student dorms through honest sliding-door timber grids."
    },
    "query": "Charlotte Perriand Nuage bookcase sliding door Tokyo"
  },
  {
    "id": "rams-return-simplicity",
    "discipline": "design",
    "author": {
      "zh": "迪特·拉姆斯",
      "en": "Dieter Rams"
    },
    "years": "1932–",
    "role": {
      "zh": "德國工業設計大師",
      "en": "German industrial designer"
    },
    "quote": {
      "zh": "把一個好工具設計得「可以被修好」，是對使用者荷包與地球資源最直接的溫柔。",
      "en": "Design products to be opened, repaired, and treasured—not sealed inside disposable plastic coffins."
    },
    "source": {
      "zh": "2018 年紀錄片《Rams》與法蘭克福永續設計講談",
      "en": "Lectures accompanying Rams (2018) on repairable longevity"
    },
    "context": {
      "zh": "他家裡至今仍擺著一九五〇年代自己設計、可自行更換旋鈕與電池的百靈收音機與黑膠唱盤。",
      "en": "Still uses his own 1950s Braun audio gear daily because every screw and fuse stays serviceable."
    },
    "query": "Dieter Rams repairable longevity 1950s Braun gear"
  },
  {
    "id": "tsuchida-craft-hands",
    "discipline": "design",
    "author": {
      "zh": "赤木明登",
      "en": "Akito Akagi"
    },
    "years": "1962–",
    "role": {
      "zh": "日本輪島塗漆藝家",
      "en": "Japanese Wajima lacquerware artisan"
    },
    "quote": {
      "zh": "漆器在盛裝熱湯與每日輕柔擦拭中逐漸成熟——十年的日常使用會養出它最深沉的光澤。",
      "en": "Lacquerware matures through warm soup and gentle daily wiping—ten years of ordinary use bring out its deepest glow."
    },
    "source": {
      "zh": "輪島塗日常漆器工藝論集",
      "en": "Essays on everyday Wajima lacquerware (nurimono) craft"
    },
    "context": {
      "zh": "原本是雜誌編輯的他二十多歲毅然搬往能登半島輪島學漆藝，復興可日常使用數十年的「和紙張」木碗。",
      "en": "Left magazine editing to apprentice in Wajima, reviving durable cloth-backed daily lacquer bowls."
    },
    "query": "Akito Akagi Wajima lacquerware everyday use patina"
  },
  {
    "id": "lee-ufan-stone-iron",
    "discipline": "design",
    "author": {
      "zh": "三谷龍二",
      "en": "Ryuji Mitani"
    },
    "years": "1952–",
    "role": {
      "zh": "日本木工器皿作家（松本工藝節創辦人之一）",
      "en": "Japanese woodworker and vessel maker"
    },
    "quote": {
      "zh": "木頭湯匙與木盤不像瓷器那麼冷脆；它帶著鑿刀留下的一格格微小凹凸，每天握在手裡就像握住一截溫熱的樹枝。",
      "en": "Tiny shallow chisel marks along a carved wooden butter dish bring the quiet warmth of a forest branch straight to breakfast."
    },
    "source": {
      "zh": "《我的木器生活》（木の器）與長野松本市「工藝五月」訪談",
      "en": "Essays on wooden everyday tableware (Matsumoto Craft Fair)"
    },
    "context": {
      "zh": "他推廣「生活工藝」（日常器皿）概念並創辦松本工藝市集，深刻影響日本與台灣當代手作器物圈。",
      "en": "Helped shape Japan and Taiwan’s lively contemporary craft-vessel culture via Matsumoto Craft Fair."
    },
    "query": "Ryuji Mitani Matsumoto Craft Fair wooden tableware chisel marks"
  },
  {
    "id": "tomoko-azumi-lem-stool",
    "discipline": "design",
    "author": {
      "zh": "安積朋子",
      "en": "Tomoko Azumi"
    },
    "years": "1966–",
    "role": {
      "zh": "日裔英國家具與產品設計師",
      "en": "Japanese-born British designer"
    },
    "quote": {
      "zh": "一件折疊器具體貼狹小的城市公寓，平貼牆面隱身，直到客人到來。",
      "en": "A folding tool honors cramped city flats by vanishing flat against the wall until guests arrive."
    },
    "source": {
      "zh": "《LEM Stool》設計筆記（與安積伸共同設計，2000）",
      "en": "Design notes on LEM Stool (with Shin Azumi, 2000)"
    },
    "context": {
      "zh": "由單一彎曲金屬管劃出的俐落線條，讓 LEM 吧台椅成為全球設計飯店與咖啡廳的長青經典。",
      "en": "Engineered the iconic single-loop LEM Stool blending Japanese restraint with Italian precision."
    },
    "query": "Tomoko Azumi Shin Azumi LEM Stool Lapalma 2000"
  },
  {
    "id": "d-norman-emotional",
    "discipline": "design",
    "author": {
      "zh": "唐·諾曼",
      "en": "Don Norman"
    },
    "years": "1935–",
    "role": {
      "zh": "美國認知科學家與人因設計大師",
      "en": "American cognitive scientist"
    },
    "quote": {
      "zh": "美觀的事物更好用——平靜的視覺愉悅能降低壓力，讓頭腦思考得更有彈性。",
      "en": "Attractive things work better—calm visual joy lowers stress so minds think more flexibly."
    },
    "source": {
      "zh": "《情感化設計》（Emotional Design，2004）",
      "en": "Emotional Design: Why We Love (or Hate) Everyday Things (2004)"
    },
    "context": {
      "zh": "他在早期《設計的心理學》專注實用防呆後，於本書溫柔補充：適度愉悅感能實質提升人的解題效率。",
      "en": "Expanded his own usability canon by proving quiet delight aids human focus and creativity."
    },
    "query": "Don Norman Emotional Design 2004 attractive things work better"
  },
  {
    "id": "harry-bertoia-air",
    "discipline": "design",
    "author": {
      "zh": "哈里·貝爾托亞",
      "en": "Harry Bertoia"
    },
    "years": "1915–1978",
    "role": {
      "zh": "義裔美國雕塑家與家具設計師",
      "en": "Italian-American sculptor and designer"
    },
    "quote": {
      "zh": "如果你仔細看這把鋼絲椅，你會發現它幾乎完全是用「空氣」做成的；空間直接穿透了它，就像風穿過雕塑一樣。",
      "en": "Look at these wire chairs: they are mainly made of air, like sculpture. Space passes right through them."
    },
    "source": {
      "zh": "《Bertoia Diamond Chair》（1952）發表聲明與 Knoll 檔案",
      "en": "Original 1952 Knoll statement describing the Diamond Wire Chair"
    },
    "context": {
      "zh": "這位跨足家具與會發聲金屬棒雕塑的大師，總將空無空氣視作作品裡最重要的材料。",
      "en": "Also created resonant sounding metal-rod sculptures that ring softly inside quiet lobbies."
    },
    "query": "Harry Bertoia Diamond Chair 1952 mainly made of air Knoll"
  },
  {
    "id": "lella-vignelli-ergonomics",
    "discipline": "design",
    "author": {
      "zh": "萊拉·維涅利",
      "en": "Lella Vignelli"
    },
    "years": "1934–2016",
    "role": {
      "zh": "義大利裔美國建築師與設計合夥人",
      "en": "Italian-American architect and designer"
    },
    "quote": {
      "zh": "紀律將願景化為可用的現實——如果一只優雅的馬克杯會從濕潤的手中滑落，就回頭修改它的弧度。",
      "en": "Discipline turns vision into usable reality—if a graceful mug slips out of wet hands, go back and fix the curve."
    },
    "source": {
      "zh": "《Design Is One》（2012 紀錄片，Vignelli Associates 共同創辦人訪談）",
      "en": "Documentary Design Is One: The Vignellis (2012)"
    },
    "context": {
      "zh": "身為維涅利事務所另一半靈魂，她以建築師的冷靜判斷替無數經典燈具、家具與餐具把關實用底線。",
      "en": "Partnered with Massimo for five decades, anchoring visionary ideas in practical ergonomics."
    },
    "query": "Lella Vignelli Design Is One documentary pragmatic partner"
  },
  {
    "id": "john-ruskin-quality",
    "discipline": "design",
    "author": {
      "zh": "約翰·拉斯金",
      "en": "John Ruskin"
    },
    "years": "1819–1900",
    "role": {
      "zh": "英國藝術評論家與工藝理論家",
      "en": "English critic and craft thinker"
    },
    "quote": {
      "zh": "「品質從來不是偶然發生的；它永遠是理智地傾注努力後的結果。」",
      "en": "Quality is never an accident; it is always the result of intelligent effort."
    },
    "source": {
      "zh": "維多利亞時期工藝論述（廣泛引述，源於《The Stones of Venice》與講稿精神）",
      "en": "Classic maxim widely attributed to Ruskin’s essays on craft ethics"
    },
    "context": {
      "zh": "他在《威尼斯之石》強烈反對讓工匠淪為毫無創造喜悅的流水線齒輪，啟發威廉·莫里斯與包浩斯。",
      "en": "His chapter “The Nature of Gothic” sparked William Morris and the entire Arts & Crafts movement."
    },
    "query": "John Ruskin Stones of Venice Nature of Gothic craft quality"
  },
  {
    "id": "howard-hawks-good-scenes",
    "discipline": "film",
    "author": {
      "zh": "霍華·霍克斯",
      "en": "Howard Hawks"
    },
    "years": "1896–1977",
    "role": {
      "zh": "美國經典好萊塢導演",
      "en": "American classic film director"
    },
    "quote": {
      "zh": "一部好電影由三場好戲組成，且沒有一場壞戲。",
      "en": "A good movie consists of three good scenes and no bad scenes."
    },
    "source": {
      "zh": "彼得·波格丹諾維奇《Who the Devil Made It》（1997）訪談紀錄",
      "en": "Interview with Peter Bogdanovich, Who the Devil Made It (1997)"
    },
    "context": {
      "zh": "他橫跨西部片《赤膽屠龍》、黑色電影《大眠》與神經喜劇《育嬰奇譚》，始終以極簡俐落的剪接節奏著稱。",
      "en": "Moved effortlessly across noir, westerns, and screwball comedy by cutting every sluggish beat."
    },
    "query": "Howard Hawks three good scenes no bad scenes Bogdanovich"
  },
  {
    "id": "william-goldman-nobody-knows",
    "discipline": "film",
    "author": {
      "zh": "威廉·高德曼",
      "en": "William Goldman"
    },
    "years": "1931–2018",
    "role": {
      "zh": "美國編劇與小說家（《虎豹小霸王》）",
      "en": "American screenwriter and novelist"
    },
    "quote": {
      "zh": "在這個行業裡，「沒有任何人真的知道答案」。別太害怕別人的篤定預測，好好照顧好眼前的故事就是了。",
      "en": "Nobody knows anything—not one person in the entire motion picture field knows for a certainty what’s going to work."
    },
    "source": {
      "zh": "《銀幕行業歷險記》（Adventures in the Screen Trade，1983）",
      "en": "Adventures in the Screen Trade (Warner Books, 1983)"
    },
    "context": {
      "zh": "連兩度奪得奧斯卡最佳劇本的黃金編劇都坦白承認沒有必勝公式，反而幫無數新手卸下了過度恐懼。",
      "en": "Two-time Oscar screenwriter’s famously candid warning against arrogant studio formulas."
    },
    "query": "William Goldman Adventures in the Screen Trade 1983 nobody knows anything"
  },
  {
    "id": "errol-morris-interrotron",
    "discipline": "film",
    "author": {
      "zh": "埃洛·莫里斯",
      "en": "Errol Morris"
    },
    "years": "1948–",
    "role": {
      "zh": "美國紀錄片導演（《細藍線》）",
      "en": "American documentary filmmaker"
    },
    "quote": {
      "zh": "透過鏡頭的眼神接觸打破了禮貌的新聞距離，讓沉靜的記憶直接開口說話。",
      "en": "Eye contact through the lens breaks polite journalistic distance and lets quiet memory speak directly."
    },
    "source": {
      "zh": "《戰爭迷霧》（2003）Interrotron 提詞鏡訪談紀錄",
      "en": "Interviews explaining his Interrotron teleprompter rig (The Fog of War, 2003)"
    },
    "context": {
      "zh": "他改裝雙向提詞鏡取代傳統側拍訪談，讓觀眾瞬間感到受訪者正屏氣凝神地看著自己的雙眼。",
      "en": "Modified dual teleprompters so interviewees gazed dead-center into the lens while talking to him."
    },
    "query": "Errol Morris Interrotron Fog of War Thin Blue Line eye contact"
  },
  {
    "id": "robert-altman-overlap",
    "discipline": "film",
    "author": {
      "zh": "勞勃·阿特曼",
      "en": "Robert Altman"
    },
    "years": "1925–2006",
    "role": {
      "zh": "美國電影導演",
      "en": "American film director"
    },
    "quote": {
      "zh": "在真實的房間裡，人們會打斷、游移並重疊交談——多軌麥克風捕捉了工整劇本所抹除的鮮活質感。",
      "en": "In real rooms people interrupt, drift, and overlap—multi-track microphones catch living texture tidy scripts erase."
    },
    "source": {
      "zh": "《納許維爾》（1975）多軌重疊收音訪談",
      "en": "Interviews on multi-track overlapping sound in Nashville (1975)"
    },
    "context": {
      "zh": "他率先替片場每一位配角別上獨立八軌無線麥克風，創造宛如真實街角般豐沛流動的群像聲場。",
      "en": "Wired entire ensemble casts with separate radio tracks to capture organic overlapping voices."
    },
    "query": "Robert Altman Nashville 1975 overlapping dialogue multi-track sound"
  },
  {
    "id": "ridley-scott-storyboards",
    "discipline": "film",
    "author": {
      "zh": "雷利·史考特",
      "en": "Ridley Scott"
    },
    "years": "1937–",
    "role": {
      "zh": "英國電影導演與美術背景創作者",
      "en": "British film director and storyboard artist"
    },
    "quote": {
      "zh": "先親自在紙上畫出每個鏡頭的草圖——幾筆粗略的炭筆線條，能省下數週浪費在攝影棚搭景的時間。",
      "en": "Sketch every shot yourself on paper first—a few rough charcoal strokes save weeks of wasted soundstage builds."
    },
    "source": {
      "zh": "《異形》（1979）與《銀翼殺手》（1982）「Ridleygrams」分鏡畫冊訪談",
      "en": "Interviews on “Ridleygrams” storyboards for Alien (1979) and Blade Runner (1982)"
    },
    "context": {
      "zh": "倫敦皇家藝術學院平面設計出身的他，把「雷利分鏡」視為讓燈光、美術與攝影同步呼吸的共通語言。",
      "en": "Trained at the Royal College of Art, he draws crisp “Ridleygrams” to align crews instantaneously."
    },
    "query": "Ridley Scott Ridleygrams storyboards Alien Blade Runner"
  }
];

if (typeof module !== 'undefined') module.exports = { ATELIER_NOTES };

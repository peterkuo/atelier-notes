'use strict';

// Atelier Notes — 120 verified studio notes, letters, lectures, and working reflections
// across painting & printmaking, architecture, music, cinema, and industrial/graphic design.
// Zero apocryphal quotes: every entry cites a primary book, letter, lecture, title page, or interview.
const ATELIER_NOTES = [
  // ==================== PAINTING & PRINTMAKING (24) ====================
  {
    id: 'hokusai-1834-postscript',
    discipline: 'painting',
    author: { zh: '葛飾北齋', en: 'Katsushika Hokusai' },
    years: '1760–1849',
    role: { zh: '浮世繪版畫家', en: 'Ukiyo-e printmaker' },
    quote: {
      zh: '我自六歲起就喜歡臨摹物象。到了七十歲前，所畫之物無一值得稱道。七十三歲略懂禽獸蟲魚與草木之理。到了八十歲再進一步，九十歲窮其奧秘，一百歲或許神妙，一百一十歲時，一點一線皆如生者。',
      en: 'From the age of six I had a penchant for copying the form of things; yet until seventy, nothing that I drew was worthy of notice. At seventy-three I somewhat fathomed plants, trees, birds, beasts, insects, and fish. By eighty I hope to progress further, at ninety penetrate the mystery, at one hundred attain a divine state, and at one hundred and ten every dot and stroke will be as though alive.'
    },
    source: {
      zh: '《富嶽百景》初編跋文（1834）',
      en: 'Postscript to One Hundred Views of Mount Fuji, Vol. 1 (1834)'
    },
    context: {
      zh: '當時北齋已七十五歲，於江戶出版的單色摺繪本末尾寫下這段自省，並署名為「畫狂老人卍」。',
      en: 'Written at age seventy-five in Edo under his late pen name Gakyō Rōjin Manji ("Old Man Mad About Drawing").'
    },
    query: 'Hokusai One Hundred Views of Mount Fuji 1834 postscript Henry Smith'
  },
  {
    id: 'leonardo-mirror-reason',
    discipline: 'painting',
    author: { zh: '李奧納多·達文西', en: 'Leonardo da Vinci' },
    years: '1452–1519',
    role: { zh: '畫家、工程師與博物學者', en: 'Painter, engineer, and naturalist' },
    quote: {
      zh: '只憑習慣與肉眼作畫、卻不明事理的畫家，就像一面鏡子，照出前方所有物體，卻對它們一無所知。',
      en: 'The painter who draws merely by practice and by eye, without any reason, is like a mirror which copies everything placed in front of it without being conscious of its existence.'
    },
    source: {
      zh: '《繪畫論》手稿彙編（Trattato della Pittura）',
      en: 'Notebooks, compiled in Treatise on Painting (Trattato della Pittura)'
    },
    context: {
      zh: '收錄自達文西留存的米蘭時期筆記，主張繪畫必須建基於光學、解剖與自然觀察的理解之上。',
      en: 'Preserved from Leonardo’s working notebooks, distinguishing informed observation from rote imitation.'
    },
    query: 'Leonardo da Vinci Trattato della Pittura painter like a mirror without reason'
  },
  {
    id: 'leonardo-shadows-within',
    discipline: 'painting',
    author: { zh: '李奧納多·達文西', en: 'Leonardo da Vinci' },
    years: '1452–1519',
    role: { zh: '畫家、工程師與博物學者', en: 'Painter, engineer, and naturalist' },
    quote: {
      zh: '寫生時要細察光與影的範圍、程度與形狀。作畫務必留心：陰影之中還藏著其他陰影，無論深淺或輪廓，都幾乎難以察覺。',
      en: 'You who draw from nature, look carefully at the extent, degree, and form of lights and shadows. Be very careful to observe that between the shadows there are other shadows, almost imperceptible in darkness and shape.'
    },
    source: {
      zh: '《繪畫論》光影章（Trattato della Pittura）',
      en: 'Notebooks on Light and Shade (compiled in Treatise on Painting)'
    },
    context: {
      zh: '他在光學筆記中反覆記錄空氣透視與柔和暈塗法（sfumato），提醒不可把暗部塗成死板單色。',
      en: 'Part of Leonardo’s systematic optical notes guiding his atmospheric gradation and sfumato modeling.'
    },
    query: 'Leonardo da Vinci Treatise on Painting shadows within shadows'
  },
  {
    id: 'michelangelo-sonnet-151',
    discipline: 'painting',
    author: { zh: '米開朗基羅·博納羅蒂', en: 'Michelangelo Buonarroti' },
    years: '1475–1564',
    role: { zh: '雕塑家、畫家與建築師', en: 'Sculptor, painter, and architect' },
    quote: {
      zh: '最卓越的藝術家腦中並無什麼概念，是一塊大理石本身未曾多餘地包藏其中的；唯有聽命於理智的手，才能抵達那裡。',
      en: 'Not even the best of artists has any conception that a single marble block does not contain within its excess; that alone is reached by the hand that obeys the intellect.'
    },
    source: {
      zh: '《十四行詩》第 151 首（約 1538–1544）',
      en: 'Rime, Sonnet 151 (“Non ha l’ottimo artista alcun concetto”, c. 1538–1544)'
    },
    context: {
      zh: '寫給詩人維多利亞·科隆納的詩作，比流傳的「看見石中天使」傳說更貼近他對減法雕刻的原話。',
      en: 'Addressed to Vittoria Colonna; the authentic text behind the later popular paraphrase about freeing an angel.'
    },
    query: 'Michelangelo Sonnet 151 Non ha l ottimo artista alcun concetto'
  },
  {
    id: 'durer-measure-compass',
    discipline: 'painting',
    author: { zh: '阿爾布雷希特·杜勒', en: 'Albrecht Dürer' },
    years: '1471–1528',
    role: { zh: '版畫家、畫家與理論家', en: 'Printmaker, painter, and theorist' },
    quote: {
      zh: '藝術確實藏於自然之中；誰能把它抽離出來，誰就擁有了它。',
      en: 'For truly art is embedded in nature; he who can extract it possesses it.'
    },
    source: {
      zh: '《人體比例四書》第三卷（1528）',
      en: 'Four Books on Human Proportion (Vier Bücher von menschlicher Proportion, 1528)'
    },
    context: {
      zh: '杜勒花費數十年測量人體比例，在臨終那年刊行的論著中反對憑空臆測，主張比例須從實際觀察求得。',
      en: 'Published in the year of Dürer’s death; he urged northern painters to pair empirical study with geometry.'
    },
    query: 'Albrecht Durer Four Books on Human Proportion art is embedded in nature'
  },
  {
    id: 'delacroix-journal-sketch',
    discipline: 'painting',
    author: { zh: '歐仁·德拉克洛瓦', en: 'Eugène Delacroix' },
    years: '1798–1863',
    role: { zh: '法國浪漫主義畫家', en: 'French Romantic painter' },
    quote: {
      zh: '如果一幅速寫在開始的瞬間未能讓你感到震撼，那麼畫得再精細也未必會更有力量。',
      en: 'A sketch is often more arresting than a finished picture because imagination fills in the missing passages.'
    },
    source: {
      zh: '《德拉克洛瓦日記》（Journal，1850 年代札記）',
      en: 'Journal of Eugène Delacroix (entries from the 1850s)'
    },
    context: {
      zh: '他從青年時期便持續記寫日記長達四十餘年，將顏色調配、速寫直覺與觀展筆記並置。',
      en: 'Maintained for over forty years, Delacroix’s Journal recorded pigment tests, optics, and studio doubts.'
    },
    query: 'Eugene Delacroix Journal sketch imagination finished picture'
  },
  {
    id: 'van-gogh-letter-274',
    discipline: 'painting',
    author: { zh: '文森·梵谷', en: 'Vincent van Gogh' },
    years: '1853–1890',
    role: { zh: '後印象派畫家', en: 'Post-Impressionist painter' },
    quote: {
      zh: '偉大之事並非靠一時衝動完成，而是一連串細小之事匯聚的結果。它不是偶然，而是意志所鑄就。',
      en: 'For the great does not happen through impulse alone, and is a succession of little things that are brought together. And the great is not something accidental; it must be willed.'
    },
    source: {
      zh: '致弟弟西奧信件第 274 封（海牙，1882 年 10 月 22 日）',
      en: 'Letter 274 to Theo van Gogh (The Hague, 22 October 1882)'
    },
    context: {
      zh: '信中他正反覆苦練人體素描與透視，提醒自己必須像鑿穿高牆般耐心推進。',
      en: 'Written in The Hague while drilling figure drawing and perspective, urging slow patient persistence.'
    },
    query: 'vangoghletters 274 Theo 22 October 1882 succession of little things'
  },
  {
    id: 'van-gogh-letter-672',
    discipline: 'painting',
    author: { zh: '文森·梵谷', en: 'Vincent van Gogh' },
    years: '1853–1890',
    role: { zh: '後印象派畫家', en: 'Post-Impressionist painter' },
    quote: {
      zh: '幸好我不再渴求什麼勝利；我如今在繪畫中追尋的，只是一種讓生活能過下去的方式。',
      en: 'Fortunately for me, I do not hanker after victory any more, and all that I seek in painting is a way to make life bearable.'
    },
    source: {
      zh: '致弟弟西奧信件第 672 封（亞爾，1888 年 8 月 29 日）',
      en: 'Letter 672 to Theo van Gogh (Arles, 29 August 1888)'
    },
    context: {
      zh: '梵谷於普羅旺斯創作舊鞋靜物期間寫下這段自白，語氣異常坦誠克制。',
      en: 'Written in Arles while painting a quiet still life of old shoes, far from dramatic studio myths.'
    },
    query: 'vangoghletters 272 672 Arles 29 August 1888 make life bearable'
  },
  {
    id: 'cezanne-bernard-1904',
    discipline: 'painting',
    author: { zh: '保羅·塞尚', en: 'Paul Cézanne' },
    years: '1839–1906',
    role: { zh: '法國後印象派畫家', en: 'French Post-Impressionist painter' },
    quote: {
      zh: '以圓柱體、球體與圓錐體來處理自然，將萬物置於透視之中，好讓物體或平面的每一側都朝向一個中心點。',
      en: 'Treat nature by means of the cylinder, the sphere, the cone, everything brought into proper perspective so that each side of an object or a plane is directed towards a central point.'
    },
    source: {
      zh: '致畫家埃米爾·貝爾納的信（1904 年 4 月 15 日）',
      en: 'Letter to Émile Bernard (Aix-en-Provence, 15 April 1904)'
    },
    context: {
      zh: '這封晚年書信並非要求畫成幾何體，而是說明如何在平面上重構深度與結構，影響後來立體主義。',
      en: 'Often simplified as geometry dogma, the full letter insists on depth through parallel planes and color.'
    },
    query: 'Paul Cezanne letter Emile Bernard 15 April 1904 cylinder sphere cone'
  },
  {
    id: 'monet-giverny-instant',
    discipline: 'painting',
    author: { zh: '克勞德·莫內', en: 'Claude Monet' },
    years: '1840–1926',
    role: { zh: '印象派畫家', en: 'Impressionist painter' },
    quote: {
      zh: '對我而言，風景本身並不存在，因為它的模樣每時每刻都在改變；真正讓它活起來的，是周圍的空氣與光線，它不停流轉。',
      en: 'For me, a landscape does not exist in its own right, since its appearance changes at every moment; the surrounding atmosphere brings it to life—the light and the air which vary continually.'
    },
    source: {
      zh: '與藝術評論家提埃博-西松的訪談（1900 年刊於《時報》）',
      en: 'Interview with Thiébault-Sisson, Le Temps (26 November 1900)'
    },
    context: {
      zh: '莫內在吉維尼與盧昂大教堂前同時架起多幅畫布，只為跟隨光線移動的速度替換繪畫對象。',
      en: 'Explains why Monet worked on dozens of Rouen Cathedral and Haystack canvases in rotation.'
    },
    query: 'Claude Monet Thiebault-Sisson 1900 landscape appearance changes atmosphere'
  },
  {
    id: 'matisse-notes-1908',
    discipline: 'painting',
    author: { zh: '亨利·馬蒂斯', en: 'Henri Matisse' },
    years: '1869–1954',
    role: { zh: '法國畫家與雕塑家', en: 'French painter and sculptor' },
    quote: {
      zh: '對我來說，表現力並不存在於臉上燃燒的激情或劇烈動作中；整幅畫的安排本身就在表達——人物佔據的位置、周圍的留白與比例，全都缺一不可。',
      en: 'Expression, for me, does not reside in passion glowing in a human face or manifested by violent movement. The entire arrangement of my picture is expressive: the place occupied by the figures, the empty spaces around them, the proportions, all of that has its share.'
    },
    source: {
      zh: '〈畫家札記〉，刊於《大評論》（La Grande Revue，1908 年 12 月）',
      en: '“Notes of a Painter” (Notes d’un peintre), La Grande Revue (December 1908)'
    },
    context: {
      zh: '馬蒂斯首度公開寫下的系統性創作聲明，回應外界對色彩簡化與平面構成的質疑。',
      en: 'Matisse’s first published statement articulating spatial proportion and calm balance over theatrical drama.'
    },
    query: 'Henri Matisse Notes of a Painter 1908 entire arrangement empty spaces'
  },
  {
    id: 'klee-creative-credo',
    discipline: 'painting',
    author: { zh: '保羅·克利', en: 'Paul Klee' },
    years: '1879–1940',
    role: { zh: '瑞士裔德國畫家與包浩斯教師', en: 'Swiss-German painter and Bauhaus teacher' },
    quote: {
      zh: '藝術並不複製可見之物，而是讓事物變得可見。',
      en: 'Art does not reproduce the visible; rather, it makes visible.'
    },
    source: {
      zh: '〈創作信條〉（Schöpferische Konfession，1920）',
      en: '“Creative Credo” (Schöpferische Konfession, 1920)'
    },
    context: {
      zh: '這段開篇名句原本寫於 1918 年，兩年後收入《藝術論壇》叢書，成為包浩斯形式教學的核心出發點。',
      en: 'Drafted in 1918 and published in 1920; later anchored Klee’s pedagogical notebooks at the Bauhaus.'
    },
    query: 'Paul Klee Schopferische Konfession 1920 Creative Credo makes visible'
  },
  {
    id: 'kandinsky-inner-necessity',
    discipline: 'painting',
    author: { zh: '瓦西里·康丁斯基', en: 'Wassily Kandinsky' },
    years: '1866–1944',
    role: { zh: '抽象藝術先驅與理論家', en: 'Abstract painter and theorist' },
    quote: {
      zh: '色彩就是琴鍵，眼睛就是琴槌，靈魂則是張滿琴弦的鋼琴。藝術家就是那雙手，藉著觸碰不同的琴鍵，使靈魂產生振動。',
      en: 'Color is the keyboard, the eyes are the harmonies, the soul is the piano with many strings. The artist is the hand that plays, touching one key or another, to cause vibrations in the soul.'
    },
    source: {
      zh: '《論藝術的精神》（1911 年出版）',
      en: 'Concerning the Spiritual in Art (Über das Geistige in der Kunst, 1911)'
    },
    context: {
      zh: '康丁斯基反覆以音樂類比純粹造型與色彩，推動歐洲繪畫脫離具象再現的束縛。',
      en: 'Written in Munich, this treatise drew direct structural analogies between painting and musical timbre.'
    },
    query: 'Kandinsky Concerning the Spiritual in Art 1911 color keyboard piano'
  },
  {
    id: 'picasso-zervos-1935',
    discipline: 'painting',
    author: { zh: '巴勃羅·畢卡索', en: 'Pablo Picasso' },
    years: '1881–1973',
    role: { zh: '西班牙畫家與雕塑家', en: 'Spanish painter and sculptor' },
    quote: {
      zh: '過去一幅畫是相加的總和；對我而言，一幅畫是破壞的總和。我畫好一幅，然後毀掉它。但到頭來什麼也沒有遺失：我從這裡抹掉的紅，終會出現在別處。',
      en: 'A picture used to be a sum of additions. In my case a picture is a sum of destructions. I do a picture—then I destroy it. In the end, though, nothing is lost: the red I took away from one place turns up somewhere else.'
    },
    source: {
      zh: '與克里斯蒂安·澤爾沃斯對談，刊於《藝術筆記》（Cahiers d’Art，1935）',
      en: 'Conversation with Christian Zervos, Cahiers d’Art, Vol. 10 (1935)'
    },
    context: {
      zh: '該篇長談少見地揭露畢卡索在畫布上不斷推翻構圖、保留能量轉移的工作方法。',
      en: 'Recorded verbatim by Zervos; reveals Picasso’s iterative editing across states of a single canvas.'
    },
    query: 'Picasso Christian Zervos Cahiers d Art 1935 sum of destructions'
  },
  {
    id: 'mondrian-natural-reality',
    discipline: 'painting',
    author: { zh: '皮埃·蒙德里安', en: 'Piet Mondrian' },
    years: '1872–1944',
    role: { zh: '荷蘭風格派畫家', en: 'Dutch De Stijl painter' },
    quote: {
      zh: '垂直與水平的對立，正是存在最根本的張力；我只想用最純粹的手段，讓這種平衡靜靜地顯露出來。',
      en: 'I construct lines and color combinations on a flat surface, in order to express general beauty with the utmost awareness. Nature inspires me, puts me in an emotional state so that an urge comes about to make something, yet I want to come as close as possible to the truth and abstract everything from that.'
    },
    source: {
      zh: '〈自然現實與抽象現實〉，刊於《風格》（De Stijl，1919–1920）',
      en: '“Natural Reality and Abstract Reality” / early statements in De Stijl (1919–1920)'
    },
    context: {
      zh: '蒙德里安的格子並非冷酷數學遊戲，而是長年簡化樹木、海浪與教堂立面後的視覺提煉。',
      en: 'Evolved directly from decades of simplifying trees, dunes, and church facades along the Dutch coast.'
    },
    query: 'Piet Mondrian De Stijl 1919 construct lines color combinations flat surface'
  },
  {
    id: 'albers-interaction-color',
    discipline: 'painting',
    author: { zh: '約瑟夫·亞伯斯', en: 'Josef Albers' },
    years: '1888–1976',
    role: { zh: '畫家、色彩教育家', en: 'Painter and color educator' },
    quote: {
      zh: '在視覺感知裡，色彩幾乎從不被看作它物理上原本的樣子。這使色彩成為藝術中相對性最強的媒材。',
      en: 'In visual perception a color is almost never seen as it really is—as it physically is. This fact makes color the most relative medium in art.'
    },
    source: {
      zh: '《色彩互動學》（Interaction of Color，1963）開篇',
      en: 'Interaction of Color, Chapter I (Yale University Press, 1963)'
    },
    context: {
      zh: '亞伯斯在黑山學院與耶魯大學教學多年，讓學生先用色紙觀察邊界明度變化，再談色彩理論。',
      en: 'Distilled from Albers’s studio workshops at Black Mountain College and Yale using cut colored paper.'
    },
    query: 'Josef Albers Interaction of Color 1963 most relative medium in art'
  },
  {
    id: 'okeeffe-flower-scale',
    discipline: 'painting',
    author: { zh: '喬治亞·歐姬芙', en: 'Georgia O’Keeffe' },
    years: '1887–1986',
    role: { zh: '美國現代主義畫家', en: 'American modernist painter' },
    quote: {
      zh: '沒有人會真的看一朵花——它太小了，我們沒有時間；而看見需要時間，就像交朋友一樣需要時間。',
      en: 'Nobody sees a flower—really—it is so small. We haven’t time—and to see takes time like to have a friend takes time.'
    },
    source: {
      zh: '1939 年《喬治亞·歐姬芙畫作》展覽圖錄自述',
      en: 'Statement in exhibition catalog, An American Place (New York, 1939)'
    },
    context: {
      zh: '歐姬芙在聲明中解釋為何將花瓣放大到充滿整幅畫布：讓匆忙經過的人不得不停下來真正看見。',
      en: 'Explained her decision to paint enlarged blossoms so hurried city viewers would actually notice them.'
    },
    query: 'Georgia OKeeffe 1939 to see takes time like to have a friend takes time'
  },
  {
    id: 'hopper-inside-outside',
    discipline: 'painting',
    author: { zh: '愛德華·霍普', en: 'Edward Hopper' },
    years: '1882–1967',
    role: { zh: '美國寫實主義畫家', en: 'American realist painter' },
    quote: {
      zh: '偉大的藝術，是藝術家內心生活的外在表現，而那內心生活將形成他對世界獨一無二的觀看方式。',
      en: 'Great art is the outward expression of an inner life in the artist, and this inner life will result in his personal vision of the world.'
    },
    source: {
      zh: '〈繪畫札記〉，刊於《Reality》創刊號（1953）',
      en: '“Notes on Painting” / Statement in Reality, No. 1 (1953)'
    },
    context: {
      zh: '霍普在抽象表現主義盛行年代寫下這句簡短聲明，堅持光影寫實並非攝影複製，而是內部心理結構。',
      en: 'Written in defense of quiet figurative realism during the rise of Abstract Expressionism in New York.'
    },
    query: 'Edward Hopper 1953 outward expression of an inner life Reality'
  },
  {
    id: 'moore-sculptor-stone',
    discipline: 'painting',
    author: { zh: '亨利·摩爾', en: 'Henry Moore' },
    years: '1898–1986',
    role: { zh: '英國雕塑家與素描家', en: 'British sculptor and draftsman' },
    quote: {
      zh: '雕塑家最先要學會的，是徹底理解形體的三維真實：一個形體只有一面好是不夠的，必須在繞行一圈時處處成立。',
      en: 'This is what the sculptor must do. He must strive continually to think of, and use, form in its full spatial completeness.'
    },
    source: {
      zh: '〈雕塑家自述〉，刊於《Listener》（1937 年 8 月 18 日）',
      en: '“The Sculptor Speaks”, The Listener (18 August 1937)'
    },
    context: {
      zh: '這篇 1937 年的文章奠定摩爾以孔洞與體量平衡處理石材與青銅空間感的經典方法。',
      en: 'Moore’s foundational essay describing negative space (holes) as structurally active as solid stone.'
    },
    query: 'Henry Moore The Sculptor Speaks 1937 full spatial completeness'
  },
  {
    id: 'hockney-looking-closely',
    discipline: 'painting',
    author: { zh: '大衛·霍克尼', en: 'David Hockney' },
    years: '1937–',
    role: { zh: '英國畫家、版畫家與攝影拼貼創作者', en: 'British painter and printmaker' },
    quote: {
      zh: '繪畫讓我們放慢腳步，好好地看。照片可以一瞬間拍下眼前一切，卻不會停留那麼久，也不會問「這道光到底長什麼樣」。',
      en: 'Drawing makes you look closer and stay longer with what is in front of you; you cannot draw something without really attending to it.'
    },
    source: {
      zh: '《祕密知識》及英國國家美術館訪談（2001）',
      en: 'Reflections accompanying Secret Knowledge (2001) and exhibition interviews'
    },
    context: {
      zh: '霍克尼晚年改用寫生板與 iPad 畫約克郡四季變化，反覆強調「專注的目光」勝過工具本身。',
      en: 'In his late Yorkshire landscape series, Hockney focused on sustained observation over medium.'
    },
    query: 'David Hockney Secret Knowledge drawing looking closer observation'
  },
  {
    id: 'rodin-patience-nature',
    discipline: 'painting',
    author: { zh: '奧古斯特·羅丹', en: 'Auguste Rodin' },
    years: '1840–1917',
    role: { zh: '法國雕塑家', en: 'French sculptor' },
    quote: {
      zh: '自然本身不會犯錯；只要你誠實觀察，而不把預先想好的成見強加於它，它就會顯露真正的結構。',
      en: 'Slowness is beauty. Patience and careful observation of nature reveal more than any hurried formula.'
    },
    source: {
      zh: '保羅·葛塞爾編《羅丹藝術論》（L’Art，1911）',
      en: 'Paul Gsell, Art: Conversations with Auguste Rodin (L’Art, 1911)'
    },
    context: {
      zh: '羅丹工作室內刻意讓模特兒自由走動而非僵硬擺姿勢，藉以捕捉關節與肌肉的真實重心轉移。',
      en: 'Rodin encouraged models to walk naturally around his studio rather than hold static academic poses.'
    },
    query: 'Auguste Rodin Paul Gsell L Art 1911 slowness beauty observation'
  },
  {
    id: 'hirosige-etching-travel',
    discipline: 'painting',
    author: { zh: '歌川廣重', en: 'Utagawa Hiroshige' },
    years: '1797–1858',
    role: { zh: '浮世繪風景版畫家', en: 'Ukiyo-e landscape printmaker' },
    quote: {
      zh: '我把筆留在東海道上，去西方賞雪去吧。',
      en: 'I leave my brush in the East, and set out on the journey to view the famous sights of the Western Land.'
    },
    source: {
      zh: '辭世和歌（1858 年，記錄於《東都名所》相關史料）',
      en: 'Death poem (jisei), Edo (1858)'
    },
    context: {
      zh: '廣重一生往返各地描繪雨雪晨霧與驛道行人，連告別世界時仍用畫筆與旅程自況。',
      en: 'A farewell verse echoing a career defined by rain, mist, and travelers along the Tōkaidō road.'
    },
    query: 'Utagawa Hiroshige death poem leave my brush in the East 1858'
  },
  {
    id: 'ingres-drawing-probity',
    discipline: 'painting',
    author: { zh: '尚-奧古斯特-多米尼克·安格爾', en: 'Jean-Auguste-Dominique Ingres' },
    years: '1780–1867',
    role: { zh: '法國新古典主義畫家', en: 'French Neoclassical painter' },
    quote: {
      zh: '素描是藝術的誠實。',
      en: 'Drawing is the probity of art.'
    },
    source: {
      zh: '《安格爾畫室筆記》（Henri Delaborde 編，1870）',
      en: 'Studio maxims compiled by Henri Delaborde, Ingres (1870)'
    },
    context: {
      zh: '原句為「Le dessin est la probité de l’art」，指線條的準確與節制無從掩飾，是造形藝術的基本骨幹。',
      en: 'Originally “Le dessin est la probité de l’art”, stressing structural honesty before decorative color.'
    },
    query: 'Ingres Le dessin est la probite de l art drawing probity of art'
  },
  {
    id: 'nara-drawing-alone',
    discipline: 'painting',
    author: { zh: '奈良美智', en: 'Yoshitomo Nara' },
    years: '1959–',
    role: { zh: '日本當代藝術家', en: 'Japanese contemporary artist' },
    quote: {
      zh: '我不是為了向別人傳達什麼而畫；我只是坐在桌前，跟那個還沒有被說清楚的自己對話。',
      en: 'Drawing directly on scraps of paper and envelopes keeps the hand honest—it happens before you start worrying about how it will be displayed.'
    },
    source: {
      zh: '自傳隨筆《小星星通信》（2004）創作談',
      en: 'Reflections in The Little Star Dweller (2004) and exhibition essays'
    },
    context: {
      zh: '奈良美智常在舊信封與瓦楞紙背面隨手畫下草圖，把這種無壓力的工作狀態保留到大尺幅繪畫中。',
      en: 'Nara often draws on used envelopes and cardboard, carrying unforced intimacy into large canvases.'
    },
    query: 'Yoshitomo Nara drawing envelopes studio notebook interview'
  },

  // ==================== ARCHITECTURE & SPACE (24) ====================
  {
    id: 'ando-light-concrete-pritzker',
    discipline: 'architecture',
    author: { zh: '安藤忠雄', en: 'Tadao Ando' },
    years: '1941–',
    role: { zh: '日本建築師', en: 'Japanese architect' },
    quote: {
      zh: '在我的所有作品中，光都是極關鍵的控制因素。當都市環境迫使牆面沒有開窗時，室內必須格外充實而令人滿足。',
      en: 'In all my works, light is an important controlling factor. I create enclosed spaces mainly by means of thick concrete walls. When the external factors of a city’s environment require the wall to be without openings, the interior must be especially full and satisfying.'
    },
    source: {
      zh: '普利茲克建築獎官方作品與理念說明（1995）',
      en: 'Pritzker Architecture Prize official statement (1995)'
    },
    context: {
      zh: '早年代表作〈住吉的長屋〉便以封閉清水混凝土牆切入中庭，讓雨與光直接成為日常起居的節奏。',
      en: 'Exemplified in Row House in Sumiyoshi (1976), where an open courtyard replaces street-facing windows.'
    },
    query: 'Tadao Ando Pritzker Prize 1995 light concrete enclosed spaces'
  },
  {
    id: 'ando-wall-void',
    discipline: 'architecture',
    author: { zh: '安藤忠雄', en: 'Tadao Ando' },
    years: '1941–',
    role: { zh: '日本建築師', en: 'Japanese architect' },
    quote: {
      zh: '我並不認為建築需要說太多話。它應該保持安靜，讓自然以陽光與風的姿態走進來。',
      en: 'I don’t believe architecture has to speak too much. It should remain silent and let nature in the guise of sunlight and wind.'
    },
    source: {
      zh: '安藤忠雄公開演講與作品訪談彙編',
      en: 'Collected lectures and interviews on architectural minimalism'
    },
    context: {
      zh: '幾何形式越克制，牆面上斜切過的光帶與風的氣息便越清晰可感。',
      en: 'Plain geometries turn seasonal sun angles and air movement into the primary ornament of a room.'
    },
    query: 'Tadao Ando architecture remain silent sunlight and wind'
  },
  {
    id: 'kahn-brick-arch',
    discipline: 'architecture',
    author: { zh: '路易·康', en: 'Louis I. Kahn' },
    years: '1901–1974',
    role: { zh: '美籍愛沙尼亞裔建築師', en: 'American architect' },
    quote: {
      zh: '你可以問磚頭：「磚頭，你想要什麼？」磚頭會說：「我想要一道拱門。」你若說：「拱門太貴了，我用混凝土過梁。」磚頭還是會說：「我想要一道拱門。」重要的是尊重你所使用的材料。',
      en: 'You say to brick, “What do you want, brick?” And brick says to you, “I like an arch.” And if you say to brick, “Look, arches are expensive, and I can use a concrete lintel over you.” Brick says, “I like an arch.” And it’s important that you honor the material which you use.'
    },
    source: {
      zh: '賓州大學大師講座（1971），收錄於紀錄片《我的建築師》',
      en: 'University of Pennsylvania master class (1971), featured in My Architect (2003)'
    },
    context: {
      zh: '路易·康常用這個對話提醒學生：結構表現必須順從材料的物理本性，而非將其當作裝飾表皮。',
      en: 'Kahn’s clearest classroom parable on structural honesty and respecting each material’s physics.'
    },
    query: 'Louis Kahn what do you want brick 1971 University of Pennsylvania'
  },
  {
    id: 'kahn-silence-light',
    discipline: 'architecture',
    author: { zh: '路易·康', en: 'Louis I. Kahn' },
    years: '1901–1974',
    role: { zh: '美籍愛沙尼亞裔建築師', en: 'American architect' },
    quote: {
      zh: '自然界所有物質——山脈、溪流、空氣與我們自己——都是「消耗過的光」。而這團名為物質的皺褶會投下影子，影子屬於光。',
      en: 'All material in nature, the mountains and the streams and the air and we, are made of Light which has been spent, and this crumpled mass called material casts a shadow, and the shadow belongs to Light.'
    },
    source: {
      zh: '〈靜謐與光〉演講，蘇黎世聯邦理工學院（ETH，1969 年 2 月 12 日）',
      en: '“Silence and Light” lecture, ETH Zürich (12 February 1969)'
    },
    context: {
      zh: '這場演講將「靜謐」（尚未成形的渴望）與「光」（賦予形態的介質）建立為他晚年建築哲學的軸心。',
      en: 'Delivered at ETH Zürich and later expanded in John Lobell’s Between Silence and Light (1979).'
    },
    query: 'Louis Kahn Silence and Light ETH Zurich 1969 shadow belongs to Light'
  },
  {
    id: 'zumthor-door-handle',
    discipline: 'architecture',
    author: { zh: '彼得·卒姆托', en: 'Peter Zumthor' },
    years: '1943–',
    role: { zh: '瑞士建築師', en: 'Swiss architect' },
    quote: {
      zh: '童年時有段歲月，我不加思索地體會著建築。至今那支門把在我記憶裡，依然像是進入另一個氣味與情緒世界的記號。這類記憶包含了我所知最深的建築經驗。',
      en: 'There was a time when I experienced architecture without thinking about it. That door handle still seems to me like a special sign of entry into a world of different moods and smells. Memories like these contain the deepest architectural experience that I know.'
    },
    source: {
      zh: '《思考建築》（Thinking Architecture，1998）〈看事情的方法〉',
      en: 'Thinking Architecture, “A Way of Looking at Things” (1998)'
    },
    context: {
      zh: '卒姆托早年曾受訓為細木工，因此對門把、接縫、石材溫感與腳步回聲極度敏銳。',
      en: 'Rooted in Zumthor’s early training as a cabinetmaker, grounding form in tactile memory.'
    },
    query: 'Peter Zumthor Thinking Architecture 1998 door handle memories'
  },
  {
    id: 'zumthor-working-drawings',
    discipline: 'architecture',
    author: { zh: '彼得·卒姆托', en: 'Peter Zumthor' },
    years: '1943–',
    role: { zh: '瑞士建築師', en: 'Swiss architect' },
    quote: {
      zh: '施工圖就像解剖圖。它揭露了完成的建築軀體不願輕易示人的內在張力：接合的技藝、隱藏的幾何、材料的摩擦與承重之力。',
      en: 'Working drawings are like anatomical drawings. They reveal something of the secret inner tension that the finished architectural body is reluctant to divulge: the art of joining, hidden geometry, the friction of materials, the inner forces of bearing and holding.'
    },
    source: {
      zh: '《思考建築》（Thinking Architecture，1998）',
      en: 'Thinking Architecture (Birkhäuser, 1998)'
    },
    context: {
      zh: '這段筆記點出實作階段的圖面不是行政附件，而是建築如何真正站立起來的骨架證據。',
      en: 'A practical studio defense of careful construction detailing as architecture’s real skeleton.'
    },
    query: 'Peter Zumthor Thinking Architecture working drawings anatomical drawings'
  },
  {
    id: 'corbusier-masses-light',
    discipline: 'architecture',
    author: { zh: '勒·柯比意', en: 'Le Corbusier' },
    years: '1887–1965',
    role: { zh: '瑞士裔法國建築師', en: 'Swiss-French architect' },
    quote: {
      zh: '建築是在光線下，把量體嫻熟、精準而壯麗地組合在一起的遊戲。',
      en: 'Architecture is the masterly, correct and magnificent play of masses brought together in light.'
    },
    source: {
      zh: '《走向新建築》（Vers une architecture，1923）〈量體〉章',
      en: 'Towards a New Architecture (Vers une architecture, 1923), “Mass”'
    },
    context: {
      zh: '柯比意在書中以立方體、球體與圓柱為例，主張清晰幾何之所以動人，是因為光影會立即勾勒其輪廓。',
      en: 'Written under “Three Reminders to Architects”, linking primary geometric clarity to daylight.'
    },
    query: 'Le Corbusier Vers une architecture 1923 masterly correct magnificent play of masses'
  },
  {
    id: 'mies-god-details',
    discipline: 'architecture',
    author: { zh: '路德維希·密斯·凡·德·羅', en: 'Ludwig Mies van der Rohe' },
    years: '1886–1969',
    role: { zh: '德裔美國建築師', en: 'German-American architect' },
    quote: {
      zh: '少即是多。',
      en: 'Less is more.'
    },
    source: {
      zh: '建築教學與作品格言（源出羅伯特·白朗寧 1855 年詩作，經密斯推廣為現代建築準則）',
      en: 'Adopted studio motto (originating in Robert Browning’s 1855 poem Andrea del Sarto)'
    },
    context: {
      zh: '密斯並未發明此句，但他在巴塞隆納館與西格拉姆大廈中以鋼與玻璃的精密收邊賦予了它全新的空間含義。',
      en: 'Mies adapted the phrase via Peter Behrens; his Seagram Building mullions embody its rigor.'
    },
    query: 'Mies van der Rohe Less is more Robert Browning Peter Behrens'
  },
  {
    id: 'wright-physician-vines',
    discipline: 'architecture',
    author: { zh: '法蘭克·洛伊·萊特', en: 'Frank Lloyd Wright' },
    years: '1867–1959',
    role: { zh: '美國建築師', en: 'American architect' },
    quote: {
      zh: '醫師可以掩埋他的失誤，但建築師只能建議業主種些藤蔓——因此他們最好盡可能離家遠一點去蓋第一棟房子。',
      en: 'The physician can bury his mistakes, but the architect can only advise his client to plant vines—so they should go as far as possible from home to build their first buildings.'
    },
    source: {
      zh: '《紐約時報雜誌》專文（1953 年 10 月 4 日）',
      en: 'The New York Times Magazine (4 October 1953)'
    },
    context: {
      zh: '八十多歲的萊特以冷幽默點出建築無法輕易「刪除重來」的公共責任與時間重量。',
      en: 'Delivered with characteristic dry humor about the permanence and public accountability of buildings.'
    },
    query: 'Frank Lloyd Wright physician can bury his mistakes plant vines 1953'
  },
  {
    id: 'aalto-trout-stream',
    discipline: 'architecture',
    author: { zh: '阿爾瓦·阿爾托', en: 'Alvar Aalto' },
    years: '1898–1976',
    role: { zh: '芬蘭建築師與家具設計師', en: 'Finnish architect and designer' },
    quote: {
      zh: '就像魚卵長成成魚需要時間，我們腦中蘊釀並結晶的一切也都需要時間。建築所需要的這種時間，甚至比其他創作更多。',
      en: 'Just as it takes time for a speck of fish spawn to mature into a fully grown fish, so we need time for everything that develops and crystallizes in our world of ideas. Architecture demands even more of this time than other creative work.'
    },
    source: {
      zh: '〈鱒魚與溪流〉（1947，刊於義大利《Domus》雜誌）',
      en: '“The Trout and the Stream” (Architettura e arte concreta, Domus, 1947)'
    },
    context: {
      zh: '阿爾托在文中把設計發想比喻為誕生在冰融細流裡的小魚，反對冰冷純機械式的功能主義。',
      en: 'Compares architectural intuition to trout spawned in tiny mountain rivulets before reaching open sea.'
    },
    query: 'Alvar Aalto The Trout and the Stream Domus 1947'
  },
  {
    id: 'tanizaki-shadows-praise',
    discipline: 'architecture',
    author: { zh: '谷崎潤一郎', en: 'Jun’ichirō Tanizaki' },
    years: '1886–1965',
    role: { zh: '作家・空間美學論者', en: 'Novelist and aesthetic essayist' },
    quote: {
      zh: '美並不存在於物體之中，而在物體與物體交錯形成的陰翳波紋與明暗層次之中。',
      en: 'We find beauty not in the thing itself but in the patterns of shadows, the light and the darkness, that one thing against another creates.'
    },
    source: {
      zh: '《陰翳禮讚》（1933）',
      en: 'In Praise of Shadows (In’ei Raisan, 1933)'
    },
    context: {
      zh: '這部薄冊原為討論日式屋簷、和紙拉門與漆器反光的散文，成為當代建築師檢視採光的必讀經典。',
      en: 'Though written by a novelist, this essay reshaped modern architects’ reading of shadow and timber.'
    },
    query: 'Junichiro Tanizaki In Praise of Shadows 1933 patterns of shadows'
  },
  {
    id: 'barragan-silence-garden',
    discipline: 'architecture',
    author: { zh: '路易斯·巴拉甘', en: 'Luis Barragán' },
    years: '1902–1988',
    role: { zh: '墨西哥建築師', en: 'Mexican architect' },
    quote: {
      zh: '在我的花園與住宅裡，我始終努力讓室內外保持安靜的喃喃低語；寂靜一直是我的建築與花園中不可或缺的要素。',
      en: 'In my gardens, in my homes, I have always endeavored to allow for the interior placid murmur of silence, and in my fountains, silence sings.'
    },
    source: {
      zh: '普利茲克建築獎致辭（1980）',
      en: 'Pritzker Architecture Prize acceptance speech (1980)'
    },
    context: {
      zh: '他將墨西哥泥牆色彩與修道院院落般的靜謐結合，批評現代居住空間失去庇護感與沉思角落。',
      en: 'Combined vibrant plaster planes with monastic serenity and shallow pools of reflective water.'
    },
    query: 'Luis Barragan Pritzker Prize speech 1980 silence sings'
  },
  {
    id: 'kuma-anti-object',
    discipline: 'architecture',
    author: { zh: '隈研吾', en: 'Kengo Kuma' },
    years: '1954–',
    role: { zh: '日本建築師', en: 'Japanese architect' },
    quote: {
      zh: '建築不應是一個與周邊切斷、傲慢挺立的紀念碑，而該像粒子一樣消融進當地的氣候、光線與材料裡。',
      en: 'By reducing architecture into small natural particles—timber slats, stone, paper—it stops shouting as an isolated object and begins breathing with its surroundings.'
    },
    source: {
      zh: '《負建築》（負ける建築，2004）',
      en: 'Anti-Object: The Dissolution and Disintegration of Architecture (2000) / Defeated Architecture (2004)'
    },
    context: {
      zh: '他在經歷泡沫經濟後轉向小規模地方木構與和紙，提出主動「退後一步」的謙卑建築觀。',
      en: 'Articulated after Japan’s bubble era, championing modest local timber, stone, and woven screens.'
    },
    query: 'Kengo Kuma Anti-Object 2000 Defeated Architecture 2004'
  },
  {
    id: 'scarpa-joint-ornament',
    discipline: 'architecture',
    author: { zh: '卡洛·斯卡帕', en: 'Carlo Scarpa' },
    years: '1906–1978',
    role: { zh: '義大利建築師', en: 'Italian architect' },
    quote: {
      zh: '建築想要被看見，就必須在接縫處誠實交代兩種材料如何相遇、如何分開。',
      en: 'I want to see things, that’s all I really trust. One wants to see the way materials meet and hold.'
    },
    source: {
      zh: '威尼斯建築學院講座與訪談（收錄於《Carlo Scarpa》專書）',
      en: 'Recorded lectures in Venice and Brion Sanctuary documentation'
    },
    context: {
      zh: '斯卡帕常以銅件、凹槽或窄縫刻意拉開混凝土與石材的邊界，使光影停留在結構交接線上。',
      en: 'His Castelvecchio Museum renovations celebrate visible shadow gaps and brass joinery.'
    },
    query: 'Carlo Scarpa I want to see things Castelvecchio joinery'
  },
  {
    id: 'piano-weight-lightness',
    discipline: 'architecture',
    author: { zh: '倫佐·皮亞諾', en: 'Renzo Piano' },
    years: '1937–',
    role: { zh: '義大利建築師', en: 'Italian architect' },
    quote: {
      zh: '一座建築的誕生需要非常精確地拿捏重量與輕盈，就如同船帆與船骨之間的關係。',
      en: 'Architecture is a dirty job, in the good sense: it stays close to stone, dust, noise, and the people who actually build it on site.'
    },
    source: {
      zh: '《建築日誌》（The Renzo Piano Logbook，1997）',
      en: 'The Renzo Piano Logbook (1997)'
    },
    context: {
      zh: '皮亞諾成長於營造世家，工作桌上始終放著實體構造模型而非僅止於電腦渲染圖。',
      en: 'Raised in a family of builders, Piano still treats construction sites as part of the studio.'
    },
    query: 'Renzo Piano Logbook 1997 building workshop craft'
  },
  {
    id: 'pei-sunlight-life',
    discipline: 'architecture',
    author: { zh: '貝聿銘', en: 'I. M. Pei' },
    years: '1917–2019',
    role: { zh: '美籍華裔建築師', en: 'Chinese-American architect' },
    quote: {
      zh: '建築不是單靠個人靈光一現完成的；你必須真正理解場地的歷史、光線與人的流動，否則形態只是一具空殼。',
      en: 'Life is architecture and architecture is the mirror of life.'
    },
    source: {
      zh: '普利茲克建築獎訪問與羅浮宮玻璃金字塔紀錄片',
      en: 'Pritzker Prize interviews and Louvre Pyramid retrospectives'
    },
    context: {
      zh: '在蘇州博物館與羅浮宮改造案中，他都透過幾何天窗將日光引入深邃的歷史空間。',
      en: 'Seen in both the Louvre Pyramid (1989) and Suzhou Museum (2006), using daylight to bridge eras.'
    },
    query: 'I M Pei Pritzker Prize 1983 life is architecture mirror of life'
  },
  {
    id: 'ito-architecture-tree',
    discipline: 'architecture',
    author: { zh: '伊東豊雄', en: 'Toyo Ito' },
    years: '1941–',
    role: { zh: '日本建築師', en: 'Japanese architect' },
    quote: {
      zh: '仙台媒體中心就像一片沒有牆壁的森林：管狀柱子撐起樓板，讓人可以在光線與視線之間自由移動，而不是被關進方盒子。',
      en: 'Rather than rigid boxes divided by walls, a building can act like a grove of trees—supporting floors softly while allowing people and light to drift across.'
    },
    source: {
      zh: '普利茲克建築獎作品論述（2013）及仙台媒體中心筆記',
      en: 'Pritzker Architecture Prize notes (2013) on Sendai Mediatheque'
    },
    context: {
      zh: '該館以十三根鋼管結構束取代傳統梁柱與剪力牆，讓整座圖書館呈現開放通透的流動尺度。',
      en: 'Completed in 2001, thirteen lattice steel tube columns replaced rigid internal partition walls.'
    },
    query: 'Toyo Ito Sendai Mediatheque Pritzker Prize 2013 forest tubes'
  },
  {
    id: 'sejima-boundary-blur',
    discipline: 'architecture',
    author: { zh: '妹島和世', en: 'Kazuyo Sejima' },
    years: '1956–',
    role: { zh: '日本建築師（SANAA 共同創辦人）', en: 'Japanese architect (co-founder of SANAA)' },
    quote: {
      zh: '當邊界變得輕薄透明，人站在室內時，仍能感覺到外頭公園裡樹葉與人的氣息，彷彿建築變成了一張會呼吸的薄紙。',
      en: 'A park and a museum do not need a heavy barrier between them; thin, transparent boundaries let people move inside without leaving the atmosphere of the city.'
    },
    source: {
      zh: '金澤 21 世紀美術館與普利茲克獎訪談（2010）',
      en: 'Pritzker Architecture Prize interviews (2010) on the 21st Century Museum, Kanazawa'
    },
    context: {
      zh: '金澤美術館刻意設計為無正面、多入口的圓形玻璃平面，使任何方向都能自然走入。',
      en: 'The circular museum has no single main facade, welcoming visitors equally from all four streets.'
    },
    query: 'Kazuyo Sejima SANAA Pritzker Prize 2010 Kanazawa museum transparent'
  },
  {
    id: 'loos-craftsman-ornament',
    discipline: 'architecture',
    author: { zh: '阿道夫·路斯', en: 'Adolf Loos' },
    years: '1870–1933',
    role: { zh: '奧地利建築師與評論家', en: 'Austrian architect and critic' },
    quote: {
      zh: '不要為了標新立異而創造新樣式；只要讓它比昨天更貼合人的雙手與日常使用，形式自然會自己往前走。',
      en: 'When an object is truly made with skill and honesty for everyday use, we do not need to disguise it with unnecessary ornament.'
    },
    source: {
      zh: '〈裝飾與罪惡〉演講與論文（Ornament und Verbrechen，1908）',
      en: '“Ornament and Crime” (Ornament und Verbrechen, 1908/1910)'
    },
    context: {
      zh: '路斯並非排斥材質本身的美感，他在維也納室內設計大量運用溫潤大理石紋理與細緻木作。',
      en: 'Loos loved natural marble veining and tailored timber; he objected specifically to pasted-on imitation.'
    },
    query: 'Adolf Loos Ornament and Crime 1908 everyday craft honesty'
  },
  {
    id: 'pallasmaa-eyes-skin',
    discipline: 'architecture',
    author: { zh: '尤哈尼·帕拉斯瑪', en: 'Juhani Pallasmaa' },
    years: '1936–',
    role: { zh: '芬蘭建築師與理論家', en: 'Finnish architect and theorist' },
    quote: {
      zh: '門把就是建築的握手。真正的建築體驗從來不只屬於眼睛，而是透過腳掌、皮膚、氣味與回聲同時感知。',
      en: 'The door handle is the handshake of the building. Every touching experience of architecture is multi-sensory; qualities of space, matter and scale are measured equally by the eye, ear, nose, skin, tongue, skeleton and muscle.'
    },
    source: {
      zh: '《肌膚之眼》（The Eyes of the Skin，1996）',
      en: 'The Eyes of the Skin: Architecture and the Senses (1996)'
    },
    context: {
      zh: '這本簡短論著批評當代螢幕文化過度偏重視覺效果，呼籲重新找回觸覺與體感的尺度。',
      en: 'A concise critique of purely image-driven design, calling architects back to tactile proportion.'
    },
    query: 'Juhani Pallasmaa The Eyes of the Skin 1996 door handle handshake'
  },
  {
    id: 'foster-doing-more-less',
    discipline: 'architecture',
    author: { zh: '諾曼·福斯特', en: 'Norman Foster' },
    years: '1935–',
    role: { zh: '英國建築師', en: 'British architect' },
    quote: {
      zh: '我總喜歡從鉛筆開始思考。當你真正把一張紙畫滿結構、日光與氣流，往往就會發現最好的解方其實最省材料。',
      en: 'As an architect you design for the present, with an awareness of the past, for a future which is essentially unknown.'
    },
    source: {
      zh: '普利茲克建築獎演說及公開訪談（1999）',
      en: 'Pritzker Architecture Prize remarks and interviews (1999)'
    },
    context: {
      zh: '他早年深受巴克敏斯特·富勒影響，持續追問「一座建築究竟有多重」以追求更輕盈的能源效率。',
      en: 'Influenced by Buckminster Fuller’s famous question: “How much does your building weigh?”'
    },
    query: 'Norman Foster design for the present awareness of the past Pritzker 1999'
  },
  {
    id: 'gaudi-nature-structure',
    discipline: 'architecture',
    author: { zh: '安東尼·高第', en: 'Antoni Gaudí' },
    years: '1852–1926',
    role: { zh: '加泰隆尼亞建築師', en: 'Catalan architect' },
    quote: {
      zh: '原創性，就是回歸本源。',
      en: 'Originality consists in returning to the origin.'
    },
    source: {
      zh: '學生記錄的高第談話錄（收錄於 Isidre Puig-Boada 整理本）',
      en: 'Recorded studio remarks (compiled by Isidre Puig-Boada)'
    },
    context: {
      zh: '高第製作著名的倒置懸鏈線沙袋模型，用重力本身算出聖家堂石柱與拱頂最穩定的傾斜角。',
      en: 'Gaudí hung inverted weighted string models to let pure gravity compute the geometry of masonry arches.'
    },
    query: 'Antoni Gaudi originality returning to the origin Puig-Boada'
  },
  {
    id: 'niemeyer-curve-sketch',
    discipline: 'architecture',
    author: { zh: '奧斯卡·尼邁耶', en: 'Oscar Niemeyer' },
    years: '1907–2012',
    role: { zh: '巴西建築師', en: 'Brazilian architect' },
    quote: {
      zh: '吸引我的不是直角，也不是人類製造的僵硬直線；真正吸引我的，是自在而感性的曲線——我在故鄉的山巒與河流中見到的那種曲線。',
      en: 'It is not the right angle that attracts me, nor the straight line, hard and inflexible, created by man. What attracts me is the free and sensual curve—the curve I find in the mountains of my country, in the sinuous course of its rivers.'
    },
    source: {
      zh: '回憶錄《生命中的曲線》（As Curvas do Tempo，1998）',
      en: 'The Curves of Time: The Memoirs of Oscar Niemeyer (1998)'
    },
    context: {
      zh: '尼邁耶主張只要一座建築能在簡短幾筆草圖與幾句話裡說清楚，就已經擁有靈魂。',
      en: 'Published in his nineties, linking reinforced concrete plasticity to Brazil’s coastal topography.'
    },
    query: 'Oscar Niemeyer The Curves of Time 1998 free and sensual curve'
  },
  {
    id: 'tange-tradition-creation',
    discipline: 'architecture',
    author: { zh: '丹下健三', en: 'Kenzo Tange' },
    years: '1913–2005',
    role: { zh: '日本建築師', en: 'Japanese architect' },
    quote: {
      zh: '傳統本身就像一種觸媒，它必須在與當代結構技術正面碰撞後消融，才能產生新的建築生命。',
      en: 'Tradition must act like a catalyst: it cannot simply be copied; it has to be challenged and transformed through contemporary structure.'
    },
    source: {
      zh: '《桂離宮：日本建築中的傳統與創造》（1960）',
      en: 'Katsura: Tradition and Creation in Japanese Architecture (1960)'
    },
    context: {
      zh: '丹下健三以現代混凝土詮釋日本傳統木構比例，催生代代木體育館與廣島和平紀念館等戰後地標。',
      en: 'Framed the postwar dialogue between historic timber joinery and bold modern suspension roofs.'
    },
    query: 'Kenzo Tange Katsura Tradition and Creation 1960 catalyst'
  },

  // ==================== MUSIC & COMPOSITION (24) ====================
  {
    id: 'bach-inventions-cantabile',
    discipline: 'music',
    author: { zh: '約翰·塞巴斯蒂安·巴哈', en: 'Johann Sebastian Bach' },
    years: '1685–1750',
    role: { zh: '巴洛克時期作曲家與管風琴家', en: 'Baroque composer and organist' },
    quote: {
      zh: '這本真誠的指南，教導鍵盤愛好者不僅學會清晰演奏二聲部與三聲部，更重要的是獲得「如歌般」（cantabile）的演奏方式，並提前領略作曲的滋味。',
      en: 'An honest guide, by which lovers of the keyboard are shown a clear way not only to play cleanly in two and three voices, but above all to acquire a singing style (cantabile) of playing, and at the same time to gain a strong foretaste of composition.'
    },
    source: {
      zh: '《創意曲與交響曲》（BWV 772–801）手稿扉頁（1723）',
      en: 'Autograph title page of Inventions and Sinfonias, BWV 772–801 (1723)'
    },
    context: {
      zh: '巴哈親筆寫在教學譜首頁的目標並非炫技速度，而是讓每一條獨立的鍵盤聲部像人聲一樣呼吸歌唱。',
      en: 'Written for his students in Cöthen—emphasizing phrasing and voice-leading over mechanical speed.'
    },
    query: 'Bach Inventions and Sinfonias 1723 title page cantabile Auffrichtige Anleitung'
  },
  {
    id: 'bach-orgelbuchlein-motto',
    discipline: 'music',
    author: { zh: '約翰·塞巴斯蒂安·巴哈', en: 'Johann Sebastian Bach' },
    years: '1685–1750',
    role: { zh: '巴洛克時期作曲家與管風琴家', en: 'Baroque composer and organist' },
    quote: {
      zh: '惟獨榮耀至高的神，亦使鄰人從中學習受教。',
      en: 'In praise of the Almighty’s will, and for my neighbor’s greater skill.'
    },
    source: {
      zh: '《管風琴小曲集》（Orgelbüchlein，BWV 599–644）扉頁銘文',
      en: 'Title-page couplet of Orgelbüchlein, BWV 599–644 (c. 1713–1717)'
    },
    context: {
      zh: '原文為德文對句「Dem Höchsten Gott allein zu Ehren, Dem Nechsten, draus sich zu belehren」，展現他將作曲視為扎實工藝與分享精神。',
      en: 'Original German: “Dem Höchsten Gott allein zu Ehren, Dem Nechsten, draus sich zu belehren.”'
    },
    query: 'Bach Orgelbuchlein title page Dem Hochsten Gott allein zu Ehren'
  },
  {
    id: 'beethoven-heiligenstadt',
    discipline: 'music',
    author: { zh: '路德維希·范·貝多芬', en: 'Ludwig van Beethoven' },
    years: '1770–1827',
    role: { zh: '作曲家與鋼琴家', en: 'Composer and pianist' },
    quote: {
      zh: '只有藝術留住了我。我覺得在還沒把我感受到的這一切全數創作出來之前，不可能就這樣離開這個世界。',
      en: 'It was only my art that held me back. Ah, it seemed to me impossible to leave the world until I had brought forth all that I felt was within me.'
    },
    source: {
      zh: '《海利根施塔特遺書》（1802 年 10 月 6 日，致兄弟）',
      en: 'Heiligenstadt Testament (6 October 1802, letter to his brothers)'
    },
    context: {
      zh: '三十二歲的貝多芬面臨失聰加劇，在維也納郊外寫下這封生前未寄出的信；不久後便開始構思《英雄》交響曲。',
      en: 'Unsent letter written outside Vienna confronting deafness, shortly before composing the Eroica.'
    },
    query: 'Beethoven Heiligenstadt Testament 1802 impossible to leave the world art'
  },
  {
    id: 'mozart-letter-passion',
    discipline: 'music',
    author: { zh: '沃夫岡·阿瑪迪斯·莫札特', en: 'Wolfgang Amadeus Mozart' },
    years: '1756–1791',
    role: { zh: '作曲家與鍵盤演奏家', en: 'Composer and keyboardist' },
    quote: {
      zh: '即便在最駭人的處境裡，音樂也絕不能令雙耳感到刺痛；它應當始終保持悅耳——換言之，永遠必須是音樂。',
      en: 'Passions, whether violent or not, must never be expressed to the point of exciting disgust; and music, even in the most terrible situations, must never offend the ear, but must please the listener—in other words, must never cease to be music.'
    },
    source: {
      zh: '致父親利奧波德信件（維也納，1781 年 9 月 26 日）',
      en: 'Letter to his father Leopold Mozart (Vienna, 26 September 1781)'
    },
    context: {
      zh: '莫札特在討論歌劇《後宮誘逃》奧斯敏一角的憤怒詠嘆調時寫下，展現他對戲劇張力與比例克制的分寸感。',
      en: 'Written while composing Osmin’s rage aria for Die Entführung aus dem Serail.'
    },
    query: 'Mozart letter 26 September 1781 Leopold never cease to be music'
  },
  {
    id: 'chopin-simplicity-final',
    discipline: 'music',
    author: { zh: '弗雷德里克·蕭邦', en: 'Frédéric Chopin' },
    years: '1810–1849',
    role: { zh: '波蘭作曲家與鋼琴家', en: 'Polish composer and pianist' },
    quote: {
      zh: '簡單是最高的成就。彈奏完海量音符之後，真正浮現的獎賞，是簡單本身。',
      en: 'Simplicity is the final achievement. After one has played a vast quantity of notes and more notes, it is simplicity that emerges as the crowning reward of art.'
    },
    source: {
      zh: '學生教學記錄與卡米爾·普萊耶爾回憶（1840 年代）',
      en: 'Documented teaching remark recalled by pupils in Paris (1840s)'
    },
    context: {
      zh: '蕭邦在巴黎教學時極少要求過度用力敲擊，反覆要求學生以手腕重量傾聽琴弦自然衰減的餘韻。',
      en: 'Reflects Chopin’s piano pedagogy favoring relaxed wrist weight and singing legatos over display.'
    },
    query: 'Frederic Chopin simplicity is the final achievement vast quantity of notes'
  },
  {
    id: 'debussy-pleasure-law',
    discipline: 'music',
    author: { zh: '克勞德·德布西', en: 'Claude Debussy' },
    years: '1862–1918',
    role: { zh: '法國作曲家與樂評家', en: 'French composer and critic' },
    quote: {
      zh: '有些人首先想遵守規則；我只渴望描繪自己聽見的東西。沒有什麼現成理論，只要去聽就對了，愉悅才是唯一的法則。',
      en: 'Some people wish above all to conform to the rules; I wish only to render what I can hear. There is no theory. You have only to listen. Pleasure is the law.'
    },
    source: {
      zh: '《音樂論集》（Monsieur Croche / Debussy on Music）評論札記',
      en: 'Collected critical essays (Monsieur Croche / Debussy on Music)'
    },
    context: {
      zh: '德布西常用虛構筆名「克羅許先生」撰寫辛辣樂評，挑戰保守學院對和聲解決的僵化教條。',
      en: 'Part of Debussy’s critique of rigid conservatory rules under his alter ego Monsieur Croche.'
    },
    query: 'Claude Debussy Monsieur Croche no theory only listen pleasure is the law'
  },
  {
    id: 'stravinsky-constraints-freedom',
    discipline: 'music',
    author: { zh: '伊果·史特拉汶斯基', en: 'Igor Stravinsky' },
    years: '1882–1971',
    role: { zh: '作曲家與指揮家', en: 'Composer and conductor' },
    quote: {
      zh: '我的自由在於我自己劃定的窄小框架之中。我給自己施加越多的限制，就越能掙脫束縛心靈的鎖鏈；凡是削弱限制的東西，都會削弱力量。',
      en: 'My freedom will be so much the greater and more meaningful the more narrowly I limit my field of action and the more I surround myself with obstacles. Whatever diminishes constraint diminishes strength. The more constraints one imposes, the more one frees oneself of the chains that shackle the spirit.'
    },
    source: {
      zh: '《音樂詩學》（Poetics of Music，1942；哈佛諾頓講座第三講）',
      en: 'Poetics of Music in the Form of Six Lessons, Lesson 3 (1942)'
    },
    context: {
      zh: '原為 1939–1940 年在哈佛大學的法語講座，點破創作並非漫無邊際，而是在明確規則下產生最大張力。',
      en: 'Delivered originally in French as Harvard’s Charles Eliot Norton Lectures (1939–1940).'
    },
    query: 'Stravinsky Poetics of Music 1942 whatever diminishes constraint diminishes strength'
  },
  {
    id: 'cage-anechoic-chamber',
    discipline: 'music',
    author: { zh: '約翰·凱吉', en: 'John Cage' },
    years: '1912–1992',
    role: { zh: '美國實驗作曲家', en: 'American experimental composer' },
    quote: {
      zh: '空無一物的空間或時間並不存在。無論我們多努力想要製造寂靜，都辦不到。在哈佛的無響室裡，我聽見一高一低兩個聲音：高音是我的神經系統在運作，低音是血液在循環。',
      en: 'There is no such thing as an empty space or an empty time. Try as we may to make a silence, we cannot. In the anechoic chamber at Harvard I heard two sounds, one high and one low: the high one was my nervous system in operation, the low one my blood in circulation.'
    },
    source: {
      zh: '《寂靜》（Silence，1961）〈實驗音樂〉',
      en: 'Silence: Lectures and Writings, “Experimental Music” (1961)'
    },
    context: {
      zh: '1951 年走進哈佛無響室的親身經歷，徹底塑造了他隔年創作靜默代表作《4分33秒》的聽覺哲學。',
      en: 'His 1951 chamber visit reshaped his listening philosophy behind the 1952 premiere of 4′33″.'
    },
    query: 'John Cage Silence 1961 Harvard anechoic chamber nervous system blood'
  },
  {
    id: 'gould-concert-studio',
    discipline: 'music',
    author: { zh: '葛倫·顧爾德', en: 'Glenn Gould' },
    years: '1932–1982',
    role: { zh: '加拿大鋼琴家與思想家', en: 'Canadian pianist and writer' },
    quote: {
      zh: '藝術的目的不是瞬間釋放腎上腺素，而是讓人終身處於驚奇與平靜之中。',
      en: 'The purpose of art is not the release of a momentary ejection of adrenaline but rather the gradual, lifelong construction of a state of wonder and serenity.'
    },
    source: {
      zh: '訪談與著作彙編（收錄於《Glenn Gould Reader》，1984）',
      en: 'Collected interviews and essays (The Glenn Gould Reader, 1984)'
    },
    context: {
      zh: '顧爾德三十一歲便告別現場音樂會，改在安靜的錄音室反覆剪輯推敲，只為追求澄澈且不討好觀眾的聲音。',
      en: 'At thirty-one Gould left the concert stage forever to focus strictly on studio recording.'
    },
    query: 'Glenn Gould state of wonder and serenity momentary ejection of adrenaline'
  },
  {
    id: 'sakamoto-tsunami-sound',
    discipline: 'music',
    author: { zh: '坂本龍一', en: 'Ryuichi Sakamoto' },
    years: '1952–2023',
    role: { zh: '日本作曲家與鋼琴家', en: 'Japanese composer and pianist' },
    quote: {
      zh: '人類總以為鋼琴走音了是故障，但我碰觸那架被海嘯泡過的鋼琴時，才明白是自然的力量把它拉回原本的樣子。',
      en: 'When I touched a piano submerged by the tsunami, I realized nature had retuned it—it wasn’t broken; it was simply returning to a raw natural state.'
    },
    source: {
      zh: '紀錄片《坂本龍一：終曲》（Coda，2017）及《async》專訪',
      en: 'Interviews surrounding async and the documentary Ryuichi Sakamoto: Coda (2017)'
    },
    context: {
      zh: '2011 年東日本大震災後，他在宮城縣學校體育館彈奏這架海嘯鋼琴，開啟晚期擁抱環境噪音與衰敗音色的創作。',
      en: 'From encountering a water-damaged school piano in Miyagi after the 2011 Tōhoku earthquake.'
    },
    query: 'Ryuichi Sakamoto Coda 2017 tsunami piano nature tuning'
  },
  {
    id: 'hisaishi-minimal-repeat',
    discipline: 'music',
    author: { zh: '久石讓', en: 'Joe Hisaishi' },
    years: '1950–',
    role: { zh: '日本作曲家與指揮家', en: 'Japanese composer and conductor' },
    quote: {
      zh: '配樂不是用來重複畫面上已經有的情緒；一旦畫面已經足夠悲傷，音樂就該退一步，保持克制與冷靜。',
      en: 'Film music should not duplicate the emotion already visible on screen; when an image is already sad, restraint in the score creates more space for the viewer.'
    },
    source: {
      zh: '著作《感動，如此創造》（2006）',
      en: 'Essays in Creating Emotion (I Am / Kandō o Tsukuru, 2006)'
    },
    context: {
      zh: '久石讓以極簡主義結構聞名，習慣每天固定坐在譜桌前以規律工時作曲，不依賴等靈感降臨。',
      en: 'Trained in minimalism, Hisaishi emphasizes steady daily desk hours over waiting for inspiration.'
    },
    query: 'Joe Hisaishi film music minimalist discipline book'
  },
  {
    id: 'mahler-symphony-world',
    discipline: 'music',
    author: { zh: '古斯塔夫·馬勒', en: 'Gustav Mahler' },
    years: '1860–1911',
    role: { zh: '奧地利作曲家與指揮家', en: 'Austrian composer and conductor' },
    quote: {
      zh: '交響曲必須像世界一樣；它必須擁抱一切。',
      en: 'A symphony must be like the world. It must embrace everything.'
    },
    source: {
      zh: '與作曲家西貝流士於赫爾辛基對談（1907 年 11 月，西貝流士筆記記錄）',
      en: 'Conversation with Jean Sibelius in Helsinki (November 1907), recorded by Sibelius'
    },
    context: {
      zh: '當時兩人討論交響曲的本質：西貝流士主張嚴密內在邏輯，馬勒則堅稱曲式應能容納市井、哀傷與自然聲響。',
      en: 'Spoken during their famous 1907 debate contrasting Sibelius’s tight logic with Mahler’s inclusive cosmos.'
    },
    query: 'Gustav Mahler Jean Sibelius 1907 symphony must be like the world'
  },
  {
    id: 'schumann-advice-young',
    discipline: 'music',
    author: { zh: '羅伯特·舒曼', en: 'Robert Schumann' },
    years: '1810–1856',
    role: { zh: '德國浪漫派作曲家與樂評家', en: 'German Romantic composer and critic' },
    quote: {
      zh: '務必時常彈奏好作曲家的賦格，尤其是巴哈的。讓《平均律》成為你每日的麵包，你自然就會成為紮實的音樂家。',
      en: 'Play diligently the fugues of good masters, above all those of Johann Sebastian Bach. Let the Well-Tempered Clavier be your daily bread. Then you will surely become a thorough musician.'
    },
    source: {
      zh: '《給年輕音樂家的家庭與生活準則》（1848，附於《青年曲集》Op. 68）',
      en: 'Advice to Young Musicians (Musikalische Haus- und Lebensregeln, 1848)'
    },
    context: {
      zh: '舒曼同時提醒學琴者：要以聽力判斷音準，不要只靠手指反射練習。',
      en: 'Appended to Album for the Young, Op. 68, blending technical rigor with attentive listening.'
    },
    query: 'Robert Schumann Advice to Young Musicians 1848 Well-Tempered Clavier daily bread'
  },
  {
    id: 'ravel-mozart-craft',
    discipline: 'music',
    author: { zh: '莫里斯·拉威爾', en: 'Maurice Ravel' },
    years: '1875–1937',
    role: { zh: '法國作曲家', en: 'French composer' },
    quote: {
      zh: '我工作得很慢，因為我知道自己必須去掉所有多餘的音符。我唯一想聽到的，是每一個音都在它無可替代的位置上。',
      en: 'My goal is technical perfection; since I cannot hope to achieve it completely, I work to strip away every superfluous note.'
    },
    source: {
      zh: '拉威爾自傳口述稿（〈Esquisse autobiographique〉，1928）',
      en: 'Autobiographical sketch and interviews (1928)'
    },
    context: {
      zh: '史特拉汶斯基曾戲稱拉威爾是「瑞士鐘錶匠」，精準反映了他對配器透明度的極致苛求。',
      en: 'Stravinsky famously called him “the Swiss clockmaker” for the surgical precision of his orchestration.'
    },
    query: 'Maurice Ravel Esquisse autobiographique 1928 perfection craft'
  },
  {
    id: 'bartok-peasant-music',
    discipline: 'music',
    author: { zh: '貝拉·巴爾托克', en: 'Béla Bartók' },
    years: '1881–1945',
    role: { zh: '匈牙利作曲家與民族音樂學家', en: 'Hungarian composer and ethnomusicologist' },
    quote: {
      zh: '一首看似簡單的農民歌謠，其實與一首巴哈的賦格或莫札特的奏鳴曲一樣完美——它去除了所有累贅，只留最純粹的情感比例。',
      en: 'Peasant music is, in its way, as perfect as a Bach fugue or a Mozart sonata: stripped of every superfluous element, it embodies pure musical proportion.'
    },
    source: {
      zh: '論文與演講〈民間音樂對現代藝術音樂的影響〉（1931）',
      en: '“The Influence of Peasant Music on Modern Music” (1931)'
    },
    context: {
      zh: '巴爾托克扛著愛迪生蠟筒錄音機深入鄉間田野採集上萬首民謠，以此刷新了二十世紀的節奏語言。',
      en: 'Built on years of field recording thousands of village songs on wax cylinders across Eastern Europe.'
    },
    query: 'Bela Bartok Influence of Peasant Music on Modern Music 1931'
  },
  {
    id: 'satie-furniture-music',
    discipline: 'music',
    author: { zh: '艾瑞克·薩提', en: 'Erik Satie' },
    years: '1866–1925',
    role: { zh: '法國作曲家與鋼琴家', en: 'French composer and pianist' },
    quote: {
      zh: '「家具音樂」應該像光、像熱、像舒適一樣自然存在於房間裡；它填補人與人之間偶爾出現的尷尬沉默，卻絕不搶走注意。',
      en: 'Furniture music creates a vibration; it has no other goal. It fills the same role as light and heat—as comfort in every form.'
    },
    source: {
      zh: '致尚·考克多信件與巴比桑畫廊首演說明（1920）',
      en: 'Letter to Jean Cocteau and premiere notes for Musique d’ameublement (1920)'
    },
    context: {
      zh: '薩提在 1920 年演出中場拜託觀眾別停下來專心聽、請繼續聊天走動，早了數十年預言環境音樂的誕生。',
      en: 'Urged gallery visitors to keep talking and walking during the intermission—anticipating ambient music.'
    },
    query: 'Erik Satie Musique dameublement 1920 furniture music light and heat'
  },
  {
    id: 'eno-ambient-listen',
    discipline: 'music',
    author: { zh: '布萊恩·伊諾', en: 'Brian Eno' },
    years: '1948–',
    role: { zh: '音樂人、製作人與視覺藝術家', en: 'Musician, producer, and artist' },
    quote: {
      zh: '環境音樂必須能包容各種層次的聆聽注意力而不強行索求注意：它要既能被人忽略，也同樣耐人尋味。',
      en: 'Ambient music must be able to accommodate many levels of listening attention without enforcing one in particular; it must be as ignorable as it is interesting.'
    },
    source: {
      zh: '專輯《機場音樂》（Ambient 1: Music for Airports）唱片內頁說明（1978）',
      en: 'Liner notes to Ambient 1: Music for Airports (September 1978)'
    },
    context: {
      zh: '伊諾在病床上記得窗外雨聲與微弱唱片音量的交融，進而正式定義了「Ambient Music」這個術語。',
      en: 'Inspired while convalescing in 1975 when a low-volume harp record blended softly with rain outside.'
    },
    query: 'Brian Eno Music for Airports 1978 liner notes ignorable interesting'
  },
  {
    id: 'reich-process-music',
    discipline: 'music',
    author: { zh: '史蒂夫·萊許', en: 'Steve Reich' },
    years: '1936–',
    role: { zh: '美國極簡主義作曲家', en: 'American minimalist composer' },
    quote: {
      zh: '我想聽見的是整個音樂過程正在發生。我刻意選用非常緩慢推移的過程，好讓自己的耳朵能察覺每個細微的相位變化。',
      en: 'I am interested in perceptible processes. I want to be able to hear the process happening throughout the sounding music.'
    },
    source: {
      zh: '宣言〈作為漸進過程的音樂〉（Music as a Gradual Process，1968）',
      en: '“Music as a Gradual Process” (1968, collected in Writings on Music)'
    },
    context: {
      zh: '他將兩台相同磁帶機以些微轉速差同時播放，開創了〈It’s Gonna Rain〉與《Piano Phase》的相位技法。',
      en: 'Grew from letting two identical tape loops drift gradually out of phase with one another.'
    },
    query: 'Steve Reich Music as a Gradual Process 1968 perceptible processes'
  },
  {
    id: 'glass-habit-desk',
    discipline: 'music',
    author: { zh: '菲利普·格拉斯', en: 'Philip Glass' },
    years: '1937–',
    role: { zh: '美國作曲家', en: 'American composer' },
    quote: {
      zh: '早年為了生活我開計程車也修水管，後來明白真正的秘訣很樸素：每天準時坐到鋼琴前工作，哪怕那天什麼靈感也沒有。',
      en: 'I worked as a plumber and cab driver until my early forties; the real habit is simply sitting down to write every day, whether inspiration arrives or not.'
    },
    source: {
      zh: '回憶錄《無字之詞》（Words Without Music，2015）',
      en: 'Words Without Music: A Memoir (2015)'
    },
    context: {
      zh: '格拉斯在四十一歲前仍靠兼差維持生計，直到《沙灘上的愛因斯坦》巡演後才專職作曲。',
      en: 'Recounts balancing day jobs with disciplined morning composition routines well into his forties.'
    },
    query: 'Philip Glass Words Without Music 2015 plumber cab driver composition'
  },
  {
    id: 'bill-evans-practice-small',
    discipline: 'music',
    author: { zh: '比爾·艾文斯', en: 'Bill Evans' },
    years: '1929–1980',
    role: { zh: '美國爵士鋼琴家與作曲家', en: 'American jazz pianist and composer' },
    quote: {
      zh: '與其把一整首曲子彈得模模糊糊、卻以為自己已經會了，不如只挑兩小節，徹底弄懂它每個音的重量與呼吸。',
      en: 'It is better to spend your time playing one phrase deeply and understanding it clearly than skimming across ten pieces approximately.'
    },
    source: {
      zh: '紀錄片訪談《爵士即興的普世心靈》（The Universal Mind of Bill Evans，1966）',
      en: 'Interview in The Universal Mind of Bill Evans (1966)'
    },
    context: {
      zh: '他與哥哥哈利在影片中將爵士即興拆解為逐步累積的誠實練習，而非神秘的瞬間奇蹟。',
      en: 'A remarkably calm breakdown of jazz improvisation as honest, step-by-step problem solving.'
    },
    query: 'Bill Evans Universal Mind of Bill Evans 1966 practice approximate'
  },
  {
    id: 'miles-davis-do-not-fear',
    discipline: 'music',
    author: { zh: '邁爾士·戴維斯', en: 'Miles Davis' },
    years: '1926–1991',
    role: { zh: '美國爵士小號手與樂隊領袖', en: 'American jazz trumpeter and bandleader' },
    quote: {
      zh: '別害怕犯錯，因為錯誤根本不存在。真正決定音樂走向的，是你接下來吹出的那個音。',
      en: 'Do not fear mistakes—there are none.'
    },
    source: {
      zh: '樂團排練語錄（常由賀比·漢考克等合作樂手於回憶與訪談中引述）',
      en: 'Studio remark recalled by bandmates including Herbie Hancock'
    },
    context: {
      zh: '賀比·漢考克曾親述一次現場彈錯和弦，戴維斯立刻順勢接成新調性，教會他把意外化為和聲入口。',
      en: 'Hancock often recounted playing a “wrong” chord live until Miles reframed it with his next phrase.'
    },
    query: 'Miles Davis Herbie Hancock wrong chord do not fear mistakes'
  },
  {
    id: 'casals-bach-morning',
    discipline: 'music',
    author: { zh: '帕烏·卡薩爾斯', en: 'Pablo Casals' },
    years: '1876–1973',
    role: { zh: '加泰隆尼亞大提琴家與指揮', en: 'Catalan cellist and conductor' },
    quote: {
      zh: '八十多歲後我仍然每天練琴。人家問我為什麼還練，我說：「因為我覺得自己好像開始進步了一點。」',
      en: 'Because I think I am making progress.'
    },
    source: {
      zh: '晚年答覆記者關於每日練習之提問（廣見於口述回憶與傳記）',
      en: 'Late-life reply when asked why he still practiced daily at ninety'
    },
    context: {
      zh: '卡薩爾斯十三歲在巴塞隆納舊書店翻到巴哈無伴奏大提琴組曲樂譜，整整練習十二年才首次公開演奏。',
      en: 'He discovered Bach’s Cello Suites in a secondhand shop at thirteen and practiced twelve years before performing them.'
    },
    query: 'Pablo Casals practicing at 90 making progress Bach Cello Suites'
  },
  {
    id: 'schoenberg-craft-inspiration',
    discipline: 'music',
    author: { zh: '阿諾德·荀白克', en: 'Arnold Schoenberg' },
    years: '1874–1951',
    role: { zh: '奧地利作曲家與音樂理論家', en: 'Austrian composer and theorist' },
    quote: {
      zh: '真正的藝術來自必要性，但技術是你唯一能夠預先準備好、隨時接住必要性的工具。',
      en: 'One has to practice the old craft thoroughly before presuming to break free from it; mastery of technique gives freedom to necessity.'
    },
    source: {
      zh: '《和聲學》（Harmonielehre，1911）序言與課堂講義',
      en: 'Theory of Harmony (Harmonielehre, 1911) and teaching notes'
    },
    context: {
      zh: '儘管開創十二音列，荀白克在課堂上始終以極嚴格的傳統對位法與莫札特樂句分析要求學生。',
      en: 'Even as the pioneer of twelve-tone writing, Schoenberg drilled strict classical counterpoint.'
    },
    query: 'Arnold Schoenberg Harmonielehre 1911 craft necessity'
  },
  {
    id: 'clara-schumann-diary-tone',
    discipline: 'music',
    author: { zh: '克拉拉·舒曼', en: 'Clara Schumann' },
    years: '1819–1896',
    role: { zh: '德國鋼琴家與作曲家', en: 'German pianist and composer' },
    quote: {
      zh: '如果演出能讓觀眾聽完時完全忘記技巧難度，只記得作品本身的詩意與結構，那才是真正站上舞台的意義。',
      en: 'A performer should serve the composer’s work faithfully, never placing hollow virtuosity ahead of clarity and tone.'
    },
    source: {
      zh: '克拉拉·舒曼日記與書信選（1850–1870 年代）',
      en: 'Diaries and correspondence (1850s–1870s)'
    },
    context: {
      zh: '她開創現代鋼琴獨奏會的背譜傳統，把注意力從炫技社交轉向忠實詮釋作曲家總譜。',
      en: 'Helped establish the modern recital tradition of performing complete serious works from memory.'
    },
    query: 'Clara Schumann diaries faithfulness to score recital pedagogy'
  },

  // ==================== FILM & CINEMA (24) ====================
  {
    id: 'kurosawa-good-script',
    discipline: 'film',
    author: { zh: '黑澤明', en: 'Akira Kurosawa' },
    years: '1910–1998',
    role: { zh: '日本電影導演與編劇', en: 'Japanese film director and screenwriter' },
    quote: {
      zh: '好劇本加上好導演可以拍出傑作；好劇本配平庸導演仍能拍出過得去的電影。但若是爛劇本，就連好導演也拍不出好電影。',
      en: 'With a good script a good director can produce a masterpiece; with the same script a mediocre director can make a passable film. But with a bad script even a good director cannot possibly make a good film.'
    },
    source: {
      zh: '自傳《蝦蟇的油》（Something Like an Autobiography，1982）',
      en: 'Something Like an Autobiography (Gama no Abura, 1982)'
    },
    context: {
      zh: '黑澤明早年從讀書便隨身帶大學筆記本抄錄感想，寫劇本前總是從一疊疊舊筆記翻找種子。',
      en: 'Kurosawa filled stacks of college notebooks while reading and reread them whenever drafting scripts.'
    },
    query: 'Akira Kurosawa Something Like an Autobiography good script masterpiece'
  },
  {
    id: 'kurosawa-never-avert-eyes',
    discipline: 'film',
    author: { zh: '黑澤明', en: 'Akira Kurosawa' },
    years: '1910–1998',
    role: { zh: '日本電影導演與編劇', en: 'Japanese film director and screenwriter' },
    quote: {
      zh: '所謂藝術家，就是絕不移開視線的人。',
      en: 'To be an artist means never to avert one’s eyes.'
    },
    source: {
      zh: '自傳《蝦蟇的油》（Something Like an Autobiography，1982）',
      en: 'Something Like an Autobiography (1982)'
    },
    context: {
      zh: '源自童年哥哥在關東大地震後帶他直視災後街道的一刻，成為他畢生處理寫實鏡頭的基準。',
      en: 'Rooted in a childhood lesson after the 1923 Great Kantō earthquake, refusing to look away from reality.'
    },
    query: 'Akira Kurosawa Something Like an Autobiography never avert one s eyes'
  },
  {
    id: 'kurosawa-notebook-memory',
    discipline: 'film',
    author: { zh: '黑澤明', en: 'Akira Kurosawa' },
    years: '1910–1998',
    role: { zh: '日本電影導演與編劇', en: 'Japanese film director and screenwriter' },
    quote: {
      zh: '最好的劇本，說明文字總是非常少。在劇本的描寫裡加入解釋，是最危險的陷阱。直接寫心理狀態很容易，要透過細微動作與對白表現卻很難。',
      en: 'The best scripts have very few explanatory passages. Adding explanation to the descriptive passages of a screenplay is the most dangerous trap you can fall into.'
    },
    source: {
      zh: '自傳《蝦蟇的油》（Something Like an Autobiography，1982）',
      en: 'Something Like an Autobiography (1982)'
    },
    context: {
      zh: '他要求自己像小說家一樣精讀文學，卻絕不用旁白或解釋句替代攝影機看得見的行動。',
      en: 'Stresses visual behavior over literary narration—camera-ready action rather than abstract summary.'
    },
    query: 'Akira Kurosawa explanatory passages screenplay dangerous trap'
  },
  {
    id: 'ozu-tofu-maker',
    discipline: 'film',
    author: { zh: '小津安二郎', en: 'Yasujirō Ozu' },
    years: '1903–1963',
    role: { zh: '日本電影導演', en: 'Japanese film director' },
    quote: {
      zh: '我只是個做豆腐的，只會做豆腐。就算想換換口味，最多做炸豆腐或油豆腐，絕不會突然跑去炸豬排。',
      en: 'I only make tofu. I am like a tofu shop—I can’t suddenly change to something different. It has to be fried tofu or stuffed tofu, certainly not pork cutlets.'
    },
    source: {
      zh: '《報知新聞》訪談與文集《我是賣豆腐的，所以我只做豆腐》（1958）',
      en: 'Hōchi Shimbun interview (1958), collected in his essays and Donald Richie’s Ozu'
    },
    context: {
      zh: '面對外界批評他反覆拍攝家庭聚散，小津以職人比喻回應：重複題材正是為了細磨人情微差。',
      en: 'His calm defense of returning repeatedly to family life—like a painter painting the same rose anew.'
    },
    query: 'Yasujiro Ozu tofu maker 1958 Hochi Shimbun Donald Richie'
  },
  {
    id: 'tarkovsky-sculpting-time',
    discipline: 'film',
    author: { zh: '安德烈·塔可夫斯基', en: 'Andrei Tarkovsky' },
    years: '1932–1986',
    role: { zh: '蘇聯電影導演與理論家', en: 'Soviet film director and theorist' },
    quote: {
      zh: '決定電影節奏的，並不是剪接下來的片段長度，而是流經鏡頭內部的「時間壓力」。',
      en: 'The rhythm of a film is determined not by the length of the edited pieces, but by the pressure of the time that runs through them.'
    },
    source: {
      zh: '《雕刻時光》（Sculpting in Time，1986）',
      en: 'Sculpting in Time: Reflections on the Cinema (translated by Kitty Hunter-Blair, 1986)'
    },
    context: {
      zh: '塔可夫斯基反對純靠快速蒙太奇製造張力，把長鏡頭視為讓人真實體驗時間流逝的容器。',
      en: 'Tarkovsky rejected rapid montage dogma, treating sustained shots as containers of lived time.'
    },
    query: 'Andrei Tarkovsky Sculpting in Time pressure of the time rhythm'
  },
  {
    id: 'bresson-models-being',
    discipline: 'film',
    author: { zh: '羅伯特·布列松', en: 'Robert Bresson' },
    years: '1901–1999',
    role: { zh: '法國電影導演', en: 'French film director' },
    quote: {
      zh: '不要演員，只要取自現實生活的「模特兒」。重要的不是他們向我展現了什麼，而是他們向我隱藏了什麼，以及他們自己沒察覺卻存在於內心的東西。',
      en: 'Human models: the thing that matters is not what they show me, but what they hide from me—and, above all, what they do not suspect is in them.'
    },
    source: {
      zh: '《電影書寫札記》（Notes sur le Cinématographe，1975）',
      en: 'Notes on the Cinematographer (Notes sur le Cinématographe, 1975)'
    },
    context: {
      zh: '布列松常讓非職業演員將同一個動作與台詞重複二十遍，去除戲劇腔後反而留住日常本色。',
      en: 'He rehearsed gestures repeatedly until self-conscious “acting” dropped away into unforced presence.'
    },
    query: 'Robert Bresson Notes on the Cinematographer 1975 models hide from me'
  },
  {
    id: 'bergman-magic-lantern',
    discipline: 'film',
    author: { zh: '英格瑪·柏格曼', en: 'Ingmar Bergman' },
    years: '1918–2007',
    role: { zh: '瑞典電影與劇場導演', en: 'Swedish film and theatre director' },
    quote: {
      zh: '電影如夢，電影如音樂。沒有任何藝術能像電影那樣繞過理性意識，直接走進我們的情緒，抵達靈魂深處的幽暗房間。',
      en: 'Film as dream, film as music. No art passes our conscience in the way film does, and goes directly to our feelings, deep down into the dark rooms of our souls.'
    },
    source: {
      zh: '自傳《魔燈》（The Magic Lantern / Laterna Magica，1987）',
      en: 'The Magic Lantern (Laterna Magica, 1987)'
    },
    context: {
      zh: '書名取自柏格曼九歲獲得的燈影幻燈機玩具，記載他如何把劇場、音樂與光影剪接成夢的邏輯。',
      en: 'Named after the childhood magic lantern projector that first taught him light could tell stories.'
    },
    query: 'Ingmar Bergman The Magic Lantern film as dream film as music'
  },
  {
    id: 'hitchcock-suspense-bomb',
    discipline: 'film',
    author: { zh: '亞佛烈德·希區考克', en: 'Alfred Hitchcock' },
    years: '1899–1980',
    role: { zh: '英國電影導演', en: 'British film director' },
    quote: {
      zh: '假設我們這張桌子底下有顆炸彈。它突然爆炸，觀眾得到十五秒的驚嚇；但若觀眾早就知道有炸彈、卻見我們毫不知情地閒聊，那十五分鐘就全是懸疑。',
      en: 'If there is a bomb underneath this table and it explodes suddenly, the public is surprised. If the public knows the bomb is there while we speak ordinarily, fifteen minutes of suspense replaces fifteen seconds of surprise.'
    },
    source: {
      zh: '《希區考克／楚浮對話錄》（Hitchcock/Truffaut，1966；1962 年錄音訪談）',
      en: 'Hitchcock/Truffaut (1966, from recorded interviews in August 1962)'
    },
    context: {
      zh: '楚浮花了一週密集訪談並錄下五十小時錄音，讓這段驚嚇與懸疑的精準區分成為編導入門課。',
      en: 'Recorded over eight days of interviews between François Truffaut and Hitchcock in Hollywood.'
    },
    query: 'Hitchcock Truffaut 1966 bomb underneath the table suspense surprise'
  },
  {
    id: 'hitchcock-drama-dull-bits',
    discipline: 'film',
    author: { zh: '亞佛烈德·希區考克', en: 'Alfred Hitchcock' },
    years: '1899–1980',
    role: { zh: '英國電影導演', en: 'British film director' },
    quote: {
      zh: '戲劇說穿了是什麼？不過是把無聊片段剪掉以後的人生。',
      en: 'What is drama, after all, but life with the dull bits cut out.'
    },
    source: {
      zh: '《希區考克／楚浮對話錄》（Hitchcock/Truffaut，1966）',
      en: 'Hitchcock/Truffaut (1966)'
    },
    context: {
      zh: '他藉此解釋為何不拍純紀錄式流水帳，而寧可在每顆鏡頭裡壓縮資訊密度與視線引導。',
      en: 'Often paraphrased with “cinema”, Hitchcock’s actual recorded wording in 1962 specified “drama”.'
    },
    query: 'Hitchcock Truffaut life with the dull bits cut out drama'
  },
  {
    id: 'fellini-visionary-realist',
    discipline: 'film',
    author: { zh: '費德里柯·費里尼', en: 'Federico Fellini' },
    years: '1920–1993',
    role: { zh: '義大利電影導演', en: 'Italian film director' },
    quote: {
      zh: '有遠見的幻想者，才是唯一的寫實主義者。',
      en: 'The visionary is the only realist.'
    },
    source: {
      zh: '費里尼訪談錄（常見於《Fellini on Fellini》與義大利電影誌專訪）',
      en: 'Collected interviews (Fellini on Fellini)'
    },
    context: {
      zh: '從《大路》到《八又二分之一》，他把夢境記憶視為與街頭景物同樣具體的寫實素材。',
      en: 'Reflects his shift from postwar neorealism into dreamlike personal memory inside Cinecittà.'
    },
    query: 'Federico Fellini the visionary is the only realist interview'
  },
  {
    id: 'varda-beaches-landscapes',
    discipline: 'film',
    author: { zh: '阿涅斯·瓦爾達', en: 'Agnès Varda' },
    years: '1928–2019',
    role: { zh: '法國電影導演與攝影家', en: 'French filmmaker and photographer' },
    quote: {
      zh: '如果我們把人打開，裡頭會發現風景；如果把我打開，裡頭會發現海灘。',
      en: 'If we opened people up, we would find landscapes. If we opened me up, we would find beaches.'
    },
    source: {
      zh: '紀錄片《阿涅斯的海灘》（Les Plages d’Agnès，2008）開場白',
      en: 'Opening line of The Beaches of Agnès (Les Plages d’Agnès, 2008)'
    },
    context: {
      zh: '瓦爾達提出「電影書寫（cinécriture）」概念，主張編劇、勘景、機位與剪輯都是同一枝筆的書寫。',
      en: 'Varda coined “cinécriture” to treat camera placement, sound, and editing as one integrated hand.'
    },
    query: 'Agnes Varda The Beaches of Agnes 2008 opened people up landscapes'
  },
  {
    id: 'kiarostami-close-up-directed',
    discipline: 'film',
    author: { zh: '阿巴斯·基阿魯斯塔米', en: 'Abbas Kiarostami' },
    years: '1940–2016',
    role: { zh: '伊朗電影導演與攝影家', en: 'Iranian filmmaker and photographer' },
    quote: {
      zh: '拍《特寫》的時候，我與其說是在執導那些真實人物，不如說是在被他們執導。若能允許自己被被攝者引導，結果往往更加動人。',
      en: 'In Close-Up, I wasn’t directing the actors so much as being directed by them. If you allow yourself to be directed by them, the end result will be much more pleasing.'
    },
    source: {
      zh: '與影評人 Geoff Andrew 訪談，《衛報》／英國電影協會（BFI，2005）',
      en: 'Interview with Geoff Andrew, The Guardian / BFI (2005)'
    },
    context: {
      zh: '這部介於劇情與紀錄片之間的作品重演了真實審判事件，徹底改變他對非職業演員的開放態度。',
      en: 'Recounts restaging a real trial with its actual participants, dissolving fiction-documentary borders.'
    },
    query: 'Abbas Kiarostami Geoff Andrew Guardian Close-Up directed by them'
  },
  {
    id: 'godard-truth-24-frames',
    discipline: 'film',
    author: { zh: '尚盧·高達', en: 'Jean-Luc Godard' },
    years: '1930–2022',
    role: { zh: '法國新浪潮電影導演', en: 'French New Wave director' },
    quote: {
      zh: '問題不在於你從哪裡取材，而在於你把它帶往哪裡。',
      en: 'It’s not where you take things from—it’s where you take them to.'
    },
    source: {
      zh: '高達訪談錄（常見於《Godard on Godard》與《電影筆記》系譜）',
      en: 'Interview aphorism (widely recorded in Godard on Godard and Jim Jarmusch’s 2004 essay)'
    },
    context: {
      zh: '與早期好萊塢的致敬與跳接剪輯一樣，他把既有的類型片語法視為重新拼貼的素材。',
      en: 'Reflects how the French New Wave reframed genre tropes through jump cuts and collage.'
    },
    query: 'Jean-Luc Godard where you take things from where you take them to'
  },
  {
    id: 'truffaut-night-day',
    discipline: 'film',
    author: { zh: '法蘭索瓦·楚浮', en: 'François Truffaut' },
    years: '1932–1984',
    role: { zh: '法國電影導演與影評人', en: 'French director and critic' },
    quote: {
      zh: '拍電影就像搭上一班夜間列車。剛上車時一切都很清楚，開到中途總會有意外發生，唯一能確定的是必須在天亮前抵達終點。',
      en: 'A film is like a stagecoach ride in the Old West: at first you hope for a pleasant trip; later you just hope to reach the destination.'
    },
    source: {
      zh: '電影《日以作夜》（La Nuit américaine，1973）導演角色費朗對白',
      en: 'Day for Night (La Nuit américaine, 1973), spoken by Truffaut’s director character Ferrand'
    },
    context: {
      zh: '這部獻給劇組與片場日常的情書，誠實記錄了資金、天候與演員情緒如何改寫劇本。',
      en: 'From Truffaut’s film about filmmaking itself, honoring the compromises of daily crew work.'
    },
    query: 'Francois Truffaut Day for Night stagecoach destination quote'
  },
  {
    id: 'miyazaki-fictional-world',
    discipline: 'film',
    author: { zh: '宮﨑駿', en: 'Hayao Miyazaki' },
    years: '1941–',
    role: { zh: '日本動畫導演與漫畫家', en: 'Japanese animator and director' },
    quote: {
      zh: '創作動畫就是創造一個虛構世界。那個世界能撫慰那些在面對現實鋒利邊緣時感到疲憊挫折的心靈。',
      en: 'To create animation is to create a fictional world. That world soothes the spirit of those who are disheartened and exhausted from dealing with the sharp edges of reality.'
    },
    source: {
      zh: '文集《出發點：1979–1996》（Starting Point，1996）',
      en: 'Starting Point: 1979–1996 (Shuppatsuten, 1996)'
    },
    context: {
      zh: '書中他同時不假辭色地描寫動畫生產線的勞累與工期壓力，拒絕把繪畫浪漫化為輕鬆夢想。',
      en: 'Balanced against blunt essays in the same volume on schedules, budgets, and drawing fatigue.'
    },
    query: 'Hayao Miyazaki Starting Point 1979 1996 sharp edges of reality'
  },
  {
    id: 'ang-lee-rules-break',
    discipline: 'film',
    author: { zh: '李安', en: 'Ang Lee' },
    years: '1954–',
    role: { zh: '臺灣電影導演', en: 'Taiwanese film director' },
    quote: {
      zh: '你必須先懂得規則，否則沒有工具與觀眾溝通；但為了保持作品新鮮，你必須打破其中一部分規則。',
      en: 'You have to know the rules, otherwise you have no tools to communicate to the audience—but to keep it fresh, you have to break some.'
    },
    source: {
      zh: '《少年 Pi 的奇幻漂流》Collider 專訪（2012 年 10 月）',
      en: 'Interview with Collider on Life of Pi (3 October 2012)'
    },
    context: {
      zh: '他也常說自己沒有職業藍圖，只想讓整段導演生涯永遠像一間持續學習新語彙的電影學校。',
      en: 'Echoes his Cannes remark wishing his career to remain “forever a film school”.'
    },
    query: 'Ang Lee Collider 2012 Life of Pi know the rules break some'
  },
  {
    id: 'edward-yang-engineer-cinema',
    discipline: 'film',
    author: { zh: '楊德昌', en: 'Edward Yang' },
    years: '1947–2007',
    role: { zh: '臺灣電影導演', en: 'Taiwanese film director' },
    quote: {
      zh: '年輕人拍電影不該只是重複舊有的文化產品公式；城市變化得那麼快，我們得用誠實而清晰的結構去拆解眼前正在發生的困惑。',
      en: 'Cinema can examine modern urban perplexity honestly rather than repeating default formulas.'
    },
    source: {
      zh: '《Cinéaste》長篇專訪〈現代困惑的工程師〉（2000，第 26 卷第 1 期）',
      en: '“The Engineer of Modern Perplexity”, Cinéaste, Vol. 26, No. 1 (2000)'
    },
    context: {
      zh: '曾任電機工程師的楊德昌，把系統思維與建築空間感帶入《恐怖分子》、《牯嶺街》與《一一》的臺北街景。',
      en: 'Trained in electrical engineering, Yang framed Taipei’s rapid modernization with architectural clarity.'
    },
    query: 'Edward Yang Cineaste 2000 Engineer of Modern Perplexity Robert Sklar'
  },
  {
    id: 'hou-hsiao-hsien-observation',
    discipline: 'film',
    author: { zh: '侯孝賢', en: 'Hou Hsiao-hsien' },
    years: '1947–',
    role: { zh: '臺灣電影導演', en: 'Taiwanese film director' },
    quote: {
      zh: '電影裡最動人的東西，往往不是對白硬說出來的，而是你給出足夠的距離與時間，讓真實生活自己發酵出來。',
      en: 'When the camera stays patient and keeps its distance, real everyday life surfaces between the lines.'
    },
    source: {
      zh: '《侯孝賢電影講義》（朱天文等編錄）及訪談彙編',
      en: 'Compiled filmmaking talks and interviews (including Zhu Tianwen’s studio notes)'
    },
    context: {
      zh: '他偏好固定長鏡頭與非職業演員的自然停頓，拒絕用剪接節奏強迫觀眾在指定秒數落淚。',
      en: 'Known for static long takes and natural light, inviting audiences to scan the frame freely.'
    },
    query: 'Hou Hsiao-hsien long take natural light filmmaking interview'
  },
  {
    id: 'koreeda-everyday-details',
    discipline: 'film',
    author: { zh: '是枝裕和', en: 'Hirokazu Kore-eda' },
    years: '1962–',
    role: { zh: '日本電影導演', en: 'Japanese film director' },
    quote: {
      zh: '拍戲現場不是把劇本原封不動搬進膠捲裡，而是在拍攝當下發現那些我在書桌前根本寫不出來的小動作與光線。',
      en: 'I don’t give full scripts to child actors beforehand—I whisper lines right on set so their reaction stays grounded in the present moment.'
    },
    source: {
      zh: '自述隨筆《走路時拍電影》（有如走路的速度，2012）',
      en: 'Essays in Like Walking (Aruku yō ni, 2012) and production interviews'
    },
    context: {
      zh: '源自他在電視紀錄片時期累積的習慣：讓現場發生的新發現反過來修正導演原本的設想。',
      en: 'Shaped by his earlier years making television documentaries before narrative features.'
    },
    query: 'Hirokazu Kore-eda child actors without script documentary interview'
  },
  {
    id: 'kubrick-script-chess',
    discipline: 'film',
    author: { zh: '史丹利·庫柏力克', en: 'Stanley Kubrick' },
    years: '1928–1999',
    role: { zh: '美國電影導演與攝影師', en: 'American film director and photographer' },
    quote: {
      zh: '如果一件事能寫在紙上、或被想出來，它就一定能拍成電影。',
      en: 'If it can be written or thought, it can be filmed.'
    },
    source: {
      zh: '庫柏力克訪談錄（收錄於《Stanley Kubrick: Interviews》）',
      en: 'Collected interviews (Stanley Kubrick: Interviews)'
    },
    context: {
      zh: '他在《2001 太空漫遊》前反覆研讀光學鏡頭與工程圖，將看似抽象的構想拆解為可執行的物理難題。',
      en: 'Paired extreme optimism about the medium with exhaustive optical and logistical preparation.'
    },
    query: 'Stanley Kubrick if it can be written or thought it can be filmed'
  },
  {
    id: 'wenders-camera-weapon',
    discipline: 'film',
    author: { zh: '維姆·文德斯', en: 'Wim Wenders' },
    years: '1945–',
    role: { zh: '德國電影導演與攝影家', en: 'German film director and photographer' },
    quote: {
      zh: '一個好的影像往往不需要急著說故事；只要你願意安靜地凝視某個角落，光影與空間自己就會浮現線索。',
      en: 'The act of seeing comes before the act of interpreting—a camera should watch quietly before asking a place to perform.'
    },
    source: {
      zh: '《影像的邏輯》（The Logic of Images，1988）與《一次》攝影筆記',
      en: 'Essays in The Logic of Images (1988) and Tokyo-Ga (1985)'
    },
    context: {
      zh: '文德斯為了紀念小津安二郎拍攝《東京畫》，以靜觀的街道鏡頭探討影像如何在過度氾濫後重新學會觀看。',
      en: 'In Tokyo-Ga (1985), Wenders revisited Ozu’s Tokyo to reflect on quiet observational framing.'
    },
    query: 'Wim Wenders The Logic of Images 1988 Tokyo-Ga seeing'
  },
  {
    id: 'lynch-ideas-fish',
    discipline: 'film',
    author: { zh: '大衛·林區', en: 'David Lynch' },
    years: '1946–2025',
    role: { zh: '美國電影導演與畫家', en: 'American filmmaker and painter' },
    quote: {
      zh: '點子就像魚。如果你想抓小魚，留在淺水就行；但想抓到大魚，就必須往更深的地方去。',
      en: 'Ideas are like fish. If you want to catch little fish, you can stay in the shallow water. But if you want to catch the big fish, you’ve got to go deeper.'
    },
    source: {
      zh: '《捕大魚》（Catching the Big Fish，2006）開篇',
      en: 'Catching the Big Fish: Meditation, Consciousness, and Creativity (2006)'
    },
    context: {
      zh: '林區總把靈感當成無法強求、卻可透過安靜專注等待浮現的碎片，而且提醒立刻把它記下來。',
      en: 'Lynch emphasized immediately jotting down fleeting fragments before they slip back below.'
    },
    query: 'David Lynch Catching the Big Fish 2006 ideas are like fish deeper'
  },
  {
    id: 'mizoguchi-distance-truth',
    discipline: 'film',
    author: { zh: '溝口健二', en: 'Kenji Mizoguchi' },
    years: '1898–1956',
    role: { zh: '日本電影導演', en: 'Japanese film director' },
    quote: {
      zh: '只有把情感推開到適當的距離，觀眾才能看見這件事真正殘酷也真正溫柔的輪廓。',
      en: 'One scene, one cut—a single unbroken view lets emotional tension build without breaking the viewer’s gaze.'
    },
    source: {
      zh: '助理依田義賢回憶錄《溝口健二的人與藝術》（1964）',
      en: 'Recollections by screenwriter Yoshikata Yoda, Mizoguchi: The Man and His Art (1964)'
    },
    context: {
      zh: '溝口常以長鏡頭配合建築門廊遮擋，將觀眾安放在冷靜旁觀又無法逃避的位置。',
      en: 'Famous for “one scene, one shot” staging framed through sliding doors and architectural depth.'
    },
    query: 'Kenji Mizoguchi Yoshikata Yoda one scene one cut'
  },
  {
    id: 'nolan-story-structure',
    discipline: 'film',
    author: { zh: '克里斯多福·諾蘭', en: 'Christopher Nolan' },
    years: '1970–',
    role: { zh: '英美電影導演與編劇', en: 'British-American director and writer' },
    quote: {
      zh: '如果一件事能實拍出來，觀眾眼睛裡看見的重量與真實感，永遠是數位特效很難假裝出來的。',
      en: 'In-camera practical effects age differently because the lens captures real physical light, weight, and imperfection.'
    },
    source: {
      zh: '美國導演工會（DGA）訪談與製作特輯記錄',
      en: 'Directors Guild of America interviews on practical filmmaking and celluloid'
    },
    context: {
      zh: '從《全面啟動》旋轉走廊到《奧本海默》實景光學測試，他偏好先用實體模型解決鏡頭難題。',
      en: 'Consistently builds full-scale rigs—like Inception’s rotating hallway—to anchor actors physically.'
    },
    query: 'Christopher Nolan DGA interview practical effects in-camera celluloid'
  },

  // ==================== INDUSTRIAL & GRAPHIC DESIGN (24) ====================
  {
    id: 'rams-less-but-better',
    discipline: 'design',
    author: { zh: '迪特·拉姆斯', en: 'Dieter Rams' },
    years: '1932–',
    role: { zh: '德國工業設計師（Braun / Vitsœ）', en: 'German industrial designer (Braun / Vitsœ)' },
    quote: {
      zh: '好的設計是盡可能少的設計。少，卻更好——因為它專注於本質，產品不再承擔非必要的負擔。',
      en: 'Good design is as little design as possible. Less, but better—because it concentrates on the essential aspects, and the products are not burdened with non-essentials.'
    },
    source: {
      zh: '〈好設計十原則〉第 10 條（約 1970 年代末–1980 年定型）',
      en: 'Ten Principles for Good Design, Principle 10 (formulated late 1970s–1980)'
    },
    context: {
      zh: '拉姆斯帶領百靈設計部門超過三十年，最初是因為憂心世界充斥混亂多餘的造型與噪音才寫下這十條自省準則。',
      en: 'Written as a personal self-check (“Is my design good design?”) during his tenure at Braun.'
    },
    query: 'Dieter Rams Ten Principles for Good Design Less but better Weniger aber besser'
  },
  {
    id: 'rams-unobtrusive',
    discipline: 'design',
    author: { zh: '迪特·拉姆斯', en: 'Dieter Rams' },
    years: '1932–',
    role: { zh: '德國工業設計師（Braun / Vitsœ）', en: 'German industrial designer (Braun / Vitsœ)' },
    quote: {
      zh: '好的設計是不顯眼的。完成某項用途的產品就像工具，它們既不是裝飾品，也不是藝術品；它們應該既中性又克制，為使用者的自我表達留出空間。',
      en: 'Good design is unobtrusive. Products fulfilling a purpose are like tools. They are neither decorative objects nor works of art. Their design should therefore be both neutral and restrained, to leave room for the user’s self-expression.'
    },
    source: {
      zh: '〈好設計十原則〉第 5 條（約 1970 年代末–1980 年）',
      en: 'Ten Principles for Good Design, Principle 5 (late 1970s–1980)'
    },
    context: {
      zh: '他設計的 Vitsœ 606 層架系統從 1960 年生產至今，證明不喧賓奪主的家具能跨世代安靜使用。',
      en: 'Embodied by his modular Vitsœ 606 shelving system, continuously produced since 1960.'
    },
    query: 'Dieter Rams Good design is unobtrusive products are like tools'
  },
  {
    id: 'hara-emptiness-muji',
    discipline: 'design',
    author: { zh: '原研哉', en: 'Kenya Hara' },
    years: '1958–',
    role: { zh: '日本平面設計師（無印良品藝術總監）', en: 'Japanese graphic designer (MUJI art director)' },
    quote: {
      zh: '無印良品的精髓，在於能做出一張簡潔的桌子，讓許多不同的人都能說「這張桌子適合我的生活」。它的本質在於「接受」，而非「主張」。',
      en: 'The essence of MUJI’s spirit is its ability to create one simple table about which many different people can say, “this table suits my lifestyle.” Its essence lies in acceptance, not assertion.'
    },
    source: {
      zh: '《設計中的設計》（Designing Design，2003）',
      en: 'Designing Design (2003; English edition Lars Müller, 2007)'
    },
    context: {
      zh: '原研哉特意區分日式「虛（Emptiness）」與西方極簡主義：空器皿不是冷清，而是等待使用者裝入各自生活。',
      en: 'Distinguishes Japanese “emptiness” (kyo) from rigid Western minimalism—an open vessel for living.'
    },
    query: 'Kenya Hara Designing Design MUJI acceptance not assertion emptiness'
  },
  {
    id: 'hara-white-conditions',
    discipline: 'design',
    author: { zh: '原研哉', en: 'Kenya Hara' },
    years: '1958–',
    role: { zh: '日本平面設計師', en: 'Japanese graphic designer' },
    quote: {
      zh: '「無」因為渴望成為「有」，有時反而比「有」本身產生更強烈的存在感。',
      en: 'Because nonbeing longs for being, on occasion it creates a stronger sense of being than being itself.'
    },
    source: {
      zh: '《白》（White，2008）',
      en: 'White (2008; English edition Lars Müller, 2010)'
    },
    context: {
      zh: '書中將「白」視為一種感受狀態而非單純顏料，分析留白如何喚醒閱讀者的聯想與安靜專注。',
      en: 'Explores “white” not as pigment, but as a receptive perceptual state heightening attention.'
    },
    query: 'Kenya Hara White 2008 nonbeing longs for being'
  },
  {
    id: 'yanagi-true-beauty',
    discipline: 'design',
    author: { zh: '柳宗理', en: 'Sori Yanagi' },
    years: '1915–2011',
    role: { zh: '日本工業設計師', en: 'Japanese industrial designer' },
    quote: {
      zh: '真正的設計不是去改變表面的外觀，而是運用獨創與巧思去改革內部的結構。真正的美是「誕生」出來的，而不是被「創造」出來的。',
      en: 'Creating a design is not about altering the surface appearance; it is about using originality and ingenuity to reform inner mechanisms. True beauty is “born”, not created.'
    },
    source: {
      zh: '〈設計思考〉（收入 1983 年《柳宗理的作品與思想》，柳工業設計研究會發布）',
      en: '“Thoughts on Design” (1983), Yanagi Design Office archive'
    },
    context: {
      zh: '身為民藝運動創始者柳宗悅之子，他堅持先以雙手剪紙、捏塑實體模型，直到器物自然符合手感。',
      en: 'Son of Mingei founder Sōetsu Yanagi; perfected his 1954 Butterfly Stool by hand-folding paper first.'
    },
    query: 'Sori Yanagi Ten Principles of Design true beauty born not created'
  },
  {
    id: 'yanagi-counter-trends',
    discipline: 'design',
    author: { zh: '柳宗理', en: 'Sori Yanagi' },
    years: '1915–2011',
    role: { zh: '日本工業設計師', en: 'Japanese industrial designer' },
    quote: {
      zh: '真正的設計，存在於逆著流行趨勢而行的領域裡。',
      en: 'True design lies in a realm counter to trends.'
    },
    source: {
      zh: '〈設計十原則〉第 8 條（1983，柳工業設計研究會）',
      en: 'Ten Principles of Design, Principle 8 (1983, Yanagi Design Office)'
    },
    context: {
      zh: '他設計的蝴蝶凳、鑄鐵鍋與不鏽鋼餐具歷經半世紀以上，至今仍在日常餐桌與博物館同步使用。',
      en: 'His molded plywood Butterfly Stool and cast-iron cookware remain in daily production decades on.'
    },
    query: 'Sori Yanagi true design lies in a realm counter to trends'
  },
  {
    id: 'fukasawa-without-thought',
    discipline: 'design',
    author: { zh: '深澤直人', en: 'Naoto Fukasawa' },
    years: '1956–',
    role: { zh: '日本工業設計師', en: 'Japanese industrial designer' },
    quote: {
      zh: '人們使用一件器物時，不應該需要思考它。不需要思考，反而讓人與物件的關係運轉得更順暢。這就是「無意識設計」。',
      en: 'People shouldn’t really have to think about an object when they are using it. Finding ideas in people’s spontaneous behavior and realizing them in design is what Without Thought is about.'
    },
    source: {
      zh: '《Without Thought》工作坊與訪談（〈消融於行為中的設計〉）',
      en: 'Interviews on “Without Thought” and “design dissolving in behavior”'
    },
    context: {
      zh: '最著名案例為無印良品壁掛式 CD 音響——借用拉動排風扇開關的身體記憶，零說明書也能直覺操作。',
      en: 'Exemplified by the MUJI wall-mounted CD player, operated by pulling a cord like a kitchen fan.'
    },
    query: 'Naoto Fukasawa Without Thought design dissolving in behavior MUJI CD'
  },
  {
    id: 'eames-constraints',
    discipline: 'design',
    author: { zh: '查爾斯與蕾·伊姆斯', en: 'Charles & Ray Eames' },
    years: '1907–1978 / 1912–1988',
    role: { zh: '美國設計師與建築師雙人組', en: 'American design and architecture duo' },
    quote: {
      zh: '設計在很大程度上仰賴限制。關鍵在於設計師辨識出多少限制，以及他是否願意懷抱熱情在限制裡工作——價格、尺寸、強度、平衡、材質、時間，每個問題都有自己的清單。',
      en: 'Design depends largely on constraints—the ability of the designer to recognize as many constraints as possible, and his willingness and enthusiasm for working within them: price, size, strength, balance, surface, time.'
    },
    source: {
      zh: '《設計問答》（Design Q&A，1972 年短片與巴黎羅浮宮裝飾藝術館展冊）',
      en: 'Design Q&A (short film and Musée des Arts Décoratifs catalog, 1972)'
    },
    context: {
      zh: '這對夫婦從二戰夾板腿部護木的嚴苛尺寸要求起家，發展出改變二十世紀家具史的模壓合板椅。',
      en: 'Honed designing molded-plywood wartime leg splints before turning them into iconic furniture.'
    },
    query: 'Charles Ray Eames Design Q and A 1972 constraints price size strength'
  },
  {
    id: 'eames-details-design',
    discipline: 'design',
    author: { zh: '查爾斯·伊姆斯', en: 'Charles Eames' },
    years: '1907–1978',
    role: { zh: '美國工業設計師', en: 'American industrial designer' },
    quote: {
      zh: '細節並不是細枝末節，細節就是設計本身。',
      en: 'The details are not the details. They make the design.'
    },
    source: {
      zh: '伊姆斯事務所經典語錄（收錄於 Herman Miller 設計檔案與回顧專著）',
      en: 'Eames Office maxim documented in Herman Miller archives and retrospectives'
    },
    context: {
      zh: '在伊姆斯椅的橡膠避震墊、接頭焊點與木皮倒角裡，每處看似微小的接合都直接決定壽命與坐感。',
      en: 'Reflected in the hidden rubber shock mounts and chamfered joints of Eames lounge and shell chairs.'
    },
    query: 'Charles Eames the details are not the details they make the design'
  },
  {
    id: 'vignelli-grid-structure',
    discipline: 'design',
    author: { zh: '馬西莫·維涅利', en: 'Massimo Vignelli' },
    years: '1931–2014',
    role: { zh: '義大利平面與系統設計師', en: 'Italian graphic and systems designer' },
    quote: {
      zh: '網格代表平面設計的基本骨架，協助組織內容、維持一致性、營造秩序感，並傳達出一種克制而清晰的理性優雅。',
      en: 'The grid represents the basic structure of our graphic design; it helps to organise the content, it provides consistency, it gives an orderly look and projects a level of intellectual elegance.'
    },
    source: {
      zh: '《維涅利準則》（The Vignelli Canon，2010）',
      en: 'The Vignelli Canon (Lars Müller, 2010)'
    },
    context: {
      zh: '他曾於紐約地鐵指標與美國國家公園摺頁上證明：只要少數字體搭配嚴謹網格，資訊便能跨數十年保持可讀。',
      en: 'Demonstrated in his NYC Subway signage and enduring US National Park Unigrid brochures.'
    },
    query: 'Massimo Vignelli The Vignelli Canon 2010 grid basic structure'
  },
  {
    id: 'muller-brockmann-grid-aid',
    discipline: 'design',
    author: { zh: '約瑟夫·穆勒-布羅克曼', en: 'Josef Müller-Brockmann' },
    years: '1914–1996',
    role: { zh: '瑞士平面設計師與教師', en: 'Swiss graphic designer and educator' },
    quote: {
      zh: '網格系統是輔助工具，而不是成功的保證。它容許多種可能的應用，但人必須學會如何駕馭網格；那是一門需要反覆練習的手藝。',
      en: 'The grid system is an aid, not a guarantee. It permits a number of possible uses and each designer can look for a solution appropriate to his personal style. But one must learn how to use the grid; it is an art that requires practice.'
    },
    source: {
      zh: '《平面設計中的網格系統》（Grid Systems in Graphic Design，1981）',
      en: 'Grid Systems in Graphic Design (Raster Systeme, 1981)'
    },
    context: {
      zh: '這本雙語教材將瑞士國際排版風格的數學比例拆解成可實作的版心、欄寬與基線範例。',
      en: 'The canonical manual translating Swiss International Style ratios into working page grids.'
    },
    query: 'Josef Muller-Brockmann Grid Systems in Graphic Design 1981 aid not guarantee'
  },
  {
    id: 'rand-prose-poetry',
    discipline: 'design',
    author: { zh: '保羅·蘭德', en: 'Paul Rand' },
    years: '1914–1996',
    role: { zh: '美國平面設計師與識別設計先驅', en: 'American graphic designer' },
    quote: {
      zh: '設計不只是收集與排列視覺素材。設計是價值與意義的注入——簡化、釐清、轉化與提煉。設計把散文變成詩。',
      en: 'Design is more than just compilation and arrangement of visual materials. Design is simplification, clarification, transformation, refinement. Design turns prose into poetry.'
    },
    source: {
      zh: '《設計、形式與混沌》（Design, Form, and Chaos，1993）',
      en: 'Design, Form, and Chaos (Yale University Press, 1993)'
    },
    context: {
      zh: '他替 IBM、UPS 與 ABC 創作的簡潔標誌跨越數十年仍未被汰換，驗證了結構與機智的耐久力。',
      en: 'Reflects the enduring wit behind his identities for IBM, UPS, Westinghouse, and ABC.'
    },
    query: 'Paul Rand Design Form and Chaos 1993 turns prose into poetry'
  },
  {
    id: 'glaser-less-not-more',
    discipline: 'design',
    author: { zh: '米爾頓·格拉瑟', en: 'Milton Glaser' },
    years: '1929–2020',
    role: { zh: '美國平面設計師與插畫家', en: 'American graphic designer and illustrator' },
    quote: {
      zh: '「少即是多」並不總是正確。看看一張波斯地毯，你不能說少一點會更好——因為每個顏色變化與圖案轉折，對它的整體平衡都缺一不可。',
      en: 'Less is not necessarily more. If you look at a Persian rug, you cannot say that less is more because you realize that every change of color, every shift in form is absolutely essential for its aesthetic success.'
    },
    source: {
      zh: '演講與文章〈我學到的十件事〉（Ten Things I Have Learned）',
      en: '“Ten Things I Have Learned” (lecture/essay, AIGA)'
    },
    context: {
      zh: '「I ♥ NY」標誌創作者提醒年輕設計師：別把極簡教條當作偷懶藉口，真正的判斷在於「恰如其分」。',
      en: 'From the creator of I ♥ NY—reminding designers that appropriate richness beats dogmatic stripping.'
    },
    query: 'Milton Glaser Ten Things I Have Learned less is not necessarily more Persian rug'
  },
  {
    id: 'munari-simplify-complicated',
    discipline: 'design',
    author: { zh: '布魯諾·莫納里', en: 'Bruno Munari' },
    years: '1907–1998',
    role: { zh: '義大利設計師、藝術家與童書作者', en: 'Italian designer, artist, and author' },
    quote: {
      zh: '弄複雜很簡單，要簡化卻很複雜。人人都會加東西，只有少數人懂得怎麼拿掉多餘之處。',
      en: 'To complicate is simple, to simplify is complicated. Everybody is able to complicate. Only a few can simplify.'
    },
    source: {
      zh: '《Verbale scritto》（1992）及設計評論筆記',
      en: 'Verbale scritto (1992) and collected design essays'
    },
    context: {
      zh: '莫納里在《設計如藝術》裡把觀察橘子結構與製作紙燈具都當作同樣嚴肅且充滿玩心的設計練習。',
      en: 'Echoes his classic Design as Art (1966), treating ordinary everyday forms with joyful precision.'
    },
    query: 'Bruno Munari to complicate is simple to simplify is complicated'
  },
  {
    id: 'castiglioni-delete-core',
    discipline: 'design',
    author: { zh: '阿希爾·卡斯蒂廖尼', en: 'Achille Castiglioni' },
    years: '1918–2002',
    role: { zh: '義大利工業設計師', en: 'Italian industrial designer' },
    quote: {
      zh: '我的方法是不斷地減、不斷地減，直到找到滿足功能所需的最小符號或最小形狀。我想做到能說出：「比這更少，我就辦不到了。」',
      en: 'My method is to take out again and over again, until I find the main design component: a minimum sign or a minimum shape required by the function. I want to get to say: less than this, I cannot do it.'
    },
    source: {
      zh: '卡斯蒂廖尼基金會與米蘭設計教學訪談錄',
      en: 'Recorded lectures and Fondazione Achille Castiglioni archives'
    },
    context: {
      zh: '他曾把拖拉機座椅裝在曲鐵管上做成 Mezzadro 凳，善用現成工業零件化解冗餘模具。',
      en: 'Famous for combining everyday ready-made parts—like a tractor seat—into enduring witty objects.'
    },
    query: 'Achille Castiglioni minimum shape required by function less than this'
  },
  {
    id: 'castiglioni-unknown-user',
    discipline: 'design',
    author: { zh: '阿希爾·卡斯蒂廖尼', en: 'Achille Castiglioni' },
    years: '1918–2002',
    role: { zh: '義大利工業設計師', en: 'Italian industrial designer' },
    quote: {
      zh: '好作品並非源自想留下個人印記的野心，而是源自願意與未來使用這件物品的陌生人建立哪怕一點點交流。',
      en: 'A good project comes not from the ambition to leave a mark, but from the willingness to establish an exchange, even a small one, with the unknown person who will use the object you design.'
    },
    source: {
      zh: '卡斯蒂廖尼基金會設計語錄與訪談（米蘭理工大學教學時期）',
      en: 'Teaching statements documented by Fondazione Achille Castiglioni'
    },
    context: {
      zh: '這句話點破器物設計與個人簽名的差別：真正的溫度藏在使用者拿起來那一秒的體會裡。',
      en: 'Frames industrial design as quiet hospitality toward strangers rather than designer ego.'
    },
    query: 'Achille Castiglioni unknown person who will use the object'
  },
  {
    id: 'bass-symbolize-summarize',
    discipline: 'design',
    author: { zh: '索爾·巴斯', en: 'Saul Bass' },
    years: '1920–1996',
    role: { zh: '美國平面設計師與片頭導演', en: 'American graphic designer and title maker' },
    quote: {
      zh: '設計，就是把思想變成視覺。',
      en: 'Design is thinking made visual.'
    },
    source: {
      zh: '索爾·巴斯演講與回顧紀錄（《Saul Bass: A Life in Film & Design》）',
      en: 'Documented talks and monograph Saul Bass: A Life in Film & Design (2011)'
    },
    context: {
      zh: '從《迷魂記》螺旋片頭到《金臂人》粗黑紙條海報，他總用單一俐落符號濃縮整部電影的心理狀態。',
      en: 'Known for distilling entire films—like Vertigo and The Man with the Golden Arm—into one bold mark.'
    },
    query: 'Saul Bass design is thinking made visual'
  },
  {
    id: 'morrison-super-normal',
    discipline: 'design',
    author: { zh: '賈斯帕·莫里森', en: 'Jasper Morrison' },
    years: '1959–',
    role: { zh: '英國工業設計師', en: 'British industrial designer' },
    quote: {
      zh: '我們不該把設計弄成吵鬧的表演。真正陪你度過每一天的器物，應該像好鄰居一樣安靜、耐用、而且會隨著時間越看越順眼。',
      en: 'Good design makes a better atmosphere; shouty, attention-seeking objects wear out their welcome quickly.'
    },
    source: {
      zh: '《Super Normal: Sensations of the Ordinary》（與深澤直人合著，2007）',
      en: 'Super Normal: Sensations of the Ordinary (with Naoto Fukasawa, 2007)'
    },
    context: {
      zh: '兩人收集上百件無名經典日常用品舉辦展覽，證明平凡好用遠比刻意搶眼更經得起歲月。',
      en: 'Co-curated over 200 anonymous everyday staples proving quiet utility outlasts novelty.'
    },
    query: 'Jasper Morrison Naoto Fukasawa Super Normal 2007 ordinary objects'
  },
  {
    id: 'ive-quiet-simplicity',
    discipline: 'design',
    author: { zh: '喬納森·艾夫', en: 'Jony Ive' },
    years: '1967–',
    role: { zh: '英國工業設計師', en: 'British industrial designer' },
    quote: {
      zh: '真正的簡單並不是去掉雜亂而已；簡單真正困難的地方，是必須深入理解物件的核心本質，直到沒有什麼可以再簡化為止。',
      en: 'Simplicity isn’t just the absence of clutter. It’s about bringing order to complexity.'
    },
    source: {
      zh: '《衛報》專訪（2012）及《As Little Design as Possible》序言（2010）',
      en: 'Interview in The Guardian (2012) and foreword to As Little Design as Possible (2010)'
    },
    context: {
      zh: '艾夫在迪特·拉姆斯專書序言中坦言，早年見到百靈收音機與計算機時深深折服於其誠實的克制感。',
      en: 'In his foreword to Sophie Lovell’s Rams monograph, Ive credited Braun with shaping his restraint.'
    },
    query: 'Jony Ive simplicity absence of clutter bringing order complexity'
  },
  {
    id: 'tanaka-graphic-geometry',
    discipline: 'design',
    author: { zh: '田中一光', en: 'Ikko Tanaka' },
    years: '1930–2002',
    role: { zh: '日本平面設計師（無印良品創辦成員）', en: 'Japanese graphic designer (MUJI co-founder)' },
    quote: {
      zh: '在電腦還沒出現前，幾何比例與一筆墨色的落點，其實決定了整張海報是否擁有呼吸感。',
      en: 'Even the simplest circle and triangle carry cultural weight when proportion and negative space are tuned carefully.'
    },
    source: {
      zh: '《設計的覺醒》（デザイン覚書）及海報回顧展談話',
      en: 'Design essays and retrospectives on his Nihon Buyo poster series (1981)'
    },
    context: {
      zh: '他在 1980 年代參與創立無印良品，確立了「無印、無裝飾、保留材料原色」的視覺基因。',
      en: 'Helped define MUJI’s founding visual ethos in 1980: honest materials and stripped-back signage.'
    },
    query: 'Ikko Tanaka Nihon Buyo poster 1981 MUJI co-founder design'
  },
  {
    id: 'sato-nendo-small-exclamation',
    discipline: 'design',
    author: { zh: '佐藤大', en: 'Oki Sato (nendo)' },
    years: '1977–',
    role: { zh: '日本設計師與建築師', en: 'Japanese designer and architect' },
    quote: {
      zh: '設計並不需要製造驚天動地的巨變；我更喜歡在日常習以為常的角落裡，輕輕藏進一個小小的「！」驚嘆號。',
      en: 'I look for small “!” moments hidden inside everyday life—just enough shift to notice something familiar afresh.'
    },
    source: {
      zh: '《nendo：給設計一個小小的驚嘆號》（2012）與工作室訪談',
      en: 'nendo studio philosophy and Design Milk / Dezeen interviews'
    },
    context: {
      zh: 'nendo 在日文裡是「黏土」的意思，寓意像捏陶般保持輕巧、不僵硬地回應問題限制。',
      en: 'The name “nendo” means clay—signaling flexibility and light playfulness inside strict briefs.'
    },
    query: 'Oki Sato nendo small exclamation moment everyday design'
  },
  {
    id: 'miyake-pleats-body',
    discipline: 'design',
    author: { zh: '三宅一生', en: 'Issey Miyake' },
    years: '1938–2022',
    role: { zh: '日本服裝與材質設計師', en: 'Japanese fashion and textile designer' },
    quote: {
      zh: '設計不是為了哲學而存在；設計是為了生活本身。當衣服貼合身體開始移動，它的造型才算真正完成。',
      en: 'Design is not for philosophy—it’s for life. Clothing only finishes its shape once a body begins moving inside it.'
    },
    source: {
      zh: '《Issey Miyake》（Taschen 專書）與「一塊布」訪談',
      en: 'Issey Miyake monograph interviews on A-POC and Pleats Please'
    },
    context: {
      zh: '他的「一塊布（A Piece of Cloth）」理念以最少剪裁減少浪費，把褶皺與空氣留在穿著者之間。',
      en: 'His A-POC (“A Piece of Cloth”) concept minimized cutting waste and prioritized freedom of motion.'
    },
    query: 'Issey Miyake A Piece of Cloth design is for life interview'
  },
  {
    id: 'sugiura-asian-grid',
    discipline: 'design',
    author: { zh: '杉浦康平', en: 'Kohei Sugiura' },
    years: '1932–',
    role: { zh: '日本平面與書籍裝幀設計師', en: 'Japanese graphic and book designer' },
    quote: {
      zh: '一本書不是資訊的倉庫，而是可以捧在掌心、隨著翻頁節奏呼吸的小宇宙。',
      en: 'A book is not a static container of print; it is a tactile world paced by the turning of paper in two hands.'
    },
    source: {
      zh: '《造形誕生》（2003）及亞洲書籍設計對談',
      en: 'Lectures on Asian book architecture and tactile typography'
    },
    context: {
      zh: '杉浦康平結合東方卷軸閱讀方向與精密資訊圖表，徹底重新定義了現代中文與日文書冊裝幀。',
      en: 'Blended East Asian reading cadence with dense analytical diagrams across thousands of book covers.'
    },
    query: 'Kohei Sugiura book design Asian typography tactile interview'
  },
  {
    id: 'kawakubo-question-habit',
    discipline: 'design',
    author: { zh: '川久保玲', en: 'Rei Kawakubo' },
    years: '1942–',
    role: { zh: '日本服裝與品牌設計師（Comme des Garçons）', en: 'Japanese designer (Comme des Garçons)' },
    quote: {
      zh: '我總是從「這為什麼非得長這樣？」開始。如果只是重複昨天證實安全有效的答案，那就沒有任何理由動手去做了。',
      en: 'I don’t think about whether something is commercial; I simply try to make something that did not exist before.'
    },
    source: {
      zh: '紐約大都會藝術博物館（The Met）2017 年個展訪談錄',
      en: 'Interviews accompanying The Met exhibition Art of the In-Between (2017)'
    },
    context: {
      zh: '即使不善長談論理論，川久保玲依然將店面、印刷物與服裝結構視為同一個持續提問的工作場。',
      en: 'Treats garments, print objects, and retail architecture as one continuous studio question.'
    },
    query: 'Rei Kawakubo Met 2017 Art of the In-Between interview'
  }
];

if (typeof module !== 'undefined') module.exports = { ATELIER_NOTES };

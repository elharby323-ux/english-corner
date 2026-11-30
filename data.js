const DRIVE = id => `https://drive.google.com/file/d/${id}/view`;
const PREVIEW = id => `https://drive.google.com/file/d/${id}/preview`;
const AUDIO = id => `https://drive.google.com/uc?export=download&id=${id}`;
const THUMB = id => `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;
const FORM = s => `https://docs.google.com/forms/d/e/${s}/viewform`;

const COURSES = {
  "e81b7b48333ea0576aa2a0df898f43ad408dfa8fd7efe65b7221abd123447138": { id: "zero", name: "الإنجليزي من الصفر", sub: "English from Zero", lessons: true },
  "ede0555d58f37339ee5bdb8ef1345db37873febbc0e8523bfa3757ee047f27a0": { id: "step", name: "كورس STEP", sub: "STEP Course", lessons: false }
};

const QUIZZES = [
  { t: "كويز 1: Introduction", u: FORM("1FAIpQLSdzk8aCfbcXpJQoRUjCpSD71OSJaQgUspcFCguKROdeTf0Lfw") },
  { t: "كويز 2: Reading", u: FORM("1FAIpQLSe0UJde86dCQ_-sFoOf6NUrWwa4PKysEKw8MPtcKT7WIgMa5Q") },
  { t: "كويز 3: Verb to Be", u: FORM("1FAIpQLSdprvU9SmngLUApUYGF5F6EqRzGb0zPKwQ05Das9686kNCj3g") },
  { t: "كويز 4: Articles (A, An, The)", u: FORM("1FAIpQLSfUYy3EGFKcBTtlfAfLpPw7oMvnFjjceV42Wp09tFW0_vjyFw") },
  { t: "كويز 5: Letters & Spelling", u: FORM("1FAIpQLSeTLQtzFymOZq5ErFDpb-OB1WgKnTtyBuQC010QF8SHgy6mIw") },
  { t: "كويز 6: Start Your Language Journey", u: FORM("1FAIpQLSdCOwVsyx9VCGe51-JctiICJueySJHkmEdfDNxPLM5r3Xo3UQ") },
  { t: "كويز 7: Present Simple", u: FORM("1FAIpQLSff6kbB0csgcgt3vzQj3QZUIIEqYn-QA13JGS8uEngxIEfsHA") },
  { t: "كويز 8: Prepositions (in / on / at)", u: FORM("1FAIpQLSdAr7hs7abiNLbxpVvhH8BY-vJqIOwLBGoRa7p3lxhZxbMfdw") }
];

// hw: [prompt, [options], answerIndex]
const LESSONS = [
  { id: 1, t: "Introduction", ar: "مقدمة رحلتنا مع اللغة", audio: "1a5yeJ9jVK0VNm-MBJVeOHMygYWZTy4am", audios: [["", "aud1.mp3"]],
    videos: [["Introduction", "v1.mp4"]],
    pdf: "1uvOc8mPcWxyp1wxYq_6ucqyR3Yarz-66", quiz: [0, 5],
    hwTitle: "كلمات جسم الإنسان", hwNote: "اختار الكلمة الإنجليزية الصح. بعد كده اسمع الدرس تاني وكرر كل كلمة بصوت مسموع.",
    hw: [["يد", ["hand", "head", "hair"], 0], ["رأس", ["hand", "head", "heart"], 1], ["أنف", ["nose", "neck", "knee"], 0], ["قدم", ["face", "foot", "finger"], 1],
         ["عين", ["ear", "eye", "arm"], 1], ["أذن", ["leg", "eye", "ear"], 2], ["فم", ["mouse", "month", "mouth"], 2], ["ركبة", ["nose", "knee", "neck"], 1]] },
  { id: 2, t: "Reading", ar: "ليه القراءة؟ وإزاي نقرأ صح؟", audio: "18T6wr-Y87uBYtuBd9-6nfoR8_Hb6F7EL", audios: [["الجزء الأول", "aud2a.mp3"], ["الجزء الثاني", "aud2b.mp3"]],
    videos: [["Reading - Part 1", "v2a.mp4"], ["Reading - Part 2", "v2b.mp4"]],
    pdf: "1aLRcCG7tLBtlzrIfsBZNTqPdR8SzHpuC", quiz: [1, 4],
    hwTitle: "الحروف المركبة", hwNote: "اختار الحروف المركبة اللي تكمل الكلمة. اقرأ كل كلمة بصوت مسموع بعد ما تحلها.",
    hw: [["___op  (shop)", ["sh", "ch", "th"], 0], ["___air  (chair)", ["ch", "ph", "ng"], 0], ["___ree  (three)", ["th", "sh", "ck"], 0], ["___one  (phone)", ["ng", "ph", "ch"], 1],
         ["du___  (duck)", ["ck", "sh", "th"], 0], ["si___  (sing)", ["ch", "ng", "ph"], 1], ["We are ___inking. (نفكر)", ["th", "s", "sh"], 0], ["We are ___inking. (نغرق)", ["th", "s", "ch"], 1]] },
  { id: 3, t: "Verb to Be", ar: "am / is / are", audio: "1qaBD3fAESBy051CKuTWJNUTSEYx-GUlY", audios: [["الجزء الأول", "aud3a.mp3"], ["الجزء الثاني", "aud3b.mp3"]],
    videos: [["Verb to Be - Part 1", "v3a.mp4"], ["Verb to Be - Part 2", "v3b.mp4"]],
    pdf: "168qy5sOQxnzyP2KzYWRkFfZXkEWuG_l6", quiz: [2],
    hwTitle: "am / is / are", hwNote: "اختار am أو is أو are.",
    hw: [["I ___ a teacher.", ["am", "is", "are"], 0], ["She ___ happy.", ["am", "is", "are"], 1], ["They ___ students.", ["am", "is", "are"], 2], ["We ___ in Cairo.", ["am", "is", "are"], 2],
         ["He ___ my brother.", ["am", "is", "are"], 1], ["It ___ a book.", ["am", "is", "are"], 1], ["You ___ late.", ["am", "is", "are"], 2], ["The books ___ on the table.", ["am", "is", "are"], 2]] },
  { id: 4, t: "Articles (A, An, The)", ar: "a / an / the", audio: "1pNn6wjS2vrhXSG6i0ASh-fYWsfpfH8YO", audios: [["الجزء الأول", "aud4a.mp3"], ["الجزء الثاني", "aud4b.mp3"]],
    videos: [], pdf: "1FtQoCeTvMFWQAclc5TSlkiMoi8DMQlz2", quiz: [3],
    hwTitle: "a / an / the", hwNote: "افتكر: القاعدة بالصوت مش بالحرف (an hour / a university).",
    hw: [["___ apple", ["a", "an", "the"], 1], ["___ book", ["a", "an", "the"], 0], ["___ hour", ["a", "an", "the"], 1], ["___ university", ["a", "an", "the"], 0],
         ["He is ___ honest man.", ["a", "an", "the"], 1], ["I saw a movie. ___ movie was great.", ["A", "An", "The"], 2], ["___ sun is hot.", ["A", "An", "The"], 2], ["She is ___ engineer.", ["a", "an", "the"], 1]] },
  { id: 5, t: "Present Simple", ar: "المضارع البسيط", audio: "1EsdN9ar9pYm2w-UzFN1gFYxTRCd7lqoW", audios: [["الجزء الأول", "aud5a.mp3"], ["الجزء الثاني", "aud5b.mp3"]],
    videos: [], pdf: "19H7b8HnV6pCuGA-isqc9_rlU25tShB07", quiz: [6],
    hwTitle: "Present Simple", hwNote: "اختار الإجابة الصح.",
    hw: [["She ___ to school every day.", ["go", "goes", "going"], 1], ["They ___ football on Fridays.", ["plays", "play", "playing"], 1], ["He ___ not like tea.", ["do", "does", "is"], 1], ["___ you work here?", ["Do", "Does", "Are"], 0],
         ["My father ___ TV in the evening.", ["watch", "watches", "watchs"], 1], ["Does she ___ English?", ["speak", "speaks", "speaking"], 0], ["The sun ___ in the east.", ["rise", "rises", "rising"], 1], ["I ___ coffee every morning.", ["drinks", "drink", "drinking"], 1]] },
  { id: 6, t: "Prepositions (in / on / at)", ar: "حروف الجر", audio: null,
    videos: [], pdf: "1bupYp1NRv_6q1UvNMvTMy4qlEsMPcYA5", quiz: [7],
    hwTitle: "in / on / at", hwNote: "اختار حرف الجر الصح.",
    hw: [["I wake up ___ 7 o'clock.", ["in", "on", "at"], 2], ["My birthday is ___ July.", ["in", "on", "at"], 0], ["See you ___ Monday.", ["in", "on", "at"], 1], ["He lives ___ Cairo.", ["in", "on", "at"], 0],
         ["The book is ___ the table.", ["in", "on", "at"], 1], ["She is ___ home.", ["in", "on", "at"], 2], ["We study ___ the morning.", ["in", "on", "at"], 0], ["She was born ___ 1998.", ["in", "on", "at"], 0]] }
];

const ARTICLES = [
  { date: "نوفمبر 2026", t: "ازاي أبدأ رحلتي في تعلم اللغة؟", n: "المقال الثاني", imgs: ["a1.jpg", "a2.jpg", "a3.jpg"], text: "المقال الثاني\nازاي أبدأ رحلتي في تعلم اللغة؟\nنوفمبر 2026\nكلنا لما بنيجي نتعلم حاجة جديدة بنبقا محتارين نبدأ منين؟\nفبنكون محتاجين طرف الخيط بس، طيب إيه طرف الخيط لأي لغة؟\n\n\nالحقيقة ان اللغة لها أكتر من طرف لازم أمسكهم مع بعض، خلينا نتخيلها بإن عندك جنينه صغيرة ورا البيت وبتزرع فيها أنواع بتحبها من الشجر، كل شجرة من دول محتاجة رعاية زي اللغة بالظبط.\nالعقل هو التربة اللي بنزرع فيها\nقواعد اللغة شجرة\nقاموس اللغة شجرة\nالقراءة شجرة\nالإستماع شجرة\nوالتحدث شجرة\nكل شجرة مختلفة عن التانية، فأحيانًا بدي اهتمام لواحدة عن التانية على حسب الظروف وعلى حسب احتياجها.\n\n\nلو جينا نجسد الخمس مهارات دول في شكل هرمي بناءًا على الدرجة المطلوبة من الإهتمام فدي حركة كويسة وصحيحة لكن لازم أعرف اني هغير الترتيب من وقت للتاني.\nيعني مثلا في بداية تعلمي هحتاج أهتم \n🔹 أولًا بالجرامر والكلمات\nلان الكلمات هى باب الدخول لأي لغة بنتعلمها لكن ملهاش لزمة لو مقدرتش اكون جملة مفيدة بيها.\n🔹ثانيًا القراءة\nأنا ممكن اتعلم الكلمات شفهيًا وسماعيًا، لكن لازم أعرف أقرأ لإن أصحاب أي لغة بيصفوا الإنسان الغير قادر على القراءة والكتابة بالجهل، ودي حقيقة ازاي هكمل عملية التعلم بتاعتي بدون القراءة؟\n🔹ثالثًا الكتابة\nالكتابة هى أصل علوم الإنسان، هى اللي بترسخ العلم والمعرفة في عقولنا، وهى اللي بتخليني أطبق كل اللي اتعلمته، وتعتبر أول شكل من أشكال ممارسة اللغة.\n🔹رابعًا الإستماع\nعشان أقدر أسمع وأفهم حد لازم يكون عندي موسوعة كويسة من الكلمات والمصطلحات، وعشان أسمعه صح وأفهمه صح لازم اكون فاهم أزمنة الكلام، والاستماع يعتبر من أهم مصادر تعلم أي لغة.\n🔹خامسًا وأخيرًا التحدث\nفي بداية تعلم اللغة مقدرش أدخل على التحدث على طول، أنا محتاج على الأقل اوصل لمستوي مبتدئ في المهارات الأربعة اللي فوق قبل ما احاول أتكلم، وبعد ما أكون درست أساسيات قواعد اللغة وبقا عندي قاموس كلمات لا يقل عن ٥٠٠ كلمة في الإستخدام اليومي.\n\n\nالعملية دي كلها ترتيبها هيتغير مع كل مستوى اوصل له، لان مش هفضل على طول بدرس جرامر، مش هفضل أحفظ كلمات بنفس المعدل، مش هسيب التحدث باللغة في الخانة الأخيرة دايما بل بالعكس بعد مستوى معين هيبقا على رأس الهرم.\n\n\nوهو ده ببساطة اللي محتاجين نفهمه قبل ما نحاول نسجل في كورس او حتى نتعلم لوحدنا، لازم نفهم آلية تعلم اللغة عاملة ازاي.\nوبس 😁" },
  { date: "نوفمبر 2026", t: "الحروف وأصواتها: أول خطوة", n: "المقال الأول", imgs: ["a4.jpg", "a5.jpg", "a6.jpg"], text: "المقال الأول\nنوفمبر 2026\nأي لغة بنتعلمها بتبدأ بالحروف وأصواتها، وعندنا في اللغة الإنجليزية الحروف المُركبة أيضًا.\nلو عندي طفل هو اللي بيتعلم الحروف فالصح إن أنا أعلمه نطق الحروف وحفظها \nCapital & Small \nبعدين أعلمه الأصوات بتاعت كل حرف\nبعدين يتعلم الحروف المركبة\nلإن خلط ال ٣ عناصر دول مع بعض في توقيت واحد بيسبب تشويش وصعوبة عند الطفل.\nومش مهم الوقت اللي هيتطلبه الموضوع المهم اني اعمله صح ويثبت.\n\n\n• What is my next step?\n(تعلُم الهجاء)\nواللي بنبدأه بحرفين بس، ويُفضل إنه يعتمد على \"a,o,e\" كحرف ثاني، زي:\nDo - De - Da\nSo - Se - Sa\nHa - He - Ho\nوهكذا..\nدي أفضل بداية لتعلم الهجاء، بعدين أقدر أضيف حرف تالت:\nDot\nMan\nBoy\nBad\nوهكذا..\nوأبدأ ازود حروف مع التأكيد ان كل مرحلة بمشي منها أنا واثق انه إتعلمها خلاص.\nبعد كدا أقدر اغير في شكل الحرف التاني وأعلمه أي كلمات من ٣ حروف، وأقدر كمان وقتها أدخل الحروف المركبة على الكلمات، وأغير في مكانها في الكلمة أو بمعنى أصح أجيب كلمات أماكن الحروف المركبة فيها مختلفة سواء في أول الكلمة في آخرها في منتصفها زي :\nShop - Flash - fashion\n\n\nالمرحلة دي هى أهم مرحلة في تعلم الإنجليزية، لإنها مرحلة وضع أساس صلب هبدأ أبني عليه.\n\n\nومع نهاية المرحلة دي هبدأ أعمل قاموس خاص أضيف فيه كل الكلمات اللي اتعلمناها خلال رحلة الحروف والهجاء، ويُفضل لو بعتها لأي موقع AI يعملي منها قصة ونرجع نقرأها سوا." }
];
const LINKS = { telegram: "https://t.me/englishcorner1998", whatsapp: "https://wa.me/201034660220" };
const PDFPAGES = [1, 2, 2, 2, 3, 5];

// quiz questions per quiz: [prompt, [options], answerIndex]
const QUIZQ = [[["أول مهارة وأهم مهارة بنبدأ بيها؟", ["التحدث", "الكتابة", "القراءة"], 2], ["اللغة في الأول وفي الآخر إيه؟", ["جرامر", "كلمة", "نطق"], 1], ["بنبدأ الـ Vocabulary منين؟", ["الحاجات القريبة مننا", "أصعب الكلمات", "كلمات الشغل"], 0], ["أول Category في القاموس بتاعنا؟", ["الشارع", "جسم الإنسان", "الأكل"], 1], ["عشان تتدرب على القراءة مع النصوص اللي هتنزل، المطلوب؟", ["أقراها في سرّي بس", "أقرأها وأتدرب عليها بنفس النمط، ولو سجلتها وشاركتها هتتراجع معايا"], 1]], [["القراءة الصح تكون بصوت؟", ["مسموع", "داخلي بس", "مش مهم"], 0], ["أول خطوة لتطوير قراءتك؟", ["Shadowing وتقليد", "أقرأ اللي أنا أعرفه لحد ما أتقنه", "أقرأ مواضيع صعبة"], 1], ["معظم الكلمات اللي بنحس إنها صعبة في النطق سببها؟", ["طول الكلمة", "الحروف المركبة", "اللهجة"], 1], ["قبل ما تقرأ في موضوع جديد (جامعة، شغل، ندوة) تعمل إيه؟", ["أدخل أقرأ على طول", "أسمع الموضوع الأول وأعمل قاموس بسيط عنه"], 1], ["التنبؤ بالكلمة وانت بتقرأ بيكون صح امتى؟", ["دايمًا", "لما أكون فاهم السياق اللي بقرأ فيه", "لما أقرأ بسرعة"], 1]], [["She ___ a doctor.", ["am", "is", "are"], 1], ["They ___ happy.", ["is", "are", "am"], 1], ["I ___ happy yesterday.", ["am", "was", "were"], 1], ["___ he a teacher?  - Yes, he is.", ["Are", "Am", "Is"], 2], ["They ___ at home last night.", ["was", "were", "are"], 1]], [["___ umbrella", ["a", "an", "the"], 1], ["___ university", ["a", "an", "the"], 0], ["___ hour", ["a", "an", "the"], 1], ["___ moon is beautiful tonight.", ["A", "An", "The"], 2], ["أول مرة أتكلم عن حاجة مش محددة بستخدم؟", ["the", "a / an"], 1]], [["الترتيب الصح لتعلم الحروف؟", ["مركبة ← أصوات ← حروف", "حروف Capital & Small ← الأصوات ← الحروف المركبة"], 1], ["نبدأ الهجاء بكام حرف؟", ["2", "4", "5"], 0], ["أفضل حرف تاني في بداية الهجاء؟", ["a أو o أو e", "x", "q"], 0], ["Shop - Flash - Fashion بنتدرب بيهم على إيه؟", ["الحروف المركبة في أماكن مختلفة من الكلمة", "الأرقام", "الجمع"], 0], ["بعد ما نخلص مرحلة الحروف والهجاء بنعمل إيه؟", ["ننسى اللي فات", "قاموس خاص بكل الكلمات، ونبعته لموقع AI يعمل منه قصة نقراها"], 1]], [["ترتيب هرم المهارات في بداية التعلم؟", ["تحدث ← استماع ← كتابة ← قراءة ← جرامر", "جرامر وكلمات ← قراءة ← كتابة ← استماع ← تحدث"], 1], ["باب الدخول لأي لغة بنتعلمها؟", ["الكلمات", "الأفلام", "السفر"], 0], ["قبل ما تبدأ تتكلم محتاج قاموس كلمات لا يقل عن؟", ["50", "500", "5000"], 1], ["ترتيب الاهتمام بالمهارات الخمسة؟", ["ثابت دايمًا", "بيتغير مع كل مستوى أوصله"], 1], ["في تشبيه الجنينة، التربة هي؟", ["القواعد", "العقل", "القاموس"], 1]], [["She ___ tea every morning.", ["drink", "drinks", "drinking"], 1], ["___ they play football?", ["Does", "Do", "Is"], 1], ["He ___ coffee. (نفي)", ["doesn't like", "don't like", "doesn't likes"], 0], ["كم كلمة دالة على المضارع البسيط من دول؟ always - usually - never - every day", ["كلهم", "ولا واحدة", "always بس"], 0], ["بنضيف s للفعل في المضارع البسيط امتى؟", ["في السؤال مع المفرد", "في الجملة المثبتة مع الفاعل المفرد بس", "مع الجمع"], 1]], [["___ the morning", ["at", "on", "in"], 2], ["___ Monday", ["on", "in", "at"], 0], ["___ 6 o'clock", ["in", "on", "at"], 2], ["___ home", ["in", "at", "on"], 1], ["She lives ___ Cairo.", ["at", "on", "in"], 2]]];

const TIPS = [
  ['a / an', 'tip1.jpg'], ['am / is / are', 'tip2.jpg'], ['Present Simple + s', 'tip3.jpg'],
  ['have / has', 'tip4.jpg'], ['can / can\'t', 'tip5.jpg'], ['There is / There are', 'tip6.jpg']
];
const REELS = [
  ['Make vs Do', 'reel1.mp4'], ['Say vs Tell', 'reel2.mp4'], ['in / on / at', 'reel3.mp4'],
  ['Subject Pronouns', 'reel4.mp4'], ['Do vs Does', 'reel5.mp4'], ['Plural Nouns', 'reel6.mp4'],
  ['قصة المزاد: a / an / the', 'reel7.mp4'], ['قرية am / is / are', 'reel8.mp4'], ['Mr. Ali: Pronouns', 'reel9.mp4'],
  ['Much vs Many', 'reel10.mp4'], ['Since vs For', 'reel11.mp4'], ['Few vs A few', 'reel12.mp4'],
  ['3 أخطاء بيعملها العرب', 'reel13.mp4'], ['Make or Do?', 'reel14.mp4'], ['At a Restaurant', 'reel15.mp4']
];

/* JavaScript Logic for The Smart Eco-Organizers & QR Templates */

// =========================================================================
// 1. Initial State & Data Definitions
// =========================================================================

// --- Web Audio Synthesizer (to play interactive sound effects) ---
const AudioSynth = {
    ctx: null,
    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    },
    playChime() {
        this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, this.ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, this.ctx.currentTime + 0.15); // E5
        osc.frequency.setValueAtTime(783.99, this.ctx.currentTime + 0.3); // G5
        osc.frequency.setValueAtTime(1046.50, this.ctx.currentTime + 0.45); // C6
        
        gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.8);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.8);
    },
    playStar() {
        this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, this.ctx.currentTime); // A5
        osc.frequency.setValueAtTime(1320, this.ctx.currentTime + 0.1); // E6
        
        gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.4);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.4);
    },
    playBuzz() {
        this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, this.ctx.currentTime);
        osc.frequency.setValueAtTime(100, this.ctx.currentTime + 0.15);
        
        gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.3);
    },
    playBell() {
        this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(659.25, this.ctx.currentTime); // E5
        
        gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.5);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 1.5);
    }
};

// --- Kids Zone Stories & Quizzes ---
const kidsStories = {
    1: {
        title: "أحمد والشتلة الصغيرة",
        body: `في صباح يوم سبت مشمس بمحافظة الداخلية، قرر أحمد أن يزرع شتلة شجرة صغيرة في فناء منزله. أحضر أحمد التربة السماد العضوي، وبدأ بحفر حفرة صغيرة بعناية. قال له والده: "يا أحمد، هذه الشتلة ستصبح شجرة وارفة الظلال تثمر وتلطف الأجواء، وتساعد في حماية بيئتنا العمانية الجميلة". اهتم أحمد بسقي الشتلة كل صباح بالماء العذب من نظام الفلج القريب، وكان يراقب أوراقها الخضراء وهي تنمو يوماً بعد يوم بفخر وسعادة كبيرة. تعلم أحمد أن غرس الأشجار هو أمانة ورسالة إعمار مستمرة للأرض.`,
        quiz: [
            {
                q: "ما هو النشاط الذي قام به أحمد في فناء منزله؟",
                opts: ["بناء بيت ألعاب خضبي", "غرس شتلة شجرة صغيرة", "تنظيف الحديقة فقط"],
                ans: 1
            },
            {
                q: "من أين كان أحمد يجلب الماء لسقي شتلته؟",
                opts: ["من الفلج القريب", "من مياه الصنبور العادية", "من المطر فقط"],
                ans: 0
            },
            {
                q: "ما هي القيمة التربوية المستفادة من القصة؟",
                opts: ["اللعب بالتراب ممتع", "أهمية التوفير المالي", "الاهتمام بالزراعة وحماية البيئة"],
                ans: 2
            }
        ]
    },
    2: {
        title: "سر الصندوق الخشبي",
        body: `كانت غرفتُ مها تعمها الفوضى دائماً، فالألعاب والقصص متناثرة على السرير والأرض. في يوم ميلادها العاشر، أهداها جدها صندوقاً خشبياً جميلاً مصنوعاً من خشب السدر العماني، ومقسماً لعدة أجزاء ومزخرفاً بالنقوش التراثية. قال لها جدها: "يا مها، هذا الصندوق يحمل سراً؛ إذا رتبتِ فيه أغراضك الثمينة، فستجدين البركة في وقتكِ والراحة في عقلكِ". بدأت مها بفرز ألعابها، فوضعت الأقلام في مكان، والدمى في مكان، وكتبها المفضلة في الجزء الأوسط. واكتشفت أن سر الصندوق هو أن "التنظيم والترتيب يمنحانا حياة هادئة وجميلة".`,
        quiz: [
            {
                q: "ما هي المشكلة التي كانت تعاني منها غرفة مها؟",
                opts: ["الفوضى وتناثر الأغراض", "صغر مساحة الغرفة", "قلة الألعاب والقصص"],
                ans: 0
            },
            {
                q: "مما صُنع الصندوق التذكاري الذي أهداه الجد لمها؟",
                opts: ["من البلاستيك المقوى", "من الفخار الملون", "من خشب السدر العماني"],
                ans: 2
            },
            {
                q: "ما هو السر الحقيقي الذي اكتشفته مها في الصندوق؟",
                opts: ["أنه يحتوي على حلوى مخبأة", "أن التنظيم والترتيب يجلبان راحة البال", "أن الصندوق مصنوع من الذهب"],
                ans: 1
            }
        ]
    },
    3: {
        title: "قطرة الماء المغامرة",
        body: `عاشت قطرة الماء "ندى" في سحابة بيضاء عالية فوق جبل شمس. سقطت ندى مع المطر فوق الجبل، وانسابت في رحلة طويلة عبر الصخور حتى وصلت إلى فلج دارس بمحافظة الداخلية. كانت ندى متحمسة للمساعدة، فمرت بامرأة تغسل الفواكه الطازجة، ونادتها: "أرجوكِ لا تسرفي في استخدامي!". ثم تابعت ندى سيرها لتسقي شجرة نخيل عمانية باسقة. شكرت النخلة ندى قائلة: "أنتِ سر حياتي، وبفضلكِ سأعطي رطباً شهياً للناس". شعرت ندى بالسعادة لأنها قامت بدورها العظيم في حماية دورة الحياة دون إسراف.`,
        quiz: [
            {
                q: "أين بدأت قطرة الماء ندى رحلتها؟",
                opts: ["في بحر عمان", "في سحابة فوق جبل شمس", "في وادي شاب"],
                ans: 1
            },
            {
                q: "إلى أي فلج وصلت ندى في رحلتها؟",
                opts: ["فلج دارس", "فلج الجيلة", "فلج الميسر"],
                ans: 0
            },
            {
                q: "ما هي النصيحة التي وجهتها ندى للمرأة؟",
                opts: ["سقي النخيل بسرعة", "عدم الإسراف في الماء", "شرب الماء البارد"],
                ans: 1
            }
        ]
    }
};

// --- Kids Zone Prayer Guide Steps ---
const prayerSteps = [
    { title: "1. الوضوء الطاهر", desc: "غسل الكفين، المضمضة والاستنشاق 3 مرات، غسل الوجه 3 مرات، غسل اليدين للمرفقين 3 مرات، مسح الرأس والأذنين مرة واحدة، وغسل الرجلين للكعبين 3 مرات." },
    { title: "2. استقبال القبلة والنية", desc: "أستقبل الكعبة المشرفة في مكة المكرمة بكامل بدني، وأستحضر في قلبي نية الصلاة التي أريد أداءها طاعة لله تعالى دون التلفظ بها بالصوت." },
    { title: "3. تكبيرة الإحرام", desc: "أرفع يدي بمحاذاة أذني أو منكبي قائلاً بصوت معتدل: 'الله أكبر'، ناظراً بصرى إلى موضع سجودي على الأرض." },
    { title: "4. القيام وقراءة القرآن", desc: "أضع كفي اليمنى فوق اليسرى على صدري، وأقرأ دعاء الاستفتاح سراً، ثم سورة الفاتحة، وما تيسر لي من قصار السور من القرآن الكريم." },
    { title: "5. الركوع الطمأنينة", desc: "أنحني بظهري مستوياً، وأضع يدي على ركبتي مفرجتي الأصابع، وأقول بخشوع وتأنٍ: 'سبحان ربي العظيم' ثلاث مرات." },
    { title: "6. الاعتدال من الركوع", desc: "أرفع رأسي وظهري من الركوع حتى أقف مستوياً، رافعاً يدي قائلاً: 'سمع الله لمن حمده'، ثم أقول وأنا واقف: 'ربنا ولك الحمد'." },
    { title: "7. السجود الخاشع", desc: "أنزل ساجداً على الأرض على سبعة أعضاء (الجبهة والأنف، الكفين، الركبتين، وبطون أصابع القدمين) وأقول بخشوع: 'سبحان ربي الأعلى' ثلاث مرات." },
    { title: "8. الجلوس بين السجدتين", desc: "أرفع رأسي من السجدة الأولى وأجلس معتدلاً مطمئناً واضعاً يدي على فخذي، وأقول مستغفراً: 'رب اغفر لي وارحمني'." },
    { title: "9. التشهد والتسليم", desc: "بعد السجود الأخير في الركعة الأخيرة، أجلس لقراءة التشهد كاملاً والصلاة الإبراهيمية، ثم أسلم عن اليمين قائلاً: 'السلام عليكم ورحمة الله'، ثم عن اليسار." }
];

// --- Kids Zone Supplications ---
const kidsSupplications = [
    { title: "أذكار الصباح والمساء ☀️", text: "أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير. ربي أسألك خير ما في هذا اليوم وخير ما بعده." },
    { title: "دعاء تناول الطعام 🍏", text: "بِسْمِ اللَّهِ. اللهم بارك لنا فيما رزقتنا، وقنا عذاب النار. (وإذا نسي في أوله فليقل: بسم الله أوله وآخره)." },
    { title: "دعاء النوم والاستيقاظ 🌙", text: "باسمِكَ ربِّي وضعتُ جنبي وبِكَ أرفعُهُ، إن أمسَكْتَ نفسي فارحمها، وإن أرسلتَها فاحفَظها بما تحفَظُ بهِ عبادَكَ الصَّالحين. وعند الاستيقاظ: الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور." }
];

// --- Focus Zone Academic Previews ---
const focusFlashcards = [
    { cat: "جغرافيا عمان 🇴🇲", q: "ما هو أعلى جبل في سلطنة عمان وكم يبلغ ارتفاعه تقريباً؟", a: "جبل شمس. يقع في محافظة الداخلية ويبلغ ارتفاعه حوالي 3009 أمتار فوق سطح البحر." },
    { cat: "تاريخ عمان 📜", q: "من هو الإمام الذي طرد البرتغاليين من عمان وأسس دولة اليعاربة؟", a: "الإمام ناصر بن مرشد اليعربي عام 1624م." },
    { cat: "تنمية مهارات 💡", q: "ما هي تقنية إدارة الوقت التي تقسم العمل لفترات مدتها 25 دقيقة؟", a: "تقنية البومودورو (Pomodoro Technique) أو تقنية الطماطم." },
    { cat: "علوم وبيئة 🌿", q: "ما هي محمية المها العربية الشهيرة التي تقع في عمان وتعتبر أول موقع طبيعي عماني؟", a: "محمية المها العربية بجدة الحراسيس في محافظة الوسطى." }
];

const focusArticles = {
    1: {
        title: "قوة الانضباط والتركيز الدراسي",
        body: `يعتبر الانضباط الذاتي المفتاح الحقيقي للنجاح الأكاديمي والتفوق بالجامعة والمدرسة. إن الذكاء بمفرده لا يكفي ما لم يقترن بجدول دراسي منظم وساعات تركيز خالية من المشتتات الرقمية (كالهاتف ووسائل التواصل). للبدء بتركيز عالٍ: حدد موضوعاً واحداً فقط في كل جلسة دراسية، وأبعد هاتفك عن ناظريك، واستخدم مؤقت بومودورو لتنظيم الطاقة الذهنية. تذكر أن الإنجازات الكبيرة هي نتاج لخطوات صغيرة يومية مستمرة ومتراكمة.`
    },
    2: {
        title: "تقنية الطماطم (بومودورو) للتنظيم الدراسي",
        body: `تقنية البومودورو هي استراتيجية فعالة لإدارة الوقت اخترعها الإيطالي فرانشيسكو سيريلو. تقوم على تقسيم وقت العمل إلى جلسات مدتها 25 دقيقة تسمى "بومودورو"، تليها استراحة قصيرة مدتها 5 دقائق. بعد إتمام 4 جلسات، يأخذ الدارس استراحة أطول تتراوح بين 15 إلى 30 دقيقة. تساعد هذه الطريقة في الحفاظ على مرونة العقل وتجنب الإرهاق الذهني ومكافحة المماطلة الأكاديمية.`
    }
};

// --- Smart Zone Recipes ---
const smartRecipes = {
    1: {
        name: "مكبوس الدجاج الصحي بالبهارات العمانية",
        prep: "٢٠ دقيقة",
        calories: "٤٥٠ سعرة",
        ingredients: [
            "٥٠٠ غرام صدور دجاج مقطعة",
            "كوبان من أرز البسمتي المغسول جيداً",
            "بصلة كبيرة مفرومة ناعماً وثوم مهروس",
            "ملعقة كبيرة بهار المكبوس العماني المخلوط",
            "حبتان من اللومي الأسود الجاف وطماطم مفرومة",
            "ملعقة صغيرة زيت زيتون فقط للطهي"
        ],
        steps: [
            "سخني زيت الزيتون في قدر عميق، ثم أضيفي البصل والثوم المهروس وقلبي حتى يذبل البصل.",
            "أضيفي قطع الدجاج والبهارات العمانية واللومي الأسود، وقلبي المزيج جيداً حتى يتغير لون الدجاج.",
            "أضيفي الطماطم المفرومة والماء الساخن، وغطي القدر حتى ينضج الدجاج تماماً.",
            "أضيفي الأرز المغسول بعد تصفية الماء، واتركيه على نار عالية حتى يتشرب المرق، ثم هدئي النار تماماً لمدة ٢٠ دقيقة حتى ينضج الأرز."
        ]
    },
    2: {
        name: "سلطة التمر والجوز العمانية الفاخرة",
        prep: "١٠ دقائق",
        calories: "٢٢٠ سعرة",
        ingredients: [
            "كوب من تمر الخلاص العماني منزوع النوى ومقطع",
            "نصف كوب من الجوز (عين الجمل) المحمص المقرمش",
            "أربعة أكواب من الجرجير الطازج المغسول والمجفف",
            "٥٠ غرام جبن ماعز أو جبن فيتا مكعبات",
            "ملعقة عسل سدر عماني وملعقتان عصير ليمون للتتبيل"
        ],
        steps: [
            "في وعاء تقديم كبير ومناسب، ضعي أوراق الجرجير الطازجة كقاعدة للسلطة.",
            "وزعي قطع التمر العماني اللذيذ وحبات الجوز المحمص وجبن الماعز بالتساوي فوق الجرجير.",
            "اخلطي عسل السدر الطبيعي مع عصير الليمون وملعقة زيت زيتون خفيفة لتكوين التتبيلة.",
            "صبي التتبيلة فوق السلطة مباشرة قبل التقديم بدقائق واخلطيها بلطف."
        ]
    },
    3: {
        name: "شوربة الشوفان الصحية بالخضار العائلية",
        prep: "١٥ دقيقة",
        calories: "١٨٠ سعرة",
        ingredients: [
            "كوب شوفان كامل الحبة مغذٍ ومقرمش",
            "كوب خضار مشكلة (جزر، بازلاء، ذرة مفرومة)",
            "بصلة صغيرة مفرومة ومرق دجاج طبيعي قليل الملح",
            "نصف ملعقة صغيرة كركم وكمون ناعم",
            "بقدونس مفروم ناعماً للتزيين النهائي"
        ],
        steps: [
            "في قدر متوسط، قلبي البصل المفروم مع رشة بهارات حتى يذبل بدون دهون إضافية.",
            "أضيفي مرق الدجاج الطبيعي والخضار المشكلة، واتركيها تغلي على نار متوسطة لمدة ٨ دقائق.",
            "أضيفي كوب الشوفان تدريجياً مع التحريك المستمر لمنع التكتل.",
            "اتركي الشوربة تغلي برفق على نار هادئة لمدة ٥ دقائق إضافية حتى يتكاثف القوام، ثم زينيها بالبقدونس وقدميها ساخنة."
        ]
    }
};

// --- Smart Zone Tour Guide ---
const weekendDestinations = [
    {
        gov: "muscat",
        title: "وادي الخوض بولاية السيب",
        desc: "أحد أكبر الأودية في محافظة مسقط، يتميز بجريان المياه المستمر وتحيط به التكوينات الصخرية الجميلة والأشجار الوارفة. مثالي للتنزه العائلي وجلسات الشواء الهادئة.",
        act: "المشي الجبلي، السباحة الآمنة، وجلسات الشواء العائلية."
    },
    {
        gov: "dhofar",
        title: "شلالات وادي دربات بصلالة",
        desc: "جنة طبيعية ساحرة تقع في قلب ظفار، تنفجر الشلالات الجميلة خلال موسم الخريف وتكتسي الجبال باللون الأخضر البديع وتوفر البحيرة رحلات بالقوارب العائلية.",
        act: "ركوب القوارب الترفيهية، التصوير، وزيارة الكهوف الطبيعية القريبة."
    },
    {
        gov: "dakhiliyah",
        title: "قرية مسفاة العبريين التاريخية",
        desc: "بلدة أثرية خلابة تقع بولاية الحمراء، تتميز ببيوتها الطينية القديمة المبنية فوق الصخور وممراتها الضيقة وبساتين الموز والنخيل التي تسقى بالأفلاج العمانية القديمة.",
        act: "استكشاف الحارات القديمة، المشي بين المزارع، وتناول القهوة العمانية."
    },
    {
        gov: "sharqiyah",
        title: "رمال الشرقية بولاية بدية",
        desc: "تعد رمال الشرقية من أجمل الصحاري الرملية الجاذبة للعائلات وهواة التخييم في عمان، حيث التلال الرملية الذهبية الممتدة والأنشطة التراثية المتنوعة.",
        act: "التزلج على الرمال، ركوب الجمال، ركوب السيارات الرملية، والتخييم تحت النجوم."
    }
];

// --- Smart Zone Remembrances (Adhkar) ---
const adhkarData = {
    morning: [
        { text: "أصبحنا وأصبح الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.", benefit: "من قالها حين يصبح كفته وتكفل الله بحفظ يومه ويسر أموره.", count: 1 },
        { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.", benefit: "يقال مرة واحدة في أذكار الصباح لتأكيد التوكل التام على الله.", count: 1 },
        { text: "سُبْحَانَ اللهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", benefit: "أجرها عظيم جداً وتعدل ساعات طويلة من الذكر والتسبيح.", count: 3 },
        { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", benefit: "صلاح كامل لشؤون العبد وحمايته من القرارات الخاطئة والزلل.", count: 3 }
    ],
    evening: [
        { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ للهِ وَالْحَمْدُ للهِ، لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", benefit: "حفظ العبد وهدوء النفس خلال الليل حتى يصبح.", count: 1 },
        { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", benefit: "شكر نعم الله والإقرار بالعبودية عند مغيب الشمس.", count: 1 },
        { text: "أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", benefit: "من قالها حين يمسي لم تضره حشرة أو دابة أو سوء في تلك الليلة.", count: 3 },
        { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَغَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ.", benefit: "تفريج الكروب والهموم اليومية وجلب البركة والراحة المالية.", count: 3 }
    ]
};

// --- Smart Zone Quran Text (Surahs) ---
const quranSurahs = {
    fatihah: `<p class="q-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
              <p>﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾</p>`,
    mulk: `<p class="q-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
           <p>تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ﴿١﴾ الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ ﴿٢﴾ الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَّا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِن تَفَاوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ ﴿٣﴾ ثُمَّ ارْجِعِ الْكَرَّتَيْنِ يَنقَلِبْ إِلَيْكَ الْبَصَرُ خَاسِئًا وَهُوَ حَسِيرٌ ﴿٤﴾ وَلَقَدْ زَيَّنَّا السَّمَاءَ الدُّنْيَا بِمَصَابِيحَ وَجَعَلْنَاهَا رُجُومًا لِّلشَّيَاطِينِ ۖ وَأَعْتَدْنَا لَهُمْ عَذَابَ السَّعِيرِ ﴿٥﴾ وَلِلَّذِينَ كَفَرُوا بِرَبِّهِمْ عَذَابُ جَهَنَّمَ ۖ وَبِئْسَ الْمَصِيرُ ﴿٦﴾</p>`,
    yaseen: `<p class="q-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
             <p>يس ﴿١﴾ وَالْقُرْآنِ الْحَكِيمِ ﴿٢﴾ إِنَّكَ لَمِنَ الْمُرْسَلِينَ ﴿٣﴾ عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ ﴿٤﴾ تَنزيلَ الْعَزِيزِ الرَّحِيمِ ﴿٥﴾ لِتُنذِرَ قَوْمًا مَّا أُنْذِرَ آبَاؤُهُمْ فَهُمْ غَافِلُونَ ﴿٦﴾ لَقَدْ حَقَّ الْقَوْلُ عَلَىٰ أَكْثَرِهِمْ فَهُمْ لَا يُؤْمِنُونَ ﴿٧﴾ إِنَّا جَعَلْنَا فِي أَعْنَاقِهِمْ أَغْلَالًا فَهِيَ إِلَى الْأَذْقَانِ فَهُم مُّقْمَحُونَ ﴿٨﴾</p>`
};

// --- Smart Zone Digital Library Books ---
const digitalLibraryBooks = [
    {
        id: 1,
        title: "إدارة الوقت والإنتاجية الفعالة",
        author: "د. طارق السويدان",
        summary: `<h5>الفصل الأول: تخطيط الوقت</h5>
                  <p>إن الخطوة الأولى في إدارة الوقت هي إدراك أهمية الثانية والدقيقة وكيفية وضع أهداف واقعية مقسمة لمهام صغيرة سهلة المتابعة والقياس.</p>
                  <h5>الفصل الثاني: تنظيم المشتتات</h5>
                  <p>تتمحور الإنتاجية حول تقليص المقاطعات الدراسية والمهنية وتجميع المهام المتشابهة لتوفير الجهد الذهني والتركيز التام.</p>
                  <h5>الخلاصة العملية</h5>
                  <p>ابدأ يومك بكتابة 3 مهام هامة جداً واجعلها أولى أولوياتك قبل البدء بالمهام الثانوية.</p>`
    },
    {
        id: 2,
        title: "تربية الأبناء في العصر الرقمي",
        author: "د. مصطفى أبو سعد",
        summary: `<h5>الفصل الأول: الحوار الأسري البديل</h5>
                  <p>في عالم الشاشات الرقمية، يحتاج الطفل إلى حوار حقيقي مع والديه لا يقل عن 20 دقيقة يومياً لبناء الثقة النفسية والروابط العاطفية المتينة.</p>
                  <h5>الفصل الثاني: تنظيم استخدام الشاشات</h5>
                  <p>المنع التام ليس حلاً، بل التنظيم والاتفاق المشترك على ساعات محددة وتوفير بدائل ترفيهية حركية واجتماعية ملموسة.</p>
                  <h5>الخلاصة العملية</h5>
                  <p>أنشئ في المنزل مناطق خالية من الهواتف كطاولة الطعام وغرفة النوم لتعزيز الترابط العائلي الفعال.</p>`
    },
    {
        id: 3,
        title: "الاستقرار المالي والادخار الأسري",
        author: "أ. سليمان بن حمد الكندي",
        summary: `<h5>الفصل الأول: وضع الميزانية المنزلية</h5>
                  <p>أهمية توزيع الدخل العائلي لقواعد واضحة مثل قاعدة (50/30/20): خمسون في المئة للاحتياجات الأساسية، ثلاثون للمتغيرات، وعشرون للادخار والمستقبل.</p>
                  <h5>الفصل الثاني: تجنب الديون والكماليات</h5>
                  <p>التفريق التام بين 'الاحتياجات الضرورية' و 'الرغبات التكميلية' قبل اتخاذ قرار الشراء والدفع.</p>
                  <h5>الخلاصة العملية</h5>
                  <p>تتبع مشترياتك لمدة شهر كامل وسوف تفاجأ بكمية البنود الصغيرة التي تستنزف ميزانيتك دون وعي.</p>`
    },
    {
        id: 4,
        title: "غذاؤك صحتك: دليل التغذية السليمة",
        author: "د. منى بنت علي الوهيبية",
        summary: `<h5>الفصل الأول: التوازن الغذائي اليومي</h5>
                  <p>تضمين الخضار الورقية، البروتينات النظيفة، ومصادر الدهون المفيدة في الوجبات اليومية والحد من السكريات المصنعة والدقيق الأبيض.</p>
                  <h5>الفصل الثاني: ترطيب الجسم بالماء</h5>
                  <p>شرب ما لا يقل عن 8 أكواب من الماء يومياً وخصوصاً في المناخ الحار للحفاظ على حيوية الأعضاء والنشاط البدني والعقلي.</p>
                  <h5>الخلاصة العملية</h5>
                  <p>احرص على أن يكون نصف طبقك دائماً من الخضار والسلطات الملونة لضمان الحصول على المعادن والفيتامينات اللازمة.</p>`
    },
    {
        id: 5,
        title: "رحلة في تاريخ عمان العريق والمجيد",
        author: "د. سعيد بن محمد الهاشمي",
        summary: `<h5>الفصل الأول: عمان في العصور التاريخية القديمة</h5>
                  <p>تاريخ عمان البحري الممتد منذ حضارة مجان وتصدير النحاس وصناعة السفن الخشبية وتواصلها مع الحضارات السومرية والفرعونية.</p>
                  <h5>الفصل الثاني: بناء الإمبراطورية العمانية</h5>
                  <p>عهد اليعاربة ودولة البوسعيد ودور الأسطول البحري العماني في حماية البحار وتأمين طرق التجارة ونشر السلام والاستقرار.</p>
                  <h5>الخلاصة العملية</h5>
                  <p>إن فهم التاريخ الوطني هو الأساس المتين لبناء مواطنة فاعلة وفخر بالتراث الثقافي العماني الغني.</p>`
    }
];

// =========================================================================
// 2. Global Initialization & Clock
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Start live clock inside simulated phone
    updatePhoneClock();
    setInterval(updatePhoneClock, 60000);

    // Initial setups for child modules
    resetSpellingGame();
    resetMemoryGame();
    loadStory(1);
    loadArticle(1);
    loadRecipe(1);
    filterWeekendGuide();
    switchDhikrType('morning');
    loadQuranSurah();
    renderLibraryShelf();
    
    // Load local storage items
    loadIncentiveStarsFromStorage();
    loadTasksFromStorage();
    loadBudgetFromStorage();
});

// Update status bar clock
function updatePhoneClock() {
    const timeEl = document.getElementById("live-phone-time");
    if (timeEl) {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        timeEl.textContent = `${hours}:${minutes}`;
    }
}

// =========================================================================
// 3. Navigation & Routing (Landing to Simulator, Sub-tabs & Sub-modules)
// =========================================================================

// Open a specific zone from landing cards
function openZone(zone) {
    // Scroll to simulator section
    document.getElementById("simulator").scrollIntoView({ behavior: 'smooth' });
    // Toggle active simulator tab button
    switchSimulatorTab(zone);
}

// Switch between Kids, Focus, and Smart Simulator views
function switchSimulatorTab(zone) {
    // 1. Update Sim buttons styling
    const tabs = ["kids", "focus", "smart"];
    tabs.forEach(t => {
        const btn = document.getElementById(`btn-tab-${t}`);
        if (btn) btn.classList.remove("active");
        
        // Hide physical board mockups
        const board = document.getElementById(`physical-board-${t}`);
        if (board) board.classList.add("d-none");

        // Hide digital dashboards
        const dash = document.getElementById(`dashboard-${t}`);
        if (dash) dash.classList.add("d-none");
    });

    const activeBtn = document.getElementById(`btn-tab-${zone}`);
    if (activeBtn) activeBtn.classList.add("active");

    // Show selected physical board
    const activeBoard = document.getElementById(`physical-board-${zone}`);
    if (activeBoard) activeBoard.classList.remove("d-none");

    // Show selected digital dashboard
    const activeDash = document.getElementById(`dashboard-${zone}`);
    if (activeDash) activeDash.classList.remove("d-none");

    // Close any active submodules inside the phone viewport
    const submodules = document.querySelectorAll(".submodule-view");
    submodules.forEach(sub => sub.classList.add("d-none"));

    // Sound alert
    AudioSynth.playChime();
}

// Simulate physical scan trigger
function simulateScan(zone, submoduleId) {
    // Ensure correct zone is active first
    switchSimulatorTab(zone);
    
    // Simulate a brief scan screen flash on the phone
    const screen = document.querySelector(".phone-screen");
    screen.style.transition = "none";
    screen.style.filter = "brightness(2)";
    setTimeout(() => {
        screen.style.transition = "filter 0.5s ease-out";
        screen.style.filter = "brightness(1)";
    }, 100);

    // Navigate to specified submodule
    showSubmodule(zone, submoduleId);
}

// Show specific submodule view
function showSubmodule(zone, submoduleId) {
    // Hide dashboards
    const dashboards = document.querySelectorAll(".digital-dashboard");
    dashboards.forEach(dash => dash.classList.add("d-none"));

    // Hide all submodules
    const submodules = document.querySelectorAll(".submodule-view");
    submodules.forEach(sub => sub.classList.add("d-none"));

    // Show target submodule
    const target = document.getElementById(`submodule-${zone}-${submoduleId}`);
    if (target) {
        target.classList.remove("d-none");
    }

    // Play chime sound
    AudioSynth.playStar();

    // Specific Init handlers
    if (zone === 'kids' && submoduleId === 'games') {
        resetSpellingGame();
        resetMemoryGame();
    }
}

// Back button from submodule to main dashboard
function backToDashboard(zone) {
    // Hide all submodules
    const submodules = document.querySelectorAll(".submodule-view");
    submodules.forEach(sub => sub.classList.add("d-none"));

    // Show correct dashboard
    const dash = document.getElementById(`dashboard-${zone}`);
    if (dash) dash.classList.remove("d-none");
    
    // Clear audio simulated playback timer if active
    if (suppPlayInterval) {
        clearInterval(suppPlayInterval);
        suppPlayInterval = null;
        isSuppPlaying = false;
        const playBtn = document.getElementById("btn-supp-play");
        if (playBtn) playBtn.textContent = "▶ تشغيل";
        const playerCard = document.querySelector(".supp-player-card");
        if (playerCard) playerCard.classList.remove("playing");
    }
}


// =========================================================================
// 4. Kids Zone Submodules Logic
// =========================================================================

// --- Educational Games Toggle ---
function toggleGame(gameType) {
    const panels = ["spelling", "math", "memory"];
    panels.forEach(p => {
        const pnl = document.getElementById(`game-${p}-panel`);
        const btn = document.getElementById(`btn-game-${p}`);
        if (pnl) pnl.classList.add("d-none");
        if (btn) btn.classList.remove("active");
    });

    const activePnl = document.getElementById(`game-${gameType}-panel`);
    const activeBtn = document.getElementById(`btn-game-${gameType}`);
    if (activePnl) activePnl.classList.remove("d-none");
    if (activeBtn) activeBtn.classList.add("active");

    AudioSynth.playChime();

    if (gameType === 'spelling') resetSpellingGame();
    else if (gameType === 'math') startMathGame();
    else if (gameType === 'memory') resetMemoryGame();
}

// --- Game 1: Arabic Spelling Scramble ---
const spellingWords = [
    { word: "نخلة", hint: "شجرة مباركة هامة في تراث سلطنة عمان" },
    { word: "سلاحف", hint: "كائنات بحرية تزور شواطئ رأس الحد لتضع البيض" },
    { word: "غزال", hint: "حيوان سريع وجميل يعيش في البراري والمحميات" }
];
let currentWordIndex = 0;
let spellingGuess = [];

function resetSpellingGame() {
    currentWordIndex = Math.floor(Math.random() * spellingWords.length);
    const item = spellingWords[currentWordIndex];
    spellingGuess = [];

    // Set Hint text
    document.getElementById("spelling-word-hint").textContent = item.hint;
    document.getElementById("spelling-current-guess").textContent = "";
    document.getElementById("spelling-feedback").textContent = "";

    // Scramble letters
    const letters = item.word.split("");
    // Shuffle
    for (let i = letters.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [letters[i], letters[j]] = [letters[j], letters[i]];
    }

    const container = document.getElementById("spelling-scrambled-letters");
    container.innerHTML = "";
    letters.forEach(letter => {
        const btn = document.createElement("button");
        btn.className = "letter-btn";
        btn.textContent = letter;
        btn.onclick = () => {
            spellingGuess.push(letter);
            document.getElementById("spelling-current-guess").textContent = spellingGuess.join(" ");
            btn.style.visibility = "hidden"; // hide after selection
        };
        container.appendChild(btn);
    });
}

function checkSpellingGuess() {
    const item = spellingWords[currentWordIndex];
    const guessStr = spellingGuess.join("");
    const feedback = document.getElementById("spelling-feedback");
    
    if (guessStr === item.word) {
        feedback.textContent = "✅ أحسنت يا بطل! إجابة صحيحة!";
        feedback.style.color = "var(--accent-green)";
        AudioSynth.playChime();
        setTimeout(resetSpellingGame, 2000);
    } else {
        feedback.textContent = "❌ محاولة خاطئة، أعد الترتيب وحاول مجدداً!";
        feedback.style.color = "var(--accent-red)";
        AudioSynth.playBuzz();
        setTimeout(resetSpellingGame, 2000);
    }
}

// --- Game 2: Quick Math Challenge ---
let mathScore = 0;
let mathTimer = null;
let mathTimeRemaining = 15;
let currentCorrectAnswer = 0;

function startMathGame() {
    mathScore = 0;
    document.getElementById("math-score-val").textContent = mathScore;
    document.getElementById("math-feedback").textContent = "";
    generateMathQuestion();
}

function generateMathQuestion() {
    clearInterval(mathTimer);
    mathTimeRemaining = 15;
    document.getElementById("math-timer-val").textContent = mathTimeRemaining;
    document.getElementById("math-feedback").textContent = "";

    // Setup random additions/subtractions up to 20
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const isPlus = Math.random() > 0.5;
    
    let exprStr = "";
    if (isPlus) {
        exprStr = `${num1} + ${num2} = ؟`;
        currentCorrectAnswer = num1 + num2;
    } else {
        // ensure positive result
        const max = Math.max(num1, num2);
        const min = Math.min(num1, num2);
        exprStr = `${max} - ${min} = ؟`;
        currentCorrectAnswer = max - min;
    }

    document.getElementById("math-expression").textContent = exprStr;

    // Generate options
    const options = [currentCorrectAnswer];
    while (options.length < 4) {
        const off = Math.floor(Math.random() * 6) - 3;
        const fake = currentCorrectAnswer + off;
        if (fake >= 0 && !options.includes(fake)) {
            options.push(fake);
        }
    }
    // Shuffle options
    options.sort(() => Math.random() - 0.5);

    const container = document.getElementById("math-options-container");
    container.innerHTML = "";
    options.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "math-opt";
        btn.textContent = opt;
        btn.onclick = () => selectMathAnswer(opt);
        container.appendChild(btn);
    });

    // Start timer
    mathTimer = setInterval(() => {
        mathTimeRemaining--;
        document.getElementById("math-timer-val").textContent = mathTimeRemaining;
        if (mathTimeRemaining <= 0) {
            clearInterval(mathTimer);
            document.getElementById("math-feedback").textContent = `⌛ انتهى الوقت! الحل الصحيح هو: ${currentCorrectAnswer}`;
            document.getElementById("math-feedback").style.color = "var(--accent-red)";
            AudioSynth.playBuzz();
            setTimeout(generateMathQuestion, 2000);
        }
    }, 1000);
}

function selectMathAnswer(val) {
    clearInterval(mathTimer);
    const feedback = document.getElementById("math-feedback");
    if (val === currentCorrectAnswer) {
        mathScore += 10;
        document.getElementById("math-score-val").textContent = mathScore;
        feedback.textContent = "⭐ إجابة رائعة! +10 نقاط";
        feedback.style.color = "var(--accent-green)";
        AudioSynth.playStar();
    } else {
        feedback.textContent = `❌ إجابة خاطئة! الحل الصحيح هو: ${currentCorrectAnswer}`;
        feedback.style.color = "var(--accent-red)";
        AudioSynth.playBuzz();
    }
    setTimeout(generateMathQuestion, 2000);
}

// --- Game 3: Memory Match ---
const ecoIcons = ["🌳", "💧", "☀️", "♻️", "🌳", "💧", "☀️", "♻️"];
let flippedCards = [];
let matchedCount = 0;

function resetMemoryGame() {
    flippedCards = [];
    matchedCount = 0;
    document.getElementById("memory-feedback").textContent = "";

    // Shuffle icons
    const icons = [...ecoIcons].sort(() => Math.random() - 0.5);

    const grid = document.getElementById("memory-cards-grid");
    grid.innerHTML = "";
    icons.forEach((icon, idx) => {
        const card = document.createElement("div");
        card.className = "memory-card";
        card.dataset.icon = icon;
        card.dataset.index = idx;

        const faceFront = document.createElement("div");
        faceFront.className = "card-face-front";
        faceFront.textContent = "❓";

        const faceBack = document.createElement("div");
        faceBack.className = "card-face-back";
        faceBack.textContent = icon;

        card.appendChild(faceFront);
        card.appendChild(faceBack);

        card.onclick = () => flipMemoryCard(card);
        grid.appendChild(card);
    });
}

function flipMemoryCard(card) {
    // Ignore already flipped or matched cards
    if (card.classList.contains("flipped") || flippedCards.length >= 2) return;

    card.classList.add("flipped");
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        const first = flippedCards[0];
        const second = flippedCards[1];

        if (first.dataset.icon === second.dataset.icon) {
            // Match found
            matchedCount += 2;
            flippedCards = [];
            AudioSynth.playStar();
            if (matchedCount === ecoIcons.length) {
                document.getElementById("memory-feedback").textContent = "🏆 مبارك الفوز يا بطل! أنهيت اللعبة!";
                document.getElementById("memory-feedback").style.color = "var(--accent-green)";
                AudioSynth.playChime();
            }
        } else {
            // No match, flip back
            setTimeout(() => {
                first.classList.remove("flipped");
                second.classList.remove("flipped");
                flippedCards = [];
                AudioSynth.playBuzz();
            }, 1000);
        }
    }
}

// --- Kids Reading Comprehension & Quizzes ---
let activeStoryId = 1;
let currentQuizIndex = 0;
let quizCorrectAnswersCount = 0;

function loadStory(id) {
    activeStoryId = id;
    currentQuizIndex = 0;
    quizCorrectAnswersCount = 0;

    // Toggle active tab buttons
    for (let i = 1; i <= 3; i++) {
        const btn = document.getElementById(`btn-story-${i}`);
        if (btn) {
            if (i === id) btn.classList.add("active");
            else btn.classList.remove("active");
        }
    }

    const story = kidsStories[id];
    document.getElementById("story-title").textContent = story.title;
    document.getElementById("story-body").textContent = story.body;

    // Load first question
    displayQuizQuestion();
}

function displayQuizQuestion() {
    const story = kidsStories[activeStoryId];
    const qCount = story.quiz.length;

    // Hide results panel
    document.getElementById("quiz-results-panel").classList.add("d-none");
    document.getElementById("btn-next-quiz").style.display = "none";

    if (currentQuizIndex < qCount) {
        const currentQObj = story.quiz[currentQuizIndex];
        const qText = document.getElementById("quiz-question-text");
        qText.style.display = "block";
        qText.textContent = `س${currentQuizIndex + 1}: ${currentQObj.q}`;

        const optsContainer = document.getElementById("quiz-options-list");
        optsContainer.innerHTML = "";

        currentQObj.opts.forEach((opt, idx) => {
            const btn = document.createElement("button");
            btn.className = "quiz-opt";
            btn.textContent = opt;
            btn.onclick = () => selectQuizAnswer(idx, btn);
            optsContainer.appendChild(btn);
        });
    } else {
        // Quiz completed
        document.getElementById("quiz-question-text").style.display = "none";
        document.getElementById("quiz-options-list").innerHTML = "";

        const resultsPanel = document.getElementById("quiz-results-panel");
        resultsPanel.classList.remove("d-none");
        document.getElementById("quiz-score-correct").textContent = quizCorrectAnswersCount;

        const starDisplay = resultsPanel.querySelector(".stars-earned");
        if (quizCorrectAnswersCount === 3) starDisplay.textContent = "⭐⭐⭐";
        else if (quizCorrectAnswersCount === 2) starDisplay.textContent = "⭐⭐";
        else if (quizCorrectAnswersCount === 1) starDisplay.textContent = "⭐";
        else starDisplay.textContent = "❌";

        AudioSynth.playChime();
    }
}

function selectQuizAnswer(indexSelected, btnElement) {
    const story = kidsStories[activeStoryId];
    const qObj = story.quiz[currentQuizIndex];
    const allButtons = document.querySelectorAll(".quiz-opt");

    // Disable all options click
    allButtons.forEach(b => b.style.pointerEvents = "none");

    if (indexSelected === qObj.ans) {
        btnElement.style.backgroundColor = "rgba(42, 157, 143, 0.2)";
        btnElement.style.borderColor = "var(--accent-green)";
        quizCorrectAnswersCount++;
        AudioSynth.playStar();
    } else {
        btnElement.style.backgroundColor = "rgba(230, 57, 70, 0.2)";
        btnElement.style.borderColor = "var(--accent-red)";
        // Highlighting correct choice
        allButtons[qObj.ans].style.backgroundColor = "rgba(42, 157, 143, 0.2)";
        allButtons[qObj.ans].style.borderColor = "var(--accent-green)";
        AudioSynth.playBuzz();
    }

    // Show next button
    document.getElementById("btn-next-quiz").style.display = "block";
}

function nextQuizStep() {
    currentQuizIndex++;
    displayQuizQuestion();
}

function restartQuiz() {
    loadStory(activeStoryId);
}

// --- Kids Prayer Guide Step Slider ---
let currentPrayerStepIdx = 0;

function nextPrayerStep() {
    if (currentPrayerStepIdx < prayerSteps.length - 1) {
        currentPrayerStepIdx++;
    } else {
        currentPrayerStepIdx = 0; // wrap around
    }
    updatePrayerUI();
}

function prevPrayerStep() {
    if (currentPrayerStepIdx > 0) {
        currentPrayerStepIdx--;
    } else {
        currentPrayerStepIdx = prayerSteps.length - 1; // wrap around
    }
    updatePrayerUI();
}

function updatePrayerUI() {
    const item = prayerSteps[currentPrayerStepIdx];
    document.getElementById("prayer-step-title").textContent = item.title;
    document.getElementById("prayer-step-desc").textContent = item.desc;
    document.getElementById("prayer-step-indicator").textContent = `${currentPrayerStepIdx + 1} / ${prayerSteps.length}`;
    
    // Animate avatar
    const avatars = ["💧", "🕋", "🙌", "🤲", "🙇", "🧍", "🙇", "🧎", "👋"];
    document.getElementById("prayer-boy-avatar").textContent = avatars[currentPrayerStepIdx];

    AudioSynth.playStar();
}

// --- Kids Supplications Audio Player Simulation ---
let currentSuppIdx = 0;
let isSuppPlaying = false;
let suppPlayInterval = null;
let suppElapsedSeconds = 0;
const suppTotalSeconds = 45;

function selectSupp(index) {
    currentSuppIdx = index;
    // Highlight list item
    const items = document.querySelectorAll(".supp-list-item");
    items.forEach((item, idx) => {
        if (idx === index) item.classList.add("active");
        else item.classList.remove("active");
    });

    const supp = kidsSupplications[index];
    document.getElementById("supp-player-title").textContent = supp.title;
    document.getElementById("supp-player-subtitle").textContent = supp.text.substring(0, 35) + "...";
    
    // Reset player state
    isSuppPlaying = false;
    suppElapsedSeconds = 0;
    updateAudioProgressUI();

    if (suppPlayInterval) {
        clearInterval(suppPlayInterval);
        suppPlayInterval = null;
    }
    
    const playBtn = document.getElementById("btn-supp-play");
    if (playBtn) playBtn.textContent = "▶ تشغيل";
    
    const playerCard = document.querySelector(".supp-player-card");
    if (playerCard) playerCard.classList.remove("playing");
}

function toggleAudioPlayback() {
    isSuppPlaying = !isSuppPlaying;
    const playBtn = document.getElementById("btn-supp-play");
    const playerCard = document.querySelector(".supp-player-card");

    if (isSuppPlaying) {
        playBtn.textContent = "⏸ إيقاف";
        playerCard.classList.add("playing");
        AudioSynth.playChime();

        suppPlayInterval = setInterval(() => {
            suppElapsedSeconds++;
            if (suppElapsedSeconds >= suppTotalSeconds) {
                // Completed
                clearInterval(suppPlayInterval);
                suppPlayInterval = null;
                isSuppPlaying = false;
                suppElapsedSeconds = 0;
                playBtn.textContent = "▶ تشغيل";
                playerCard.classList.remove("playing");
                AudioSynth.playBell();
            }
            updateAudioProgressUI();
        }, 1000);
    } else {
        playBtn.textContent = "▶ تشغيل";
        playerCard.classList.remove("playing");
        if (suppPlayInterval) {
            clearInterval(suppPlayInterval);
            suppPlayInterval = null;
        }
    }
}

function updateAudioProgressUI() {
    const fill = document.getElementById("supp-progress-fill");
    const pct = (suppElapsedSeconds / suppTotalSeconds) * 100;
    fill.style.width = `${pct}%`;

    const elapsedSpan = document.getElementById("supp-time-elapsed");
    let sec = suppElapsedSeconds % 60;
    let min = Math.floor(suppElapsedSeconds / 60);
    sec = sec < 10 ? "0" + sec : sec;
    min = min < 10 ? "0" + min : min;
    elapsedSpan.textContent = `${min}:${sec}`;
}

function skipAudio(seconds) {
    suppElapsedSeconds += seconds;
    if (suppElapsedSeconds < 0) suppElapsedSeconds = 0;
    if (suppElapsedSeconds > suppTotalSeconds) suppElapsedSeconds = suppTotalSeconds;
    updateAudioProgressUI();
    AudioSynth.playStar();
}

function seekAudio(event) {
    const bar = event.currentTarget;
    const rect = bar.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const width = rect.right - rect.left;
    const pct = clickX / width;
    suppElapsedSeconds = Math.floor(pct * suppTotalSeconds);
    updateAudioProgressUI();
    AudioSynth.playStar();
}

// --- Kids Incentive Chart (Habit Stars Tracker) ---
let kidsStarsState = {};

function toggleIncentiveStar(btn, day, category) {
    const key = `${day}_${category}`;
    const isActive = btn.classList.contains("active");

    if (!isActive) {
        btn.classList.add("active");
        btn.textContent = "★";
        kidsStarsState[key] = true;
        AudioSynth.playStar();
    } else {
        btn.classList.remove("active");
        btn.textContent = "☆";
        delete kidsStarsState[key];
    }
    
    // Save to storage
    localStorage.setItem("kids_stars_tracker", JSON.stringify(kidsStarsState));
    calculateTotalStars();
}

function calculateTotalStars() {
    const totalCount = Object.keys(kidsStarsState).length;
    document.getElementById("incentive-stars-total").textContent = totalCount;
}

function loadIncentiveStarsFromStorage() {
    const saved = localStorage.getItem("kids_stars_tracker");
    if (saved) {
        kidsStarsState = JSON.parse(saved);
        // Bind to buttons
        const days = ["sat", "sun", "mon", "tue", "wed", "thu", "fri"];
        const cats = ["prayer", "sleep"];
        
        days.forEach(day => {
            cats.forEach(cat => {
                const key = `${day}_${cat}`;
                if (kidsStarsState[key]) {
                    const row = document.querySelector(`.table-data-row[data-day="${day}"]`);
                    if (row) {
                        const index = cat === "prayer" ? 1 : 2; // button index
                        const btn = row.querySelectorAll("button")[index - 1];
                        if (btn) {
                            btn.classList.add("active");
                            btn.textContent = "★";
                        }
                    }
                }
            });
        });
        calculateTotalStars();
    }
}

function resetIncentiveStars() {
    kidsStarsState = {};
    localStorage.removeItem("kids_stars_tracker");
    
    const buttons = document.querySelectorAll(".star-track-btn");
    buttons.forEach(btn => {
        btn.classList.remove("active");
        btn.textContent = "☆";
    });
    calculateTotalStars();
    AudioSynth.playBell();
}


// =========================================================================
// 5. Focus Zone Submodules Logic
// =========================================================================

// --- PowerPoint Templates Download Simulation ---
function triggerPptDownload(fileName) {
    AudioSynth.playChime();
    
    // Generate text content mock to download a slide skeleton
    const textContent = `العرض التقديمي للطلاب: ${fileName.replace(/_/g, " ")}\nمستلزمات الحياة المنظمة الذكية - Focus Zone\n\nشريحة ١: العنوان والمقدمة\nشريحة ٢: أهداف الموضوع وعناصره\nشريحة ٣: التحليل والشرح الفني\nشريحة ٤: التوصيات والخاتمة\n\nصمم هذا الهيكل لتنظيم عروض التقديم المدرسية والجامعية بنجاح.`;
    
    const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName}_نموذج_هيكل_شريحة.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// --- Flashcard Trivia System ---
let currentFlashcardIdx = 0;

function flipFlashcard() {
    const card = document.getElementById("academic-flashcard");
    card.classList.toggle("flipped");
    AudioSynth.playStar();
}

function nextFlashcard() {
    currentFlashcardIdx = (currentFlashcardIdx + 1) % focusFlashcards.length;
    const item = focusFlashcards[currentFlashcardIdx];
    
    const card = document.getElementById("academic-flashcard");
    card.classList.remove("flipped"); // ensure front faces user

    // Load question content after flip animation completes
    setTimeout(() => {
        const front = card.querySelector(".flashcard-front");
        const back = card.querySelector(".flashcard-back");

        front.querySelector(".category-lbl").textContent = item.cat;
        front.querySelector("h3").textContent = item.q;

        back.querySelector(".category-lbl").textContent = "الإجابة الصحيحة ✅";
        back.querySelector("h3").textContent = item.a.split(".")[0];
        back.querySelector("p").textContent = item.a.split(".")[1] || "";
    }, 200);

    AudioSynth.playChime();
}

// --- Pomodoro Time Focus Tracker ---
let pomoTimer = null;
let pomoSecondsRemaining = 25 * 60;
let isPomoRunning = false;
let currentPomoMode = 'work'; // work, short, long

function setPomoMode(mode) {
    clearInterval(pomoTimer);
    isPomoRunning = false;
    currentPomoMode = mode;

    const modes = {
        work: 25 * 60,
        short: 5 * 60,
        long: 15 * 60
    };

    pomoSecondsRemaining = modes[mode];

    // Highlight active mode button
    const buttons = ["work", "short", "long"];
    buttons.forEach(b => {
        const btn = document.getElementById(`pomo-mode-${b}`);
        if (b === mode) btn.classList.add("active");
        else btn.classList.remove("active");
    });

    const statusLbl = document.getElementById("pomo-status-lbl");
    if (mode === 'work') statusLbl.textContent = "وقت التركيز والدراسة";
    else if (mode === 'short') statusLbl.textContent = "استراحة قصيرة";
    else if (mode === 'long') statusLbl.textContent = "استراحة طويلة";

    document.getElementById("btn-pomo-toggle").textContent = "▶ ابدأ التركيز";
    updatePomoUI();
    AudioSynth.playChime();
}

function togglePomo() {
    const btn = document.getElementById("btn-pomo-toggle");
    
    if (!isPomoRunning) {
        isPomoRunning = true;
        btn.textContent = "⏸ إيقاف المؤقت";
        AudioSynth.playChime();

        pomoTimer = setInterval(() => {
            pomoSecondsRemaining--;
            if (pomoSecondsRemaining <= 0) {
                clearInterval(pomoTimer);
                isPomoRunning = false;
                btn.textContent = "▶ ابدأ التركيز";
                AudioSynth.playBell();
                alert(currentPomoMode === 'work' ? "أحسنت! انتهى وقت العمل، خذ استراحة!" : "انتهت الاستراحة، عد للدراسة والتركيز!");
                
                // Auto switch mode
                if (currentPomoMode === 'work') setPomoMode('short');
                else setPomoMode('work');
            }
            updatePomoUI();
        }, 1000);
    } else {
        isPomoRunning = false;
        btn.textContent = "▶ ابدأ التركيز";
        clearInterval(pomoTimer);
    }
}

function resetPomo() {
    setPomoMode(currentPomoMode);
}

function skipPomoStep() {
    if (currentPomoMode === 'work') setPomoMode('short');
    else if (currentPomoMode === 'short') setPomoMode('long');
    else setPomoMode('work');
}

function updatePomoUI() {
    let min = Math.floor(pomoSecondsRemaining / 60);
    let sec = pomoSecondsRemaining % 60;
    min = min < 10 ? "0" + min : min;
    sec = sec < 10 ? "0" + sec : sec;
    document.getElementById("pomo-time-lbl").textContent = `${min}:${sec}`;

    // SVG Circular progress
    const circle = document.getElementById("pomo-progress-circle");
    const totalModes = {
        work: 25 * 60,
        short: 5 * 60,
        long: 15 * 60
    };
    const max = totalModes[currentPomoMode];
    const percentage = (pomoSecondsRemaining / max);
    const strokeDash = 283 * percentage;
    circle.style.strokeDashoffset = 283 - strokeDash;
}

// --- Focus Timed Reading Passages ---
function loadArticle(id) {
    for (let i = 1; i <= 2; i++) {
        const btn = document.getElementById(`btn-art-${i}`);
        if (btn) {
            if (i === id) btn.classList.add("active");
            else btn.classList.remove("active");
        }
    }

    const art = focusArticles[id];
    document.getElementById("article-body-text").innerHTML = `<strong>${art.title}</strong><br><br>${art.body}`;
    AudioSynth.playStar();
}


// =========================================================================
// 6. Smart Zone Submodules Logic
// =========================================================================

// --- Recipe Book Module ---
function loadRecipe(id) {
    for (let i = 1; i <= 3; i++) {
        const btn = document.getElementById(`btn-rec-${i}`);
        if (btn) {
            if (i === id) btn.classList.add("active");
            else btn.classList.remove("active");
        }
    }

    const recipe = smartRecipes[id];
    document.getElementById("recipe-name").textContent = recipe.name;
    const meta = document.querySelector(".recipe-meta-row");
    meta.textContent = `⏱️ التحضير: ${recipe.prep} | 🔥 السعرات الحرارية: ${recipe.calories}`;

    // Ingredients
    const ingUl = document.getElementById("recipe-ingredients-ul");
    ingUl.innerHTML = "";
    recipe.ingredients.forEach(item => {
        const li = document.createElement("li");
        
        const chk = document.createElement("input");
        chk.type = "checkbox";
        chk.onclick = () => {
            li.classList.toggle("checked-item");
            AudioSynth.playStar();
        };

        const lbl = document.createElement("span");
        lbl.textContent = item;

        li.appendChild(chk);
        li.appendChild(lbl);
        ingUl.appendChild(li);
    });

    // Steps
    const stepsOl = document.getElementById("recipe-steps-ol");
    stepsOl.innerHTML = "";
    recipe.steps.forEach(step => {
        const li = document.createElement("li");
        li.textContent = step;
        stepsOl.appendChild(li);
    });

    AudioSynth.playChime();
}

// --- Daily Task Planner ---
let tasksState = [];
let taskFilter = 'all';

function loadTasksFromStorage() {
    const saved = localStorage.getItem("smart_task_planner");
    if (saved) {
        tasksState = JSON.parse(saved);
        renderTasks();
    }
}

function saveTasksToStorage() {
    localStorage.setItem("smart_task_planner", JSON.stringify(tasksState));
    renderTasks();
}

function addNewTask() {
    const input = document.getElementById("task-input-text");
    const catSelect = document.getElementById("task-category-select");

    const text = input.value.trim();
    if (!text) return;

    const newTask = {
        id: Date.now(),
        text: text,
        cat: catSelect.value,
        completed: false
    };

    tasksState.push(newTask);
    input.value = "";
    saveTasksToStorage();
    AudioSynth.playStar();
}

function toggleTaskComplete(id) {
    tasksState = tasksState.map(t => {
        if (t.id === id) {
            t.completed = !t.completed;
            if (t.completed) AudioSynth.playStar();
        }
        return t;
    });
    saveTasksToStorage();
}

function deleteTask(id) {
    tasksState = tasksState.filter(t => t.id !== id);
    saveTasksToStorage();
    AudioSynth.playBuzz();
}

function filterTasks(cat) {
    taskFilter = cat;
    const filters = ["all", "home", "work", "self"];
    filters.forEach(f => {
        const tab = document.getElementById(`filter-task-${f}`);
        if (f === cat) tab.classList.add("active");
        else tab.classList.remove("active");
    });
    renderTasks();
    AudioSynth.playChime();
}

function renderTasks() {
    const container = document.getElementById("tasks-list-container");
    container.innerHTML = "";

    const filtered = tasksState.filter(t => {
        if (taskFilter === 'all') return true;
        return t.cat === taskFilter;
    });

    let completedCount = 0;

    filtered.forEach(t => {
        if (t.completed) completedCount++;

        const li = document.createElement("li");
        li.className = `task-li-item ${t.completed ? 'completed' : ''}`;

        const left = document.createElement("div");
        left.className = "task-check-lbl";
        
        const chk = document.createElement("input");
        chk.type = "checkbox";
        chk.checked = t.completed;
        chk.onclick = () => toggleTaskComplete(t.id);

        const textSpan = document.createElement("span");
        textSpan.className = "task-text";
        textSpan.textContent = t.text;

        const catNames = { home: "منزل", work: "عمل", self: "ذاتي" };
        const tag = document.createElement("span");
        tag.className = `task-category-tag tag-${t.cat}`;
        tag.textContent = catNames[t.cat];

        left.appendChild(chk);
        left.appendChild(textSpan);
        left.appendChild(tag);

        const delBtn = document.createElement("button");
        delBtn.className = "task-del-btn";
        delBtn.textContent = "🗑️";
        delBtn.onclick = () => deleteTask(t.id);

        li.appendChild(left);
        li.appendChild(delBtn);
        container.appendChild(li);
    });

    // Update Progress
    const total = filtered.length;
    const percent = total > 0 ? Math.round((completedCount / total) * 100) : 0;
    document.getElementById("task-progress-percent").textContent = `${percent}%`;
    document.getElementById("task-progress-bar-fill").style.width = `${percent}%`;
}

// --- Weekend Travel Guide ---
function filterWeekendGuide() {
    const select = document.getElementById("weekend-gov-select");
    const container = document.getElementById("weekend-places-container");
    container.innerHTML = "";

    const val = select.value;
    const filtered = weekendDestinations.filter(d => {
        if (val === 'all') return true;
        return d.gov === val;
    });

    const govNames = { muscat: "محافظة مسقط", dhofar: "محافظة ظفار", dakhiliyah: "محافظة الداخلية", sharqiyah: "محافظة جنوب الشرقية" };
    const govIcons = { muscat: "🏰", dhofar: "🌴", dakhiliyah: "🏔️", sharqiyah: "🐪" };

    filtered.forEach(d => {
        const card = document.createElement("div");
        card.className = "place-card";

        const thumb = document.createElement("div");
        thumb.className = "place-img-thumb";
        thumb.textContent = govIcons[d.gov];

        const body = document.createElement("div");
        body.className = "place-body";

        const tag = document.createElement("span");
        tag.className = "place-gov-tag";
        tag.textContent = govNames[d.gov];

        const h5 = document.createElement("h5");
        h5.textContent = d.title;

        const p = document.createElement("p");
        p.textContent = d.desc;

        const act = document.createElement("div");
        act.className = "place-activities";
        act.textContent = `🎯 الأنشطة: ${d.act}`;

        body.appendChild(tag);
        body.appendChild(h5);
        body.appendChild(p);
        body.appendChild(act);

        card.appendChild(thumb);
        card.appendChild(body);
        container.appendChild(card);
    });

    AudioSynth.playChime();
}

// --- Shopping list & Budget Tracker ---
let budgetItems = [];

function loadBudgetFromStorage() {
    const saved = localStorage.getItem("smart_shopping_budget");
    if (saved) {
        budgetItems = JSON.parse(saved);
        updateBudgetDisplay();
    }
}

function saveBudgetToStorage() {
    localStorage.setItem("smart_shopping_budget", JSON.stringify(budgetItems));
    updateBudgetDisplay();
}

function addBudgetItem() {
    const nameEl = document.getElementById("budget-item-name");
    const priceEl = document.getElementById("budget-item-price");

    const name = nameEl.value.trim();
    const price = parseFloat(priceEl.value);

    if (!name || isNaN(price) || price < 0) return;

    const newItem = {
        id: Date.now(),
        name: name,
        price: price,
        checked: false
    };

    budgetItems.push(newItem);
    nameEl.value = "";
    priceEl.value = "";
    saveBudgetToStorage();
    AudioSynth.playStar();
}

function toggleBudgetItemChecked(id) {
    budgetItems = budgetItems.map(item => {
        if (item.id === id) {
            item.checked = !item.checked;
            if (item.checked) AudioSynth.playStar();
        }
        return item;
    });
    saveBudgetToStorage();
}

function deleteBudgetItem(id) {
    budgetItems = budgetItems.filter(item => item.id !== id);
    saveBudgetToStorage();
    AudioSynth.playBuzz();
}

function updateBudgetDisplay() {
    const container = document.getElementById("budget-items-container");
    container.innerHTML = "";

    const limitInput = document.getElementById("budget-limit-input");
    let limit = parseFloat(limitInput.value);
    if (isNaN(limit) || limit < 0) {
        limit = 50;
        limitInput.value = 50;
    }

    let total = 0;

    budgetItems.forEach(item => {
        total += item.price;

        const li = document.createElement("li");
        li.className = `budget-li-item ${item.checked ? 'checked' : ''}`;

        const left = document.createElement("div");
        left.className = "right-info"; // right aligned on RTL
        
        const chk = document.createElement("input");
        chk.type = "checkbox";
        chk.checked = item.checked;
        chk.onclick = () => toggleBudgetItemChecked(item.id);

        const lbl = document.createElement("span");
        lbl.textContent = `${item.name}`;

        left.appendChild(chk);
        left.appendChild(lbl);

        const right = document.createElement("div");
        right.className = "right-info";

        const priceSpan = document.createElement("span");
        priceSpan.className = "budget-price";
        priceSpan.textContent = `${item.price.toFixed(3)} ر.ع`;

        const delBtn = document.createElement("button");
        delBtn.className = "task-del-btn";
        delBtn.textContent = "🗑️";
        delBtn.onclick = () => deleteBudgetItem(item.id);

        right.appendChild(priceSpan);
        right.appendChild(delBtn);

        li.appendChild(left);
        li.appendChild(right);
        container.appendChild(li);
    });

    // Update summaries
    const remaining = limit - total;
    document.getElementById("budget-total-cost").textContent = `${total.toFixed(3)} ر.ع`;
    
    const remEl = document.getElementById("budget-remaining-cost");
    remEl.textContent = `${remaining.toFixed(3)} ر.ع`;

    if (remaining < 0) {
        remEl.style.color = "var(--accent-red)";
    } else {
        remEl.style.color = "var(--accent-green)";
    }

    // Budget bar fill
    const fill = document.getElementById("budget-progress-bar-fill");
    const pct = limit > 0 ? (total / limit) * 100 : 0;
    fill.style.width = `${Math.min(pct, 100)}%`;
    if (pct > 100) {
        fill.style.backgroundColor = "var(--accent-red)";
    } else {
        fill.style.backgroundColor = "var(--accent-green)";
    }
}

// --- Remembrances Hub (Adhkar click counters) ---
let activeDhikrType = 'morning';

function switchDhikrType(type) {
    activeDhikrType = type;
    
    const morningBtn = document.getElementById("btn-dhikr-morning");
    const eveningBtn = document.getElementById("btn-dhikr-evening");
    
    if (type === 'morning') {
        morningBtn.classList.add("active");
        eveningBtn.classList.remove("active");
    } else {
        eveningBtn.classList.add("active");
        morningBtn.classList.remove("active");
    }

    renderDhikrCards();
    AudioSynth.playChime();
}

function renderDhikrCards() {
    const container = document.getElementById("dhikr-cards-container");
    container.innerHTML = "";

    const list = adhkarData[activeDhikrType];
    list.forEach((item, idx) => {
        const card = document.createElement("div");
        card.className = "dhikr-card-item";

        const text = document.createElement("p");
        text.className = "dhikr-text";
        text.textContent = item.text;

        const benefit = document.createElement("div");
        benefit.className = "dhikr-benefit";
        benefit.textContent = `💡 الفضل: ${item.benefit}`;

        const tapRow = document.createElement("div");
        tapRow.className = "dhikr-tap-row";

        const target = document.createElement("span");
        target.className = "dhikr-target-cnt";
        target.textContent = `التكرار المطلوب: ${item.count} مرات`;

        // Counter State
        let currentCount = item.count;

        const btn = document.createElement("button");
        btn.className = "dhikr-counter-btn";
        btn.textContent = currentCount;
        btn.onclick = () => {
            if (currentCount > 0) {
                currentCount--;
                btn.textContent = currentCount;
                AudioSynth.playStar();
                if (currentCount === 0) {
                    btn.classList.add("completed");
                    btn.textContent = "✔";
                    AudioSynth.playBell();
                    // trigger simple phone haptic vibration simulation
                    if (navigator.vibrate) {
                        navigator.vibrate(100);
                    }
                }
            }
        };

        tapRow.appendChild(target);
        tapRow.appendChild(btn);

        card.appendChild(text);
        card.appendChild(benefit);
        card.appendChild(tapRow);
        container.appendChild(card);
    });
}

// --- Digital Quran Module ---
let quranFontSize = 18;

function loadQuranSurah() {
    const surah = document.getElementById("quran-surah-select").value;
    const text = quranSurahs[surah];
    
    const container = document.getElementById("quran-text-container");
    container.innerHTML = text;
    container.style.fontSize = `${quranFontSize}px`;
    AudioSynth.playChime();
}

function adjustQuranFont(delta) {
    quranFontSize += delta;
    if (quranFontSize < 14) quranFontSize = 14;
    if (quranFontSize > 32) quranFontSize = 32;

    document.getElementById("quran-text-container").style.fontSize = `${quranFontSize}px`;
    AudioSynth.playStar();
}

function toggleQuranDarkTheme() {
    const container = document.getElementById("quran-text-container");
    const btn = document.getElementById("btn-quran-dark");
    container.classList.toggle("quran-dark-theme");

    if (container.classList.contains("quran-dark-theme")) {
        btn.textContent = "☀️";
    } else {
        btn.textContent = "🌙";
    }
    AudioSynth.playStar();
}

// --- Digital Library e-books ---
function renderLibraryShelf() {
    const shelf = document.getElementById("library-shelf");
    shelf.innerHTML = "";

    digitalLibraryBooks.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card-item";
        card.onclick = () => openBookReader(book.id);

        const cover = document.createElement("div");
        cover.className = `book-cover-mock book-cover-${book.id}`;
        cover.textContent = book.title.substring(0, 1);

        const h5 = document.createElement("h5");
        h5.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = book.author;

        card.appendChild(cover);
        card.appendChild(h5);
        card.appendChild(author);
        shelf.appendChild(card);
    });
}

function openBookReader(bookId) {
    const book = digitalLibraryBooks.find(b => b.id === bookId);
    if (!book) return;

    document.getElementById("reader-book-title").textContent = book.title;
    document.getElementById("reader-book-content").innerHTML = `<h3>مؤلف الكتاب: ${book.author}</h3><hr class="story-divider">${book.summary}`;
    
    document.getElementById("book-reader-container").classList.remove("d-none");
    AudioSynth.playChime();
}

function closeBookReader() {
    document.getElementById("book-reader-container").classList.add("d-none");
    AudioSynth.playStar();
}

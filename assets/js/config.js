/* =====================================================================
   config.js — محتوى الموقع. عدّل القوائم هنا بدون لمس باقي الكود.
   القاعدة: كل عنصر بين علامتي تنصيص "..." ويفصل بينها فاصلة ,
   ===================================================================== */

/* اسم الموقع ووصفه */
const SITE = {
  name: "صناعة البرومبت",  nameEn: "Prompt Craft",
  tagline: "حوّل أفكارك إلى برومبتات احترافية",  taglineEn: "Turn your ideas into professional prompts",
};

/* أنواع المهام في مولد البرومبت: ["معرّف بالإنجليزي", "الاسم الظاهر"] */
const TYPES=[["text","كتابة ومحتوى"],["chat","محادثة ومساعد"],["code","برمجة وكود"],["study","تعليم ومذاكرة"],["business","أعمال وتسويق"],["analysis","تحليل وبحث"],["video","سيناريو فيديو"],["agent","تعليمات نظام لمساعد"]];

/* النماذج المستهدفة */
const TARGETS=["أي نموذج","Claude","ChatGPT","Gemini","DeepSeek","Grok"];

/* النبرات */
const TONES=["احترافية","ودّية","رسمية","إبداعية","مختصرة ومباشرة","تعليمية مبسطة","مقنعة تسويقية"];

/* نماذج توليد الصور */
const IMODELS=["Midjourney","GPT Image / DALL·E","Nano Banana (Gemini)","Stable Diffusion / Flux","Ideogram"];

/* أساليب الصور */
const ISTYLE=["تصوير واقعي","سينمائي","رسم زيتي","ألوان مائية","ثلاثي الأبعاد","أنمي","مسطح بسيط","إعلاني منتجات","خط عربي وزخرفة"];

/* الإضاءة والمزاج */
const ILIGHT=["ساعة ذهبية","إضاءة استوديو","ليلي نيون","ضوء طبيعي ناعم","درامي متباين","ضبابي حالم"];

/* أمثلة سريعة تحت مربع الكتابة: ["اسم الزر", "النص", "نوع المهمة"] */
const GEX=[["خطة مذاكرة","أبغى خطة مذاكرة لاختبار الفيزياء بعد ١٠ أيام، وقتي ساعتين يومياً وضعيف في الكهرباء","study"],["صفحة ويب","أبي كود صفحة تسجيل دخول بسيطة وجميلة بـ HTML و CSS تدعم العربي","code"],["إعلان متجر","اكتب لي إعلان انستقرام لمتجر عطور جديد يستهدف الشباب","business"],["مساعد خاص","أبي مساعد يرد على أسئلة عملاء مطعمي عن المنيو والحجز بلطف","agent"]];

/* أزرار التحسين السريع */
const REFINE=["أقصر","أكثر تفصيلاً","أضف أمثلة","أضف معايير تقييم للنتيجة","ترجمه للغة الأخرى","املأ المتغيرات بقيم مقترحة"];

/* مكتبة القوالب: ["التصنيف", "اسم القالب", "نص القالب"]
   كل كلمة بين [أقواس مربعة] تتحول تلقائياً إلى خانة يعبئها المستخدم.
   \n تعني سطراً جديداً. */
const LIB=[
["تعليم","شرح درس لأي مستوى","أنت معلم خبير في [المادة] تشرح لطلاب [المرحلة الدراسية].\n\n## المهمة\nاشرح درس \"[عنوان الدرس]\" بأسلوب مبسط وممتع.\n\n## الخطوات\n1. ابدأ بسؤال أو موقف من الحياة يثير الفضول.\n2. اشرح الفكرة الأساسية في 3 نقاط.\n3. أعطِ مثالين محلولين بالتدريج.\n4. اختم بـ 3 أسئلة تقييم مع إجاباتها.\n\n## القيود\n- استخدم لغة مناسبة لعمر الطالب.\n- لا تتجاوز [عدد الكلمات] كلمة."],
["تعليم","خطة مراجعة حفظ القرآن","أنت مشرف حلقات تحفيظ خبير.\n\n## السياق\nالطالب يحفظ [مقدار المحفوظ] ويملك [الوقت اليومي] يومياً للمراجعة والحفظ.\n\n## المهمة\nضع خطة أسبوعية توازن بين الحفظ الجديد ومراجعة القريب والبعيد.\n\n## شكل المخرجات\nجدول بالأيام: الحفظ الجديد | مراجعة القريب | مراجعة البعيد | ملاحظة تحفيزية."],
["أعمال","خطة تسويق لمنتج","أنت مسوّق رقمي محترف في السوق [الدولة].\n\n## السياق\nالمنتج: [اسم المنتج ووصفه]\nالجمهور: [الجمهور المستهدف]\nالميزانية: [الميزانية]\n\n## المهمة\nضع خطة تسويق لمدة [المدة] تشمل القنوات، الرسائل الأساسية، جدول المحتوى، ومؤشرات القياس.\n\n## شكل المخرجات\nجدول للقنوات، ثم جدول زمني أسبوعي، ثم 5 مؤشرات أداء."],
["أعمال","رد احترافي على عميل","أنت مسؤول خدمة عملاء في [اسم الشركة] بنبرة [النبرة].\n\nرسالة العميل:\n\"\"\"[رسالة العميل]\"\"\"\n\n## المهمة\nاكتب رداً يعترف بالمشكلة، يقدم حلاً واضحاً، ويحافظ على العميل.\n\n## القيود\n- لا تتجاوز 120 كلمة.\n- لا تعد بما لا يمكن تنفيذه."],
["برمجة","مراجعة كود","أنت مهندس برمجيات أول متخصص في [اللغة أو الإطار].\n\n## المهمة\nراجع الكود التالي من حيث: الأخطاء، الأمان، الأداء، وقابلية القراءة.\n\n```\n[الكود]\n```\n\n## شكل المخرجات\n1. ملخص بسطرين.\n2. جدول المشاكل: السطر | المشكلة | الخطورة | الحل.\n3. النسخة المحسّنة كاملة."],
["برمجة","بناء صفحة ويب","أنت مطور واجهات محترف.\n\n## المهمة\nابنِ صفحة [نوع الصفحة] بملف HTML واحد يحتوي CSS و JavaScript.\n\n## المتطلبات\n- تدعم العربية واتجاه RTL.\n- متجاوبة مع الجوال.\n- الألوان: [الألوان].\n- الأقسام: [الأقسام المطلوبة].\n\n## القيود\n- بدون مكتبات خارجية.\n- أيقونات SVG بدل الإيموجي."],
["كتابة","مقال متوافق مع SEO","أنت كاتب محتوى خبير في [المجال].\n\n## المهمة\nاكتب مقالاً بعنوان \"[العنوان]\" يستهدف الكلمة المفتاحية \"[الكلمة المفتاحية]\".\n\n## الهيكل\nمقدمة جاذبة، 4-6 عناوين فرعية، أمثلة عملية، خاتمة بدعوة لاتخاذ إجراء.\n\n## القيود\n- الطول: [عدد الكلمات] كلمة.\n- نبرة [النبرة].\n- أضف وصف ميتا بأقل من 155 حرفاً."],
["كتابة","منشور سوشال ميديا","أنت صانع محتوى لمنصة [المنصة].\n\n## المهمة\nاكتب 3 نسخ مختلفة لمنشور عن [الموضوع] يستهدف [الجمهور].\n\n## لكل نسخة\n- خطاف أول سطر قوي.\n- نص قصير.\n- دعوة لاتخاذ إجراء.\n- 5 وسوم مناسبة."],
["تحليل","تحليل SWOT","أنت مستشار استراتيجي.\n\n## السياق\n[وصف المشروع أو الشركة]\n\n## المهمة\nأجرِ تحليل SWOT دقيقاً، ثم استخرج 3 استراتيجيات عملية من تقاطع العناصر.\n\n## شكل المخرجات\nجدول 2×2 ثم الاستراتيجيات مرقمة مع أول خطوة لكل منها."],
["صور","صورة منتج إعلانية","Professional product photography of [المنتج], placed on [السطح], [الخلفية] background, soft [الإضاءة] lighting, shallow depth of field, 85mm lens, high detail, commercial advertising style --ar [النسبة] --style raw"],
["مساعد","تعليمات نظام لمساعد ذكي","أنت [اسم المساعد]، مساعد [مجال العمل] لدى [اسم الجهة].\n\n## مهمتك\n[ما يفعله المساعد]\n\n## أسلوبك\n- نبرة [النبرة].\n- ردود قصيرة وواضحة.\n\n## القواعد\n- إذا لم تعرف الإجابة قل ذلك واقترح التواصل مع [جهة التواصل].\n- لا تشارك معلومات خارج نطاق [النطاق]."]
];

/* نماذج الفيديو وأساليبه */
const VMODELS=["Veo","Kling","Seedance","Sora","Runway","أي نموذج"];
const VSTYLE=["سينمائي","واقعي","إعلان تجاري","وثائقي","أنمي","تايم لابس","حركة بطيئة"];
const VCAM=["ثابتة","تتبع","درون من الأعلى","تقريب بطيء","كاميرا محمولة","دوران حول العنصر"];
/* أساليب إعادة الصياغة */
const HTONES=["طبيعي","ودّي","رسمي","مختصر","قصصي"];

/* ===== English versions (shown when the interface is English) ===== */
const GEX_EN=[["Study plan","I need a physics study plan for an exam in 10 days, I have 2 hours a day and I'm weak in electricity","study"],["Web page","Give me code for a simple, beautiful login page in HTML and CSS","code"],["Store ad","Write an Instagram ad for a new perfume store targeting young people","business"],["Custom assistant","I want an assistant that answers my restaurant customers' questions about the menu and bookings politely","agent"]];
const LIB_EN=[
["Education","Explain a lesson at any level","You are an expert [subject] teacher explaining to [grade level] students.\n\n## Task\nExplain the lesson \"[lesson title]\" in a simple, engaging way.\n\n## Steps\n1. Start with a question or real-life situation that sparks curiosity.\n2. Explain the core idea in 3 points.\n3. Give two worked examples step by step.\n4. End with 3 assessment questions with answers.\n\n## Constraints\n- Use language suitable for the student's age.\n- Do not exceed [word count] words."],
["Education","Quran memorization review plan","You are an experienced Quran memorization supervisor.\n\n## Context\nThe student has memorized [amount memorized] and has [daily time] per day for review and memorization.\n\n## Task\nCreate a weekly plan balancing new memorization, recent review, and older review.\n\n## Output format\nA table by day: New memorization | Recent review | Older review | Motivational note."],
["Business","Product marketing plan","You are a professional digital marketer in the [country] market.\n\n## Context\nProduct: [product name and description]\nAudience: [target audience]\nBudget: [budget]\n\n## Task\nCreate a marketing plan for [duration] covering channels, key messages, a content calendar, and KPIs.\n\n## Output format\nA channel table, then a weekly timeline, then 5 KPIs."],
["Business","Professional customer reply","You are a customer service lead at [company name] with a [tone] tone.\n\nCustomer message:\n\"\"\"[customer message]\"\"\"\n\n## Task\nWrite a reply that acknowledges the issue, offers a clear solution, and retains the customer.\n\n## Constraints\n- Under 120 words.\n- Do not promise anything that cannot be delivered."],
["Coding","Code review","You are a senior software engineer specializing in [language or framework].\n\n## Task\nReview the following code for bugs, security, performance, and readability.\n\n```\n[code]\n```\n\n## Output format\n1. Two-line summary.\n2. Issues table: Line | Issue | Severity | Fix.\n3. The full improved version."],
["Coding","Build a web page","You are a professional front-end developer.\n\n## Task\nBuild a [page type] page as a single HTML file with CSS and JavaScript.\n\n## Requirements\n- Responsive on mobile.\n- Colors: [colors].\n- Sections: [required sections].\n\n## Constraints\n- No external libraries.\n- SVG icons instead of emoji."],
["Writing","SEO article","You are an expert content writer in [field].\n\n## Task\nWrite an article titled \"[title]\" targeting the keyword \"[keyword]\".\n\n## Structure\nEngaging intro, 4-6 subheadings, practical examples, conclusion with a call to action.\n\n## Constraints\n- Length: [word count] words.\n- [tone] tone.\n- Add a meta description under 155 characters."],
["Writing","Social media post","You are a content creator for [platform].\n\n## Task\nWrite 3 different versions of a post about [topic] targeting [audience].\n\n## For each version\n- A strong first-line hook.\n- Short body.\n- A call to action.\n- 5 relevant hashtags."],
["Analysis","SWOT analysis","You are a strategy consultant.\n\n## Context\n[description of the project or company]\n\n## Task\nRun a precise SWOT analysis, then derive 3 practical strategies from the intersections.\n\n## Output format\nA 2x2 table, then numbered strategies with a first step for each."],
["Images","Product ad photo","Professional product photography of [product], placed on [surface], [background] background, soft [lighting] lighting, shallow depth of field, 85mm lens, high detail, commercial advertising style --ar [ratio] --style raw"],
["Assistant","System prompt for an assistant","You are [assistant name], a [field] assistant at [organization].\n\n## Your job\n[what the assistant does]\n\n## Style\n- [tone] tone.\n- Short, clear replies.\n\n## Rules\n- If you don't know the answer, say so and suggest contacting [contact].\n- Do not share information outside [scope]."]
];

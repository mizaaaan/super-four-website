/* ============================================================
   SUPER FOUR — EDITABLE CONTENT
   Prices, offers, services, gallery photos and the map link
   all live in this one file. Every page reads from here.
   ============================================================ */

/* ===== MAP LINK. Paste the shop's Google Maps link between the quotes (Share > Copy link).
   While it is empty, the location buttons ask for the location on WhatsApp instead. */
const MAP_URL='https://maps.app.goo.gl/weTSoj7bgRMmWDPa7';

/* ===== PHONE / WHATSAPP (digits only, with country code) ===== */
const WA='97460038642';

/* ===== OFFERS. The oil change price is confirmed; the A/C, brake and diagnostic prices are still DEMO. =====
   was: normal price (leave it out to show no discount), now: offer price (0 = FREE). hot: true highlights the card
   (the first "hot" offer is also shown on the home page).
   img: a photo name from the img/ folder. To remove an offer, delete its block.
   from: true shows "From" before the price (the price depends on a choice, like the oil).
   page: the address of the offer's own detail page (for example offers -> oil-change).
     If you add a new offer with a page, run python _build/build.py to make its page.
   intro, inc (what's included), steps, faq: the text on the detail page.
   photos: three photo names shown on the detail page (leave it out to show no photo strip). */
const OFFERS=[
 {page:'oil-change', img:'oil-wall', hot:true, now:70, from:true,
  options:'OILS',
  en:{tag:'Most popular', t:'Oil change package', items:['Engine oil (up to 4 litres)','New oil filter','Fitting labour included','Free 20-point check'],
   intro:'Engine oil, a new oil filter and the fitting labour in one price, plus a free 20-point check. Most cars are done while you wait.',
   inc:[['Engine oil, up to 4 litres','Genuine Toyota, Lexus, Nissan and Honda oils or QATOL, in the grade your engine needs.'],
        ['New oil filter','A filter that matches your car, fitted new every time.'],
        ['Fitting labour','Old oil drained, filter changed and new oil filled to the right level.'],
        ['Free 20-point check','Tyres, brakes, lights, fluids, battery, belts and more. We tell you what we find; nothing is done without your OK.']],
   steps:[['Oil and filter','We drain the old oil, fit the new filter and fill the new oil.'],['Check and go','We do the 20-point check and show you the results.']],
   faq:[['How long does it take?','Most cars are done while you wait. Call ahead and we will have the bay ready.'],
        ['My engine takes more than 4 litres.','The package covers up to 4 litres. If your engine needs more, we tell you the price of the extra oil before we start.'],
        ['Which oil is right for my car?','Your car manual lists the grade, for example 5W-30. Send us your car model and year on WhatsApp and we will recommend one.'],
        ['How often should I change the oil?','Follow your car service schedule. Many cars need it every 5,000 to 10,000 km, depending on the oil and how you drive.']]},
  ar:{tag:'الأكثر طلباً', t:'باقة تغيير الزيت', items:['زيت محرك (حتى 4 لتر)','فلتر زيت جديد','شامل أجرة التركيب','فحص مجاني لـ 20 نقطة'],
   intro:'زيت المحرك وفلتر زيت جديد وأجرة التركيب بسعر واحد، مع فحص مجاني لـ 20 نقطة. معظم السيارات تجهز وأنت تنتظر.',
   inc:[['زيت محرك حتى 4 لتر','زيوت تويوتا ولكزس ونيسان وهوندا الأصلية أو زيت قطول، بالدرجة التي يحتاجها محركك.'],
        ['فلتر زيت جديد','فلتر مناسب لسيارتك، نركّبه جديداً في كل مرة.'],
        ['أجرة التركيب','نسحب الزيت القديم ونغيّر الفلتر ونعبّئ الزيت الجديد بالمستوى الصحيح.'],
        ['فحص مجاني لـ 20 نقطة','الإطارات والفرامل والأضواء والسوائل والبطارية والسيور وغيرها. نخبرك بما نجده، ولا نعمل شيئاً بدون موافقتك.']],
   steps:[['الزيت والفلتر','نسحب الزيت القديم ونركّب الفلتر الجديد ونعبّئ الزيت الجديد.'],['الفحص والانطلاق','نقوم بفحص الـ 20 نقطة ونعرض عليك النتائج.']],
   faq:[['كم يستغرق الوقت؟','معظم السيارات تجهز وأنت تنتظر. اتصل مسبقاً لنجهّز لك المكان.'],
        ['محرك سيارتي يحتاج أكثر من 4 لتر.','الباقة تشمل حتى 4 لتر. إذا احتاج محركك أكثر، نخبرك بسعر الزيت الإضافي قبل البدء.'],
        ['ما الزيت المناسب لسيارتي؟','دليل السيارة يذكر الدرجة، مثل 5W-30. أرسل لنا نوع السيارة وسنة الصنع على واتساب وسننصحك.'],
        ['كل كم أغيّر الزيت؟','اتبع جدول صيانة سيارتك. كثير من السيارات تحتاجه كل 5,000 إلى 10,000 كم حسب نوع الزيت وطريقة القيادة.']]}},
 {page:'ac-service', img:'ac-recovery', was:250, now:199,
  photos:['ac-recovery','lift-car','lounge2'],
  en:{tag:'Summer offer', t:'A/C service', items:['A/C gas refill','New cabin (A/C) filter','Leak and cooling check'],
   intro:'A gas refill, a new cabin filter and a full cooling check, so your A/C blows cold again before the summer heat.',
   inc:[['A/C gas refill','The system is emptied and refilled with the right amount of gas on our A/C service machine.'],
        ['New cabin (A/C) filter','Cleaner air inside the car and a stronger air flow from the vents.'],
        ['Leak and cooling check','We check the system for leaks and measure the air temperature at the vents.']],
   steps:[['Gas and filter','We refill the gas and fit the new cabin filter.'],['Cooling test','We measure the cooling at the vents before you leave.']],
   faq:[['Why is my A/C not cold?','Low gas is the most common reason, often from a small leak. A blocked cabin filter or a weak fan can also reduce cooling. We check all of them.'],
        ['Is the price the same for every car?','Some cars need more gas than others. We confirm the price for your model on WhatsApp before you come.'],
        ['What if you find a leak?','We show you where it is and tell you the repair price. Nothing is done without your OK.']]},
  ar:{tag:'عرض الصيف', t:'صيانة المكيف', items:['تعبئة غاز المكيف','فلتر مكيف جديد','فحص التسريب والتبريد'],
   intro:'تعبئة غاز وفلتر مكيف جديد وفحص كامل للتبريد، ليعود مكيفك بارداً قبل حر الصيف.',
   inc:[['تعبئة غاز المكيف','نفرّغ النظام ونعبّئه بالكمية الصحيحة من الغاز بجهاز صيانة المكيفات.'],
        ['فلتر مكيف جديد','هواء أنظف داخل السيارة وتدفق أقوى من الفتحات.'],
        ['فحص التسريب والتبريد','نفحص النظام بحثاً عن أي تسريب ونقيس حرارة الهواء من الفتحات.']],
   steps:[['الغاز والفلتر','نعبّئ الغاز ونركّب فلتر المكيف الجديد.'],['اختبار التبريد','نقيس التبريد من الفتحات قبل أن تغادر.']],
   faq:[['لماذا مكيف سيارتي لا يبرّد؟','نقص الغاز هو السبب الأكثر شيوعاً، وغالباً بسبب تسريب بسيط. الفلتر المسدود أو ضعف المروحة قد يقللان التبريد أيضاً. نفحصها كلها.'],
        ['هل السعر نفسه لكل السيارات؟','بعض السيارات تحتاج غازاً أكثر من غيرها. نؤكد لك السعر حسب سيارتك على واتساب قبل حضورك.'],
        ['ماذا لو وجدتم تسريباً؟','نريك مكانه ونخبرك بسعر الإصلاح، ولا نعمل شيئاً بدون موافقتك.']]}},
 {page:'brake-care', img:'lift-car', was:260, now:199,
  photos:['lift-car','floor-jack','parts-boxes'],
  en:{tag:'Safety first', t:'Brake care', items:['Front brake pads fitted','Brake disc skimming','Brake fluid top-up'],
   intro:'New front brake pads, skimmed discs and a brake fluid top-up, for brakes that stop smooth and quiet.',
   inc:[['Front brake pads fitted','Quality pads that match your car, with the fitting labour included.'],
        ['Brake disc skimming','The front discs are machined flat to stop vibration and squeaking.'],
        ['Brake fluid top-up','Fluid topped up to the right level, and we check the lines for leaks.']],
   steps:[['Pads and discs','We fit the new pads and skim the discs.'],['Brake test','We test the brakes before you leave.']],
   faq:[['When do brake pads need changing?','Squeaking, a grinding sound, a longer stopping distance or a brake warning light are the usual signs.'],
        ['Can every disc be skimmed?','Only if it is still thick enough. If a disc is too thin, we tell you the price of new discs before we start.'],
        ['Are the rear brakes included?','The package covers the front brakes. Ask us on WhatsApp for a rear brake price.']]},
  ar:{tag:'سلامتك أولاً', t:'عناية بالفرامل', items:['تركيب فحمات أمامية','خراطة الديسكات','تعبئة زيت الفرامل'],
   intro:'فحمات فرامل أمامية جديدة وخراطة الديسكات وتعبئة زيت الفرامل، لفرامل توقف بنعومة وبدون أصوات.',
   inc:[['تركيب فحمات أمامية','فحمات بجودة عالية مناسبة لسيارتك، شاملة أجرة التركيب.'],
        ['خراطة الديسكات','نخرط الديسكات الأمامية لتصبح مستوية وتختفي الرجفة والصرير.'],
        ['تعبئة زيت الفرامل','نعبّئ الزيت للمستوى الصحيح ونفحص الخطوط من التسريب.']],
   steps:[['الفحمات والديسكات','نركّب الفحمات الجديدة ونخرط الديسكات.'],['اختبار الفرامل','نختبر الفرامل قبل أن تغادر.']],
   faq:[['متى أحتاج لتغيير الفحمات؟','الصرير أو صوت الاحتكاك أو طول مسافة التوقف أو ضوء تحذير الفرامل هي العلامات المعتادة.'],
        ['هل يمكن خراطة كل الديسكات؟','فقط إذا كانت سماكتها كافية. إذا كان الديسك رقيقاً نخبرك بسعر الديسكات الجديدة قبل البدء.'],
        ['هل الفرامل الخلفية مشمولة؟','الباقة تشمل الفرامل الأمامية. اسألنا على واتساب عن سعر الفرامل الخلفية.']]}},
 {page:'computer-diagnostic', img:'launch-cabinet', was:100, now:0,
  photos:['launch-cabinet','electrical-parts','reception'],
  en:{tag:'With any service', t:'Computer diagnostic', items:['Full Launch computer scan','Fault codes read and explained','Free with any paid service'],
   intro:'A full scan with our Launch diagnostic computer reads the fault codes from your car, and we explain them in plain words.',
   inc:[['Full Launch computer scan','Engine, gearbox, ABS, airbags and other systems, depending on the car.'],
        ['Fault codes read and explained','We tell you what each code means and what the car needs.'],
        ['Free with any paid service','The scan is 100 QAR on its own, and free when you have any paid service with us.']],
   steps:[['Computer scan','We connect the Launch computer and scan the car.'],['Plain-word report','We explain the faults and give you the repair price.']],
   faq:[['When does my car need a scan?','When a warning light comes on, the engine runs rough, or the car uses more fuel than usual.'],
        ['Is the scan free on its own?','On its own the scan is 100 QAR. It is free with any paid service.'],
        ['Can you clear the warning light?','Yes, after the fault is fixed, so the light does not come back.']]},
  ar:{tag:'مع أي خدمة', t:'فحص كمبيوتر', items:['فحص كامل بجهاز لانش','قراءة وشرح الأعطال','مجاناً مع أي خدمة مدفوعة'],
   intro:'فحص كامل بجهاز لانش يقرأ أكواد الأعطال من سيارتك، ونشرحها لك بكلمات بسيطة.',
   inc:[['فحص كامل بجهاز لانش','المحرك وناقل الحركة والـ ABS والوسائد الهوائية وأنظمة أخرى حسب السيارة.'],
        ['قراءة وشرح الأعطال','نخبرك ماذا يعني كل كود وما تحتاجه السيارة.'],
        ['مجاناً مع أي خدمة مدفوعة','الفحص وحده بـ 100 ريال، ومجاناً مع أي خدمة مدفوعة عندنا.']],
   steps:[['فحص الكمبيوتر','نوصل جهاز لانش ونفحص السيارة.'],['تقرير واضح','نشرح لك الأعطال ونعطيك سعر الإصلاح.']],
   faq:[['متى تحتاج سيارتي إلى فحص؟','عند ظهور ضوء تحذير، أو إذا كان المحرك غير منتظم، أو زاد استهلاك الوقود.'],
        ['هل الفحص مجاني وحده؟','الفحص وحده بـ 100 ريال، ومجاني مع أي خدمة مدفوعة.'],
        ['هل تمسحون ضوء التحذير؟','نعم، بعد إصلاح العطل حتى لا يعود الضوء.']]}},
];

/* ===== OILS on the oil change page — prices from the client's note, 23 December 2026 =====
   photo, brand, grade, brand in Arabic, package price in QAR (oil up to 4 L + matching filter + labour).
   No photo yet? Leave it as '' and the card shows the oil grade instead.
   The cheapest price here should match "now" of the oil change offer above. */
const OILS=[
 ['oil-qatol-20w50','QATOL Tierra ML','20W-50 SL','قطول تييرا ML',70],
 ['oil-qatol-5w30','QATOL Tierra ST','5W-30 SP','قطول تييرا ST',85],
 ['oil-nissan-20w50','Nissan','20W-50 SN','نيسان',100],
 ['oil-toyota-10w30','Toyota','10W-30 SN','تويوتا',105],
 ['','Toyota','20W-50','تويوتا',105],
 ['oil-honda','Honda','5W-30 SP Synthetic','هوندا',120],
 ['oil-lexus-5w40','Lexus','5W-40 SP Synthetic','لكزس',120],
 ['oil-nissan-5w30','Nissan','5W-30 SP Fully synthetic','نيسان',125],
 ['oil-toyota-5w30','Toyota','5W-30 SP Synthetic','تويوتا',130],
];

/* ===== PRICE LIST: [group, English name, Arabic name, price in QAR] =====
   groups: svc = Service, brk = Brakes & suspension, ele = Electrical,
           eng = Engine, A/C & diagnostics, tyr = Tyres & wheels */
const GROUPS=[
 {id:'svc',en:'Service',ar:'الصيانة الدورية'},
 {id:'brk',en:'Brakes & suspension',ar:'الفرامل والتعليق'},
 {id:'ele',en:'Electrical',ar:'الكهرباء'},
 {id:'eng',en:'Engine, A/C & diagnostics',ar:'المحرك والمكيف والفحص'},
 {id:'tyr',en:'Tyres & wheels',ar:'الإطارات والعجلات'},
];
const PRICES=[
 ['svc','Oil change','تغيير الزيت','30'],['svc','Air filter change','تغيير فلتر الهواء','30'],['svc','A/C (cabin) filter change','تغيير فلتر المكيف','60'],
 ['svc','Gearbox filter change','تغيير فلتر القير','150'],['svc','Spark plugs (6-cyl)','تغيير البواجي (6 سلندر)','80'],['svc','Spark plugs (8-cyl)','تغيير البواجي (8 سلندر)','100'],
 ['svc','Fan belt change','تغيير سير المروحة','100'],['svc','Timing belt change','تغيير سير التايمن','800'],
 ['brk','Front brake pads','تغيير فحمات الفرامل الأمامية','40'],['brk','Brake shoes','تغيير فحمات الهوب','100'],
 ['brk','Front shock absorbers','تغيير المساعدات الأمامية','150'],['brk','Rear shock absorbers','تغيير المساعدات الخلفية','150'],
 ['brk','Suspension bush (each)','تغيير بوش (للقطعة)','60'],
 ['brk','Brake disc skimming','خراطة الديسك','20'],['brk','Brake drum skimming','خراطة الهوب','20–50'],
 ['ele','Battery change','تغيير البطارية','30'],['ele','Electrical check','فحص الكهرباء','200'],['ele','Alternator (dynamo) change','تغيير الدينمو','150'],
 ['ele','Starter motor change','تغيير السلف','200–500'],['ele','Headlights change','تغيير الأنوار الأمامية','200'],['ele','Tail lights change','تغيير الأنوار الخلفية','100'],
 ['eng','Computer diagnostic check','فحص كمبيوتر','150'],['eng','Fuel injection check','فحص البخاخات','200'],['eng','A/C gas refill','تعبئة غاز المكيف','150'],
 ['eng','Radiator fan change','تغيير مروحة الرديتر','100'],['eng','Water pump change','تغيير طرمبة الماء','200'],['eng','Fuel pump change','تغيير طرمبة البنزين','200'],
 ['tyr','Wheel alignment','ضبط زوايا العجلات','150'],['tyr','Wheel balancing','وزن العجلات','20'],['tyr','Wheel balancing (stick-on weights)','وزن العجلات (ثقل لاصق)','30'],
 ['tyr','Puncture repair','تصليح بنشر','20'],['tyr','Puncture repair (patch)','تصليح بنشر (رقعة)','50'],['tyr','Tyre fitting','تركيب الإطار','10'],
];

/* ===== SERVICES: id, photo, [title, description, tags], and which price-list
   lines (English names from PRICES above) to show on the Services page ===== */
const SERVICES=[
 {id:'mechanical',img:'lift-van',prices:['Timing belt change','Fan belt change','Front brake pads','Front shock absorbers','Water pump change','Fuel pump change'],
  en:['Mechanical repair','Engine work, timing belts, fan belts, water and fuel pumps, brakes and suspension, done on two-post lifts.',['Timing belt','Brakes','Shock absorbers','Pumps']],
  ar:['الميكانيكا','أعمال المحرك، سير التايمن، سير المروحة، طرمبات الماء والوقود، الفرامل والتعليق على روافع بعمودين.',['سير التايمن','الفرامل','المساعدات','الطرمبات']]},
 {id:'electrical',img:'electrical-parts',prices:['Electrical check','Battery change','Alternator (dynamo) change','Starter motor change','Headlights change','Tail lights change'],
  en:['Auto electrical','Starters, alternators (dynamo), wiring faults, headlights and tail lights, batteries. Electricity is on our sign for a reason.',['Starter motor','Alternator','Lights','Battery']],
  ar:['كهرباء السيارات','السلف، الدينمو، أعطال الأسلاك، الأنوار الأمامية والخلفية والبطاريات. الكهرباء تخصصنا.',['السلف','الدينمو','الأنوار','البطارية']]},
 {id:'ac',img:'ac-recovery',prices:['A/C gas refill','A/C (cabin) filter change','Radiator fan change'],
  en:['A/C service','A/C gas refill, cabin filters, compressor and radiator-fan work, so you stay cool through the Qatar summer.',['A/C gas','Compressor','Cabin filter','Radiator fan']],
  ar:['صيانة المكيف','تعبئة غاز المكيف، فلتر المكيف، الكمبروسر ومروحة الرديتر، لتبقى مرتاحاً في صيف قطر.',['غاز المكيف','الكمبروسر','فلتر المكيف','مروحة الرديتر']]},
 {id:'diagnostics',img:'injector',prices:['Computer diagnostic check','Fuel injection check','Spark plugs (6-cyl)','Spark plugs (8-cyl)'],
  en:['Computer diagnostics','Launch scan tools read fault codes in minutes, and our injector bench tests and cleans fuel injectors.',['Computer check','Fuel injection','Check-engine light']],
  ar:['الفحص بالكمبيوتر','أجهزة لانش تقرأ الأعطال خلال دقائق، وجهاز البخاخات يفحص وينظف بخاخات الوقود.',['فحص كمبيوتر','فحص البخاخات','لمبة المحرك']]},
 {id:'tyres',img:'bay2',prices:['Wheel alignment','Wheel balancing','Puncture repair','Tyre fitting','Brake disc skimming','Brake drum skimming'],
  en:['Tyres & alignment','Wheel alignment, balancing, puncture repair, tyre fitting and brake disc or drum skimming.',['Alignment','Balancing','Punctures','Disc skimming']],
  ar:['الإطارات والزوايا','ضبط الزوايا، وزن العجلات، تصليح البنشر، تركيب الإطارات وخراطة الديسك والهوب.',['ضبط الزوايا','الوزن','البنشر','خراطة الديسك']]},
 {id:'oil',img:'parts-wall',prices:['Oil change','Air filter change','Gearbox filter change','A/C (cabin) filter change'],
  en:['Oil & quick service','Oil and filter changes with quality oils from our own shelves. Most cars are done while you wait.',['Engine oil','Oil filter','Air filter','Coolant']],
  ar:['الزيت والخدمة السريعة','تغيير الزيت والفلاتر بزيوت عالية الجودة من رفوفنا. معظم السيارات تنتهي وأنت تنتظر.',['زيت المحرك','فلتر الزيت','فلتر الهواء','ماء الرديتر']]},
];

/* ===== WORKSHOP GALLERY: [photo, layout class g1–g20, English caption, Arabic caption] ===== */
const GALLERY=[
 ['lift-car','g1','Car on the lift, parts wall behind','سيارة على الرافعة وجدار القطع خلفها'],
 ['oil-wall','g2','Engine oils in stock','زيوت المحركات متوفرة'],
 ['launch-cabinet','g3','Launch tool cabinet','خزانة عدد لانش'],
 ['lift-van2','g4','Van service on a two-post lift','صيانة فان على رافعة بعمودين'],
 ['injector','g5','Fuel-injector cleaning bench','جهاز تنظيف البخاخات'],
 ['bay2','g6','Two-post lift bay','بوابة الرافعة ذات العمودين'],
 ['oil-drain','g7','Oil drain unit','جهاز سحب الزيت'],
 ['fluids','g8','Coolant, oils and filters on the shelf','ماء رديتر وزيوت وفلاتر'],
 ['parts-boxes','g9','Genuine parts in their boxes','قطع أصلية في علبها'],
 ['used-parts','g10','Used parts wall','جدار القطع المستعملة'],
 ['pit-bay','g11','Inspection pit and lift bay','حفرة الفحص وبوابة الرافعة'],
 ['compressor','g12','Workshop air compressor','ضاغط الهواء في الورشة'],
 ['belts-shelf','g13','Pumps, pulleys and belts in stock','طرمبات وبكرات وسيور متوفرة'],
 ['floor-jack','g14','Heavy-duty floor jack','رافعة أرضية هيدروليكية'],
 ['gearbox-jack','g15','Gearbox jack for transmission work','رافعة الجير لأعمال ناقل الحركة'],
 ['engine-crane','g16','Engine crane for engine removal','ونش لرفع المكينة'],
 ['wipers','g17','Wiper blades for most cars','مساحات لمعظم السيارات'],
 ['mezz','g18','Workshop and office','الورشة والمكتب'],
 ['reception','g19','Service desk','مكتب الاستقبال'],
 ['lounge2','g20','Air-conditioned waiting room','صالة انتظار مكيّفة'],
];

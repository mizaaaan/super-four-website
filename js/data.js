/* ============================================================
   SUPER FOUR — EDITABLE CONTENT
   Prices, offers, services, gallery photos and the map link
   all live in this one file. Every page reads from here.
   ============================================================ */

/* ===== SHOP LOCATION. The pin on Google Maps (latitude, longitude).
   To move the pin: open Google Maps, long-press the shop, copy the two numbers shown.
   After changing them, run: python _build/build.py  (the page maps are built from these). */
const MAP_LAT=25.323414, MAP_LNG=51.47286;
/* The shop's Google Maps share link (opens the pin in the Maps app). */
const MAP_URL='https://maps.app.goo.gl/weTSoj7bgRMmWDPa7';
const MAP_DIR='https://www.google.com/maps/dir/?api=1&destination='+MAP_LAT+','+MAP_LNG;

/* ===== PHONE / WHATSAPP (digits only, with country code) ===== */
const WA='97460038642';

/* ===== OFFERS — DEMO CONTENT. Change prices here when the client confirms them. =====
   was: normal price, now: offer price (0 = FREE). hot: true highlights the card
   (the first "hot" offer is also shown on the home page).
   img: a photo name from the img/ folder. To remove an offer, delete its block. */
const OFFERS=[
 {img:'oil-wall', hot:true, was:180, now:129,
  en:{tag:'Most popular', t:'Oil change package', items:['Engine oil (up to 4 litres)','New oil filter','Fitting labour included','Free 20-point check']},
  ar:{tag:'الأكثر طلباً', t:'باقة تغيير الزيت', items:['زيت محرك (حتى 4 لتر)','فلتر زيت جديد','شامل أجرة التركيب','فحص مجاني لـ 20 نقطة']}},
 {img:'ac-recovery', was:250, now:199,
  en:{tag:'Summer offer', t:'A/C service', items:['A/C gas refill','New cabin (A/C) filter','Leak and cooling check']},
  ar:{tag:'عرض الصيف', t:'صيانة المكيف', items:['تعبئة غاز المكيف','فلتر مكيف جديد','فحص التسريب والتبريد']}},
 {img:'lift-car', was:260, now:199,
  en:{tag:'Safety first', t:'Brake care', items:['Front brake pads fitted','Brake disc skimming','Brake fluid top-up']},
  ar:{tag:'سلامتك أولاً', t:'عناية بالفرامل', items:['تركيب فحمات أمامية','خراطة الديسكات','تعبئة زيت الفرامل']}},
 {img:'launch-cabinet', was:100, now:0,
  en:{tag:'With any service', t:'Computer diagnostic', items:['Full Launch computer scan','Fault codes read and explained','Free with any paid service']},
  ar:{tag:'مع أي خدمة', t:'فحص كمبيوتر', items:['فحص كامل بجهاز لانش','قراءة وشرح الأعطال','مجاناً مع أي خدمة مدفوعة']}},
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

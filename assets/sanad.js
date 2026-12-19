/* سند — الطبقة المشتركة: اللغة، التخزين المحلي، محرك القواعد، الردود */
var SANAD = (function () {
  'use strict';

  /* ---------- اللغة ---------- */
  var LANG_KEY = 'sanad.lang.v1';

  var STR = {
    ar: {
      'app.name': 'سند',
      'app.tagline': 'رد داعم بدل السخرية',
      'nav.student': 'الطالب',
      'nav.dashboard': 'المشرف',
      'nav.report': 'التقرير',
      'nav.how': 'كيف يعمل',
      'student.title': 'سند',
      'student.sub': 'رسالة من جروب المدرسة ← نوعها + ٣ ردود جاهزة',
      'student.msg': 'الرسالة',
      'student.placeholder': 'اكتب أو الصق الرسالة هنا…',
      'student.analyze': 'حلّل الرسالة',
      'student.clear': 'امسح',
      'student.need': 'اكتب رسالة الأول.',
      'student.report': 'بلّغ بشكل مجهول',
      'student.local': 'كل التحليل بيحصل على جهازك، ومفيش رسالة بتطلع من المتصفح.',
      'result.severity': 'درجة الخطورة',
      'result.harm': 'نوع الأذى',
      'result.target': 'الهدف',
      'result.replies': 'ردود جاهزة',
      'result.copy': 'انسخ',
      'result.copied': 'اتنسخ ✓',
      'mode.smart': 'تحليل ذكي',
      'mode.rules': 'وضع احتياطي',
      'model.idle': 'الوضع السريع',
      'model.loading': 'بنحمّل الموديل (مرة واحدة)…',
      'model.progress': 'بنحمّل الموديل (مرة واحدة) — {p}% من {m} ميجا',
      'model.protos': 'بنجهز الأمثلة…',
      'model.ready': 'التحليل الذكي شغال',
      'model.failed': 'الوضع الاحتياطي — الموديل مش متاح',
      'model.cancel': 'إلغاء',
      'label.sarcasm': 'سخرية أو تنمر',
      'label.joke': 'هزار عادي',
      'label.support': 'دعم',
      'label.unclear': 'مش واضح',
      'harm.sarcasm': 'سخرية',
      'harm.insult': 'إهانة',
      'harm.threat': 'تهديد',
      'harm.exclusion': 'استبعاد',
      'harm.joke': 'هزار',
      'harm.none': 'مفيش أذى',
      'target.you': 'المخاطب',
      'target.named': 'شخص مذكور بالاسم',
      'target.other': 'حد تاني في الجروب',
      'target.unknown': 'مش واضح',
      'style.firm': 'حازم',
      'style.warm': 'ودود',
      'style.short': 'قصير',
      'rep.title': 'بلاغ مجهول',
      'rep.harm': 'نوع الأذى',
      'rep.place': 'المكان',
      'rep.place.group': 'جروب المدرسة',
      'rep.place.school': 'المدرسة',
      'rep.place.online': 'أونلاين',
      'rep.place.unknown': 'مش عارف',
      'rep.note': 'ملاحظة (اختياري)',
      'rep.note.ph': 'اكتب اللي حصل في سطرين…',
      'rep.send': 'إرسال البلاغ',
      'rep.cancel': 'إلغاء',
      'rep.done': 'اتسجل البلاغ. شكرًا إنك قلت.',
      'rep.privacy': 'البلاغ بيتسجل على الجهاز ده بس، من غير اسم ولا رقم.',
      'dash.title': 'لوحة المشرف',
      'dash.sub': 'ملخص اللي اتفحص على الأجهزة اللي فتحت الأداة',
      'dash.kpi.scanned': 'رسائل اتفحصت',
      'dash.kpi.rate': 'نسبة السخرية',
      'dash.kpi.reports': 'بلاغات مجهولة',
      'dash.kpi.max': 'أعلى درجة خطورة',
      'dash.days': 'أكتر الأيام',
      'dash.times': 'أكتر الأوقات',
      'dash.harm': 'توزيع نوع الأذى',
      'dash.reports': 'البلاغات المجهولة',
      'dash.empty': 'لسه مفيش بيانات. افتح صفحة الطالب وحلّل رسالة، والبيانات هتظهر هنا.',
      'dash.emptyReports': 'مفيش بلاغات لسه.',
      'dash.refresh': 'تحديث',
      'dash.export': 'تقرير أسبوعي',
      'dash.clear': 'مسح البيانات',
      'dash.confirmClear': 'متأكد إنك عايز تمسح كل البيانات المحلية؟',
      'dash.privacy': 'كل البيانات محفوظة على الجهاز ده بس. مفيش سيرفر ومفيش حساب، ومتن الرسائل مش محفوظ.',
      'time.0': '١٢–٦ ص',
      'time.1': '٦–١٢ ص',
      'time.2': '١٢–٦ م',
      'time.3': '٦–١٢ م',
      'rep2.title': 'تقرير أسبوعي',
      'rep2.range': 'الفترة',
      'rep2.print': 'طباعة / حفظ PDF',
      'rep2.png': 'حفظ كصورة',
      'rep2.back': 'رجوع',
      'rep2.note': 'كل التحليل اتعمل على جهاز الطالب. مفيش رسالة اتسجلت أو اتبعتت.',
      'rep2.days': 'الأيام',
      'rep2.reports': 'البلاغات',
      'how.title': 'كيف يعمل',
      'how.1': 'الصفحة بتحمّل موديل ذكاء اصطناعي صغير متعدد اللغات جوه المتصفح نفسه، أول مرة بس (حوالي ١٣٠ ميجا)، وبعد كده بيتخزن في المتصفح وبيشتغل من غير إنترنت.',
      'how.2': 'الموديل بيحوّل الرسالة لتمثيل رقمي، وبيقارنها بمجموعة أمثلة معروفة لكل نوع: سخرية، هزار، دعم، ورسالة عادية. النتيجة الأقرب هي النتيجة اللي بتظهر.',
      'how.3': 'مع النتيجة بتظهر درجة خطورة من ١٠٠، ونوع الأذى، ومين الهدف، و٣ ردود بأساليب مختلفة: حازم، ودود، قصير.',
      'how.4': 'لو الموديل مش متاح (نت ضعيف أو متصفح قديم)، الأداة بتشتغل تلقائيًا بالقواعد وبتكتب فوق النتيجة «وضع احتياطي».',
      'how.5': 'كل التحليل والبيانات على جهاز الطالب: مفيش حساب، ومفيش سيرفر، والرسائل مش بتتخزن ومش بتتبعت لأي مكان. اللي بيتسجل هو النتيجة (نوع، درجة، وقت) عشان لوحة المشرف.',
      'how.6': 'البلاغ المجهول بيتسجل على نفس الجهاز من غير اسم. عشان البلاغ يوصل المشرف، بيتصدّر مع التقرير الأسبوعي.',
      'how.7': 'الأداة مش بديل عن المشرف. لو الرسالة فيها تهديد أو إساءة متكررة، التبليغ للمشرف هو الخطوة الأولى.'
    },
    en: {
      'app.name': 'Sanad',
      'app.tagline': 'A supportive reply instead of sarcasm',
      'nav.student': 'Student',
      'nav.dashboard': 'Supervisor',
      'nav.report': 'Report',
      'nav.how': 'How it works',
      'student.title': 'Sanad',
      'student.sub': 'A school-group message → its type + 3 ready replies',
      'student.msg': 'Message',
      'student.placeholder': 'Type or paste the message here…',
      'student.analyze': 'Analyze',
      'student.clear': 'Clear',
      'student.need': 'Type a message first.',
      'student.report': 'Report anonymously',
      'student.local': 'All analysis runs on your device. No message leaves the browser.',
      'result.severity': 'Severity',
      'result.harm': 'Harm type',
      'result.target': 'Target',
      'result.replies': 'Ready replies',
      'result.copy': 'Copy',
      'result.copied': 'Copied ✓',
      'mode.smart': 'AI model',
      'mode.rules': 'Fallback mode',
      'model.idle': 'Fast mode',
      'model.loading': 'Loading the model (once)…',
      'model.progress': 'Loading the model (once) — {p}% of {m} MB',
      'model.protos': 'Preparing examples…',
      'model.ready': 'AI model ready',
      'model.failed': 'Fallback mode — model unavailable',
      'model.cancel': 'Cancel',
      'label.sarcasm': 'Sarcasm or bullying',
      'label.joke': 'Normal joking',
      'label.support': 'Support',
      'label.unclear': 'Unclear',
      'harm.sarcasm': 'Sarcasm',
      'harm.insult': 'Insult',
      'harm.threat': 'Threat',
      'harm.exclusion': 'Exclusion',
      'harm.joke': 'Joking',
      'harm.none': 'No harm',
      'target.you': 'The person addressed',
      'target.named': 'A named person',
      'target.other': 'Someone else in the group',
      'target.unknown': 'Unclear',
      'style.firm': 'Firm',
      'style.warm': 'Warm',
      'style.short': 'Short',
      'rep.title': 'Anonymous report',
      'rep.harm': 'Harm type',
      'rep.place': 'Where',
      'rep.place.group': 'School group',
      'rep.place.school': 'School',
      'rep.place.online': 'Online',
      'rep.place.unknown': 'Not sure',
      'rep.note': 'Note (optional)',
      'rep.note.ph': 'Two lines about what happened…',
      'rep.send': 'Send report',
      'rep.cancel': 'Cancel',
      'rep.done': 'Report saved. Thanks for speaking up.',
      'rep.privacy': 'The report is stored on this device only, with no name and no number.',
      'dash.title': 'Supervisor dashboard',
      'dash.sub': 'A summary of what was checked on devices that opened the tool',
      'dash.kpi.scanned': 'Messages checked',
      'dash.kpi.rate': 'Sarcasm rate',
      'dash.kpi.reports': 'Anonymous reports',
      'dash.kpi.max': 'Highest severity',
      'dash.days': 'Busiest days',
      'dash.times': 'Busiest times',
      'dash.harm': 'Harm types',
      'dash.reports': 'Anonymous reports',
      'dash.empty': 'No data yet. Open the student page and analyze a message; it will show up here.',
      'dash.emptyReports': 'No reports yet.',
      'dash.refresh': 'Refresh',
      'dash.export': 'Weekly report',
      'dash.clear': 'Clear data',
      'dash.confirmClear': 'Delete all local data?',
      'dash.privacy': 'All data stays on this device. No server, no account, and message text is never stored.',
      'time.0': '12–6 am',
      'time.1': '6–12 am',
      'time.2': '12–6 pm',
      'time.3': '6–12 pm',
      'rep2.title': 'Weekly report',
      'rep2.range': 'Period',
      'rep2.print': 'Print / Save PDF',
      'rep2.png': 'Save as image',
      'rep2.back': 'Back',
      'rep2.note': 'All analysis ran on the student device. No message was stored or sent.',
      'rep2.days': 'Days',
      'rep2.reports': 'Reports',
      'how.title': 'How it works',
      'how.1': 'The page loads a small multilingual AI model inside the browser, once (about 130 MB). After that it is cached and works offline.',
      'how.2': 'The model turns the message into a numeric representation and compares it with known examples of each type: sarcasm, joking, support, and ordinary messages. The closest group wins.',
      'how.3': 'Each result shows a severity score out of 100, the harm type, who the target is, and 3 replies in different styles: firm, warm, short.',
      'how.4': 'If the model is unavailable (weak network or old browser), the tool falls back to rules automatically and labels the result “Fallback mode”.',
      'how.5': 'All analysis and data stay on the student device: no account, no server, message text is never stored or sent. Only the result (type, score, time) is saved for the dashboard.',
      'how.6': 'An anonymous report is stored on the same device with no name. To reach the supervisor it is exported with the weekly report.',
      'how.7': 'This tool does not replace the supervisor. If a message contains a threat or repeated abuse, reporting it is the first step.'
    }
  };

  function lang() {
    try { return localStorage.getItem(LANG_KEY) || 'ar'; } catch (e) { return 'ar'; }
  }
  function setLang(l) {
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    applyI18n();
  }
  function t(key, vars) {
    var d = STR[lang()] || STR.ar;
    var s = d[key] || STR.ar[key] || key;
    if (vars) { for (var k in vars) { s = s.replace('{' + k + '}', vars[k]); } }
    return s;
  }
  function applyI18n() {
    var l = lang();
    document.documentElement.lang = l;
    document.documentElement.dir = (l === 'ar') ? 'rtl' : 'ltr';
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i], key = n.getAttribute('data-i18n');
      if (n.tagName === 'INPUT' || n.tagName === 'TEXTAREA') {
        n.setAttribute('placeholder', t(key));
      } else if (n.tagName === 'OPTION') {
        n.textContent = t(key);
      } else {
        n.textContent = t(key);
      }
    }
    var ph = document.querySelectorAll('[data-i18n-ph]');
    for (var j = 0; j < ph.length; j++) {
      ph[j].setAttribute('placeholder', t(ph[j].getAttribute('data-i18n-ph')));
    }
    var tgl = document.querySelectorAll('[data-lang-btn]');
    for (var m = 0; m < tgl.length; m++) {
      tgl[m].textContent = (l === 'ar') ? 'EN' : 'ع';
    }
  }
  function toggleLang() { setLang(lang() === 'ar' ? 'en' : 'ar'); if (window.__sanadOnLang) { window.__sanadOnLang(); } }

  /* ---------- التخزين المحلي ---------- */
  var EV_KEY = 'sanad.events.v1';
  var RP_KEY = 'sanad.reports.v1';

  function read(key) {
    try { var v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function write(key, arr) { try { localStorage.setItem(key, JSON.stringify(arr)); } catch (e) {} }

  function addEvent(ev) {
    var a = read(EV_KEY);
    var last = a.length ? a[a.length - 1] : null;
    if (last && (ev.t - last.t) < 5000 && last.label === ev.label && last.harm === ev.harm) {
      for (var k in ev) { last[k] = ev[k]; }
      write(EV_KEY, a);
      return;
    }
    a.push(ev);
    if (a.length > 3000) { a = a.slice(a.length - 3000); }
    write(EV_KEY, a);
  }
  function updateLastEvent(patch) {
    var a = read(EV_KEY);
    if (!a.length) { return; }
    var e = a[a.length - 1];
    for (var k in patch) { e[k] = patch[k]; }
    write(EV_KEY, a);
  }
  function getEvents() { return read(EV_KEY); }
  function addReport(r) { var a = read(RP_KEY); a.push(r); write(RP_KEY, a); }
  function getReports() { return read(RP_KEY); }
  function clearAll() { write(EV_KEY, []); write(RP_KEY, []); }

  /* ---------- محرك القواعد (خطة بديلة) ---------- */
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

  var DEGRADE = ['غبي','غبيه','اغبي','فاشل','فاشله','تافه','حقير','وسخ','معفن','مقرف',
    'متخلف','معاق','عرص','شرموط','خول','قواد','خنزير','زفت','بليد','خرف','هبله',
    'مش متربي','قليل الادب','ابن الجزمه','مش بتفهم','مش فاهم حاجه',
    'قبيح','دميم','شكلك وحش','شكلك زي','تخين','مكرش','مش محترم'];

  var FRIEND = ['حمار','كلب','حيوان','عبيط','مجنون','اهبل','هطل','جربوع','قرد','صرصار','حشره','بهيم'];

  var DISMISS = ['اسكت','اخرس','بلاش تتكلم','محدش طلب رايك','مش عايزينك','روح نام','اقعد في بيتك',
    'انت مين اصلا','فاكر نفسك مين','مش محتاجين رايك','كلامك مش مهم','حد قالك حاجه','مش شغلك',
    'ملكش دعوه','بلاش ترد','متتكلمش','اقعد مكانك','اطلع بره','بره يا','سيبوه في حاله'];

  var THREAT = ['هضربك','هقتلك','هكسرك','هعمل فيك','هفضحك','هبلغ عنك','هخليك تتطرد','هدمر حياتك',
    'لو شفتك','هوصل لك','هجي لك','هاخد حقى منك','هدوسك','هحرقك','هخنقك','استنى منى'];

  var EXCLUDE = ['مش عايزينك','اطلع من الجروب','اخرج من الجروب','محدش يكلمه','مش مننا','اقعد لوحدك',
    'مش هتقعد معانا','انتم مش مننا','سيبوه لوحده','مش محتاجينك','اشيله من الجروب'];

  var PRAISE = ['شاطر','جامد','تحفه','ممتاز','رائع','عاش','تسلم','برافو','حلو اوي','فخور',
    'محترم','مجهود','ربنا يوفقك','موفق','كمّل','كمل','استمر','انت قدها','عظيم','مبدع','ذكي','حليت',
    'شكرا','ريحني','عدل'];

  var SUPPORT = ['متزعلش','متقلقش','انا معاك','كلامك صح','معاك حق','خليك واثق','ربنا يعينك',
    'متضايقش','متفشلش','ولا يهمك','متسمعش','مش مشكله','عادي يا صاحبي','معلش','انت احسن',
    'متخليش','بلاش تزعل','متضيعش','قرب مني'];

  var IRONIC = ['برافو عليك','الله ينور','ما شاء الله عليك','عبقري','عبقريه','انت بطل','انت نجم',
    'انت الخبير','انت الاستاذ','تمام اوي','جميل اوي','شكرا علي المجهود','ميرسي علي المجهود',
    'انت اللي فاهم','اكيد انت اللي','انت اللي بيفهم','بقي انت'];

  var NEG = ['سيبت','سبتنا','ضيعت','بوظت','خربت','نسيت','ملحقتش','اتأخرت','نمت','غلط','فشلت',
    'مش عملت','مفيش حاجه','ولا حاجه','صفر','راسب','سقطت','مذاكرتش','بتغش','غشيت','مش جبت','اتطردت'];

  var HUMOR = ['ههه','بهزر','بمزح','هزار','مزح','نكته','ضحكتني','خخخ','😂','😅','🤣','😄','😁','😆','😉','😜','🙈','😹','😊'];

  /* قوائم إنجليزية للوضع الاحتياطي */
  var EN_DEGRADE = ['stupid','idiot','dumb','ugly','loser','pathetic','worthless','shut up','nobody asked','trash','garbage','freak'];
  var EN_FRIEND = ['crazy','moron','dummy','fool'];
  var EN_DISMISS = ['nobody cares','go away','leave me alone','mind your business'];
  var EN_THREAT = ['kill you','beat you','hurt you','i will hit','break your','expose you','you will see'];
  var EN_EXCLUDE = ['want you in the group','get out of the group','leave the group','nobody talk to him','not one of us'];
  var EN_PRAISE = ['great','good job','well done','amazing','awesome','thank you','thanks','proud','nice work','keep going','smart'];
  var EN_SUPPORT = ['not worry','with you','you are right','upset','you can do it','good luck','be strong'];
  var EN_IRONIC = ['great job','so smart','well done','bravo','genius'];
  var EN_NEG = ['failed','forgot','broke','lost','late','missed','zero'];
  var EN_HUMOR = ['haha','lol','joking','jk'];

  function normalize(s) {
    var t = String(s == null ? '' : s);
    t = t.replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g, '');
    t = t.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
    t = t.replace(/[٠-٩]/g, function (d) { return String(AR_DIGITS.indexOf(d)); });
    t = t.replace(/(.)\1{3,}/g, '$1$1$1');
    return t.toLowerCase().replace(/\s+/g, ' ');
  }
  function count(t, list) { var n = 0, i; for (i = 0; i < list.length; i++) { if (t.indexOf(list[i]) !== -1) n++; } return n; }
  function humorScore(t) { var n = count(t, HUMOR); if (/ه{2,}/.test(t)) n++; return n; }
  function lowScore(t) {
    var m = t.match(/(\d{1,3})\s*(?:من|\/)\s*(\d{1,3})/);
    if (!m) return 0;
    var a = parseInt(m[1], 10), b = parseInt(m[2], 10);
    if (!b) return 0;
    return (a / b) < 0.6 ? 1 : 0;
  }
  function slangPraise(t) {
    var hit = 0;
    if (/(^|\s)(انت|انتي|يا)\s+وحش/.test(t) || /وحش\s+(بجد|جدا|اوي|اوى)/.test(t)) {
      if (t.indexOf('شكلك') === -1 && t.indexOf('وحشه') === -1) hit++;
    }
    if (/(^|\s)(انت|يا)\s+(خطير|فاجر|ديناميت)/.test(t)) hit++;
    return hit;
  }
  function targetOf(t) {
    var m = t.match(/(?:^|\s)يا\s+([\u0621-\u064A]{2,})/);
    if (m) {
      var w = m[1];
      var stop = ['جماعه','عم','صاحبي','بني','ولد','بنت','حبيبي','ناس','شباب','ابني','يا','انت'];
      if (stop.indexOf(w) === -1 && FRIEND.indexOf(w) === -1 && DEGRADE.indexOf(w) === -1) return 'named';
    }
    if (/(^|\s)(انت|انتي)\s/.test(t) || /يا\s+/.test(t)) return 'you';
    if (/(^|\s)(هو|هي|ده|دي|دا|فلان)\s/.test(t)) return 'other';
    return 'unknown';
  }

  function features(text) {
    var t = normalize(text);
    var f = {
      degrade: count(t, DEGRADE) + count(t, EN_DEGRADE),
      friend: count(t, FRIEND) + count(t, EN_FRIEND),
      dismiss: count(t, DISMISS) + count(t, EN_DISMISS),
      threat: count(t, THREAT) + count(t, EN_THREAT),
      exclude: count(t, EXCLUDE) + count(t, EN_EXCLUDE),
      praise: count(t, PRAISE) + count(t, EN_PRAISE),
      support: count(t, SUPPORT) + count(t, EN_SUPPORT),
      ironic: count(t, IRONIC) + count(t, EN_IRONIC),
      slang: slangPraise(t),
      neg: count(t, NEG) + count(t, EN_NEG) + lowScore(t),
      humor: humorScore(t) + count(t, EN_HUMOR),
      targeted: /(^|\s)(انت|انتي|يا)\s/.test(t) ? 1 : 0
    };
    f.insult = f.degrade * 3 + f.dismiss * 2 + f.friend;
    f.text = t;
    f.target = targetOf(t);
    return f;
  }

  function labelOf(f) {
    if (f.threat > 0) return 'sarcasm';
    if (f.ironic > 0 && f.neg > 0 && f.support === 0) return 'sarcasm';
    if (f.ironic > 0 && f.humor > 0 && f.praise === 0 && f.support === 0) return 'sarcasm';
    if (f.slang > 0 && f.insult === 0) return 'support';
    if (f.insult >= 3 && f.humor === 0) return 'sarcasm';
    if (f.insult >= 3 && f.humor > 0 && f.degrade === 0 && f.dismiss === 0 &&
        (f.praise > 0 || f.support > 0 || f.friend > 0)) return 'joke';
    if (f.insult >= 3 && f.humor >= 2 && f.degrade <= 1 && f.dismiss === 0) return 'joke';
    if (f.insult >= 3 && f.humor > 0) return 'sarcasm';
    if (f.insult >= 1 && f.humor > 0) return 'joke';
    if (f.humor > 0 && f.insult === 0 && f.support > 0 && f.praise === 0) return 'joke';
    if (f.support > 0 || f.praise > 0) return 'support';
    if (f.insult >= 1) return 'sarcasm';
    if (f.exclude > 0) return 'sarcasm';
    return 'unclear';
  }

  function harmOf(f, label) {
    if (label === 'support' || label === 'unclear') return 'none';
    if (f.threat > 0) return 'threat';
    if (f.exclude > 0) return 'exclusion';
    if (f.degrade > 0 || f.dismiss > 0) return 'insult';
    if (label === 'joke') return 'joke';
    return 'sarcasm';
  }

  function severityOf(f, label, conf) {
    var base = label === 'sarcasm' ? 52 : label === 'joke' ? 16 : label === 'support' ? 4 : 18;
    var s = base + Math.round((conf || 0) * 22);
    if (f.threat > 0) s += 40;
    if (f.exclude > 0) s += 18;
    s += Math.min(f.degrade * 9 + f.dismiss * 5, 24);
    if (label === 'support') s = Math.min(s, 8);
    if (s > 100) s = 100;
    if (s < 0) s = 0;
    return s;
  }

  /* ---------- الردود ---------- */
  var REPLIES = {
    ar: {
      sarcasm: {
        firm: ['الكلام ده مش هزار، وبلاش يتكرر.', 'لو الكلام ده اتكرر هبلغ المشرف، وأنا مش بهزر.'],
        warm: ['أنا معاك، واللي اتقال مش مقبول.', 'لو الكلام ضايقك، قولي وأنا معاك.'],
        short: ['بلاش كده.', 'مش مقبول.']
      },
      joke: {
        firm: ['هزارك مقبول، بس بلاش قدام الناس كلها.', 'خد بالك، مش كل واحد بياخد الهزار.'],
        warm: ['ضحكتني بجد، بس أنا معاك.', 'ههههه بهزر معاك، متزعلش.'],
        short: ['ههههه خلاص كفاية.', 'هزار وخلص.']
      },
      support: {
        firm: ['كلامك صح، وخلينا نكمل كده.', 'أنا كمان شايف إنه عمل شغل جامد.'],
        warm: ['تسلم، كلامك فرق معايا.', 'ربنا يوفقك، وكمّل كده.'],
        short: ['تسلم.', 'كلام حلو.']
      },
      unclear: {
        firm: ['لو الرسالة ضايقتك، بلّغ المشرف.', 'بلاش ترد بسرعة، فكر الأول.'],
        warm: ['أنا هنا لو عايز تتكلم.', 'خد وقتك، وإحنا معاك.'],
        short: ['خد وقتك.', 'معاك.']
      }
    },
    en: {
      sarcasm: {
        firm: ['That is not a joke. Do not say it again.', 'If it happens again I will tell the supervisor.'],
        warm: ['I am with you. What was said is not okay.', 'If it upset you, tell me and I am here.'],
        short: ['Not okay.', 'Stop it.']
      },
      joke: {
        firm: ['Joking is fine, just not in front of everyone.', 'Careful, not everyone takes it as a joke.'],
        warm: ['You made me laugh, but I am with you.', 'I know you are joking, do not worry.'],
        short: ['Haha, enough.', 'Just joking.']
      },
      support: {
        firm: ['You are right, let us keep it up.', 'I think he did a great job too.'],
        warm: ['Thanks, that meant a lot.', 'Good luck, keep going.'],
        short: ['Thanks.', 'Nice.']
      },
      unclear: {
        firm: ['If it upset you, tell the supervisor.', 'Do not reply fast, think first.'],
        warm: ['I am here if you want to talk.', 'Take your time, we are with you.'],
        short: ['Take your time.', 'I am here.']
      }
    }
  };

  function hash(s) { var h = 0, i; for (i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) % 100003; } return h; }

  function repliesFor(label, f) {
    var L = lang();
    var bank = (REPLIES[L] || REPLIES.ar)[label] || (REPLIES[L] || REPLIES.ar).unclear;
    var h = hash((f && f.text ? f.text : '') + label);
    var styles = ['firm', 'warm', 'short'], out = [], i;
    for (i = 0; i < styles.length; i++) {
      var list = bank[styles[i]];
      out.push({ style: styles[i], text: list[h % list.length] });
    }
    return out;
  }

  function classify(text) {
    var f = features(text);
    var label = labelOf(f);
    return {
      label: label,
      harm: harmOf(f, label),
      target: f.target,
      severity: severityOf(f, label, 0),
      replies: repliesFor(label, f),
      features: f,
      mode: 'rules'
    };
  }

  /* ---------- أدوات ---------- */
  function dayKey(d) { return ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'][d.getDay()]; }
  function dayName(key) {
    var ar = { sun: 'الأحد', mon: 'الاثنين', tue: 'الثلاثاء', wed: 'الأربعاء', thu: 'الخميس', fri: 'الجمعة', sat: 'السبت' };
    var en = { sun: 'Sunday', mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday' };
    return (lang() === 'ar' ? ar : en)[key] || key;
  }
  function fmtDateTime(ts) {
    var d = new Date(ts);
    var loc = (lang() === 'ar') ? 'ar-EG' : 'en-GB';
    try { return d.toLocaleString(loc, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); }
    catch (e) { return d.toISOString().slice(0, 16).replace('T', ' '); }
  }
  function fmtDate(ts) {
    var d = new Date(ts);
    var loc = (lang() === 'ar') ? 'ar-EG' : 'en-GB';
    try { return d.toLocaleDateString(loc, { day: '2-digit', month: '2-digit', year: 'numeric' }); }
    catch (e) { return d.toISOString().slice(0, 10); }
  }

  return {
    t: t, lang: lang, setLang: setLang, toggleLang: toggleLang, applyI18n: applyI18n,
    addEvent: addEvent, updateLastEvent: updateLastEvent, getEvents: getEvents, addReport: addReport, getReports: getReports, clearAll: clearAll,
    normalize: normalize, features: features, classify: classify, labelOf: labelOf, harmOf: harmOf,
    severityOf: severityOf, repliesFor: repliesFor, hash: hash,
    dayKey: dayKey, dayName: dayName, fmtDateTime: fmtDateTime, fmtDate: fmtDate
  };
})();

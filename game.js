/* ============================================================
   عدّل الأسماء هنا بس — وبتتغيّر في اللعبة كلها
   ============================================================ */
var CONFIG = {
  boyName:  "محمد",   // اسم الشاب
  girlName: "نور"     // اسم البنت
};
/* ============================================================ */

var B = CONFIG.boyName, G = CONFIG.girlName;

/* ============================================================
   عدّل كل الكلام والحوارات والأسئلة والاختيارات هنا بس
   - غيّر النص اللي بين علامتي التنصيص فقط.
   - {boy} تعني اسم الشاب من CONFIG، و{girl} تعني اسم البنت.
   - لا تحذف الفواصل أو الأقواس، ولا تغيّر أسماء الخانات الإنجليزية.
   ============================================================ */
var TEXTS = {
  pageTitle: "لعبة نهاية السنة — {boy} و{girl}",
  narrator: "الراوي",
  scenes: {
    intro: "ليلة نهاية السنة",
    bedroom: "غرفة النوم — حضن دافئ",
    kitchen: "المطبخ",
    forest: "برا البيت"
  },
  common: {
    whisper: "همس لها…",
    keepPlayingHair: "كمل العب بشعري",
    sweetWords: "كلمتين حلوتين…",
    replyToHer: "رد عليها…",
    askedHer: "سألها…",
    quietMoment: "لحظة هادئة…",
    wentOutside: "طلعوا برا البيت…",
    cameCloser: "قرّب منها…",
    closeSlowly: "قرّب منها شوي شوي…"
  },
  intro: {
    title: "ليلة نهاية السنة",
    names: "{boy} ونوني",
    text: "قصة صغيرة دافئة قبل ما تخلص السنة…",
    start: "نبدأ سوا ♥"
  },
  bedroom1: {
    text: "آخر ليلة في السنة… البيت هادئ، والأنوار خفيفة. {boy} و{girl} تحت البطانية بملابس النوم، حضن دافئ ونوم هادئ، وهو يلعب بشعرها بلطف.",
    next: "وبعدين؟"
  },
  bedroom2: {
    text: "نامي ي نوني… أنا جنبك، وما راح أتحرك. السنة تخلص وإنتِ أقرب شي لقلبي."
  },
  comfortable: {
    question: "أنتِ مرتاحة ي نوني؟",
    stay: {
      label: "مرة مرتاحة… لا تتحرك",
      reply: "مرة مرتاحة… حضنك أدفى مكان بالدنيا، لا تتحرك أبدًا.",
      next: "ابتسم {boy}…",
      response: "خلاص، أنا قاعد مكاني طول الليل. راحتك عندي قبل نومي."
    },
    closer: {
      label: "قرّب أكثر شوي",
      reply: "قرّب أكثر شوي… أبغى أسمع نبض قلبك.",
      response: "قربت… سامعة؟ كل نبضة تقول اسمك ي نوني."
    },
    awake: {
      label: "مرتاحة، بس لا تنام قبلي",
      reply: "مرتاحة مرة، بس لا تنام قبلي… خلّيك صاحي معي شوي.",
      next: "ضحك بخفة…",
      response: "ماانام قبلك أبدا، انا حارس نومك ، نامي وإنتي متطمنة"
    }
  },
  hair: {
    question: "تحبين أكمل ألعب بشعرك لين تنامين؟",
    keepGoing: {
      label: "أي، كمل… يهدّيني",
      reply: "أي كمل… لمستك على شعري تهدّيني وتنسّيني تعب السنة كلها."
    },
    favorite: {
      label: "شعري صار لعبتك المفضلة؟",
      reply: "شعري صار لعبتك المفضلة ي بابا؟",
      response: "إنتِ كلّك المفضلة عندي، وشعرك بس العذر عشان أقرّب منك."
    },
    sweet: {
      label: "كمل بس احكي لي شي حلو"
    }
  },
  sweetWords: {
    text: "ي نوني.. انت أحلى شي هالسنه، وأحلى ما أتمناه للسنة الجاية. وجودك جنبي يكفيني عن الدنيا كلها.",
    next: "يناظرها بحب"
  },
  wakeUp: {
    text: "محمد كلامك صحاني من النوم وجوعانه كثير 🥺 اطبخ لي ب مناسبة نهاية السنه",
    next: "المطبخ"
  },
  toKitchen: {
    text: "أخذ محمد نور وحملها، ومشى فيها للمطبخ بهدوء.. و على الطاولة كيكة فراولة تنتظرهم",
    next: "المطبخ"
  },
  feed: {
    text: "قرّب {boy} الملعقة من فمها بيده، وقال: «افتحي فمك ي نوني…» وأكّلها {food} وهو يطالع عيونها.",
    next: "ذاقتها…"
  },
  feedChocolate: {
    text: "القطار جاا تشو تشو.. افتحي فمك ينوني",
    next: "ذاقتها…"
  },
  feedPotato: {
    text: "قرب محمد البطاطس من فمها بيده وقال ب قلبه ياليت تأكل إصبعي معها عشان أكلها",
    next: "ذاقتها…"
  },
  feedPasta: {
    text: "لفّ {boy} المكرونة على الشوكة وقرّبها من فمها، وقال: «افتحي فمك ي نوني…» وأكّلها {food} وهو يطالع عيونها.",
    next: "ذاقتها…"
  },
  food: {
    question: "ولحين دور الحلاا وش تبين؟",
    cake: {
      label: "كيكة فراولة",
      name: "قطعة كيكة فراولة",
      reaction: "ممم… حلوة، بس حلاوتها زادت لأنها من يدك."
    },
    potato: {
      label: "بطاطس",
      name: "بطاطس",
      reaction: "ممم… البطاطس لذيذة مرة، وطعمها أحلى لأنها من يدك."
    },
    chocolate: {
      label: "شوكولاتة",
      name: "قطعة شوكولاتة",
      reaction: "ذابت الشوكولا و ذاب قلبي معها"
    },
    pasta: {
      label: "مكرونة بالشوكة",
      name: "لقمة مكرونة حارة",
      reaction: "ممم… المكرونة لذيذة مرة، خصوصًا وهي من يدك يا {boy}."
    }
  },
  taste: {
    question: "عجبك؟ أزيدك لقمة ثانية؟",
    more: {
      label: "عجبني مرة، زيدني",
      reply: "عجبني مرة… زيدني لقمة، وخلّيك تأكّلني كذا كل ليلة.",
      next: "أكّلها ثانية…",
      response: "من عيوني، كل ليلة وكل سنة. إنتِ دلعي ومسؤوليتي الحلوة."
    },
    full: {
      label: "عجبني، بس شبعت من الحلا",
      reply: "عجبني مرة، بس شبعت…",
      next: "مسح طرف فمها…",
      response: "وإذا شبعتِ حلا، أنا ما شبعت منك أبدًا ي نوني."
    },
    feedHim: {
      label: "أبغى أأكّلك أنا بعد",
      reply: "ابغى أأكلك انا كمان.. افتح ففمك يبابا",
      next: "أكّلته بيدها…",
      response: "أحلى لقمة ذقتها ب حياتي.. لنها من يدك"
    }
  },
  cookScene: {
    text: "جلسها {boy} على سطح المطبخ قدامها، ووقف يطبخ لها بنفسه وهو يطالعها ويبتسم، وهي تراقبه وخدودها محمرّة.",
    next: "سألها وهو يبتسم…"
  },
  cook: {
    question: "وش أطبخ لك ي نوني؟",
    eggs: {
      label: "بيض من يدك",
      reply: "يمي شكلها يشهي مابخليك تاكل معي باكلها وحدي",
      next: "اطبخ لها…",
      response: "أحلى بيض بالدنيا لأحلى نوني بالدنيا",
      next2: "وبعد الأكل… الحلا"
    },
    pasta: {
      label: "مكرونة",
      reply: "مكرونة.. بتطلع كثير حلوه من يدك .",
      next: "اطبخ لها…",
      response: "بالعافية يطفلتي 🥺",
      next2: "أوبس… وقعت شوي 🙈"
    },
    both: {
      label: "بيض و مكرونة سوا",
      reply: "الاثنين سوا.. جيعانه مررره",
      next: "اطبخ لها…",
      response: "لقمه بيض ولقمه مكرونة بضل ااكلك لين تشبعي",
      next2: "وبعد الأكل… الحلا"
    }
  },
  pastaSpill: {
    text: "ههههه يللبى.. حتى المكرونة ما قدرت تقاومك وقعت ع فمك و وقعت ع صدرك.. تعالي امسحها لك",
    next: "وبعد الأكل… الحلا"
  },
  water: {
    question: "عطشانة ي نوني؟ أجيب لك ماء؟",
    byHand: {
      label: "اسقيني بيدك",
      reply: "اسقيني بيدك… حتى الماء يصير أحلى من يدك.",
      next: "سقاها…",
      response: "يللبى اللي تشرب، فديت الشطورة اناا"
    },
    closer: {
      label: "قرّب الكاس مني أكثر",
      reply: "قرّب الكاس مني أكثر… وخلّيك قريب كذا.",
      response: "قريب منك دايمًا ي نوني، بالكاس وبدونه."
    },
    holdHand: {
      label: "أشرب وانت ماسك يدي",
      reply: "أشرب وانت ماسك يدي… لا تفلتها أبدًا.",
      next: "مسك يدها…",
      response: "يدك بيدي طول العمر ي نوني، ما أفلتها."
    }
  },
  wishScene: {
    text: "سكتوا شوي، وكل واحد يطالع الثاني. برا الشباك النجوم تلمع، والسنة الجديدة على الباب.",
    next: "سألها بهدوء…"
  },
  wish: {
    question: "وش أمنيتك للسنة الجديدة ي نوني؟",
    together: {
      label: "نبقى مع بعض دايمًا",
      reply: "أمنيتي وحدة: نبقى مع بعض دايمًا، بكل سنة وبكل ليلة.",
      response: "وهذي أمنيتي بعد… وبوعدك أخليها حقيقة، سنة بعد سنة."
    },
    laugh: {
      label: "سنة كلها ضحك وقرب",
      reply: "أبغى سنة كلها ضحك وقرب… مثل هالليلة بالضبط.",
      response: "وعد مني: ضحكتك أول مهماتي بالسنة الجديدة، كل يوم."
    },
    dreams: {
      label: "تتحقق أحلامنا سوا",
      reply: "أبغى أحلامنا تتحقق… بس أهم شي وإحنا سوا.",
      response: "أحلامنا بتمشي يد بيد، مثلنا تمامًا. ما فيه حلم يبعدني عنك."
    }
  },
  goOut: {
    ask: "يلا وش رايك نطلع ي نوني",
    agree: "تمام موافقة… بس وين نروح؟",
    surprise: "مفاجئة",
    next: "لبسوا ملابس الطلعة…"
  },
  shoes: {
    text: "ارفعي راسك ي دنيتي وخلي الباقي علي... حذاءك أنا ألبسك ياه، وطريقك أنا أمشيه معك خطوة خطوة.",
    next: "مسك يدها وطلعوا…"
  },
  forestWalk: {
    text: "طلع {boy} و{girl} يتمشون برا البيت بنهاية السنة، يد بيد بين الشجر، والجو هادئ والقمر واضح والنجوم تلمع، وصوت النهر قريب منهم.",
    next: "وقف قدامها…"
  },
  rose: {
    text: "ي نوني… هذي وردة لك، بس ولا وردة بالدنيا تشبهك. تحت هالقمر وكل هالنجوم، إنتِ أجمل شي أشوفه.",
    next: "أخذها لمكان يطل على النجوم…"
  },
  mountain: {
    text: "جلسها {boy} على حافة مرتفع يطل على الأشجار والنجوم والقمر بوضوح، وجلس جنبها ومسك يدها وقرّب منها بهدوء.",
    next: "قرب منها بهدوء"
  },
  slowKiss: {
    text: "سكت الكلام، وقرّب {boy} من {girl} شوي شوي، وقبّلها قبلة رقيقة وبطيئة تحت القمر، وبدأت الألعاب النارية تلمع فوقهم.",
    next: "نعيد الليلة من جديد ♥"
  },
  forestRomance: {
    hugText: "قرّب منها أكثر، ولف ذراعه حولها وبدأ يحتضنها بهدوء، وحسسها بقربه وأنها بأمان… راسها على صدره، وقلبه يدق جنبها تحت القمر وفوق النهر.",
    hugNext: "قبّلها بهدوء…",
    kissText: "رفع راسها بلطف، وقبّل جبينها قبلة طويلة وهادية، وخدودها محمرّة وهي مغمضة عيونها ومبتسمة بين يديه.",
    kissNext: "همس لها…",
    ghazal: "قرب منها شوي شوي، لين صارت شفايفها قريبة من شفايفه.. قبلها برفق، وبهذي القبلة الصغيرة ذاب تعب السنة كلها",
    ghazalNext: "قرّب منها شوي شوي…"
  },
  extraKitchenLaugh: {
    text: "وبين لقمة وضحكة، صار المطبخ كله دفء… {girl} تضحك وخدودها محمرّة، و{boy} يطالعها كأن ضحكتها أحلى شي انطبخ الليلة.",
    next: "قال لها وهو يبتسم…",
    response: "ضحكتك ي قمري هي الحلا.. لو فيني أشوف ضحكتك كذا كل يوم مابشبع منها ابدا"
  },
  extraStars: {
    text: "وقبل ما تخلص الليلة، طلّع {boy} هدية صغيرة وحضنها تحت النجوم… عيون {girl} لمعت وخدودها احمرّت وهي تمسك الهدية بيدينها.",
    response: "هذي هدية صغيرة ي نوني… أما هديتي الكبيرة فهي إنتِ، وكل سنة جديدة أبغاها تبدأ وإنتِ بحضني."
  }
};
/* ===== نهاية منطقة تعديل الكلام ===== */

document.title = fillText(TEXTS.pageTitle);
document.getElementById("topNames").innerHTML = esc(B) + ' <span>♥</span> ' + esc(G);

var stage = document.getElementById("stage");
var dialog = document.getElementById("dialog");
var sceneTag = document.getElementById("sceneTag");
var progressEl = document.getElementById("progress");

var TOTAL_HEARTS = 6, heartsOn = 0;
for (var i = 0; i < TOTAL_HEARTS; i++) {
  var hi = document.createElement("i");
  hi.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.5-8-11a4.6 4.6 0 0 1 8-3.2A4.6 4.6 0 0 1 20 10c0 5.5-8 11-8 11z"/></svg>';
  progressEl.appendChild(hi);
}
function setHearts(n){
  heartsOn = Math.max(heartsOn, n);
  var kids = progressEl.children;
  for (var j = 0; j < kids.length; j++) kids[j].className = j < heartsOn ? "on" : "";
}

var SHOT_POS = {
  "bed-wide": "50% 30%",
  "bed-settle": "50% 30%",
  "bed-hug": "56% 28%",
  "bed-stay": "50% 30%",
  "bed-closer": "50% 30%",
  "bed-closer-rest": "50% 30%",
  "bed-awake": "50% 30%",
  "bed-hair-ask": "50% 30%",
  "bed-hair": "50% 34%",
  "bed-hair-play": "50% 30%",
  "bed-forehead": "50% 30%",
  "bed-wakeup": "50% 30%",
  "kit-carry": "50% 30%",
  "kit-seat": "50% 30%",
  "cook-eggs": "50% 30%",
  "cook-pasta": "50% 30%",
  "cook-both": "50% 30%",
  "cook-both-cooking": "50% 30%",
  "kit-feed-her": "50% 28%",
  "kit-feed-eggs": "50% 30%",
  "kit-table": "50% 32%",
  "kit-feed-potato": "50% 30%",
  "kit-feed-pasta": "50% 30%",
  "kit-pasta-spill": "50% 30%",
  "kit-second-pasta": "50% 30%",
  "kit-strawberry": "50% 30%",
  "kit-chocolate": "50% 30%",
  "kit-chocolate-feed": "50% 30%",
  "kit-second": "50% 30%",
  "kit-wipe": "44% 30%",
  "kit-feed-him": "50% 28%",
  "water-feed": "50% 30%",
  "water-close": "50% 30%",
  "water-hands": "50% 30%",
  "kit-stars": "50% 30%",
  "wish-together": "50% 30%",
  "wish-laugh": "50% 30%",
  "wish-dreams": "50% 30%",
  "go-out": "50% 30%",
  "kit-shoes": "50% 52%",
  "forest-walk": "50% 45%",
  "forest-rose": "50% 32%",
  "forest-hug": "50% 32%",
  "forest-kiss": "50% 32%",
  "forest-river": "50% 45%",
  "forest-mountain": "50% 40%",
  "forest-hill-hug": "50% 38%",
  "forest-hill-kiss": "50% 34%",
  "forest-hill-lipkiss": "50% 34%",
  "forest-slowkiss": "50% 32%",
  "extra-kitchen-laugh": "50% 28%",
  "extra-stars": "50% 30%"
};
/* every choice/moment has its OWN image (temporary image version) */
var IMAGES = {
  "bed-wide": "assets/images/bed-wide.webp",
  "bed-settle": "assets/images/bed-settle.webp",
  "bed-hug": "assets/images/bed-hug.webp",
  "bed-stay": "assets/images/bed-stay.webp",
  "bed-closer": "assets/images/bed-closer.webp",
  "bed-closer-rest": "assets/images/bed-closer-rest.webp",
  "bed-awake": "assets/images/bed-awake.webp",
  "bed-hair-ask": "assets/images/bed-hair-ask.webp",
  "bed-hair": "assets/images/bed-hair.webp",
  "bed-hair-play": "assets/images/bed-hair-play.webp",
  "bed-forehead": "assets/images/bed-forehead.webp",
  "bed-wakeup": "assets/images/bed-wakeup.webp",
  "kit-carry": "assets/images/kit-carry.webp",
  "kit-seat": "assets/images/kit-seat.webp",
  "cook-eggs": "assets/images/cook-eggs.webp",
  "cook-pasta": "assets/images/cook-pasta.webp",
  "cook-both": "assets/images/cook-both.webp",
  "cook-both-cooking": "assets/images/cook-both-cooking.webp",
  "kit-feed-her": "assets/images/kit-feed-her.webp",
  "kit-feed-eggs": "assets/images/kit-feed-eggs.webp",
  "kit-table": "assets/images/kit-table.webp",
  "kit-feed-potato": "assets/images/kit-feed-potato.webp",
  "kit-strawberry": "assets/images/kit-strawberry.webp",
  "kit-chocolate": "assets/images/kit-chocolate.webp",
  "kit-chocolate-feed": "assets/images/kit-chocolate-feed.webp",
  "kit-second": "assets/images/kit-second.webp",
  "kit-wipe": "assets/images/kit-wipe.webp",
  "kit-feed-him": "assets/images/kit-feed-him.webp",
  "water-feed": "assets/images/water-feed.webp",
  "water-close": "assets/images/water-close.webp",
  "water-hands": "assets/images/water-hands.webp",
  "kit-stars": "assets/images/kit-stars.webp",
  "wish-together": "assets/images/wish-together.webp",
  "wish-laugh": "assets/images/wish-laugh.webp",
  "wish-dreams": "assets/images/wish-dreams.webp",
  "go-out": "assets/images/go-out.webp",
  "kit-shoes": "assets/images/kit-shoes.webp",
  "forest-walk": "assets/images/forest-walk.webp",
  "forest-rose": "assets/images/forest-rose.webp",
  "forest-hug": "assets/images/forest-hug.webp",
  "forest-kiss": "assets/images/forest-kiss.webp",
  "forest-river": "assets/images/forest-river.webp",
  "forest-mountain": "assets/images/forest-mountain.webp",
  "forest-hill-hug": "assets/images/forest-hill-hug.webp",
  "forest-hill-kiss": "assets/images/forest-hill-kiss.webp",
  "forest-hill-lipkiss": "assets/images/forest-hill-lipkiss.webp",
  "forest-slowkiss": "assets/images/forest-slowkiss.webp",
  "kit-feed-pasta": "assets/images/kit-feed-pasta.webp",
  "kit-pasta-spill": "assets/images/kit-pasta-spill.webp",
  "kit-second-pasta": "assets/images/kit-second-pasta.webp",
  "extra-kitchen-laugh": "assets/images/extra-kitchen-laugh.webp",
  "extra-stars": "assets/images/extra-stars.webp"
};
/* ---------- shot director: animated clips where ready, stills elsewhere ----------
   Each moment/choice has its own approved image. Moments listed in
   VIDEOS play their own generated animated clip (muted, inline) with
   the image as poster; the rest keep the slow continuous camera drift
   until their clip is generated. Mechanism: the clip plays naturally
   with the panel hidden, then stops and waits at the choice/next point
   where the small panel appears; picking a choice hides the panel and
   plays that choice's clip in full before the next point. A tap during
   a clip brings the panel back sooner and stops the clip there. */
var VIDEOS = {
  /* filled with the clips that actually exist under assets/video/ */
};
var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var tilt = document.getElementById("tilt");
var SHOT_HOLD_MS = 3400;
var curImg = null, curShot = "", shotToken = 0, curHoldMs = SHOT_HOLD_MS;
var cinematicShot = "", pendingDialog = null, cinematicTimer = null;
var camVariant = 0;
var shotEls = {};
function makeShotEl(name){
  if (shotEls[name]) return shotEls[name];
  var el;
  if (VIDEOS[name] && !reduceMotion) {
    el = document.createElement("video");
    el.className = "shot-img shot-video";
    el.muted = true; el.defaultMuted = true;
    el.setAttribute("muted", ""); el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");
    el.loop = false; el.preload = "auto";
    el.poster = IMAGES[name];
    el.src = VIDEOS[name];
    el.addEventListener("loadedmetadata", function(){
      if (curShot === name && el.duration && isFinite(el.duration)) {
        curHoldMs = Math.max(SHOT_HOLD_MS, el.duration * 1000 + 1500);
        if (pendingDialog) {
          clearTimeout(cinematicTimer);
          cinematicTimer = setTimeout(showPendingDialog, curHoldMs);
        }
      }
    });
    el.addEventListener("ended", function(){
      if (curShot === name && pendingDialog) showPendingDialog();
    });
    el.addEventListener("error", function(){
      /* clip failed to load: fall back to its still image */
      if (el.parentNode) el.parentNode.removeChild(el);
      delete VIDEOS[name]; delete shotEls[name];
      if (curShot === name) { curShot = ""; shot(name, {noCinematic:true}); }
    }, true);
  } else {
    el = document.createElement("img");
    el.className = "shot-img cam-" + (camVariant++ % 3);
    el.alt = B + " و" + G;
    /* a single failed request (network hiccup on the phone) must not
       leave the stage blank forever: retry the load a few times */
    el.dataset.retries = "0";
    el.addEventListener("error", function(){
      var n = +el.dataset.retries;
      if (n >= 4) return;
      el.dataset.retries = String(n + 1);
      setTimeout(function(){ el.src = IMAGES[name] + "?retry=" + (n + 1); }, 700 * (n + 1));
    });
    el.src = IMAGES[name];
  }
  el.style.objectPosition = SHOT_POS[name] || "50% 30%";
  shotEls[name] = el;
  return el;
}
var NEXT_PRELOAD = {
  "bed-wide": ["bed-settle", "bed-hug"],
  "bed-settle": ["bed-hug"],
  "bed-hug": ["bed-stay", "bed-closer", "bed-awake"],
  "bed-stay": ["bed-hair-ask"], "bed-closer": ["bed-closer-rest", "bed-hair-ask"], "bed-closer-rest": ["bed-hair-ask"], "bed-awake": ["bed-hair-ask"],
  "bed-hair-ask": ["bed-hair", "bed-hair-play", "bed-forehead"],
  "bed-hair": ["bed-forehead"], "bed-hair-play": ["bed-forehead"],
  "bed-forehead": ["bed-wakeup"],
  "bed-wakeup": ["kit-carry"],
  "kit-carry": ["kit-seat"],
  "kit-seat": ["cook-eggs", "cook-pasta", "cook-both-cooking"],
  "cook-eggs": ["kit-feed-eggs", "kit-table"],
  "cook-pasta": ["kit-feed-pasta", "kit-table"],
  "cook-both-cooking": ["cook-both"],
  "cook-both": ["kit-table"],
  "kit-feed-eggs": ["kit-table"],
  "kit-table": ["kit-feed-her", "kit-chocolate", "kit-feed-potato"],
  "kit-feed-potato": ["kit-second", "kit-wipe", "kit-feed-him"],
  "kit-feed-her": ["kit-second", "kit-wipe", "kit-feed-him"],
  "kit-feed-pasta": ["kit-pasta-spill"],
  "kit-pasta-spill": ["kit-table"],
  "kit-strawberry": ["kit-second", "kit-wipe", "kit-feed-him"],
  "kit-chocolate": ["kit-chocolate-feed"],
  "kit-chocolate-feed": ["kit-second", "kit-wipe", "kit-feed-him"],
  "kit-second": ["extra-kitchen-laugh", "water-feed", "water-close", "water-hands"],
  "kit-second-pasta": ["extra-kitchen-laugh", "water-feed", "water-close", "water-hands"],
  "kit-wipe": ["extra-kitchen-laugh", "water-feed", "water-close", "water-hands"],
  "kit-feed-him": ["extra-kitchen-laugh", "water-feed", "water-close", "water-hands"],
  "extra-kitchen-laugh": ["water-feed", "water-close", "water-hands"],
  "water-feed": ["kit-stars"],
  "water-close": ["kit-stars"],
  "water-hands": ["kit-stars"],
  "kit-stars": ["wish-together", "wish-laugh", "wish-dreams"],
  "wish-together": ["go-out", "kit-shoes"],
  "wish-laugh": ["go-out", "kit-shoes"],
  "wish-dreams": ["go-out", "kit-shoes"],
  "go-out": ["kit-shoes", "forest-walk"],
  "kit-shoes": ["forest-walk", "forest-rose"],
  "forest-walk": ["forest-rose", "forest-mountain"],
  "forest-rose": ["forest-mountain"],
  "forest-mountain": ["forest-hill-hug"],
  "forest-hill-hug": ["forest-hill-kiss"],
  "forest-hill-kiss": ["forest-hill-lipkiss"],
  "forest-hill-lipkiss": ["extra-stars"],
  "extra-stars": ["forest-slowkiss"],
  "forest-slowkiss": ["bed-wide"]
};
function preloadImages(names){
  names.forEach(function(n){
    if (!IMAGES[n]) return;
    var el = makeShotEl(n);
    if (!el.parentNode) tilt.appendChild(el);
    if (el.tagName === "VIDEO" && el.readyState === 0) el.load();
  });
}
function shot(name, opts){
  if (!IMAGES[name]) return;
  cinematicShot = (opts && opts.noCinematic) ? "" : name;
  curHoldMs = SHOT_HOLD_MS;
  var el = makeShotEl(name);
  if (el.tagName === "VIDEO" && el.duration && isFinite(el.duration)) {
    curHoldMs = Math.max(SHOT_HOLD_MS, el.duration * 1000 + 1500);
  }
  if (name === curShot && curImg === el) {
    if (el.tagName === "VIDEO") { var p0 = el.play(); if (p0 && p0.catch) p0.catch(function(){}); }
    preloadImages(NEXT_PRELOAD[name] || []); return;
  }
  shotToken++;
  var token = shotToken;
  if (!el.parentNode) tilt.appendChild(el);
  var activate = function(){
    if (token !== shotToken) return;
    var prev = curImg;
    el.classList.add("active");
    curImg = el; curShot = name;
    if (el.tagName === "VIDEO") {
      try { el.currentTime = 0; } catch (e) {}
      var p = el.play(); if (p && p.catch) p.catch(function(){});
    }
    if (prev && prev !== el) {
      prev.classList.remove("active");
      if (prev.tagName === "VIDEO") prev.pause();
    }
    preloadImages(NEXT_PRELOAD[name] || []);
  };
  if (el.tagName === "VIDEO") activate();
  else if (el.complete && el.naturalWidth) activate();
  else {
    /* keep the previous shot on screen until this one really loads;
       a broken element (failed preload) gets a fresh load attempt */
    if (el.complete && !el.naturalWidth) {
      el.dataset.retries = "0";
      el.src = IMAGES[name] + "?retry=reload";
    }
    el.onload = activate;
    el.onerror = function(){ /* makeShotEl's handler retries the load */ };
    setTimeout(function(){
      if (el.naturalWidth) activate();
    }, 6000);
  }
}
stage.addEventListener("pointerdown", function(){
  if (pendingDialog) showPendingDialog(); /* tap: panel returns sooner */
});
(function adoptFirst(){
  var first = document.getElementById("firstShot");
  if (!first) return;
  if (VIDEOS["bed-wide"] && !reduceMotion) {
    first.parentNode.removeChild(first);
    curImg = null; curShot = "";
    shot("bed-wide", {noCinematic:true});
    return;
  }
  curImg = first; curShot = "bed-wide";
  shotEls["bed-wide"] = first;
  preloadImages(NEXT_PRELOAD["bed-wide"]);
})();
/* story-flow compatibility hooks (visual acting now lives in shot()) */
var visualTimers = [];
function later(fn, ms){ visualTimers.push(setTimeout(fn, ms)); }
function clearVisualTimers(){ visualTimers.forEach(clearTimeout); visualTimers = []; }
function resetPoses(){ clearVisualTimers(); }
function pose(){}
function unpose(){}
function act(name){ clearVisualTimers(); }
function setEyes(girl, boy){}
function showScene(id, tag){ sceneTag.textContent = fillText(tag); }

function burstHearts(count){
  for (var k = 0; k < count; k++) {
    (function(k){
      setTimeout(function(){
        var h = document.createElement("div");
        h.className = "float-heart";
        var size = 16 + Math.random()*24;
        h.style.left = (10 + Math.random()*76) + "%";
        h.style.bottom = (30 + Math.random()*26) + "%";
        h.style.animationDuration = (2.4 + Math.random()*1.7) + "s";
        h.innerHTML = '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24"><path fill="'+(Math.random()>.4?"#ff6b9d":"#ffc65c")+'" d="M12 21s-8-5.5-8-11a4.6 4.6 0 0 1 8-3.2A4.6 4.6 0 0 1 20 10c0 5.5-8 11-8 11z"/></svg>';
        stage.appendChild(h);
        setTimeout(function(){ h.remove(); }, 4500);
      }, k*160);
    })(k);
  }
}
function sparkles(count){
  for (var k = 0; k < count; k++) {
    (function(k){
      setTimeout(function(){
        var s = document.createElement("div");
        s.className = "spark";
        var size = 7 + Math.random()*13;
        s.style.width = size + "px"; s.style.height = size + "px";
        s.style.left = (6 + Math.random()*86) + "%";
        s.style.bottom = (34 + Math.random()*40) + "%";
        s.style.animationDuration = (2.6 + Math.random()*2) + "s";
        stage.appendChild(s);
        setTimeout(function(){ s.remove(); }, 5000);
      }, k*190);
    })(k);
  }
}
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function fillText(value){
  return String(value)
    .replace(/\{boy\}/g, B)
    .replace(/\{girl\}/g, G);
}

/* ---------- dialogue primitives ----------
   The panel is small and sits at the bottom. When a new shot starts,
   the panel hides completely while the action plays full-screen, then
   returns with the reaction / next question. Tapping skips the wait. */
function showDialogNow(html, bind){
  if (curImg && curImg.tagName === "VIDEO") curImg.pause();
  dialog.innerHTML = html;
  dialog.classList.remove("hidden-cine");
  stage.classList.remove("cine");
  dialog.style.animation = "none";
  void dialog.offsetWidth;
  dialog.style.animation = "";
  dialog.scrollTop = 0;
  if (bind) bind();
}
function showPendingDialog(){
  if (!pendingDialog) return;
  var p = pendingDialog;
  pendingDialog = null;
  clearTimeout(cinematicTimer);
  showDialogNow(p.html, p.bind);
}
function renderDialog(html, bind){
  if (cinematicShot && !reduceMotion) {
    cinematicShot = "";
    pendingDialog = { html: html, bind: bind };
    dialog.classList.add("hidden-cine");
    stage.classList.add("cine");
    clearTimeout(cinematicTimer);
    var isClip = curImg && curImg.tagName === "VIDEO";
    var fallbackMs = isClip
      ? ((curImg.duration && isFinite(curImg.duration)) ? curHoldMs : 20000)
      : SHOT_HOLD_MS;
    cinematicTimer = setTimeout(showPendingDialog, fallbackMs);
    return;
  }
  cinematicShot = "";
  showDialogNow(html, bind);
}
function say(who, whoClass, text, nextLabel, onNext){
  renderDialog(
    '<span class="who '+whoClass+'">'+esc(who)+'</span>' +
    '<div class="line">'+esc(fillText(text))+'</div>' +
    '<div class="next-row"><button class="btn" id="nextBtn">'+esc(fillText(nextLabel))+'</button></div>',
    function(){ document.getElementById("nextBtn").onclick = onNext; });
}
function ask(who, text, options){
  var html = '<span class="who">'+esc(who)+'</span><div class="line">'+esc(fillText(text))+'</div><div class="choices">';
  options.forEach(function(o, idx){
    html += '<button class="choice" data-i="'+idx+'"><span class="h">♥</span>'+esc(fillText(o.label))+'</button>';
  });
  html += '</div>';
  renderDialog(html, function(){
    var btns = dialog.querySelectorAll(".choice");
    btns.forEach(function(btn){
      btn.onclick = function(){ options[+btn.getAttribute("data-i")].run(); };
    });
  });
}

/* ---------- story flow ---------- */
function intro(){
  showScene("bedroom", TEXTS.scenes.intro);
  shot('bed-wide', {noCinematic:true});
  resetPoses(); setEyes("closed", "open");
  setHearts(0); heartsOn = 0; setHearts(0);
  renderDialog(
    '<div class="big-title">'+esc(fillText(TEXTS.intro.title))+'<br><span class="accent">'+esc(fillText(TEXTS.intro.names))+'</span></div>' +
    '<div class="line">'+esc(fillText(TEXTS.intro.text))+'</div>' +
    '<div class="next-row"><button class="btn" id="startBtn">'+esc(fillText(TEXTS.intro.start))+'</button></div>',
    function(){
      document.getElementById("startBtn").onclick = bedroom1;
      if (curImg && curImg.tagName === "VIDEO") {
        var ip = curImg.play(); if (ip && ip.catch) ip.catch(function(){});
      }
    });
  burstHearts(5);
}

function bedroom1(){
  showScene("bedroom", TEXTS.scenes.bedroom);
  pose("is-lean"); setEyes("closed", "open");
  shot('bed-settle');
  say(TEXTS.narrator,"narr", TEXTS.bedroom1.text, TEXTS.bedroom1.next, bedroom2);
}
function bedroom2(){
  pose("is-lean");
  shot('bed-hug');
  say(B,"",
    TEXTS.bedroom2.text, TEXTS.common.whisper, qComfortable);
}
function qComfortable(){
  setHearts(1);
  preloadImages(['bed-stay','bed-closer','bed-awake']);
  ask(B, TEXTS.comfortable.question, [
    { label:TEXTS.comfortable.stay.label, run:function(){
        burstHearts(7);
        pose("is-nestle", "is-blush"); act("hug"); setEyes("closed", "closed");
  shot('bed-stay');
        say(G,"girl",TEXTS.comfortable.stay.reply,
          TEXTS.comfortable.stay.next, function(){
            say(B,"",TEXTS.comfortable.stay.response,
              TEXTS.common.keepPlayingHair, qHair);
          });
    }},
    { label:TEXTS.comfortable.closer.label, run:function(){
        burstHearts(9);
        pose("is-closer", "is-zoom", "is-blush"); act("hug"); setEyes("open", "closed");
  shot('bed-closer');
        say(G,"girl",TEXTS.comfortable.closer.reply,
          TEXTS.common.cameCloser, function(){
            shot('bed-closer-rest', {noCinematic:true});
            say(B,"",TEXTS.comfortable.closer.response,
              TEXTS.common.keepPlayingHair, qHair);
          });
    }},
    { label:TEXTS.comfortable.awake.label, run:function(){
        burstHearts(6);
        pose("is-awake", "is-blush"); act("awake-laugh"); setEyes("open", "open");
  shot('bed-awake');
        say(G,"girl",TEXTS.comfortable.awake.reply,
          TEXTS.comfortable.awake.next, function(){
            say(B,"",TEXTS.comfortable.awake.response,
              TEXTS.common.keepPlayingHair, qHair);
          });
    }}
  ]);
}
function qHair(){
  setHearts(2);
  shot('bed-hair-ask');
  ask(B, TEXTS.hair.question, [
    { label:TEXTS.hair.keepGoing.label, run:function(){
        burstHearts(8);
        pose("is-blush"); act("stroke"); setEyes("closed", null);
  shot('bed-hair');
        say(G,"girl",TEXTS.hair.keepGoing.reply,
          TEXTS.common.sweetWords, sweetWords);
    }},
    { label:TEXTS.hair.favorite.label, run:function(){
        burstHearts(10);
        pose("is-grin", "is-blush"); act("playhair"); setEyes("open", "open");
  shot('bed-hair-play');
        say(G,"girl",TEXTS.hair.favorite.reply,
          TEXTS.common.replyToHer, function(){
            say(B,"",TEXTS.hair.favorite.response,
              TEXTS.common.sweetWords, sweetWords);
          });
    }},
    { label:TEXTS.hair.sweet.label, run:function(){
        burstHearts(10);
        sweetWords();
    }}
  ]);
}
function sweetWords(){
  setHearts(3);
  pose("is-whisper", "is-zoom", "is-blush"); act("stroke"); setEyes("closed", "open");
  shot('bed-forehead');
  say(B,"",
    TEXTS.sweetWords.text, TEXTS.sweetWords.next, wakeUp);
}
function wakeUp(){
  unpose("is-whisper", "is-grin"); pose("is-situp", "is-blush"); act("wakeup"); setEyes("open", "open");
  shot('bed-wakeup');
  burstHearts(6);
  say(G,"girl",
    TEXTS.wakeUp.text, TEXTS.wakeUp.next, toKitchen);
}
function toKitchen(){
  showScene("kitchen", TEXTS.scenes.kitchen);
  shot('kit-carry');
  resetPoses(); pose("is-blush"); act("enter"); setEyes("open", "open");
  burstHearts(6);
  say(TEXTS.narrator,"narr", TEXTS.toKitchen.text, TEXTS.toKitchen.next, cookScene);
}
var currentFood = "cake";
var cookChoice = "";
function setFood(kind){ currentFood = kind; }
function feedMoment(foodName, reaction, next, clip){
  burstHearts(9);
  shot(clip);
  pose("is-zoom-k", "is-blush"); act("feed"); setEyes("open", "open");
  var feedTexts = (clip === "kit-feed-pasta") ? TEXTS.feedPasta : (clip === "kit-feed-potato") ? TEXTS.feedPotato : (clip === "kit-chocolate") ? TEXTS.feedChocolate : TEXTS.feed;
  say(clip === "kit-chocolate" ? B : TEXTS.narrator, clip === "kit-chocolate" ? "" : "narr",
    feedTexts.text.replace("{food}", foodName),
    feedTexts.next, function(){
  setEyes("closed", null);
      if(clip === "kit-chocolate"){
        shot("kit-chocolate-feed");
        say(B,"", reaction, TEXTS.common.askedHer, next);
      } else {
        say(G,"girl", reaction, TEXTS.common.askedHer, next);
      }
    });
}
function qFood(){
  setHearts(4);
  setEyes("open", "open");
  shot('kit-table');
  burstHearts(6);
  ask(B, TEXTS.food.question, [
    { label:TEXTS.food.cake.label, run:function(){
        setFood("cake");
        feedMoment(TEXTS.food.cake.name, TEXTS.food.cake.reaction,
          qTaste, "kit-feed-her");
    }},
    { label:TEXTS.food.chocolate.label, run:function(){
        setFood("chocolate");
        feedMoment(TEXTS.food.chocolate.name, TEXTS.food.chocolate.reaction,
          qTaste, "kit-chocolate");
    }},
    { label:TEXTS.food.potato.label, run:function(){
        setFood("potato");
        feedMoment(TEXTS.food.potato.name, TEXTS.food.potato.reaction,
          qTaste, "kit-feed-potato");
    }}
  ]);
}
function qTaste(){
  setEyes("open", "open");
  preloadImages(['kit-second','kit-second-pasta','kit-wipe','kit-feed-him','extra-kitchen-laugh']);
  ask(B, TEXTS.taste.question, [
    { label:TEXTS.taste.more.label, run:function(){
        burstHearts(10);
        setFood(currentFood);
  shot(currentFood === "pasta" ? 'kit-second-pasta' : 'kit-second');
        pose("is-zoom-k", "is-blush"); act("feed"); setEyes("open", "open");
              later(function(){ setEyes("closed", null); }, 2500);
        say(G,"girl",TEXTS.taste.more.reply,
          TEXTS.taste.more.next, function(){
            say(B,"",TEXTS.taste.more.response,
              TEXTS.common.askedHer, qWater);
          });
    }},
    { label:TEXTS.taste.full.label, run:function(){
        burstHearts(7);
        pose("is-zoom-k", "is-blush"); act("wipe"); setEyes("closed", "open");
  shot('kit-wipe');
        say(G,"girl",TEXTS.taste.full.reply,
          TEXTS.taste.full.next, function(){
            say(B,"",TEXTS.taste.full.response,
              TEXTS.common.askedHer, qWater);
          });
    }},
    { label:TEXTS.taste.feedHim.label, run:function(){
        burstHearts(11);
        pose("is-zoom-k", "is-blush"); act("feedhim"); setEyes("open", "open");
  shot('kit-feed-him');
        later(function(){ setEyes(null, "closed"); }, 2500);
        say(G,"girl",TEXTS.taste.feedHim.reply,
          TEXTS.taste.feedHim.next, function(){
            say(B,"",TEXTS.taste.feedHim.response,
              TEXTS.common.askedHer, qWater);
          });
    }}
  ]);
}

function cookScene(){
  shot('kit-seat');
  burstHearts(6);
  say(TEXTS.narrator,"narr", TEXTS.cookScene.text, TEXTS.cookScene.next, qCook);
}
function qCook(){
  ask(B, TEXTS.cook.question, [
    { label:TEXTS.cook.eggs.label, run:function(){
        burstHearts(8);
        cookChoice = "eggs";
        shot('cook-eggs');
        say(G,"girl",TEXTS.cook.eggs.reply,
          TEXTS.cook.eggs.next, function(){
            burstHearts(9);
            shot('kit-feed-eggs');
            say(B,"",TEXTS.cook.eggs.response,
              TEXTS.cook.eggs.next2, qFood);
          });
    }},
    { label:TEXTS.cook.pasta.label, run:function(){
        burstHearts(8);
        cookChoice = "pasta";
        shot('cook-pasta');
        say(G,"girl",TEXTS.cook.pasta.reply,
          TEXTS.cook.pasta.next, function(){
            burstHearts(9);
            shot('kit-feed-pasta');
            say(B,"",TEXTS.cook.pasta.response,
              TEXTS.cook.pasta.next2, function(){
                burstHearts(10);
                shot('kit-pasta-spill');
                say(B,"",TEXTS.pastaSpill.text,
                  TEXTS.pastaSpill.next, qFood);
              });
          });
    }},
    { label:TEXTS.cook.both.label, run:function(){
        burstHearts(10);
        cookChoice = "both";
        shot('cook-both-cooking');
        say(G,"girl",TEXTS.cook.both.reply,
          TEXTS.cook.both.next, function(){
            burstHearts(9);
            shot('cook-both');
            say(B,"",TEXTS.cook.both.response,
              TEXTS.cook.both.next2, qFood);
          });
    }}
  ]);
}
function qWater(){
  shot('extra-kitchen-laugh');
  burstHearts(10);
  preloadImages(['water-feed','water-close','water-hands']);
  say(TEXTS.narrator,"narr", TEXTS.extraKitchenLaugh.text, TEXTS.extraKitchenLaugh.next, function(){
    say(B,"",TEXTS.extraKitchenLaugh.response, TEXTS.common.askedHer, askWater);
  });
}
function askWater(){
  preloadImages(['water-feed','water-close','water-hands']);
  ask(B, TEXTS.water.question, [
    { label:TEXTS.water.byHand.label, run:function(){
        burstHearts(8);
        shot('water-feed');
        say(G,"girl",TEXTS.water.byHand.reply,
          TEXTS.water.byHand.next, function(){
            say(B,"",TEXTS.water.byHand.response,
              TEXTS.common.quietMoment, qWish);
          });
    }},
    { label:TEXTS.water.closer.label, run:function(){
        burstHearts(8);
        shot('water-close');
        say(G,"girl",TEXTS.water.closer.reply,
          TEXTS.common.cameCloser, function(){
            say(B,"",TEXTS.water.closer.response,
              TEXTS.common.quietMoment, qWish);
          });
    }},
    { label:TEXTS.water.holdHand.label, run:function(){
        burstHearts(9);
        shot('water-hands');
        say(G,"girl",TEXTS.water.holdHand.reply,
          TEXTS.water.holdHand.next, function(){
            say(B,"",TEXTS.water.holdHand.response,
              TEXTS.common.quietMoment, qWish);
          });
    }}
  ]);
}
function qWish(){
  setHearts(5);
  shot('kit-stars');
  unpose("is-zoom-k"); act(""); setEyes("open", "open");
  say(TEXTS.narrator,"narr", TEXTS.wishScene.text, TEXTS.wishScene.next, function(){
      ask(B, TEXTS.wish.question, [
        { label:TEXTS.wish.together.label, run:function(){
            burstHearts(12);
            pose("is-wish-hug", "is-blush"); act(""); setEyes("closed", "closed");
  shot('wish-together');
            say(G,"girl",TEXTS.wish.together.reply,
              TEXTS.common.replyToHer, function(){
                say(B,"",TEXTS.wish.together.response,
                  TEXTS.common.askedHer, goOutAsk);
              });
        }},
        { label:TEXTS.wish.laugh.label, run:function(){
            burstHearts(12);
            pose("is-blush"); act("laugh"); setEyes("closed", "closed");
  shot('wish-laugh');
            say(G,"girl",TEXTS.wish.laugh.reply,
              TEXTS.common.replyToHer, function(){
                say(B,"",TEXTS.wish.laugh.response,
                  TEXTS.common.askedHer, goOutAsk);
              });
        }},
        { label:TEXTS.wish.dreams.label, run:function(){
            burstHearts(12);
            pose("is-wish-stars", "is-blush"); act(""); setEyes("open", "open");
  shot('wish-dreams');
            say(G,"girl",TEXTS.wish.dreams.reply,
              TEXTS.common.replyToHer, function(){
                say(B,"",TEXTS.wish.dreams.response,
                  TEXTS.common.askedHer, goOutAsk);
              });
        }}
      ]);
    });
}

function goOutAsk(){
  shot('go-out');
  burstHearts(8);
  preloadImages(['kit-shoes','forest-walk']);
  say(B,"", TEXTS.goOut.ask, TEXTS.common.replyToHer, function(){
    say(G,"girl", TEXTS.goOut.agree, TEXTS.common.replyToHer, function(){
      say(B,"", TEXTS.goOut.surprise, TEXTS.goOut.next, toForest);
    });
  });
}
function toForest(){
  showScene("forest", TEXTS.scenes.forest);
  shot('kit-shoes');
  burstHearts(8);
  say(B,"",
    TEXTS.shoes.text, TEXTS.shoes.next, forestWalk);
}
function forestWalk(){
  shot('forest-walk');
  burstHearts(8);
  say(TEXTS.narrator,"narr", TEXTS.forestWalk.text, TEXTS.forestWalk.next, forestRose);
}
function forestRose(){
  shot('forest-rose');
  burstHearts(10);
  say(B,"",
    TEXTS.rose.text, TEXTS.rose.next, forestMountain);
}

function forestMountain(){
  shot('forest-mountain');
  burstHearts(10);
  say(TEXTS.narrator,"narr", TEXTS.mountain.text, TEXTS.mountain.next, forestHugScene);
}
function extraStars(){
  shot('extra-stars');
  burstHearts(12);
  preloadImages(['forest-slowkiss']);
  say(TEXTS.narrator,"narr", TEXTS.extraStars.text, TEXTS.common.whisper, function(){
    say(B,"",TEXTS.extraStars.response, TEXTS.common.closeSlowly, slowKiss);
  });
}
function slowKiss(){
  shot('forest-slowkiss');
  burstHearts(14);
  setHearts(6);
  preloadImages(['bed-wide']);
  say(TEXTS.narrator,"narr", TEXTS.slowKiss.text, TEXTS.slowKiss.next, intro);
}
function forestHugScene(){
  shot('forest-hill-hug');
  burstHearts(12);
  preloadImages(['forest-hill-kiss']);
  say(TEXTS.narrator,"narr", TEXTS.forestRomance.hugText,
    TEXTS.forestRomance.hugNext, forestKissScene);
}
function forestKissScene(){
  shot('forest-hill-kiss');
  burstHearts(13);
  preloadImages(['extra-stars']);
  say(TEXTS.narrator,"narr", TEXTS.forestRomance.kissText,
    TEXTS.forestRomance.kissNext, function(){
      shot('forest-hill-lipkiss');
      burstHearts(13);
      preloadImages(['extra-stars']);
      say(TEXTS.narrator,"narr", TEXTS.forestRomance.ghazal,
        TEXTS.forestRomance.ghazalNext, extraStars);
    });
}
intro();
/* gentle ambient hearts + sparkles */
setInterval(function(){ if (!document.hidden && Math.random() > .4) burstHearts(1); }, 5200);

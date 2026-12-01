/* أبطال اللغة العربية — رحلة القراءة مع ندى 🦊 (اسمع واختر) + مغامرة الحروف. منقول من تطبيق «أبطال اللغة العربية» ومدمج في «مذاكرتي». */
(function () {
"use strict";
const D = {"units": [{"n": 1, "title": "أصدقاء الحروف", "sub": "التعرف على الحروف وأشكالها", "skills": "أسماء الحروف، شكل الحرف، صوت الحرف", "lessons": 8, "emoji": "🔤"}, {"n": 2, "title": "أصوات وحركات", "sub": "الفتحة والضمة والكسرة", "skills": "فتحة، ضمة، كسرة", "lessons": 10, "emoji": "🎵"}, {"n": 3, "title": "المدود والسكون", "sub": "المد والسكون والتنوين", "skills": "الألف والواو والياء، السكون، التنوين", "lessons": 10, "emoji": "🌊"}, {"n": 4, "title": "حروف الكلمة", "sub": "أول ووسط وآخر الكلمة", "skills": "أول الكلمة، وسط الكلمة، آخر الكلمة", "lessons": 12, "emoji": "🧩"}, {"n": 5, "title": "قطار المقاطع", "sub": "تركيب المقاطع الصوتية", "skills": "با، بو، بي، مقاطع مركبة", "lessons": 12, "emoji": "🚂"}, {"n": 6, "title": "أقرأ كلمة", "sub": "قراءة الكلمات القصيرة", "skills": "كلمات من مقطعين، تمييز الكلمات", "lessons": 14, "emoji": "📖"}, {"n": 7, "title": "كلمات أقوى", "sub": "كلمات أطول وأنماط متنوعة", "skills": "الشدة، اللام الشمسية، اللام القمرية", "lessons": 14, "emoji": "💪"}, {"n": 8, "title": "جمل صغيرة", "sub": "قراءة وفهم جمل بسيطة", "skills": "تركيب الجملة، قراءة جمل، فهم المعنى", "lessons": 14, "emoji": "✏️"}, {"n": 9, "title": "قصص قصيرة", "sub": "قراءة قصة وفهمها", "skills": "قراءة متصلة، أسئلة فهم، مفردات", "lessons": 12, "emoji": "📚"}, {"n": 10, "title": "أنا قارئ", "sub": "قصص ممتعة وقراءة مستقلة", "skills": "قراءة قصة، استيعاب، مهمة القراءة النهائية", "lessons": 10, "emoji": "🏆"}], "pools": {"1": [{"d": "أ", "s": ["أَلِف", "أَ"], "g": "أ"}, {"d": "ب", "s": ["بَاء", "بَ"], "g": "ب"}, {"d": "ت", "s": ["تَاء", "تَ"], "g": "ت"}, {"d": "ث", "s": ["ثَاء", "ثَ"], "g": "ث"}, {"d": "ج", "s": ["جِيم", "جَ"], "g": "ج"}, {"d": "ح", "s": ["حَاء", "حَ"], "g": "ح"}, {"d": "خ", "s": ["خَاء", "خَ"], "g": "خ"}, {"d": "د", "s": ["دَال", "دَ"], "g": "د"}, {"d": "ذ", "s": ["ذَال", "ذَ"], "g": "ذ"}, {"d": "ر", "s": ["رَاء", "رَ"], "g": "ر"}, {"d": "ز", "s": ["زَاي", "زَ"], "g": "ز"}, {"d": "س", "s": ["سِين", "سَ"], "g": "س"}, {"d": "ش", "s": ["شِين", "شَ"], "g": "ش"}, {"d": "ص", "s": ["صَاد", "صَ"], "g": "ص"}, {"d": "ض", "s": ["ضَاد", "ضَ"], "g": "ض"}, {"d": "ط", "s": ["طَاء", "طَ"], "g": "ط"}, {"d": "ظ", "s": ["ظَاء", "ظَ"], "g": "ظ"}, {"d": "ع", "s": ["عَيْن", "عَ"], "g": "ع"}, {"d": "غ", "s": ["غَيْن", "غَ"], "g": "غ"}, {"d": "ف", "s": ["فَاء", "فَ"], "g": "ف"}, {"d": "ق", "s": ["قَاف", "قَ"], "g": "ق"}, {"d": "ك", "s": ["كَاف", "كَ"], "g": "ك"}, {"d": "ل", "s": ["لَام", "لَ"], "g": "ل"}, {"d": "م", "s": ["مِيم", "مَ"], "g": "م"}, {"d": "ن", "s": ["نُون", "نَ"], "g": "ن"}, {"d": "ه", "s": ["هَاء", "هَ"], "g": "ه"}, {"d": "و", "s": ["وَاو", "وَ"], "g": "و"}, {"d": "ي", "s": ["يَاء", "يَ"], "g": "ي"}], "2": [{"d": "أَ", "s": "أَ", "g": "أ"}, {"d": "أُ", "s": "أُ", "g": "أ"}, {"d": "إِ", "s": "إِ", "g": "أ"}, {"d": "بَ", "s": "بَ", "g": "ب"}, {"d": "بُ", "s": "بُ", "g": "ب"}, {"d": "بِ", "s": "بِ", "g": "ب"}, {"d": "تَ", "s": "تَ", "g": "ت"}, {"d": "تُ", "s": "تُ", "g": "ت"}, {"d": "تِ", "s": "تِ", "g": "ت"}, {"d": "ثَ", "s": "ثَ", "g": "ث"}, {"d": "ثُ", "s": "ثُ", "g": "ث"}, {"d": "ثِ", "s": "ثِ", "g": "ث"}, {"d": "جَ", "s": "جَ", "g": "ج"}, {"d": "جُ", "s": "جُ", "g": "ج"}, {"d": "جِ", "s": "جِ", "g": "ج"}, {"d": "حَ", "s": "حَ", "g": "ح"}, {"d": "حُ", "s": "حُ", "g": "ح"}, {"d": "حِ", "s": "حِ", "g": "ح"}, {"d": "خَ", "s": "خَ", "g": "خ"}, {"d": "خُ", "s": "خُ", "g": "خ"}, {"d": "خِ", "s": "خِ", "g": "خ"}, {"d": "دَ", "s": "دَ", "g": "د"}, {"d": "دُ", "s": "دُ", "g": "د"}, {"d": "دِ", "s": "دِ", "g": "د"}, {"d": "ذَ", "s": "ذَ", "g": "ذ"}, {"d": "ذُ", "s": "ذُ", "g": "ذ"}, {"d": "ذِ", "s": "ذِ", "g": "ذ"}, {"d": "رَ", "s": "رَ", "g": "ر"}, {"d": "رُ", "s": "رُ", "g": "ر"}, {"d": "رِ", "s": "رِ", "g": "ر"}, {"d": "زَ", "s": "زَ", "g": "ز"}, {"d": "زُ", "s": "زُ", "g": "ز"}, {"d": "زِ", "s": "زِ", "g": "ز"}, {"d": "سَ", "s": "سَ", "g": "س"}, {"d": "سُ", "s": "سُ", "g": "س"}, {"d": "سِ", "s": "سِ", "g": "س"}, {"d": "شَ", "s": "شَ", "g": "ش"}, {"d": "شُ", "s": "شُ", "g": "ش"}, {"d": "شِ", "s": "شِ", "g": "ش"}, {"d": "صَ", "s": "صَ", "g": "ص"}, {"d": "صُ", "s": "صُ", "g": "ص"}, {"d": "صِ", "s": "صِ", "g": "ص"}, {"d": "ضَ", "s": "ضَ", "g": "ض"}, {"d": "ضُ", "s": "ضُ", "g": "ض"}, {"d": "ضِ", "s": "ضِ", "g": "ض"}, {"d": "طَ", "s": "طَ", "g": "ط"}, {"d": "طُ", "s": "طُ", "g": "ط"}, {"d": "طِ", "s": "طِ", "g": "ط"}, {"d": "ظَ", "s": "ظَ", "g": "ظ"}, {"d": "ظُ", "s": "ظُ", "g": "ظ"}, {"d": "ظِ", "s": "ظِ", "g": "ظ"}, {"d": "عَ", "s": "عَ", "g": "ع"}, {"d": "عُ", "s": "عُ", "g": "ع"}, {"d": "عِ", "s": "عِ", "g": "ع"}, {"d": "غَ", "s": "غَ", "g": "غ"}, {"d": "غُ", "s": "غُ", "g": "غ"}, {"d": "غِ", "s": "غِ", "g": "غ"}, {"d": "فَ", "s": "فَ", "g": "ف"}, {"d": "فُ", "s": "فُ", "g": "ف"}, {"d": "فِ", "s": "فِ", "g": "ف"}, {"d": "قَ", "s": "قَ", "g": "ق"}, {"d": "قُ", "s": "قُ", "g": "ق"}, {"d": "قِ", "s": "قِ", "g": "ق"}, {"d": "كَ", "s": "كَ", "g": "ك"}, {"d": "كُ", "s": "كُ", "g": "ك"}, {"d": "كِ", "s": "كِ", "g": "ك"}, {"d": "لَ", "s": "لَ", "g": "ل"}, {"d": "لُ", "s": "لُ", "g": "ل"}, {"d": "لِ", "s": "لِ", "g": "ل"}, {"d": "مَ", "s": "مَ", "g": "م"}, {"d": "مُ", "s": "مُ", "g": "م"}, {"d": "مِ", "s": "مِ", "g": "م"}, {"d": "نَ", "s": "نَ", "g": "ن"}, {"d": "نُ", "s": "نُ", "g": "ن"}, {"d": "نِ", "s": "نِ", "g": "ن"}, {"d": "هَ", "s": "هَ", "g": "ه"}, {"d": "هُ", "s": "هُ", "g": "ه"}, {"d": "هِ", "s": "هِ", "g": "ه"}, {"d": "وَ", "s": "وَ", "g": "و"}, {"d": "وُ", "s": "وُ", "g": "و"}, {"d": "وِ", "s": "وِ", "g": "و"}, {"d": "يَ", "s": "يَ", "g": "ي"}, {"d": "يُ", "s": "يُ", "g": "ي"}, {"d": "يِ", "s": "يِ", "g": "ي"}], "3": [{"d": "بَا", "s": "بَا", "g": "ب"}, {"d": "بُو", "s": "بُو", "g": "ب"}, {"d": "بِي", "s": "بِي", "g": "ب"}, {"d": "أَبْ", "s": "أَبْ", "g": "ب"}, {"d": "بٌ", "s": "بٌ", "g": "ب"}, {"d": "بٍ", "s": "بٍ", "g": "ب"}, {"d": "تَا", "s": "تَا", "g": "ت"}, {"d": "تُو", "s": "تُو", "g": "ت"}, {"d": "تِي", "s": "تِي", "g": "ت"}, {"d": "أَتْ", "s": "أَتْ", "g": "ت"}, {"d": "تٌ", "s": "تٌ", "g": "ت"}, {"d": "تٍ", "s": "تٍ", "g": "ت"}, {"d": "دَا", "s": "دَا", "g": "د"}, {"d": "دُو", "s": "دُو", "g": "د"}, {"d": "دِي", "s": "دِي", "g": "د"}, {"d": "أَدْ", "s": "أَدْ", "g": "د"}, {"d": "دٌ", "s": "دٌ", "g": "د"}, {"d": "دٍ", "s": "دٍ", "g": "د"}, {"d": "رَا", "s": "رَا", "g": "ر"}, {"d": "رُو", "s": "رُو", "g": "ر"}, {"d": "رِي", "s": "رِي", "g": "ر"}, {"d": "أَرْ", "s": "أَرْ", "g": "ر"}, {"d": "رٌ", "s": "رٌ", "g": "ر"}, {"d": "رٍ", "s": "رٍ", "g": "ر"}, {"d": "سَا", "s": "سَا", "g": "س"}, {"d": "سُو", "s": "سُو", "g": "س"}, {"d": "سِي", "s": "سِي", "g": "س"}, {"d": "أَسْ", "s": "أَسْ", "g": "س"}, {"d": "سٌ", "s": "سٌ", "g": "س"}, {"d": "سٍ", "s": "سٍ", "g": "س"}, {"d": "مَا", "s": "مَا", "g": "م"}, {"d": "مُو", "s": "مُو", "g": "م"}, {"d": "مِي", "s": "مِي", "g": "م"}, {"d": "أَمْ", "s": "أَمْ", "g": "م"}, {"d": "مٌ", "s": "مٌ", "g": "م"}, {"d": "مٍ", "s": "مٍ", "g": "م"}, {"d": "نَا", "s": "نَا", "g": "ن"}, {"d": "نُو", "s": "نُو", "g": "ن"}, {"d": "نِي", "s": "نِي", "g": "ن"}, {"d": "أَنْ", "s": "أَنْ", "g": "ن"}, {"d": "نٌ", "s": "نٌ", "g": "ن"}, {"d": "نٍ", "s": "نٍ", "g": "ن"}, {"d": "لَا", "s": "لَا", "g": "ل"}, {"d": "لُو", "s": "لُو", "g": "ل"}, {"d": "لِي", "s": "لِي", "g": "ل"}, {"d": "أَلْ", "s": "أَلْ", "g": "ل"}, {"d": "لٌ", "s": "لٌ", "g": "ل"}, {"d": "لٍ", "s": "لٍ", "g": "ل"}, {"d": "كَا", "s": "كَا", "g": "ك"}, {"d": "كُو", "s": "كُو", "g": "ك"}, {"d": "كِي", "s": "كِي", "g": "ك"}, {"d": "أَكْ", "s": "أَكْ", "g": "ك"}, {"d": "كٌ", "s": "كٌ", "g": "ك"}, {"d": "كٍ", "s": "كٍ", "g": "ك"}, {"d": "فَا", "s": "فَا", "g": "ف"}, {"d": "فُو", "s": "فُو", "g": "ف"}, {"d": "فِي", "s": "فِي", "g": "ف"}, {"d": "أَفْ", "s": "أَفْ", "g": "ف"}, {"d": "فٌ", "s": "فٌ", "g": "ف"}, {"d": "فٍ", "s": "فٍ", "g": "ف"}], "4": [{"d": "بـ", "s": ["بَاء", "في أول الكلمة"], "g": "ب"}, {"d": "ـبـ", "s": ["بَاء", "في وسط الكلمة"], "g": "ب"}, {"d": "ـب", "s": ["بَاء", "في آخر الكلمة"], "g": "ب"}, {"d": "تـ", "s": ["تَاء", "في أول الكلمة"], "g": "ت"}, {"d": "ـتـ", "s": ["تَاء", "في وسط الكلمة"], "g": "ت"}, {"d": "ـت", "s": ["تَاء", "في آخر الكلمة"], "g": "ت"}, {"d": "ثـ", "s": ["ثَاء", "في أول الكلمة"], "g": "ث"}, {"d": "ـثـ", "s": ["ثَاء", "في وسط الكلمة"], "g": "ث"}, {"d": "ـث", "s": ["ثَاء", "في آخر الكلمة"], "g": "ث"}, {"d": "جـ", "s": ["جِيم", "في أول الكلمة"], "g": "ج"}, {"d": "ـجـ", "s": ["جِيم", "في وسط الكلمة"], "g": "ج"}, {"d": "ـج", "s": ["جِيم", "في آخر الكلمة"], "g": "ج"}, {"d": "حـ", "s": ["حَاء", "في أول الكلمة"], "g": "ح"}, {"d": "ـحـ", "s": ["حَاء", "في وسط الكلمة"], "g": "ح"}, {"d": "ـح", "s": ["حَاء", "في آخر الكلمة"], "g": "ح"}, {"d": "خـ", "s": ["خَاء", "في أول الكلمة"], "g": "خ"}, {"d": "ـخـ", "s": ["خَاء", "في وسط الكلمة"], "g": "خ"}, {"d": "ـخ", "s": ["خَاء", "في آخر الكلمة"], "g": "خ"}, {"d": "سـ", "s": ["سِين", "في أول الكلمة"], "g": "س"}, {"d": "ـسـ", "s": ["سِين", "في وسط الكلمة"], "g": "س"}, {"d": "ـس", "s": ["سِين", "في آخر الكلمة"], "g": "س"}, {"d": "شـ", "s": ["شِين", "في أول الكلمة"], "g": "ش"}, {"d": "ـشـ", "s": ["شِين", "في وسط الكلمة"], "g": "ش"}, {"d": "ـش", "s": ["شِين", "في آخر الكلمة"], "g": "ش"}, {"d": "صـ", "s": ["صَاد", "في أول الكلمة"], "g": "ص"}, {"d": "ـصـ", "s": ["صَاد", "في وسط الكلمة"], "g": "ص"}, {"d": "ـص", "s": ["صَاد", "في آخر الكلمة"], "g": "ص"}, {"d": "عـ", "s": ["عَيْن", "في أول الكلمة"], "g": "ع"}, {"d": "ـعـ", "s": ["عَيْن", "في وسط الكلمة"], "g": "ع"}, {"d": "ـع", "s": ["عَيْن", "في آخر الكلمة"], "g": "ع"}, {"d": "غـ", "s": ["غَيْن", "في أول الكلمة"], "g": "غ"}, {"d": "ـغـ", "s": ["غَيْن", "في وسط الكلمة"], "g": "غ"}, {"d": "ـغ", "s": ["غَيْن", "في آخر الكلمة"], "g": "غ"}, {"d": "فـ", "s": ["فَاء", "في أول الكلمة"], "g": "ف"}, {"d": "ـفـ", "s": ["فَاء", "في وسط الكلمة"], "g": "ف"}, {"d": "ـف", "s": ["فَاء", "في آخر الكلمة"], "g": "ف"}, {"d": "قـ", "s": ["قَاف", "في أول الكلمة"], "g": "ق"}, {"d": "ـقـ", "s": ["قَاف", "في وسط الكلمة"], "g": "ق"}, {"d": "ـق", "s": ["قَاف", "في آخر الكلمة"], "g": "ق"}, {"d": "كـ", "s": ["كَاف", "في أول الكلمة"], "g": "ك"}, {"d": "ـكـ", "s": ["كَاف", "في وسط الكلمة"], "g": "ك"}, {"d": "ـك", "s": ["كَاف", "في آخر الكلمة"], "g": "ك"}, {"d": "لـ", "s": ["لَام", "في أول الكلمة"], "g": "ل"}, {"d": "ـلـ", "s": ["لَام", "في وسط الكلمة"], "g": "ل"}, {"d": "ـل", "s": ["لَام", "في آخر الكلمة"], "g": "ل"}, {"d": "مـ", "s": ["مِيم", "في أول الكلمة"], "g": "م"}, {"d": "ـمـ", "s": ["مِيم", "في وسط الكلمة"], "g": "م"}, {"d": "ـم", "s": ["مِيم", "في آخر الكلمة"], "g": "م"}, {"d": "نـ", "s": ["نُون", "في أول الكلمة"], "g": "ن"}, {"d": "ـنـ", "s": ["نُون", "في وسط الكلمة"], "g": "ن"}, {"d": "ـن", "s": ["نُون", "في آخر الكلمة"], "g": "ن"}, {"d": "هـ", "s": ["هَاء", "في أول الكلمة"], "g": "ه"}, {"d": "ـهـ", "s": ["هَاء", "في وسط الكلمة"], "g": "ه"}, {"d": "ـه", "s": ["هَاء", "في آخر الكلمة"], "g": "ه"}, {"d": "يـ", "s": ["يَاء", "في أول الكلمة"], "g": "ي"}, {"d": "ـيـ", "s": ["يَاء", "في وسط الكلمة"], "g": "ي"}, {"d": "ـي", "s": ["يَاء", "في آخر الكلمة"], "g": "ي"}], "5": [{"d": "بَا", "s": "بَا", "g": "ب"}, {"d": "بُو", "s": "بُو", "g": "ب"}, {"d": "بِي", "s": "بِي", "g": "ب"}, {"d": "مَا", "s": "مَا", "g": "م"}, {"d": "مُو", "s": "مُو", "g": "م"}, {"d": "مِي", "s": "مِي", "g": "م"}, {"d": "سَا", "s": "سَا", "g": "س"}, {"d": "سُو", "s": "سُو", "g": "س"}, {"d": "سِي", "s": "سِي", "g": "س"}, {"d": "نَا", "s": "نَا", "g": "ن"}, {"d": "نُو", "s": "نُو", "g": "ن"}, {"d": "نِي", "s": "نِي", "g": "ن"}, {"d": "لَا", "s": "لَا", "g": "ل"}, {"d": "لُو", "s": "لُو", "g": "ل"}, {"d": "لِي", "s": "لِي", "g": "ل"}, {"d": "دَا", "s": "دَا", "g": "د"}, {"d": "دُو", "s": "دُو", "g": "د"}, {"d": "دِي", "s": "دِي", "g": "د"}, {"d": "بَتْ", "s": "بَتْ", "g": "ب"}, {"d": "سُمْ", "s": "سُمْ", "g": "س"}, {"d": "نِلْ", "s": "نِلْ", "g": "ن"}, {"d": "رَمْ", "s": "رَمْ", "g": "ر"}, {"d": "كُنْ", "s": "كُنْ", "g": "ك"}, {"d": "فِيلْ", "s": "فِيلْ", "g": "ف"}, {"d": "تَابْ", "s": "تَابْ", "g": "ت"}, {"d": "قُمْ", "s": "قُمْ", "g": "ق"}], "6": [{"d": "بَاب", "s": "بَاب", "g": "بَاب", "h": "🚪"}, {"d": "بَيْت", "s": "بَيْت", "g": "بَيْت", "h": "🏠"}, {"d": "قَلَم", "s": "قَلَم", "g": "قَلَم", "h": "✏️"}, {"d": "شَمْس", "s": "شَمْس", "g": "شَمْس", "h": "☀️"}, {"d": "قَمَر", "s": "قَمَر", "g": "قَمَر", "h": "🌙"}, {"d": "وَلَد", "s": "وَلَد", "g": "وَلَد", "h": "👦"}, {"d": "بِنْت", "s": "بِنْت", "g": "بِنْت", "h": "👧"}, {"d": "سَمَك", "s": "سَمَك", "g": "سَمَك", "h": "🐟"}, {"d": "مَوْز", "s": "مَوْز", "g": "مَوْز", "h": "🍌"}, {"d": "كِتَاب", "s": "كِتَاب", "g": "كِتَاب", "h": "📕"}, {"d": "أَسَد", "s": "أَسَد", "g": "أَسَد", "h": "🦁"}, {"d": "فِيل", "s": "فِيل", "g": "فِيل", "h": "🐘"}, {"d": "بَطَّة", "s": "بَطَّة", "g": "بَطَّة", "h": "🦆"}, {"d": "وَرْدَة", "s": "وَرْدَة", "g": "وَرْدَة", "h": "🌹"}, {"d": "شَجَرَة", "s": "شَجَرَة", "g": "شَجَرَة", "h": "🌳"}, {"d": "نَجْمَة", "s": "نَجْمَة", "g": "نَجْمَة", "h": "⭐"}, {"d": "كُرَة", "s": "كُرَة", "g": "كُرَة", "h": "⚽"}, {"d": "قِطَّة", "s": "قِطَّة", "g": "قِطَّة", "h": "🐱"}, {"d": "جَمَل", "s": "جَمَل", "g": "جَمَل", "h": "🐪"}, {"d": "سَيَّارَة", "s": "سَيَّارَة", "g": "سَيَّارَة", "h": "🚗"}], "7": [{"d": "الشَّمْس", "s": "الشَّمْس", "g": "الشَّمْس"}, {"d": "القَمَر", "s": "القَمَر", "g": "القَمَر"}, {"d": "السَّمَك", "s": "السَّمَك", "g": "السَّمَك"}, {"d": "البَاب", "s": "البَاب", "g": "البَاب"}, {"d": "النَّجْم", "s": "النَّجْم", "g": "النَّجْم"}, {"d": "الكِتَاب", "s": "الكِتَاب", "g": "الكِتَاب"}, {"d": "الوَرْدَة", "s": "الوَرْدَة", "g": "الوَرْدَة"}, {"d": "التُّفَّاح", "s": "التُّفَّاح", "g": "التُّفَّاح"}, {"d": "مُعَلِّم", "s": "مُعَلِّم", "g": "مُعَلِّم"}, {"d": "سُكَّر", "s": "سُكَّر", "g": "سُكَّر"}, {"d": "الدِّيك", "s": "الدِّيك", "g": "الدِّيك"}, {"d": "الفِيل", "s": "الفِيل", "g": "الفِيل"}, {"d": "الرُّمَّان", "s": "الرُّمَّان", "g": "الرُّمَّان"}, {"d": "الأَسَد", "s": "الأَسَد", "g": "الأَسَد"}, {"d": "الزَّهْرَة", "s": "الزَّهْرَة", "g": "الزَّهْرَة"}, {"d": "الجَمَل", "s": "الجَمَل", "g": "الجَمَل"}, {"d": "الطَّائِر", "s": "الطَّائِر", "g": "الطَّائِر"}, {"d": "البَحْر", "s": "البَحْر", "g": "البَحْر"}], "8": [{"d": "أَنَا أُحِبُّ أُمِّي", "s": "أَنَا أُحِبُّ أُمِّي", "g": "أَنَا أُحِبُّ أُمِّي", "l": 1}, {"d": "القِطَّةُ تَشْرَبُ الحَلِيب", "s": "القِطَّةُ تَشْرَبُ الحَلِيب", "g": "القِطَّةُ تَشْرَبُ الحَلِيب", "l": 1}, {"d": "الشَّمْسُ مُشْرِقَة", "s": "الشَّمْسُ مُشْرِقَة", "g": "الشَّمْسُ مُشْرِقَة", "l": 1}, {"d": "أَخِي يَلْعَبُ الكُرَة", "s": "أَخِي يَلْعَبُ الكُرَة", "g": "أَخِي يَلْعَبُ الكُرَة", "l": 1}, {"d": "أَقْرَأُ كِتَابًا", "s": "أَقْرَأُ كِتَابًا", "g": "أَقْرَأُ كِتَابًا", "l": 1}, {"d": "الوَلَدُ فِي البَيْت", "s": "الوَلَدُ فِي البَيْت", "g": "الوَلَدُ فِي البَيْت", "l": 1}, {"d": "البِنْتُ تَأْكُلُ التُّفَّاح", "s": "البِنْتُ تَأْكُلُ التُّفَّاح", "g": "البِنْتُ تَأْكُلُ التُّفَّاح", "l": 1}, {"d": "السَّمَكَةُ فِي المَاء", "s": "السَّمَكَةُ فِي المَاء", "g": "السَّمَكَةُ فِي المَاء", "l": 1}, {"d": "الطَّائِرُ يَطِير", "s": "الطَّائِرُ يَطِير", "g": "الطَّائِرُ يَطِير", "l": 1}, {"d": "أَبِي فِي العَمَل", "s": "أَبِي فِي العَمَل", "g": "أَبِي فِي العَمَل", "l": 1}, {"d": "الوَرْدَةُ جَمِيلَة", "s": "الوَرْدَةُ جَمِيلَة", "g": "الوَرْدَةُ جَمِيلَة", "l": 1}, {"d": "أَنَا أَغْسِلُ يَدِي", "s": "أَنَا أَغْسِلُ يَدِي", "g": "أَنَا أَغْسِلُ يَدِي", "l": 1}], "9": [{"d": "ذَهَبَ سَامِي إِلَى الحَدِيقَة", "s": "ذَهَبَ سَامِي إِلَى الحَدِيقَة", "g": "ذَهَبَ سَامِي إِلَى الحَدِيقَة", "l": 1}, {"d": "رَأَى سَامِي عُصْفُورًا صَغِيرًا", "s": "رَأَى سَامِي عُصْفُورًا صَغِيرًا", "g": "رَأَى سَامِي عُصْفُورًا صَغِيرًا", "l": 1}, {"d": "العُصْفُورُ يُغَنِّي فَوْقَ الشَّجَرَة", "s": "العُصْفُورُ يُغَنِّي فَوْقَ الشَّجَرَة", "g": "العُصْفُورُ يُغَنِّي فَوْقَ الشَّجَرَة", "l": 1}, {"d": "جَلَسَتْ لَيْلَى تَقْرَأُ قِصَّة", "s": "جَلَسَتْ لَيْلَى تَقْرَأُ قِصَّة", "g": "جَلَسَتْ لَيْلَى تَقْرَأُ قِصَّة", "l": 1}, {"d": "القِصَّةُ عَنْ أَرْنَبٍ سَرِيع", "s": "القِصَّةُ عَنْ أَرْنَبٍ سَرِيع", "g": "القِصَّةُ عَنْ أَرْنَبٍ سَرِيع", "l": 1}, {"d": "شَرِبَ الأَرْنَبُ مِنَ النَّهْر", "s": "شَرِبَ الأَرْنَبُ مِنَ النَّهْر", "g": "شَرِبَ الأَرْنَبُ مِنَ النَّهْر", "l": 1}, {"d": "نَامَ القِطُّ تَحْتَ الشَّمْس", "s": "نَامَ القِطُّ تَحْتَ الشَّمْس", "g": "نَامَ القِطُّ تَحْتَ الشَّمْس", "l": 1}, {"d": "لَعِبَ الأَطْفَالُ بِالكُرَة", "s": "لَعِبَ الأَطْفَالُ بِالكُرَة", "g": "لَعِبَ الأَطْفَالُ بِالكُرَة", "l": 1}, {"d": "زَرَعَتْ جَدَّتِي وَرْدَةً حَمْرَاء", "s": "زَرَعَتْ جَدَّتِي وَرْدَةً حَمْرَاء", "g": "زَرَعَتْ جَدَّتِي وَرْدَةً حَمْرَاء", "l": 1}, {"d": "فَرِحَ الجَمِيعُ بِالمَطَر", "s": "فَرِحَ الجَمِيعُ بِالمَطَر", "g": "فَرِحَ الجَمِيعُ بِالمَطَر", "l": 1}], "10": [{"d": "أَنَا بَطَلٌ أَقْرَأُ كُلَّ يَوْم", "s": "أَنَا بَطَلٌ أَقْرَأُ كُلَّ يَوْم", "g": "أَنَا بَطَلٌ أَقْرَأُ كُلَّ يَوْم", "l": 1}, {"d": "سَافَرَتِ العَائِلَةُ إِلَى البَحْر", "s": "سَافَرَتِ العَائِلَةُ إِلَى البَحْر", "g": "سَافَرَتِ العَائِلَةُ إِلَى البَحْر", "l": 1}, {"d": "بَنَى الأَطْفَالُ قَلْعَةً مِنَ الرَّمْل", "s": "بَنَى الأَطْفَالُ قَلْعَةً مِنَ الرَّمْل", "g": "بَنَى الأَطْفَالُ قَلْعَةً مِنَ الرَّمْل", "l": 1}, {"d": "سَاعَدَتْ نَدَى صَدِيقَتَهَا فِي الدَّرْس", "s": "سَاعَدَتْ نَدَى صَدِيقَتَهَا فِي الدَّرْس", "g": "سَاعَدَتْ نَدَى صَدِيقَتَهَا فِي الدَّرْس", "l": 1}, {"d": "القِرَاءَةُ تَفْتَحُ لَنَا أَبْوَابَ العِلْم", "s": "القِرَاءَةُ تَفْتَحُ لَنَا أَبْوَابَ العِلْم", "g": "القِرَاءَةُ تَفْتَحُ لَنَا أَبْوَابَ العِلْم", "l": 1}, {"d": "فِي اللَّيْلِ تَلْمَعُ النُّجُوم", "s": "فِي اللَّيْلِ تَلْمَعُ النُّجُوم", "g": "فِي اللَّيْلِ تَلْمَعُ النُّجُوم", "l": 1}, {"d": "قَطَفَ أَحْمَدُ التُّفَّاحَ مِنَ الشَّجَرَة", "s": "قَطَفَ أَحْمَدُ التُّفَّاحَ مِنَ الشَّجَرَة", "g": "قَطَفَ أَحْمَدُ التُّفَّاحَ مِنَ الشَّجَرَة", "l": 1}, {"d": "شَكَرَ الوَلَدُ مُعَلِّمَهُ بِأَدَب", "s": "شَكَرَ الوَلَدُ مُعَلِّمَهُ بِأَدَب", "g": "شَكَرَ الوَلَدُ مُعَلِّمَهُ بِأَدَب", "l": 1}]}, "prompts": {"1": "اسمع الحرف ثم اختره", "2": "اسمع الصوت ثم اختره", "3": "اسمع الصوت ثم اختره", "4": "اسمع ثم اختر شكل الحرف", "5": "اسمع المقطع ثم اختره", "6": "اسمع الكلمة ثم اخترها", "7": "اسمع الكلمة ثم اخترها", "8": "اسمع الجملة ثم اخترها", "9": "اسمع الجملة ثم اخترها", "10": "اسمع الجملة ثم اخترها"}, "words": {"أ": {"w": "أَسَد", "e": "🦁"}, "ب": {"w": "بَطَّة", "e": "🦆"}, "ت": {"w": "تُفَّاحَة", "e": "🍎"}, "ث": {"w": "ثَعْلَب", "e": "🦊"}, "ج": {"w": "جَمَل", "e": "🐫"}, "ح": {"w": "حِصَان", "e": "🐴"}, "خ": {"w": "خَرُوف", "e": "🐑"}, "د": {"w": "دُبّ", "e": "🐻"}, "ذ": {"w": "ذُرَة", "e": "🌽"}, "ر": {"w": "رُمَّان", "e": "🔴"}, "ز": {"w": "زَهْرَة", "e": "🌸"}, "س": {"w": "سَمَكَة", "e": "🐟"}, "ش": {"w": "شَجَرَة", "e": "🌳"}, "ص": {"w": "صَقْر", "e": "🦅"}, "ض": {"w": "ضِفْدَع", "e": "🐸"}, "ط": {"w": "طَائِرَة", "e": "✈️"}, "ظ": {"w": "ظَرْف", "e": "✉️"}, "ع": {"w": "عُصْفُور", "e": "🐦"}, "غ": {"w": "غُرَاب", "e": "🐦‍⬛"}, "ف": {"w": "فِيل", "e": "🐘"}, "ق": {"w": "قَمَر", "e": "🌙"}, "ك": {"w": "كُرَة", "e": "⚽"}, "ل": {"w": "لَيْمُون", "e": "🍋"}, "م": {"w": "مَوْز", "e": "🍌"}, "ن": {"w": "نَجْمَة", "e": "⭐"}, "ه": {"w": "هِلَال", "e": "🌙"}, "و": {"w": "وَرْدَة", "e": "🌹"}, "ي": {"w": "يَد", "e": "✋"}}, "extra": [{"w": "بَيْت", "e": "🏠", "l": "ب"}, {"w": "سَيَّارَة", "e": "🚗", "l": "س"}, {"w": "مَدْرَسَة", "e": "🏫", "l": "م"}, {"w": "كِتَاب", "e": "📖", "l": "ك"}], "shapeSim": [["ب", "ت", "ث", "ن", "ي"], ["ج", "ح", "خ"], ["د", "ذ", "ر", "ز"], ["س", "ش", "ص", "ض"], ["ط", "ظ"], ["ع", "غ"], ["ف", "ق"], ["ك", "ل"], ["أ", "ه", "م", "و"]], "soundSim": [["س", "ص", "ث", "ش"], ["ت", "ط", "د"], ["د", "ض", "ذ"], ["ذ", "ز", "ظ"], ["ه", "ح", "خ"], ["ك", "ق", "غ"], ["أ", "ع", "ه"], ["ج", "ش"], ["ف", "ث"], ["ر", "ل", "ن"], ["م", "ب", "و"], ["ي", "ج"]], "worlds": [{"n": 1, "title": "الحديقة", "emoji": "🌳", "desc": "4 جولات سهلة", "fixed": true, "mode": "picture", "choices": 4, "rounds": 4, "names": true, "free": true}, {"n": 2, "title": "البستان", "emoji": "🍎", "desc": "5 جولات", "mode": "picture", "letters": ["أ", "ب", "ت", "ج", "د", "ر", "م", "ف"], "choices": 4, "rounds": 5, "names": true, "free": true}, {"n": 3, "title": "المزرعة", "emoji": "🐑", "desc": "حروف جديدة", "mode": "picture", "letters": ["ح", "خ", "ز", "س", "ش", "ق", "ك", "ل", "ن", "و", "ي", "ه", "ع"], "choices": 4, "rounds": 6, "names": true, "free": true}, {"n": 4, "title": "الغابة", "emoji": "🌲", "desc": "كل الحروف — صور بلا أسماء", "mode": "picture", "choices": 4, "rounds": 6, "names": false}, {"n": 5, "title": "النهر", "emoji": "🏞️", "desc": "بأي حرف يبدأ؟", "mode": "letter", "choices": 4, "rounds": 6, "names": true}, {"n": 6, "title": "الجبل", "emoji": "⛰️", "desc": "بأي حرف يبدأ؟ بلا أسماء", "mode": "letter", "choices": 4, "rounds": 7, "names": false}, {"n": 7, "title": "الصحراء", "emoji": "🐫", "desc": "6 خيارات وحروف متشابهة", "mode": "picture", "choices": 6, "rounds": 8, "names": false, "similar": "shape"}, {"n": 8, "title": "البحر", "emoji": "🌊", "desc": "حروف متشابهة الشكل + 3 قلوب", "mode": "letter", "choices": 4, "rounds": 8, "names": false, "similar": "shape", "hearts": 3}, {"n": 9, "title": "الفضاء", "emoji": "🪐", "desc": "اسمع فقط — حروف متقاربة الصوت", "mode": "listen", "choices": 4, "rounds": 8, "similar": "sound", "hearts": 3}, {"n": 10, "title": "القلعة", "emoji": "🏰", "desc": "سباق مع الوقت", "mode": "picture", "choices": 6, "rounds": 10, "names": false, "similar": "shape", "hearts": 3, "seconds": 12}, {"n": 11, "title": "البركان", "emoji": "🌋", "desc": "كل الأنواع + وقت أقصر", "mode": "mixed", "choices": 6, "rounds": 10, "names": false, "similar": "sound", "hearts": 3, "seconds": 10}, {"n": 12, "title": "تاج الأبطال", "emoji": "👑", "desc": "التحدي الأكبر", "mode": "mixed", "choices": 6, "rounds": 12, "names": false, "similar": "shape", "hearts": 3, "seconds": 8}], "fixed": [{"letter": "ب", "options": ["مَوْز", "سَمَكَة", "بَيْت", "سَيَّارَة"], "answer": "بَيْت"}, {"letter": "م", "options": ["مَوْز", "سَمَكَة", "قَمَر", "سَيَّارَة"], "answer": "مَوْز"}, {"letter": "س", "options": ["سَمَكَة", "مَوْز", "بَيْت", "قَمَر"], "answer": "سَمَكَة"}, {"letter": "ق", "options": ["قَمَر", "مَوْز", "سَمَكَة", "بَيْت"], "answer": "قَمَر"}], "letters": {"أ": {"name": "أَلِف", "sound": "أَ"}, "ب": {"name": "بَاء", "sound": "بَ"}, "ت": {"name": "تَاء", "sound": "تَ"}, "ث": {"name": "ثَاء", "sound": "ثَ"}, "ج": {"name": "جِيم", "sound": "جَ"}, "ح": {"name": "حَاء", "sound": "حَ"}, "خ": {"name": "خَاء", "sound": "خَ"}, "د": {"name": "دَال", "sound": "دَ"}, "ذ": {"name": "ذَال", "sound": "ذَ"}, "ر": {"name": "رَاء", "sound": "رَ"}, "ز": {"name": "زَاي", "sound": "زَ"}, "س": {"name": "سِين", "sound": "سَ"}, "ش": {"name": "شِين", "sound": "شَ"}, "ص": {"name": "صَاد", "sound": "صَ"}, "ض": {"name": "ضَاد", "sound": "ضَ"}, "ط": {"name": "طَاء", "sound": "طَ"}, "ظ": {"name": "ظَاء", "sound": "ظَ"}, "ع": {"name": "عَيْن", "sound": "عَ"}, "غ": {"name": "غَيْن", "sound": "غَ"}, "ف": {"name": "فَاء", "sound": "فَ"}, "ق": {"name": "قَاف", "sound": "قَ"}, "ك": {"name": "كَاف", "sound": "كَ"}, "ل": {"name": "لَام", "sound": "لَ"}, "م": {"name": "مِيم", "sound": "مَ"}, "ن": {"name": "نُون", "sound": "نَ"}, "ه": {"name": "هَاء", "sound": "هَ"}, "و": {"name": "وَاو", "sound": "وَ"}, "ي": {"name": "يَاء", "sound": "يَ"}}};
const U = D.units, TOTAL = U.reduce((a, u) => a + u.lessons, 0), LETTERS = Object.keys(D.letters);
const WORD = {}; for (const k of LETTERS) WORD[D.words[k].w] = Object.assign({ l: k }, D.words[k]); for (const x of D.extra) WORD[x.w] = { w: x.w, e: x.e, l: x.l };
const PRAISE = ["أحسنت!", "رائع يا بطل!", "ممتاز!", "برافو!"];
const PROMPT = { picture: "ساعد ندى! اختر الشيء الذي يبدأ بحرف", letter: "بأي حرف يبدأ اسم هذا الشيء؟", listen: "اسمع الكلمة: بأي حرف تبدأ؟" };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const sayOf = (x) => Array.isArray(x) ? x.join(" ") : x;
let A = null, S = null, who = null, run = null, timer = null;
const KEY = () => "dalil:abtal:" + who;
function st() {
  const w = A.who();
  if (S && who === w) return S;
  who = w;
  try { S = JSON.parse(localStorage.getItem(KEY()) || "null"); } catch (e) { S = null; }
  S = Object.assign({ done: {}, stars: 0, streak: 0, last: "", worlds: {} }, S || {});
  return S;
}
function save() { try { localStorage.setItem(KEY(), JSON.stringify(S)); } catch (e) {} }
const day = (d) => (d || new Date()).toISOString().slice(0, 10);
function gain(n) {
  S.stars += n;
  const t = day(), y = day(new Date(Date.now() - 864e5));
  if (S.last !== t) { S.streak = S.last === y ? S.streak + 1 : 1; S.last = t; }
  save();
}
const speak = (t) => { try { A.say(t); } catch (e) {} };
const num = (n) => A.num(n);
const btn = (a, label, cls, extra) => `<button class="${cls || "btn"}" data-st="ab" data-a="${a}"${extra || ""}>${label}</button>`;
const starsOf = (m) => m === 0 ? 3 : m <= 2 ? 2 : 1;
const doneN = () => U.reduce((a, u) => a + Math.min(u.lessons, S.done[u.n] || 0), 0);

/* ---------- رحلة القراءة ---------- */
function slice(lv, i) {
  const pool = D.pools[lv], n = U[lv - 1].lessons, k = Math.max(4, Math.ceil(pool.length / n)), s = Math.floor(i % n * (pool.length / n)), out = [];
  for (let o = 0; o < k; o++) out.push(pool[(s + o) % pool.length]);
  return out;
}
function makeQ(lv, i, prev) {
  const pool = D.pools[lv];
  let sl = slice(lv, i);
  if (prev && sl.length > 1) sl = sl.filter((c) => c.d !== prev.d);
  const t = pick(sl);
  const same = shuffle(pool.filter((c) => c.g === t.g && c.d !== t.d)), other = shuffle(pool.filter((c) => c.g !== t.g));
  return { t, o: shuffle([t, ...[...same.slice(0, 2), ...other].slice(0, 3)]), p: null };
}
function lessonRun(lv, i) {
  const qs = []; let prev = null;
  for (let k = 0; k < 5; k++) { const q = makeQ(lv, i, prev); qs.push(q); prev = q.t; }
  return { kind: "L", lv, i, qs, k: 0, miss: 0 };
}
function vLesson(r) {
  if (!run || run.kind !== "L" || run.lv !== r.lv || run.i !== r.i) { run = lessonRun(r.lv, r.i); const R0 = run; setTimeout(() => { if (run === R0 && R0.k === 0) speak(sayOf(R0.qs[0].t.s)); }, 350); }
  const R = run, u = U[r.lv - 1];
  if (R.k >= R.qs.length) {
    const s = starsOf(R.miss), next = r.i + 1 < u.lessons ? r.i + 1 : null;
    return `<div class="nh"><section class="nh-panel nh-end"><div class="nh-emo">🦊</div>
      <div class="ab-stars">${"⭐".repeat(s)}${"☆".repeat(3 - s)}</div>
      <p class="nh-q">${s === 3 ? "رائع يا بطل! قراءة بلا أخطاء 🌟" : s === 2 ? "شغل حلو! كمان شوية وتبقى نجم 💪" : "محاولة جميلة، جرّب مرة كمان 🙂"}</p>
      ${next !== null ? btn("lesson", "الدرس التالي ←", "btn", ` data-lv="${r.lv}" data-i="${next}" data-rep="1"`) : btn("level", "🏁 كل دروس المستوى", "btn", ` data-lv="${r.lv}" data-rep="1"`)}
      ${btn("again", "🔄 أعد الدرس", "btn ghost")}</section></div>`;
  }
  const q = R.qs[R.k], long = q.t.l;
  const opts = q.o.map((o, j) => {
    let c = "nh-opt ab-opt" + (long ? " long" : "");
    if (q.p !== null) { if (o === q.t) c += " good"; else if (j === q.p) c += " bad"; }
    return `<button class="${c}" data-st="ab" data-a="opt" data-i="${j}"${q.p !== null ? " disabled" : ""}>${o.d}</button>`;
  }).join("");
  const ok = q.p !== null && q.o[q.p] === q.t;
  return `<div class="nh"><div class="nh-crumb">${u.emoji} ${u.title} · الدرس ${num(r.i + 1)} من ${num(u.lessons)}</div>
    <section class="nh-panel"><div class="nh-prog"><div style="width:${R.k / R.qs.length * 100}%"></div></div>
    <div class="ab-ask"><button class="ab-say" data-st="ab" data-a="say" aria-label="اسمع مرة تانية">🔊</button><b>${D.prompts[r.lv]}</b></div>
    <div class="ab-opts${long ? " one" : ""}">${opts}</div>
    ${q.p !== null ? `<div class="nh-fb ${ok ? "good" : "bad"}">${ok ? pick(PRAISE) : `الإجابة الصحيحة: <b class="ab-ans">${q.t.d}</b>`}${q.t.h ? ` <span class="ab-hint">${q.t.h}</span>` : ""}
      <div>${btn("next", R.k < R.qs.length - 1 ? "التالي ←" : "النتيجة 🏁")}</div></div>` : ""}</section></div>`;
}
function vLevel(r) {
  const u = U[r.lv - 1], dn = Math.min(u.lessons, S.done[u.n] || 0);
  return `<div class="nh"><section class="nh-hero ab-hero"><div class="nh-mascot">${u.emoji}</div><div class="grow"><h2>المستوى ${num(u.n)}: ${u.title}</h2>
    <p>${u.sub} · ${u.skills}</p><div class="nh-prog light"><div style="width:${dn / u.lessons * 100}%"></div></div><p class="nh-meta">${num(dn)}/${num(u.lessons)} درس</p></div></section>
    <div class="ab-lessons">${Array.from({ length: u.lessons }, (_, i) => `<button class="ab-ls${i < dn ? " done" : i === dn ? " now" : ""}" data-st="ab" data-a="lesson" data-lv="${u.n}" data-i="${i}">
      <b>${num(i + 1)}</b>${i < dn ? "<small>⭐</small>" : ""}</button>`).join("")}</div></div>`;
}

/* ---------- مغامرة الحروف ---------- */
function similar(l, n, kind) {
  const g = kind === "sound" ? D.soundSim : kind === "shape" ? D.shapeSim : [];
  const near = shuffle([...new Set(g.filter((x) => x.includes(l)).flat())].filter((x) => x !== l));
  const far = shuffle(LETTERS.filter((x) => x !== l && !near.includes(x)));
  return [...near, ...far].slice(0, n);
}
function worldQ(w, k, prev) {
  if (w.fixed) { const f = D.fixed[k % D.fixed.length]; return { mode: "picture", letter: f.letter, word: WORD[f.answer], ans: f.answer, o: shuffle(f.options.map((x) => WORD[x])), p: null }; }
  const pool = (w.letters || LETTERS).filter((x) => x !== prev), l = pick(pool);
  const mode = w.mode === "mixed" ? pick(["picture", "letter", "listen"]) : w.mode;
  const others = similar(l, w.choices - 1, w.similar), word = WORD[D.words[l].w];
  return mode === "picture" ? { mode, letter: l, word, ans: word.w, o: shuffle([l, ...others].map((x) => WORD[D.words[x].w])), p: null }
    : { mode, letter: l, word, ans: l, o: shuffle([l, ...others]), p: null };
}
function worldRun(n) {
  const w = D.worlds[n - 1], qs = []; let prev = null;
  for (let k = 0; k < w.rounds; k++) { const q = worldQ(w, k, prev); qs.push(q); prev = q.letter; }
  return { kind: "W", n, w, qs, k: 0, miss: 0, hearts: w.hearts || 0, over: false };
}
function armTimer() {
  clearTimeout(timer);
  const R = run; if (!R || R.kind !== "W" || !R.w.seconds || R.over || R.k >= R.qs.length) return;
  const k = R.k;
  timer = setTimeout(() => { if (run === R && R.k === k && R.qs[k].p === null) { R.qs[k].p = -1; wrong(R); A.refresh(false); } }, R.w.seconds * 1000);
}
function wrong(R) { R.miss++; if (R.hearts) { R.hearts--; if (R.hearts <= 0) R.over = true; } }
function qSpeak(q) { if (q.mode === "picture") speak("حرف " + D.letters[q.letter].name); else speak(q.word.w); }
function vWorld(r) {
  if (!run || run.kind !== "W" || run.n !== r.n) { run = worldRun(r.n); const R0 = run; setTimeout(() => { if (run === R0 && R0.k === 0) { qSpeak(R0.qs[0]); armTimer(); } }, 350); }
  const R = run, w = R.w;
  if (R.ended || (!R.over && R.k >= R.qs.length)) {
    clearTimeout(timer);
    const s = R.over ? 0 : starsOf(R.miss);
    return `<div class="nh"><section class="nh-panel nh-end"><div class="nh-emo">${R.over ? "💔" : w.emoji}</div>
      <div class="ab-stars">${s ? "⭐".repeat(s) + "☆".repeat(3 - s) : ""}</div>
      <p class="nh-q">${R.over ? "خلصت القلوب! جرّب تاني وهتقدر 💪" : `خلّصت «${w.title}»! ${s === 3 ? "بلا أخطاء 🌟" : ""}`}</p>
      ${btn("again", "🔄 العب تاني", "btn")}${!R.over && r.n < D.worlds.length ? btn("world", "العالم اللي بعده ←", "btn ghost", ` data-n="${r.n + 1}" data-rep="1"`) : ""}</section></div>`;
  }
  const q = R.qs[R.k], names = w.names !== false;
  const ok = q.p !== null && q.p >= 0 && (q.mode === "picture" ? q.o[q.p].w : q.o[q.p]) === q.ans;
  let ask = "", opts = "";
  if (q.mode === "picture") {
    ask = `<div class="ab-ask"><button class="ab-say" data-st="ab" data-a="say" aria-label="اسمع">🔊</button><b>${PROMPT.picture}</b><span class="ab-letter">${q.letter}</span></div>`;
    opts = q.o.map((o, j) => { let c = "nh-opt ab-pic"; if (q.p !== null) { if (o.w === q.ans) c += " good"; else if (j === q.p) c += " bad"; }
      return `<button class="${c}" data-st="ab" data-a="wopt" data-i="${j}"${q.p !== null ? " disabled" : ""}><span class="e">${o.e}</span>${names || q.p !== null ? `<small>${o.w}</small>` : ""}</button>`; }).join("");
  } else {
    ask = `<div class="ab-ask"><button class="ab-say" data-st="ab" data-a="say" aria-label="اسمع">🔊</button><b>${PROMPT[q.mode]}</b></div>
      ${q.mode === "letter" ? `<div class="ab-thing"><span class="e">${q.word.e}</span>${names || q.p !== null ? `<small>${q.word.w}</small>` : ""}</div>` : `<div class="ab-thing"><span class="e">👂</span></div>`}`;
    opts = q.o.map((o, j) => { let c = "nh-opt ab-opt"; if (q.p !== null) { if (o === q.ans) c += " good"; else if (j === q.p) c += " bad"; }
      return `<button class="${c}" data-st="ab" data-a="wopt" data-i="${j}"${q.p !== null ? " disabled" : ""}>${o}</button>`; }).join("");
  }
  return `<div class="nh"><div class="nh-crumb">${w.emoji} ${w.title} · جولة ${num(R.k + 1)} من ${num(R.qs.length)}${R.hearts ? ` · ${"❤️".repeat(R.hearts)}` : ""}</div>
    <section class="nh-panel"><div class="nh-prog"><div style="width:${R.k / R.qs.length * 100}%"></div></div>
    ${w.seconds && q.p === null ? `<div class="ab-timer"><i style="animation-duration:${w.seconds}s"></i></div>` : ""}
    ${ask}<div class="ab-opts${w.choices > 4 ? " six" : ""}">${opts}</div>
    ${q.p !== null ? `<div class="nh-fb ${ok ? "good" : "bad"}">${ok ? pick(PRAISE) : q.p < 0 ? "⏰ الوقت خلص!" : "مش هي 🙂"} ${q.word.e} <b>${q.word.w}</b> تبدأ بحرف <b>${q.letter}</b>
      <div>${btn("wnext", R.k < R.qs.length - 1 && !R.over ? "التالي ←" : "النتيجة 🏁")}</div></div>` : ""}</section></div>`;
}

/* ---------- الرئيسية ---------- */
function vHome() {
  run = null; clearTimeout(timer);
  const dn = doneN(), nextU = U.find((u) => (S.done[u.n] || 0) < u.lessons);
  return `<div class="nh">
    <section class="nh-hero ab-hero"><div class="nh-mascot">🦊</div><div class="grow">
      <h2>أهلًا يا بطل! أنا ندى 👋</h2><p>نتعلم نقرأ مع بعض: نسمع ونختار، حرف حرف لحد ما نقرأ قصة كاملة.</p>
      <div class="nh-chips"><span>⭐ ${num(S.stars)}</span><span>🔥 ${num(S.streak)} ${S.streak === 1 ? "يوم" : "أيام"}</span><span>📖 ${num(dn)}/${num(TOTAL)}</span></div>
      <div class="nh-prog light"><div style="width:${dn / TOTAL * 100}%"></div></div></div></section>
    ${nextU ? `<button class="nh-next" style="--c:#6c5ce7" data-st="ab" data-a="lesson" data-lv="${nextU.n}" data-i="${S.done[nextU.n] || 0}">
      <span class="nh-emo">${nextU.emoji}</span><span class="grow"><small>${dn ? "كمّل من حيث وقفت" : "ابدأ من هنا"}</small><b>${nextU.title}: الدرس ${num((S.done[nextU.n] || 0) + 1)}</b></span><span class="nh-go">▶</span></button>` : ""}
    <h2 class="sec">📚 رحلة القراءة</h2>
    <div class="nh-grid">${U.map((u) => { const d = Math.min(u.lessons, S.done[u.n] || 0);
      return `<button class="nh-card${d >= u.lessons ? " done" : ""}" style="--c:#6c5ce7" data-st="ab" data-a="level" data-lv="${u.n}">
        ${d >= u.lessons ? '<span class="nh-done">🏅</span>' : ""}<span class="nh-emo">${u.emoji}</span><b>${num(u.n)}. ${u.title}</b><small>${u.sub} · ${num(d)}/${num(u.lessons)}</small></button>`; }).join("")}</div>
    <h2 class="sec">🗺️ مغامرة الحروف</h2>
    <div class="nh-grid">${D.worlds.map((w) => { const b = S.worlds[w.n] || 0;
      return `<button class="nh-card${b ? " done" : ""}" style="--c:#00b894" data-st="ab" data-a="world" data-n="${w.n}">
        ${b ? `<span class="nh-done">${"⭐".repeat(b)}</span>` : ""}<span class="nh-emo">${w.emoji}</span><b>${w.title}</b><small>${w.desc}</small></button>`; }).join("")}</div>
  </div>`;
}

function view(r, api) {
  A = api; st();
  if (r.v === "abtalLv") return vLevel(r);
  if (r.v === "abtalL") return vLesson(r);
  if (r.v === "abtalW") return vWorld(r);
  return vHome();
}
function click(el, api) {
  A = api; st();
  const a = el.dataset.a, r = api.top(), R = run;
  switch (a) {
    case "level": run = null; (el.dataset.rep ? api.replace : api.push)({ v: "abtalLv", lv: +el.dataset.lv }); break;
    case "lesson": run = null; (el.dataset.rep ? api.replace : api.push)({ v: "abtalL", lv: +el.dataset.lv, i: +el.dataset.i }); break;
    case "world": run = null; (el.dataset.rep ? api.replace : api.push)({ v: "abtalW", n: +el.dataset.n }); break;
    case "again": run = null; api.refresh(false); break;
    case "say": if (R && R.kind === "L") speak(sayOf(R.qs[R.k].t.s)); else if (R && R.kind === "W") qSpeak(R.qs[R.k]); break;
    case "opt": {
      if (!R || R.kind !== "L") break;
      const q = R.qs[R.k]; if (q.p !== null) break;
      q.p = +el.dataset.i;
      if (q.o[q.p] === q.t) gain(1); else { R.miss++; speak(sayOf(q.t.s)); }
      api.refresh(false); break;
    }
    case "next": {
      if (!R || R.kind !== "L") break;
      R.k++;
      if (R.k >= R.qs.length) {
        const u = U[R.lv - 1], before = S.done[u.n] || 0;
        S.done[u.n] = Math.min(u.lessons, Math.max(before, R.i + 1)); gain(5);
        if (S.done[u.n] > before && api.syncLesson) api.syncLesson("ab:" + u.n + "-" + (R.i + 1));
        if (R.miss === 0) api.toast("🎉 ⭐ ⭐ ⭐");
      } else { const q = R.qs[R.k]; setTimeout(() => { if (run === R && R.qs[R.k] === q) speak(sayOf(q.t.s)); }, 250); }
      api.refresh(false); break;
    }
    case "wopt": {
      if (!R || R.kind !== "W") break;
      const q = R.qs[R.k]; if (q.p !== null) break;
      clearTimeout(timer);
      q.p = +el.dataset.i;
      const v = q.mode === "picture" ? q.o[q.p].w : q.o[q.p];
      if (v === q.ans) gain(1); else wrong(R);
      speak(q.word.w); api.refresh(false); break;
    }
    case "wnext": {
      if (!R || R.kind !== "W") break;
      R.k++;
      if (R.over) R.ended = true;
      if (!R.over && R.k >= R.qs.length) { const s = starsOf(R.miss); if (s > (S.worlds[R.n] || 0)) { S.worlds[R.n] = s; } gain(3); }
      else if (!R.over) { const q = R.qs[R.k]; setTimeout(() => { if (run === R && R.qs[R.k] === q) { qSpeak(q); armTimer(); } }, 250); }
      api.refresh(false); break;
    }
  }
  return true;
}
window.Abtal = { view, click, total: TOTAL, title: "أبطال اللغة العربية" };
})();

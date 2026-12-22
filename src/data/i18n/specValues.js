// The English words inside specification values ("Max 5% (by grade)"), for the translated product pages.
// Order of the texts: ar, fr, es, de, ru. Names and units that are the same everywhere (Sortex, ASTA, SHU, ppm, mm) stay.
const LANGS = ['ar', 'fr', 'es', 'de', 'ru'];
const GRADE = ['حسب الدرجة', 'selon le grade', 'según el grado', 'je nach Qualität', 'в зависимости от сорта'];
const SPEC = ['حسب المواصفات', 'selon cahier des charges', 'según especificación', 'nach Spezifikation', 'по спецификации'];
const forGrade = (g) => [`لدرجة ${g}`, `pour le grade ${g}`, `para el grado ${g}`, `für Qualität ${g}`, `для сорта ${g}`];

const PHRASES = {
  Max: ['بحد أقصى', 'max.', 'máx.', 'max.', 'макс.'],
  Min: ['بحد أدنى', 'min.', 'mín.', 'mind.', 'мин.'],
  Approx: ['نحو', 'env.', 'aprox.', 'ca.', 'около'],
  Nil: ['لا يوجد', 'néant', 'nulo', 'keine', 'отсутствует'],
  Absent: ['غير موجود', 'absence', 'ausente', 'nicht nachweisbar', 'не обнаружено'],
  'Absent in': ['غير موجود في', 'absence dans', 'ausencia en', 'nicht nachweisbar in', 'не обнаружено в'],
  'Strictly Negative': ['سلبي تمامًا', 'strictement négatif', 'estrictamente negativo', 'strikt negativ', 'строго отрицательно'],
  'by count': ['بالعدد', 'en nombre', 'en número', 'nach Anzahl', 'по количеству'],
  'by weight': ['بالوزن', 'en poids', 'en peso', 'nach Gewicht', 'по массе'],
  'cfu/g': ['وحدة تشكيل مستعمرة/غ', 'UFC/g', 'UFC/g', 'KBE/g', 'КОЕ/г'],
  mesh: ['مش', 'mesh', 'mesh', 'Mesh', 'меш'],
  count: ['حبة', 'grains', 'granos', 'Körner', 'зёрен'],
  months: ['شهرًا', 'mois', 'meses', 'Monate', 'месяцев'],
  'per oz': ['لكل أونصة', 'par once', 'por onza', 'pro Unze', 'на унцию'],
  'mm to': ['mm –', 'mm –', 'mm –', 'mm –', 'mm –'],
  average: ['في المتوسط', 'en moyenne', 'de media', 'im Durchschnitt', 'в среднем'],
  'by grade': GRADE,
  'grade dependent': GRADE,
  'depending on grade': GRADE,
  'to specification': SPEC,
  customized: ['حسب الطلب', 'sur mesure', 'a medida', 'nach Kundenwunsch', 'по заказу'],
  'on request': ['عند الطلب', 'sur demande', 'a petición', 'auf Anfrage', 'по запросу'],
  'other grades on request': ['درجات أخرى عند الطلب', 'autres grades sur demande', 'otros grados a petición', 'andere Qualitäten auf Anfrage', 'другие сорта по запросу'],
  'standard grades': ['الدرجات القياسية', 'grades standard', 'grados estándar', 'Standardqualitäten', 'стандартные сорта'],
  'premium grade': ['الدرجة الممتازة', 'grade premium', 'grado premium', 'Premiumqualität', 'премиум-сорт'],
  'premium grades up to': ['الدرجات الممتازة حتى', 'grades premium jusqu’à', 'grados premium hasta', 'Premiumqualitäten bis', 'премиум-сорта до'],
  'for whole premium grade': ['للدرجة الممتازة الكاملة', 'pour le grade premium entier', 'para el grado premium entero', 'für ganze Premiumqualität', 'для цельного премиум-сорта'],
  'for premium Sortex': ['لدرجة Sortex الممتازة', 'pour le Sortex premium', 'para Sortex premium', 'für Premium-Sortex', 'для премиум-сорта Sortex'],
  'premium sorting': ['فرز ممتاز', 'tri premium', 'selección premium', 'Premium-Sortierung', 'премиум-сортировка'],
  'for 99.9% grade': forGrade('99.9%'),
  'for 99.5% grade': forGrade('99.5%'),
  'for Sortex grade': forGrade('Sortex'),
  'Sortex cleaned': ['منظف بجهاز Sortex', 'nettoyé Sortex', 'limpieza Sortex', 'Sortex-gereinigt', 'очистка Sortex'],
  'Machine-cleaned': ['تنظيف آلي', 'nettoyage mécanique', 'limpieza mecánica', 'maschinell gereinigt', 'машинная очистка'],
  'Washed, cleaned, oiled on request': ['مغسول ومنظف، ومدهون بالزيت عند الطلب', 'lavé, nettoyé, huilé sur demande', 'lavado, limpio, aceitado a petición', 'gewaschen, gereinigt, auf Anfrage geölt', 'мытый, очищенный, с маслом по запросу'],
  'Within market limits': ['ضمن حدود السوق المستهدفة', 'dans les limites du marché', 'dentro de los límites del mercado', 'innerhalb der Grenzwerte des Marktes', 'в пределах норм рынка'],
  'tested per lot': ['تُفحص كل دفعة', 'testé par lot', 'analizado por lote', 'je Charge geprüft', 'проверяется в каждой партии'],
  'tested on request': ['الفحص عند الطلب', 'testé sur demande', 'análisis a petición', 'Prüfung auf Anfrage', 'проверка по запросу'],
  'EU Compliant': ['متوافق مع متطلبات الاتحاد الأوروبي', 'conforme UE', 'conforme con la UE', 'EU-konform', 'соответствует нормам ЕС'],
  EU: ['الاتحاد الأوروبي', 'UE', 'UE', 'EU', 'ЕС'],
  category: ['الفئة', 'catégorie', 'categoría', 'Kategorie', 'категория'],
  standard: ['قياسي', 'standard', 'estándar', 'Standard', 'стандарт'],
  sterilized: ['معقم', 'stérilisé', 'esterilizado', 'sterilisiert', 'стерилизованный'],
  'lower if steam-treated': ['أقل مع المعالجة بالبخار', 'moins si traité à la vapeur', 'menos si se trata con vapor', 'niedriger bei Dampfbehandlung', 'ниже при обработке паром'],
  'No added starch or foreign matter': ['بدون نشا مضاف أو مواد غريبة', 'sans amidon ajouté ni matières étrangères', 'sin almidón añadido ni materias extrañas', 'ohne zugesetzte Stärke oder Fremdstoffe', 'без добавленного крахмала и посторонних примесей'],
  'Macroscopic, microscopic and TLC': ['فحص عياني ومجهري وكروماتوغرافي (TLC)', 'macroscopique, microscopique et CCM', 'macroscópica, microscópica y TLC', 'makroskopisch, mikroskopisch und DC', 'макроскопия, микроскопия и ТСХ'],
  'Standard or buyer formula': ['تركيبة قياسية أو حسب وصفة المشتري', 'formule standard ou de l’acheteur', 'fórmula estándar o del comprador', 'Standard- oder Käuferrezeptur', 'стандартный рецепт или рецепт покупателя'],
  'rich in Eugenol': ['غني بالأوجينول', 'riche en eugénol', 'rico en eugenol', 'reich an Eugenol', 'богато эвгенолом'],
  'With or without seeds': ['مع البذور أو بدونها', 'avec ou sans graines', 'con o sin semillas', 'mit oder ohne Samen', 'с семенами или без'],
  bark: ['لحاء', 'écorce', 'corteza', 'Rinde', 'кора'],
  basmati: ['بسمتي', 'basmati', 'basmati', 'Basmati', 'басмати'],
  Broken: ['كسر', 'brisures', 'partidos', 'Bruch', 'дроблёных зёрен'],
  'pre-cooked': ['قبل الطهي', 'avant cuisson', 'antes de cocer', 'ungekocht', 'до варки'],
  Raw: ['خام', 'cru', 'crudo', 'roh', 'непропаренный'],
  'By type': ['حسب النوع', 'selon le type', 'según el tipo', 'je nach Typ', 'по типу'],
  'Fine / medium': ['ناعم / متوسط', 'fin / moyen', 'fino / medio', 'fein / mittel', 'мелкий / средний'],
  Strong: ['قوية', 'fort', 'fuerte', 'kräftig', 'сильный'],
  White: ['أبيض', 'blanc', 'blanco', 'weiß', 'белый'],
  'White to creamy': ['أبيض إلى كريمي', 'blanc à crème', 'blanco a crema', 'weiß bis cremefarben', 'от белого до кремового'],
  'Creamy white': ['أبيض كريمي', 'blanc crème', 'blanco crema', 'cremeweiß', 'кремово-белый'],
  'Golden yellow': ['أصفر ذهبي', 'jaune doré', 'amarillo dorado', 'goldgelb', 'золотисто-жёлтый'],
  'dark red': ['أحمر داكن', 'rouge foncé', 'rojo oscuro', 'dunkelrot', 'тёмно-красный'],
  'Light Green to Olive Green': ['أخضر فاتح إلى أخضر زيتوني', 'vert clair à vert olive', 'verde claro a verde oliva', 'hellgrün bis olivgrün', 'от светло-зелёного до оливкового'],
};

const byPhrase = Object.fromEntries(Object.entries(PHRASES).map(([k, v]) => [k.toLowerCase(), v]));
// Longest phrase first, whole words only, in one pass so that a translated word is never replaced again.
const RE = new RegExp(`(?<![A-Za-z])(?:${Object.keys(PHRASES).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.]/g, '\\.')).join('|')})(?![A-Za-z])`, 'gi');

export function specValue(lang, value) {
  const i = LANGS.indexOf(lang);
  const text = value.replace(RE, (m) => byPhrase[m.toLowerCase()][i]);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

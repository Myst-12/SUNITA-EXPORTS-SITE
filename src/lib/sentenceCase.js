// "Cumin Seeds" → "cumin seeds" mid-sentence. Place names, "Indian" and codes (1121, S4) keep their capitals.
const PROPER = /^(Indian|India|Sona|Masuri|Guntur|Sannam|Mundu|Wonder|Hot|Resham|Patti|Kashmiri|Byadgi|Teja|Unjha|Malabar|Nizamabad|Erode|Salem|Rajapuri|Lakadong|Alleppey|Kerala|Gujarat|Rajasthan)$/;
export const labelInSentence = (s) => s.split(' ').map((w) => (PROPER.test(w.replace(/[^A-Za-z]/g, '')) || /^[A-Z0-9-]{2,}$|\d/.test(w) ? w : w.toLowerCase())).join(' ');

// scene-art.js — the little illustrated scenes that flip when a letter
// vanishes: a planet becomes a plane, a friend becomes a fiend. Each scene
// is one bold inline SVG silhouette, drawn big enough to read at a glance.

const S = (inner) => `<svg viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;

export const SCENE_ART = {
  planet: S('<circle cx="50" cy="50" r="24" fill="#5b8def"/><ellipse cx="50" cy="56" rx="42" ry="11" fill="none" stroke="#ffd166" stroke-width="7"/><circle cx="42" cy="43" r="5" fill="#9ec1ff"/>'),
  plane: S('<path d="M10 58 L92 22 L64 84 L52 62 Z" fill="#e8f1ff"/><path d="M52 62 L92 22" stroke="#5b8def" stroke-width="4"/>'),
  friend: S('<circle cx="36" cy="38" r="13" fill="#ffd166"/><circle cx="64" cy="38" r="13" fill="#7be0a3"/><path d="M18 86 Q36 58 50 86 Q64 58 82 86 L82 92 L18 92 Z" fill="#5b8def"/>'),
  fiend: S('<circle cx="50" cy="54" r="30" fill="#e5484d"/><path d="M28 34 L18 12 L40 26 Z" fill="#8c1d2f"/><path d="M72 34 L82 12 L60 26 Z" fill="#8c1d2f"/><circle cx="40" cy="50" r="4" fill="#fff"/><circle cx="60" cy="50" r="4" fill="#fff"/><path d="M36 68 Q50 78 64 68 L58 76 L50 70 L42 76 Z" fill="#fff"/>'),
  snail: S('<circle cx="38" cy="56" r="24" fill="#f4a259"/><circle cx="38" cy="56" r="12" fill="none" stroke="#bc4b51" stroke-width="5"/><path d="M56 72 Q84 72 88 52" stroke="#7be0a3" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="88" cy="46" r="6" fill="#7be0a3"/>'),
  nail: S('<path d="M42 14 L58 14 L58 26 L54 26 L54 78 L50 90 L46 78 L46 26 L42 26 Z" fill="#cfd8e3"/><rect x="34" y="8" width="32" height="9" rx="3" fill="#8fa3b8"/>'),
  train: S('<rect x="16" y="30" width="56" height="34" rx="7" fill="#e5484d"/><rect x="66" y="42" width="18" height="22" rx="4" fill="#b02a30"/><rect x="24" y="38" width="14" height="12" fill="#ffe9a8"/><rect x="44" y="38" width="14" height="12" fill="#ffe9a8"/><circle cx="30" cy="72" r="8" fill="#333"/><circle cx="58" cy="72" r="8" fill="#333"/><rect x="10" y="80" width="80" height="5" fill="#8fa3b8"/>'),
  rain: S('<ellipse cx="50" cy="34" rx="32" ry="17" fill="#9ec1ff"/><path d="M28 58 L22 74 M50 58 L44 74 M72 58 L66 74" stroke="#5b8def" stroke-width="7" stroke-linecap="round"/>'),
  chair: S('<rect x="28" y="12" width="10" height="44" fill="#f4a259"/><rect x="28" y="50" width="48" height="10" fill="#bc4b51"/><rect x="32" y="60" width="8" height="28" fill="#f4a259"/><rect x="64" y="60" width="8" height="28" fill="#f4a259"/>'),
  hair: S('<circle cx="50" cy="56" r="24" fill="#ffd9b3"/><path d="M26 52 Q24 20 50 18 Q76 20 74 52 Q66 34 50 34 Q34 34 26 52 Z" fill="#6b4226"/><circle cx="42" cy="56" r="3" fill="#333"/><circle cx="58" cy="56" r="3" fill="#333"/><path d="M42 68 Q50 74 58 68" stroke="#333" stroke-width="3" fill="none"/>'),
  cloud: S('<ellipse cx="42" cy="56" rx="26" ry="18" fill="#e8f1ff"/><ellipse cx="64" cy="48" rx="22" ry="16" fill="#ffffff"/>'),
  loud: S('<path d="M16 42 L34 42 L58 24 L58 76 L34 58 L16 58 Z" fill="#ffd166"/><path d="M68 36 Q80 50 68 64 M78 28 Q96 50 78 72" stroke="#e5484d" stroke-width="6" fill="none" stroke-linecap="round"/>'),
  bridge: S('<path d="M8 66 Q50 30 92 66" stroke="#f4a259" stroke-width="8" fill="none"/><path d="M8 78 L92 78" stroke="#8fa3b8" stroke-width="6"/><path d="M26 54 L26 78 M50 44 L50 78 M74 54 L74 78" stroke="#f4a259" stroke-width="5"/>'),
  bride: S('<circle cx="50" cy="24" r="11" fill="#ffd9b3"/><path d="M50 34 L28 88 L72 88 Z" fill="#ffffff"/><path d="M38 22 Q50 8 62 22" stroke="#ffd166" stroke-width="5" fill="none"/><circle cx="66" cy="58" r="8" fill="#ff8fab"/>'),
  plate: S('<circle cx="50" cy="50" r="34" fill="#e8f1ff"/><circle cx="50" cy="50" r="21" fill="none" stroke="#9ec1ff" stroke-width="5"/>'),
  late: S('<circle cx="50" cy="50" r="34" fill="#ffffff"/><circle cx="50" cy="50" r="34" fill="none" stroke="#e5484d" stroke-width="7"/><path d="M50 50 L50 30 M50 50 L66 58" stroke="#333" stroke-width="6" stroke-linecap="round"/>'),
  ghost: S('<path d="M28 88 L28 46 Q28 18 50 18 Q72 18 72 46 L72 88 L61 76 L50 88 L39 76 Z" fill="#e8f1ff"/><circle cx="41" cy="44" r="4" fill="#333"/><circle cx="59" cy="44" r="4" fill="#333"/><ellipse cx="50" cy="58" rx="5" ry="7" fill="#333"/>'),
  host: S('<circle cx="50" cy="30" r="13" fill="#ffd9b3"/><path d="M30 88 Q34 54 50 54 Q66 54 70 88 Z" fill="#7be0a3"/><path d="M66 60 L86 44" stroke="#ffd9b3" stroke-width="8" stroke-linecap="round"/><path d="M84 30 L92 30 L90 44 L86 44 Z" fill="#ffd166"/>'),
  start: S('<rect x="20" y="14" width="6" height="72" fill="#8fa3b8"/><path d="M26 16 L76 26 L26 40 Z" fill="#7be0a3"/>'),
  art: S('<circle cx="50" cy="52" r="32" fill="#f4a259"/><circle cx="38" cy="40" r="7" fill="#e5484d"/><circle cx="60" cy="36" r="6" fill="#5b8def"/><circle cx="62" cy="60" r="7" fill="#7be0a3"/><circle cx="40" cy="64" r="6" fill="#ffd166"/>'),
  heart: S('<path d="M50 86 Q14 58 20 32 Q26 12 50 28 Q74 12 80 32 Q86 58 50 86 Z" fill="#e5484d"/>'),
  hat: S('<ellipse cx="50" cy="66" rx="40" ry="10" fill="#5b8def"/><path d="M30 66 Q32 30 50 30 Q68 30 70 66 Z" fill="#3a6fd8"/><rect x="30" y="56" width="40" height="8" fill="#ffd166"/>'),
  stone: S('<path d="M18 74 L28 34 Q50 18 74 34 L84 74 Z" fill="#8fa3b8"/><path d="M34 44 L50 36 L58 52" stroke="#cfd8e3" stroke-width="5" fill="none"/>'),
  one: S('<path d="M42 84 L42 28 L30 40" stroke="#ffd166" stroke-width="13" fill="none" stroke-linecap="round"/><rect x="26" y="80" width="48" height="9" rx="4" fill="#ffd166"/>'),
};

export function sceneSvg(sceneName) {
  return SCENE_ART[sceneName] || SCENE_ART.stone;
}

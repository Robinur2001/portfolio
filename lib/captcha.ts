// A small first-party image CAPTCHA. Glyphs are paths, not selectable SVG text.
// This discourages basic scraping; a managed anti-bot service is stronger against OCR.
const glyphs: Record<string, string[]> = {
  A:["01110","10001","10001","11111","10001","10001","10001"],
  C:["01111","10000","10000","10000","10000","10000","01111"],
  E:["11111","10000","10000","11110","10000","10000","11111"],
  F:["11111","10000","10000","11110","10000","10000","10000"],
  H:["10001","10001","10001","11111","10001","10001","10001"],
  K:["10001","10010","10100","11000","10100","10010","10001"],
  M:["10001","11011","10101","10101","10001","10001","10001"],
  N:["10001","11001","10101","10011","10001","10001","10001"],
  P:["11110","10001","10001","11110","10000","10000","10000"],
  R:["11110","10001","10001","11110","10100","10010","10001"],
  T:["11111","00100","00100","00100","00100","00100","00100"],
  X:["10001","10001","01010","00100","01010","10001","10001"],
  Y:["10001","10001","01010","00100","00100","00100","00100"],
  "3":["11110","00001","00001","01110","00001","00001","11110"],
  "4":["10010","10010","10010","11111","00010","00010","00010"],
  "7":["11111","00001","00010","00100","01000","01000","01000"],
  "9":["01110","10001","10001","01111","00001","00001","01110"],
};
export function makeCaptcha() {
  const alphabet = Object.keys(glyphs), random = crypto.getRandomValues(new Uint8Array(64));
  let answer = "", paths = "";
  for (let i = 0; i < 6; i++) {
    const char = alphabet[random[i] % alphabet.length]; answer += char;
    let path = "";
    glyphs[char].forEach((row, y) => [...row].forEach((bit, x) => { if (bit === "1") path += `M${x * 4} ${y * 5}h4v5h-4z`; }));
    paths += `<path d="${path}" fill="${i % 2 ? "#080202" : "#080202"}" transform="translate(${22 + i * 36} ${17 + random[i + 6] % 9}) rotate(${random[i + 12] % 19 - 9} 10 17)"/>`;
  }
  let noise = "";
  for (let i = 0; i < 7; i++) noise += `<path d="M0 ${random[20 + i] % 70} Q130 ${random[30 + i] % 70} 260 ${random[40 + i] % 70}" stroke="#19b91c" opacity=".25" fill="none"/>`;
  return { answer, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="76" viewBox="0 0 260 76"><rect width="260" height="76" rx="8" fill="#eaf3e5"/>${paths}${noise}</svg>` };
}


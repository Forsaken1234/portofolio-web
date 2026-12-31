// The symbol of NTUST, one bit for each point of a 64 × 64 picture. From the logo on www.ntust.edu.tw.
const bits = atob(
  "AAAAAAAAAAAAAAABgAAAAAAAAAfAAAAAAAAAD/AAAAAAAAA//AAAAAAAAP/+AAAAAAAB//+AAAAAAAf//+AAAAAAH///8AAAAAB////8AAAAEP/4P/8QAAAx/8AP/xgAAHH/gAP/DAAAcf8AAf8OAADx/gAA/w8AAfH8AAD/DwAD8fwAAH8PgAPx+AAAfw/AB/H4AAA/D8AH8fgAAD8P4A/x+AAAPw/gD/H4AAA/D/Af8fgAAD8P8B/x+AAAPw/wH/H4AAB/D/Af8fwAAH8P+D/x/AAA/w/4P/H+AAD/D/g/8f8AAf8P+D/x/4AH/w/4P/H/4A//D/x/8P////4P/H/wP///+B/8f/wP///wP/x//gf//8D//D//gf//A//4P//gf/4H//g///Af+B//+D///A/gf//4P///A8D///gf///AA///+B///+AP///wH///+D////AP///8f///8A////x////gD////H///+AH///8f///wAf///x////AA////H///4AB///8f///gAH///x///8AAP///H///gAAf//8f//8AAA///x///gAAB///H//8AAAD//8f//gAAAD//x//8AAAAH//H//AAAAAH/8f/wAAAAAH/x/8AAAAAAD/H+AAAAAAAA8eAAAAAAAAAAAAAAAAAAAAAAAAAA=",
);

export const inSymbol = (x: number, y: number) => ((bits.charCodeAt(y * 8 + (x >> 3)) >> (7 - (x & 7))) & 1) === 1;

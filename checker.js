// 答案判斷：接受 3/5、0.6、√3/2、根號3/2、sqrt(3)/2、20√3/3 等寫法
(function (root) {
  function toHalf(s) {
    return s.replace(/[！-～]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
            .replace(/　/g, " ");
  }
  function normalize(s) {
    return toHalf(String(s || ""))
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/根號|sqrt|√/g, "r")
      .replace(/[×xX]/g, "*").replace(/÷/g, "/")
      .replace(/°|度|公尺|m$/g, "");
  }
  // 小型運算式解析器（不使用 eval）
  function evaluate(raw) {
    const s = normalize(raw);
    if (!s) return NaN;
    let i = 0;
    const peek = () => s[i];
    function number() {
      const m = /^\d*\.?\d+/.exec(s.slice(i));
      if (!m) throw 0;
      i += m[0].length;
      return parseFloat(m[0]);
    }
    function factor() {
      const c = peek();
      if (c === "-") { i++; return -factor(); }
      if (c === "+") { i++; return factor(); }
      if (c === "r") { i++; return Math.sqrt(factor()); }
      if (c === "(") { i++; const v = expr(); if (peek() !== ")") throw 0; i++; return v; }
      return number();
    }
    function term() {
      let v = factor();
      for (;;) {
        const c = peek();
        if (c === "*") { i++; v *= factor(); }
        else if (c === "/") { i++; v /= factor(); }
        else if (c === "r" || c === "(" || (c && /[\d.]/.test(c))) { v *= factor(); } // 隱含乘法 20√3
        else return v;
      }
    }
    function expr() {
      let v = term();
      for (;;) {
        const c = peek();
        if (c === "+") { i++; v += term(); }
        else if (c === "-") { i++; v -= term(); }
        else return v;
      }
    }
    try {
      const v = expr();
      return i === s.length ? v : NaN;
    } catch (e) { return NaN; }
  }
  function isCorrect(q, input) {
    if (q.type === "text") {
      const v = normalize(input).replace(/[∠a-c]$/i, "");
      return q.accept.some(a => normalize(a) === v || normalize(a) === normalize(input));
    }
    const v = evaluate(input);
    if (!isFinite(v)) return false;
    const tol = q.tol != null ? q.tol : 0.006;
    return Math.abs(v - q.ans) <= tol;
  }
  root.QuizChecker = { evaluate, isCorrect, normalize };
  if (typeof module !== "undefined") module.exports = root.QuizChecker;
})(typeof window !== "undefined" ? window : globalThis);

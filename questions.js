// 題庫：依「九上數學 32 三角比」影片內容（sin/cos/tan 定義、特殊角、計算機求角度、簡易測量）
// 所有三角形：∠C = 90°，a = BC（∠A 的對邊）、b = AC、c = AB（斜邊）
const R2 = Math.SQRT2, R3 = Math.sqrt(3);

const EXERCISES = {
  ex1: {
    title: "練習一",
    questions: [
      { q: "直角三角形中，∠A 的「對邊 ÷ 斜邊」稱為 ∠A 的 ____ 。（填 sin / cos / tan）", type: "text", accept: ["sin", "sina", "正弦"], show: "sin",
        why: "sin A = 對邊 / 斜邊。" },
      { q: "△ABC 中 ∠C = 90°，BC = 3、AC = 4、AB = 5，則 sin A = ____ 。", type: "num", ans: 3/5, show: "3/5",
        why: "∠A 的對邊是 BC = 3，斜邊 AB = 5，所以 sin A = 3/5。" },
      { q: "同上題（BC = 3、AC = 4、AB = 5），cos A = ____ 。", type: "num", ans: 4/5, show: "4/5",
        why: "∠A 的鄰邊是 AC = 4，cos A = 鄰邊/斜邊 = 4/5。" },
      { q: "同上題（BC = 3、AC = 4、AB = 5），tan A = ____ 。", type: "num", ans: 3/4, show: "3/4",
        why: "tan A = 對邊/鄰邊 = BC/AC = 3/4。" },
      { q: "同上題（BC = 3、AC = 4、AB = 5），tan B = ____ 。", type: "num", ans: 4/3, show: "4/3",
        why: "∠B 的對邊是 AC = 4、鄰邊是 BC = 3，tan B = 4/3（剛好是 tan A 的倒數）。" },
      { q: "sin 30° = ____ 。", type: "num", ans: 1/2, show: "1/2",
        why: "30°-60°-90° 三角形三邊比 1 : √3 : 2，30° 的對邊是 1、斜邊是 2。" },
      { q: "cos 60° = ____ 。", type: "num", ans: 1/2, show: "1/2",
        why: "60° 的鄰邊是 1、斜邊是 2，所以 cos 60° = 1/2。" },
      { q: "tan 45° = ____ 。", type: "num", ans: 1, show: "1",
        why: "等腰直角三角形兩股相等，對邊 = 鄰邊，tan 45° = 1。" },
      { q: "sin 60° = ____ 。（可用 √ 或「根號」，例如 √2/2）", type: "num", ans: R3/2, show: "√3/2",
        why: "60° 的對邊是 √3、斜邊是 2，所以 sin 60° = √3/2。" },
      { q: "△ABC 中 ∠C = 90°，∠A = 30°，斜邊 AB = 10，則 BC = ____ 。", type: "num", ans: 5, show: "5",
        why: "BC = AB × sin 30° = 10 × 1/2 = 5。" },
      { q: "△ABC 中 ∠C = 90°，AC = 5、BC = 12、AB = 13，則 cos B = ____ 。", type: "num", ans: 12/13, show: "12/13",
        why: "∠B 的鄰邊是 BC = 12，cos B = 12/13。" },
      { q: "用計算機求角度：θ 為銳角且 sin θ = 0.5，則 θ = ____ 度。", type: "num", ans: 30, show: "30", tol: 0.05,
        why: "按 sin⁻¹（SHIFT + sin）0.5 = 30°。" },
      { q: "用計算機求角度：θ 為銳角且 tan θ = 1，則 θ = ____ 度。", type: "num", ans: 45, show: "45", tol: 0.05,
        why: "tan⁻¹ 1 = 45°。" },
      { q: "簡易測量：站在離大樹 10 公尺的地方，看樹頂的仰角是 45°（不計身高），樹高約 ____ 公尺。", type: "num", ans: 10, show: "10", tol: 0.05,
        why: "樹高 = 10 × tan 45° = 10 × 1 = 10 公尺。" },
      { q: "sin²30° + cos²30° = ____ 。", type: "num", ans: 1, show: "1",
        why: "(1/2)² + (√3/2)² = 1/4 + 3/4 = 1。任何銳角都有 sin²θ + cos²θ = 1。" }
    ]
  },
  ex2: {
    title: "練習二",
    questions: [
      { q: "直角三角形中，∠A 的「鄰邊 ÷ 斜邊」稱為 ∠A 的 ____ 。（填 sin / cos / tan）", type: "text", accept: ["cos", "cosa", "餘弦"], show: "cos",
        why: "cos A = 鄰邊 / 斜邊。" },
      { q: "直角三角形中，∠A 的「對邊 ÷ 鄰邊」稱為 ∠A 的 ____ 。（填 sin / cos / tan）", type: "text", accept: ["tan", "tana", "正切"], show: "tan",
        why: "tan A = 對邊 / 鄰邊。" },
      { q: "△ABC 中 ∠C = 90°，BC = 6、AC = 8、AB = 10，則 sin B = ____ 。", type: "num", ans: 4/5, show: "4/5（= 8/10）",
        why: "∠B 的對邊是 AC = 8，sin B = 8/10 = 4/5。" },
      { q: "同上題（BC = 6、AC = 8、AB = 10），cos B = ____ 。", type: "num", ans: 3/5, show: "3/5（= 6/10）",
        why: "∠B 的鄰邊是 BC = 6，cos B = 6/10 = 3/5。" },
      { q: "同上題（BC = 6、AC = 8、AB = 10），tan A = ____ 。", type: "num", ans: 3/4, show: "3/4（= 6/8）",
        why: "∠A 的對邊 BC = 6、鄰邊 AC = 8，tan A = 6/8 = 3/4。" },
      { q: "cos 45° = ____ 。（可用 √ 或「根號」）", type: "num", ans: R2/2, show: "√2/2（= 1/√2）",
        why: "45°-45°-90° 三角形三邊比 1 : 1 : √2，cos 45° = 1/√2 = √2/2。" },
      { q: "tan 60° = ____ 。", type: "num", ans: R3, show: "√3",
        why: "60° 的對邊 √3、鄰邊 1，tan 60° = √3。" },
      { q: "tan 30° = ____ 。", type: "num", ans: R3/3, show: "√3/3（= 1/√3）",
        why: "30° 的對邊 1、鄰邊 √3，tan 30° = 1/√3 = √3/3。" },
      { q: "cos 30° = ____ 。", type: "num", ans: R3/2, show: "√3/2",
        why: "30° 的鄰邊 √3、斜邊 2，cos 30° = √3/2。" },
      { q: "△ABC 中 ∠C = 90°，∠B = 60°，斜邊 AB = 8，則 BC = ____ 。", type: "num", ans: 4, show: "4",
        why: "BC 是 ∠B 的鄰邊，BC = 8 × cos 60° = 8 × 1/2 = 4。" },
      { q: "△ABC 中 ∠C = 90°，∠A = 45°，AC = 6，則 BC = ____ 。", type: "num", ans: 6, show: "6",
        why: "BC = AC × tan 45° = 6 × 1 = 6。" },
      { q: "用計算機求角度：θ 為銳角且 cos θ = 0.5，則 θ = ____ 度。", type: "num", ans: 60, show: "60", tol: 0.05,
        why: "按 cos⁻¹（SHIFT + cos）0.5 = 60°。" },
      { q: "用計算機求角度：θ 為銳角且 tan θ ≈ 1.732，則 θ ≈ ____ 度（取整數）。", type: "num", ans: 60, show: "60", tol: 0.5,
        why: "tan⁻¹ 1.732 ≈ 60°（因為 √3 ≈ 1.732）。" },
      { q: "簡易測量：離旗桿 20 公尺處看旗桿頂端的仰角是 30°（不計身高），旗桿高 ____ 公尺（可寫根號或四捨五入到小數第二位）。", type: "num", ans: 20 * R3 / 3, show: "20√3/3 ≈ 11.55", tol: 0.02,
        why: "高 = 20 × tan 30° = 20 × √3/3 = 20√3/3 ≈ 11.55 公尺。" },
      { q: "銳角 θ 從 0° 增加到 90° 時，sin θ 的值會越來越 ____ 。（填「大」或「小」）", type: "text", accept: ["大", "變大", "越大", "越來越大", "增加"], show: "大",
        why: "角度變大，對邊變長、斜邊不變，所以 sin θ 變大（從 0 到 1）。" }
    ]
  }
};
if (typeof module !== "undefined") module.exports = EXERCISES;

// =====================
// UI Controller
// =====================
class UIController {
  constructor() {
    this.startBtn = document.getElementById("startBtn");
    this.clickBtn = document.getElementById("clickBtn");
    this.timerEl = document.getElementById("timer");
    this.clicksEl = document.getElementById("clicks");
    this.scoreEl = document.getElementById("score");
  }

  updateTimer(seconds) {
    this.timerEl.textContent = `残り時間: ${seconds}`;
  }

  updateClicks(clicks) {
    this.clicksEl.textContent = `クリック数: ${clicks}`;
  }

  updateScore(score) {
    this.scoreEl.textContent = `スコア: ${score.toLocaleString("ja-JP")}`;
  }

  toggleButtons(isPlaying) {
    this.startBtn.disabled = isPlaying;
    this.clickBtn.disabled = !isPlaying;
  }
}

// =====================
// Game Logic
// =====================
class Game {
  constructor(ui) {
    this.ui = ui;
    this.timeLimit = 5; // 秒
    this.reset();
    this.timerId = null;

    // イベント登録
    this.ui.startBtn.addEventListener("click", () => this.start());
    this.ui.clickBtn.addEventListener("click", () => this.handleClick());
  }

  reset() {
    this.remainingTime = this.timeLimit;
    this.clicks = 0;
    this.score = 0n; // BigIntで扱う
    this.ui.updateTimer(this.remainingTime);
    this.ui.updateClicks(this.clicks);
    this.ui.updateScore(this.score);
    this.ui.toggleButtons(false);
  }

  start() {
    this.reset();
    this.ui.toggleButtons(true);

    this.timerId = setInterval(() => {
      this.remainingTime--;
      this.ui.updateTimer(this.remainingTime);

      if (this.remainingTime <= 0) {
        this.end();
      }
    }, 1000);
  }

  handleClick() {
    this.clicks++;
    // BigIntで指数計算
    this.score = 2n ** BigInt(this.clicks);
    this.ui.updateClicks(this.clicks);
    this.ui.updateScore(this.score);
  }

  end() {
    clearInterval(this.timerId);
    this.ui.toggleButtons(false);
    alert(`ゲーム終了！ クリック数: ${this.clicks}, スコア: ${this.score.toLocaleString("ja-JP")}`);
  }
}

// =====================
// 初期化
// =====================
window.addEventListener("DOMContentLoaded", () => {
  const ui = new UIController();
  new Game(ui);
});

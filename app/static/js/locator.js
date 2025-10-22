// locator.js - 用來輔助人工定位塔與旗的座標
const canvas = document.getElementById("board");

// 建立顯示座標的浮動文字
const coordDisplay = document.createElement("div");
coordDisplay.style.position = "absolute";
coordDisplay.style.right = "10px";
coordDisplay.style.bottom = "10px";
coordDisplay.style.background = "rgba(15,23,42,0.8)";
coordDisplay.style.color = "#e5e7eb";
coordDisplay.style.fontSize = "12px";
coordDisplay.style.padding = "6px 10px";
coordDisplay.style.borderRadius = "8px";
coordDisplay.style.pointerEvents = "none";
coordDisplay.style.zIndex = 1000;
coordDisplay.textContent = "x: -, y: -";
document.body.appendChild(coordDisplay);

// 滑鼠移動時即時更新座標
canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = Math.round(e.clientX - rect.left);
  const y = Math.round(e.clientY - rect.top);
  coordDisplay.textContent = `x: ${x}, y: ${y}`;
});

// 點擊時將座標印出在 console，方便你記錄
canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = Math.round(e.clientX - rect.left);
  const y = Math.round(e.clientY - rect.top);
  console.log(`座標: { x: ${x}, y: ${y} }`);
});

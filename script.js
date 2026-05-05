const text = "저는 문제 해결 능력을 바탕으로 팀에 기여하고자 합니다.";

const target = document.getElementById("target");
const input = document.getElementById("input");
const result = document.getElementById("result");

target.innerText = text;

let startTime;

input.addEventListener("focus", () => {
  startTime = Date.now();
});

input.addEventListener("input", (e) => {
  const value = e.target.value;

  let html = "";
  let correct = 0;

  for (let i = 0; i < text.length; i++) {
    if (value[i] === text[i]) {
      html += `<span style="color:green">${text[i]}</span>`;
      correct++;
    } else {
      html += `<span style="color:red">${text[i]}</span>`;
    }
  }

  target.innerHTML = html;

  // 완료 시
  if (value === text) {
    const endTime = Date.now();
    const time = (endTime - startTime) / 1000;

    const speed = Math.round((text.length / time) * 60);
    const accuracy = Math.round((correct / text.length) * 100);

    result.innerText = `속도: ${speed} 타/분 | 정확도: ${accuracy}%`;
  }
});
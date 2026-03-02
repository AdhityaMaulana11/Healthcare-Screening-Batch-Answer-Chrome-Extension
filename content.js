const TARGET_HOSTNAME = "";

// Guard function (extra protection)
function isTargetWebsite() {
  if (!TARGET_HOSTNAME) return true;
  return location.hostname.includes(TARGET_HOSTNAME);
}

function createAutoAnswerButtons() {
  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.top = "20px";
  container.style.right = "20px";
  container.style.zIndex = "9999";
  container.style.backdropFilter = "blur(10px)";
  container.style.background = "rgba(255, 255, 255, 0.3)";
  container.style.border = "1px solid rgba(255, 255, 255, 0.4)";
  container.style.borderRadius = "16px";
  container.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.2)";
  container.style.padding = "16px";
  container.style.display = "flex";
  container.style.flexDirection = "column";
  container.style.alignItems = "center";
  container.style.fontFamily = "Segoe UI, sans-serif";
  container.style.minWidth = "160px";
  container.style.gap = "10px";

  const title = document.createElement("div");
  title.innerText = "Batch Jawab";
  title.style.fontWeight = "600";
  title.style.fontSize = "15px";

  const wrapper = document.createElement("div");
  wrapper.style.display = "flex";
  wrapper.style.gap = "10px";
  wrapper.style.width = "100%";

  const yaButton = document.createElement("button");
  yaButton.innerText = "YA";
  styleButtons(yaButton, "#22c55e");

  const tidakButton = document.createElement("button");
  tidakButton.innerText = "TIDAK";
  styleButtons(tidakButton, "#ef4444");

  yaButton.onclick = () => autoAnswer("YA");
  tidakButton.onclick = () => autoAnswer("TIDAK");

  wrapper.appendChild(yaButton);
  wrapper.appendChild(tidakButton);

  container.appendChild(title);
  container.appendChild(wrapper);
  document.body.appendChild(container);
}

function styleButtons(button, bgColor) {
  button.style.background = bgColor;
  button.style.color = "#fff";
  button.style.border = "none";
  button.style.borderRadius = "10px";
  button.style.padding = "10px 16px";
  button.style.cursor = "pointer";
}

function autoAnswer(jawaban) {
  const items = document.querySelectorAll(".answers-list");

  items.forEach((list) => {
    const choices = list.querySelectorAll("li");

    choices.forEach((choice) => {
      const label = choice.querySelector("label");
      const input = choice.querySelector("input[type='radio']");

      if (
        label &&
        input &&
        label.textContent.trim().toUpperCase() === jawaban.toUpperCase()
      ) {
        input.checked = true;
        input.click();
      }
    });
  });

  function clickNextUntilDone() {
    const nextBtns = document.querySelectorAll("#nextGenBtn");
    let clicked = false;

    nextBtns.forEach((btn) => {
      if (btn.textContent.trim().toLowerCase() === "selanjutnya") {
        btn.click();
        clicked = true;
        setTimeout(clickNextUntilDone, 800);
      }
    });

    if (!clicked) {
      console.log("Tombol Selanjutnya tidak ditemukan.");
    }
  }

  setTimeout(clickNextUntilDone, 500);
}

function isiDataFisikOtomatis(berat = 55, tinggi = 165) {
  const beratInput = document.querySelector("#beratBadan_txt");
  const tinggiInput = document.querySelector("#tinggiBadan_txt");

  if (beratInput && tinggiInput) {
    beratInput.value = berat;
    tinggiInput.value = tinggi;

    ["input", "change", "blur"].forEach((eventType) => {
      beratInput.dispatchEvent(new Event(eventType, { bubbles: true }));
      tinggiInput.dispatchEvent(new Event(eventType, { bubbles: true }));
    });

    const checkInterval = setInterval(() => {
      const imt = document.querySelector("#imt_txt");
      const interpretasi = document.querySelector("#interpretasi_txt");

      if (imt && interpretasi && imt.value && interpretasi.value) {
        const nextBtn = document.querySelector("#nextGenBtn");

        if (
          nextBtn &&
          nextBtn.textContent.trim().toLowerCase() === "selanjutnya"
        ) {
          clearInterval(checkInterval);
          setTimeout(() => {
            nextBtn.click();
          }, 500);
        }
      }
    }, 300);
  }
}

window.addEventListener("load", () => {
  if (!isTargetWebsite()) return;

  createAutoAnswerButtons();

  const intervalId = setInterval(() => {
    const beratInput = document.querySelector("#beratBadan_txt");
    const tinggiInput = document.querySelector("#tinggiBadan_txt");

    if (beratInput && tinggiInput) {
      isiDataFisikOtomatis();
      clearInterval(intervalId);
    }
  }, 300);
});

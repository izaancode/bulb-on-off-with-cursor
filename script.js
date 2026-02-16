const bulb = document.getElementById("bulb");
const stage = document.getElementById("stage");
const btnOn = document.getElementById("btnOn");
const btnOff = document.getElementById("btnOff");
const statusEl = document.getElementById("status");

function setBulb(isOn) {
  bulb.classList.toggle("on", isOn);
  stage.classList.toggle("lit", isOn);
  statusEl.textContent = isOn ? "Status: ON (glowing)" : "Status: OFF";
  btnOn.disabled = isOn;
  btnOff.disabled = !isOn;
}

btnOn.addEventListener("click", () => setBulb(true));
btnOff.addEventListener("click", () => setBulb(false));
bulb.addEventListener("click", () => setBulb(!bulb.classList.contains("on")));
bulb.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    setBulb(!bulb.classList.contains("on"));
  }
});

// default state
setBulb(false);

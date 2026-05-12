const stage = document.getElementById("stage");
let releaseTimer = 0;

function press() {
  stage.classList.remove("is-pressed");
  window.clearTimeout(releaseTimer);
  window.requestAnimationFrame(() => {
    stage.classList.add("is-pressed");
    releaseTimer = window.setTimeout(() => {
      stage.classList.remove("is-pressed");
    }, 220);
  });
}

stage.addEventListener("click", press);

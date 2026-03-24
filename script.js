const steps = document.querySelectorAll(".step");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const stepLabel = document.getElementById("stepLabel");

const resultSection = document.getElementById("result");
const copyBtn = document.getElementById("copyBtn");
const resetBtn = document.getElementById("resetBtn");
const copyMessage = document.getElementById("copyMessage");

const momentButtons = document.querySelectorAll(".moment-card");
const selectedMomentText = document.getElementById("selectedMomentText");
const customMomentInput = document.getElementById("customMoment");

const toneButtons = document.querySelectorAll(".option");
const selectedTonesText = document.getElementById("selectedTonesText");

const supportChips = document.querySelectorAll(".support-chip");

const selfTalkInput = document.getElementById("selfTalk");
const feelingInput = document.getElementById("feeling");
const bodyInput = document.getElementById("body");
const supportInput = document.getElementById("support");
const needInput = document.getElementById("need");

const resultMoment = document.getElementById("resultMoment");
const resultSelfTalk = document.getElementById("resultSelfTalk");
const resultTone = document.getElementById("resultTone");
const resultFeeling = document.getElementById("resultFeeling");
const resultBody = document.getElementById("resultBody");
const resultSupport = document.getElementById("resultSupport");
const resultNeed = document.getElementById("resultNeed");
const resultReflection = document.getElementById("resultReflection");
const resultGrounding = document.getElementById("resultGrounding");

let currentStep = 0;
let selectedMoment = "";
let selectedTones = [];

function updateSteps() {
  steps.forEach((step, index) => {
    step.classList.toggle("active", index === currentStep);
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentStep);
  });

  stepLabel.textContent = `Step ${currentStep + 1} of ${steps.length}`;
  backBtn.style.display = currentStep === 0 ? "none" : "inline-flex";
  nextBtn.textContent = currentStep === steps.length - 1 ? "Finish" : "Next";
}

updateSteps();

momentButtons.forEach((button) => {
  button.addEventListener("click", () => {
    momentButtons.forEach((btn) => btn.classList.remove("selected"));
    button.classList.add("selected");
    selectedMoment = button.dataset.value;
    selectedMomentText.textContent = selectedMoment;
  });
});

customMomentInput.addEventListener("input", () => {
  if (customMomentInput.value.trim()) {
    momentButtons.forEach((btn) => btn.classList.remove("selected"));
    selectedMoment = "";
    selectedMomentText.textContent = "Using your own written moment.";
  } else if (!selectedMoment) {
    selectedMomentText.textContent = "No moment selected yet.";
  }
});

toneButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (selectedTones.includes(value)) {
      selectedTones = selectedTones.filter((tone) => tone !== value);
      button.classList.remove("selected");
    } else {
      selectedTones.push(value);
      button.classList.add("selected");
    }

    updateSelectedTonesText();
  });
});

function updateSelectedTonesText() {
  selectedTonesText.textContent = selectedTones.length
    ? selectedTones.join(", ")
    : "No tone selected yet.";
}

supportChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const chipText = chip.dataset.text;
    const currentText = supportInput.value.trim();

    if (!currentText) {
      supportInput.value = chipText;
    } else if (!currentText.includes(chipText)) {
      supportInput.value = `${currentText} ${chipText}`;
    }

    chip.classList.add("used");
  });
});

nextBtn.addEventListener("click", () => {
  if (currentStep < steps.length - 1) {
    currentStep += 1;
    updateSteps();
  } else {
    generateResult();
  }
});

backBtn.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep -= 1;
    updateSteps();
  }
});

function generateResult() {
  const customMoment = customMomentInput.value.trim();
  const finalMoment = customMoment || selectedMoment || "A recent moment that stayed with you";
  const selfTalk = selfTalkInput.value.trim();
  const feeling = feelingInput.value.trim();
  const body = bodyInput.value.trim();
  const support = supportInput.value.trim();
  const need = needInput.value.trim();

  resultMoment.textContent = finalMoment;
  resultSelfTalk.textContent = selfTalk || "You did not add this yet.";
  resultTone.textContent = selectedTones.length ? selectedTones.join(", ") : "No tone selected.";
  resultFeeling.textContent = feeling || "You did not add this yet.";
  resultBody.textContent = body || "You did not add this yet.";
  resultSupport.textContent = support || "You deserve a more supportive inner voice.";
  resultNeed.textContent = need || "A pause, gentleness, and a moment to come back to yourself.";
  resultReflection.textContent = buildReflection(finalMoment, selfTalk, selectedTones, feeling, support, need);
  resultGrounding.textContent = buildGrounding(selectedTones, need);

  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function buildReflection(moment, selfTalk, tones, feeling, support, need) {
  const toneText = tones.length ? tones.join(", ").toLowerCase() : "hard";
  const opening = `In a moment like "${moment}," it makes sense that your inner voice took on a ${toneText} tone.`;
  const middle = selfTalk
    ? `When that voice speaks harshly, it can feel incredibly convincing in the moment.`
    : `Even when the words are fuzzy, the impact of the voice can still be real.`;
  const feelingLine = feeling
    ? `The way it landed in you matters.`
    : `Your emotional response still deserves care, even if it is hard to name.`;
  const close = support || need
    ? `The shift is not about becoming perfect. It is about learning to meet yourself with more support, honesty, and steadiness.`
    : `The shift begins when you notice that the voice inside you can change.`;

  return `${opening} ${middle} ${feelingLine} ${close}`;
}

function buildGrounding(tones, need) {
  const toneSet = tones.join(" ").toLowerCase();

  if (toneSet.includes("pressuring") || toneSet.includes("perfectionistic")) {
    return "Pause. Unclench what you can. Take one slower breath than feels natural. You do not need to rush yourself into safety or worth.";
  }

  if (toneSet.includes("fear-based")) {
    return "Place one hand on your body and notice what is here right now. This moment is not every moment. You are allowed to come back to the present.";
  }

  if (toneSet.includes("critical") || toneSet.includes("shaming")) {
    return "Soften your jaw. Drop your shoulders a little. Try speaking to yourself the way you would speak to someone you deeply care about.";
  }

  if (need) {
    return "Take one quiet breath and ask yourself what it would look like to honor that need in one small way right now.";
  }

  return "Pause for one breath. Feel the ground beneath you. Let this be a moment of turning toward yourself instead of against yourself.";
}

copyBtn.addEventListener("click", async () => {
  const textToCopy = `The Moment: ${resultMoment.textContent}

Supportive Shift: ${resultSupport.textContent}

What I Need Right Now: ${resultNeed.textContent}

Gentle Reflection: ${resultReflection.textContent}`;

  try {
    await navigator.clipboard.writeText(textToCopy);
    copyBtn.textContent = "Copied";
    showCopyMessage("Supportive shift copied");
  } catch (error) {
    copyBtn.textContent = "Unable to Copy";
    showCopyMessage("Unable to copy");
  }

  setTimeout(() => {
    copyBtn.textContent = "Copy Supportive Shift";
  }, 1800);
});

resetBtn.addEventListener("click", () => {
  currentStep = 0;
  selectedMoment = "";
  selectedTones = [];

  momentButtons.forEach((button) => button.classList.remove("selected"));
  toneButtons.forEach((button) => button.classList.remove("selected"));
  supportChips.forEach((chip) => chip.classList.remove("used"));

  selectedMomentText.textContent = "No moment selected yet.";
  selectedTonesText.textContent = "No tone selected yet.";

  customMomentInput.value = "";
  selfTalkInput.value = "";
  feelingInput.value = "";
  bodyInput.value = "";
  supportInput.value = "";
  needInput.value = "";

  resultSection.classList.add("hidden");
  updateSteps();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function showCopyMessage(message) {
  copyMessage.textContent = message;
  copyMessage.classList.add("show");

  setTimeout(() => {
    copyMessage.classList.remove("show");
  }, 1800);
}
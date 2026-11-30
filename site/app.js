import { buildResult, validateInput } from "./core.js";

const form = document.querySelector("#delight-form");
const calculateButton = document.querySelector("#calculate");
const formPanel = document.querySelector("#form-panel");
const resultPanel = document.querySelector("#result-panel");
const progressPanel = document.querySelector("#progress-panel");
const liveStatus = document.querySelector("#live-status");
const unitInputs = [...document.querySelectorAll("input[name='units']")];
const metricFields = document.querySelector("#metric-fields");
const imperialFields = document.querySelector("#imperial-fields");
const sexSelect = document.querySelector("#sex");
const sexDetailWrap = document.querySelector("#sex-detail-wrap");
const sexDetail = document.querySelector("#sex-detail");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function selectedUnits() {
  return unitInputs.find((input) => input.checked)?.value ?? "imperial";
}

function setUnits(units) {
  const metric = units === "metric";
  metricFields.hidden = !metric;
  imperialFields.hidden = metric;
  metricFields.querySelectorAll("input").forEach((input) => { input.disabled = !metric; });
  imperialFields.querySelectorAll("input").forEach((input) => { input.disabled = metric; });
  document.querySelector("#weight-unit").textContent = metric ? "kg" : "lb";
  document.querySelector("#weight").setAttribute("max", metric ? "500" : "1102");
  document.querySelector("#weight").setAttribute("min", metric ? "10" : "22.1");
}

function formValues() {
  return {
    units: selectedUnits(),
    weight: form.elements.weight.value,
    heightCm: form.elements.heightCm?.value,
    heightFeet: form.elements.heightFeet?.value,
    heightInches: form.elements.heightInches?.value,
  };
}

function showErrors(errors) {
  for (const name of ["weight", "height"]) {
    const output = document.querySelector(`#${name}-error`);
    const invalid = Boolean(errors[name]);
    output.textContent = errors[name] ?? "";
    const inputs = name === "weight"
      ? [form.elements.weight]
      : [...metricFields.querySelectorAll("input"), ...imperialFields.querySelectorAll("input")];
    inputs.forEach((input) => input.setAttribute("aria-invalid", String(invalid)));
  }
}

function animalCard(container, result) {
  const { animal } = result;
  container.querySelector("use").setAttribute("href", `./assets/animals.svg#${animal.id}`);
  container.querySelector("svg").setAttribute("aria-label", `Storybook illustration of a ${animal.name}`);
  container.querySelector(".comparison").textContent = result.text;
  const measurementNote = container.querySelector(".measurement-note");
  measurementNote.hidden = !result.measurementNote;
  measurementNote.querySelector("span").textContent = result.measurementNote;
  const measurementSource = measurementNote.querySelector("a");
  measurementSource.href = result.measurementSource;
  measurementSource.textContent = result.measurementSourceName
    ? `Measurement source: ${result.measurementSourceName}`
    : "";
  container.querySelector(".animal-name").textContent = animal.name;
  container.querySelector(".animal-fact").textContent = animal.fact;
  const source = container.querySelector(".fact-source");
  source.href = animal.source;
  source.textContent = `Fact source: ${animal.sourceName}`;
}

function renderResult(result) {
  document.querySelector("#affirmation").textContent = result.affirmation;
  animalCard(document.querySelector("#weight-result"), result.weight);
  animalCard(document.querySelector("#height-result"), result.height);
  progressPanel.hidden = true;
  resultPanel.hidden = false;
  resultPanel.focus();
  liveStatus.textContent = `Plot twist: no BMI today. ${result.affirmation}`;
}

unitInputs.forEach((input) => input.addEventListener("change", () => setUnits(input.value)));
sexSelect.addEventListener("change", () => {
  const selfDescribed = sexSelect.value === "self-described";
  sexDetailWrap.hidden = !selfDescribed;
  sexDetail.disabled = !selfDescribed;
  if (selfDescribed) sexDetail.focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const validation = validateInput(formValues());
  showErrors(validation.errors);
  if (!validation.valid) {
    const firstInvalid = form.querySelector("[aria-invalid='true']");
    firstInvalid?.focus();
    liveStatus.textContent = "Please correct the highlighted fields.";
    return;
  }

  calculateButton.disabled = true;
  resultPanel.hidden = true;
  progressPanel.hidden = false;
  liveStatus.textContent = "Calculating your BMI.";
  window.setTimeout(() => {
    renderResult(buildResult(validation.normalized, sexSelect.value));
    calculateButton.disabled = false;
  }, reduceMotion.matches ? 0 : 900);
});

document.querySelector("#try-again").addEventListener("click", () => {
  resultPanel.hidden = true;
  formPanel.hidden = false;
  form.querySelector("input:not(:disabled)")?.focus();
  liveStatus.textContent = "Ready for another calculation.";
});

setUnits(selectedUnits());

import { drugs } from "./drugs.js";
import { calculateVolume, regimensForAge } from "./calculator.js";

const form = document.querySelector("#calculator-form");
const yearsInput = document.querySelector("#age-years");
const monthsInput = document.querySelector("#age-months");
const weightInput = document.querySelector("#weight");
const medicineSelect = document.querySelector("#medicine");
const indicationSelect = document.querySelector("#indication");
const concentrationSelect = document.querySelector("#concentration");
const doseEntry = document.querySelector("#dose-entry");
const result = document.querySelector("#result");
const protocolTitle = document.querySelector("#protocol-title");
const protocolDetail = document.querySelector("#protocol-detail");
let activeRegimen = null;

const formatNumber = (value) => Number.isInteger(value) ? String(value) : String(Number(value.toFixed(3)));
const unitLabel = (unit) => unit === "micrograms" ? "micrograms" : unit;
const getDrug = () => drugs.find((drug) => drug.id === medicineSelect.value);
const getAgeMonths = () => Number(yearsInput.value) * 12 + Number(monthsInput.value);
const hasValidAge = () => yearsInput.value !== "" && monthsInput.value !== "" &&
  yearsInput.checkValidity() && monthsInput.checkValidity();
const getRegimens = () => getDrug().regimens;

function clearResult() {
  result.hidden = true;
  result.replaceChildren();
}

function appendText(parent, tag, text, className) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function setMedicineOptions() {
  medicineSelect.replaceChildren();
  for (const drug of drugs) {
    const option = document.createElement("option");
    option.value = drug.id;
    option.textContent = drug.name;
    medicineSelect.append(option);
  }
}

function setIndicationOptions() {
  const drug = getDrug();
  const ageMonths = getAgeMonths();
  const matching = hasValidAge() ? regimensForAge(drug, ageMonths) : [];
  const indications = [...new Set(matching.map((regimen) => regimen.indication))];
  indicationSelect.replaceChildren();
  for (const indication of indications) {
    const option = document.createElement("option");
    option.value = indication;
    option.textContent = indication;
    indicationSelect.append(option);
  }
  if (indications.length === 0) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = hasValidAge() ? "No supplied regimen for this age" : "Enter patient age";
    indicationSelect.append(option);
  }
  indicationSelect.disabled = indications.length === 0;
  setRegimenDetails();
}

function setConcentrationOptions() {
  const drug = getDrug();
  concentrationSelect.replaceChildren();
  if (drug.concentrations.length > 1) {
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select the product concentration";
    placeholder.disabled = true;
    placeholder.selected = true;
    concentrationSelect.append(placeholder);
  }
  for (let index = 0; index < drug.concentrations.length; index += 1) {
    const concentration = drug.concentrations[index];
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = concentration.label;
    concentrationSelect.append(option);
  }
  concentrationSelect.disabled = drug.concentrations.length === 1;
}

function renderDoseEntry(regimen) {
  doseEntry.replaceChildren();
  doseEntry.hidden = true;
  if (!regimen || regimen.kind === "blocked") return;
  doseEntry.hidden = false;

  if (regimen.kind === "fixed") {
    appendText(doseEntry, "label", `Protocol dose: ${formatNumber(regimen.dose)} ${unitLabel(regimen.unit)}`);
    return;
  }
  if (regimen.kind === "weight") {
    appendText(doseEntry, "label", "Protocol dose: 400 micrograms/kg");
    appendText(doseEntry, "p", "Maximum 5 mg (5 mL). Enter the patient’s current weight above.");
    return;
  }

  const label = appendText(doseEntry, "label", "Select the prescribed dose within the supplied range");
  label.htmlFor = "dose-value";
  const input = document.createElement("input");
  input.id = "dose-value";
  input.name = "dose-value";
  input.type = "number";
  input.min = String(regimen.minDose);
  input.max = String(regimen.maxDose);
  input.step = "any";
  input.required = true;
  input.inputMode = "decimal";
  input.placeholder = `${formatNumber(regimen.minDose)}–${formatNumber(regimen.maxDose)}`;
  doseEntry.append(input);
  appendText(doseEntry, "p", `${formatNumber(regimen.minDose)}–${formatNumber(regimen.maxDose)} ${unitLabel(regimen.unit)} per dose`);
}

function setRegimenDetails() {
  clearResult();
  const drug = getDrug();
  const ageMonths = getAgeMonths();
  activeRegimen = hasValidAge() ? drug.regimens.find((regimen) =>
    ageMonths >= regimen.min && ageMonths <= regimen.max && regimen.indication === indicationSelect.value
  ) ?? null : null;
  protocolTitle.textContent = activeRegimen ? activeRegimen.indication : hasValidAge() ? "No supplied regimen for this age" : "Enter patient age";
  protocolDetail.replaceChildren();
  if (!activeRegimen) {
    appendText(protocolDetail, "p", hasValidAge()
      ? "The supplied material does not specify a dose for this age. Do not extrapolate."
      : "Enter the patient’s age to see applicable supplied protocols. Do not use a default age.");
    renderDoseEntry(null);
    return;
  }
  appendText(protocolDetail, "p", `Age group: ${activeRegimen.age}${activeRegimen.ageUnspecified ? " — age band not specified in supplied text" : ""}.`);
  if (activeRegimen.kind !== "blocked") {
    const details = document.createElement("ul");
    details.append(document.createElement("li"));
    details.lastElementChild.textContent = activeRegimen.frequency;
    for (const note of [activeRegimen.note, ...drug.notes].filter(Boolean)) {
      const item = document.createElement("li");
      item.textContent = note;
      details.append(item);
    }
    protocolDetail.append(details);
  } else {
    const warning = appendText(protocolDetail, "div", activeRegimen.note, "protocol-warning");
    warning.setAttribute("role", "alert");
  }
  renderDoseEntry(activeRegimen);
}

function updateForm() {
  setIndicationOptions();
  setConcentrationOptions();
  const needsWeight = activeRegimen?.weightRequired === true;
  weightInput.required = needsWeight;
  weightInput.disabled = !needsWeight;
  if (!needsWeight) weightInput.value = "";
  const blocked = activeRegimen?.kind === "blocked";
  form.querySelector(".calculate-button").disabled = !activeRegimen || blocked;
  form.querySelector(".calculate-button").title = blocked ? "Resolve the protocol conflict before calculating." : "";
}

function calculate() {
  if (!activeRegimen || activeRegimen.kind === "blocked") return null;
  let selectedDose;
  if (activeRegimen.kind === "range") {
    const doseInput = document.querySelector("#dose-value");
    selectedDose = Number(doseInput?.value);
    if (!doseInput?.checkValidity() || !Number.isFinite(selectedDose)) {
      doseInput?.reportValidity();
      return null;
    }
  }
  if (activeRegimen.kind === "weight") {
    const weight = Number(weightInput.value);
    if (!weightInput.checkValidity() || !Number.isFinite(weight) || weight <= 0) {
      weightInput.reportValidity();
      return null;
    }
  }

  const concentration = getDrug().concentrations[Number(concentrationSelect.value)];
  return calculateVolume(activeRegimen, concentration, {
    selectedDose,
    weight: weightInput.value,
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let calculation;
  try {
    calculation = calculate();
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    result.replaceChildren();
    appendText(result, "p", error.message);
    result.hidden = false;
    return;
  }
  if (!calculation) return;
  result.replaceChildren();
  const resultTitle = appendText(result, "h3", "Volume per dose");
  resultTitle.id = "result-title";
  appendText(result, "p", `${formatNumber(calculation.volume)} mL`, "volume");
  appendText(result, "p", `For ${formatNumber(calculation.dose)} ${unitLabel(calculation.doseUnit)}. ${calculation.frequency}`, "dose-summary");
  appendText(result, "p", "Confirm the selected protocol, concentration and measured volume before administration.", "result-caution");
  result.hidden = false;
});

medicineSelect.addEventListener("change", updateForm);
indicationSelect.addEventListener("change", setRegimenDetails);
concentrationSelect.addEventListener("change", clearResult);
yearsInput.addEventListener("input", updateForm);
monthsInput.addEventListener("input", updateForm);
weightInput.addEventListener("input", clearResult);

setMedicineOptions();
updateForm();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Offline support could not be enabled:", error);
    });
  });
}

export function regimensForAge(drug, ageMonths) {
  return drug.regimens.filter((regimen) => ageMonths >= regimen.min && ageMonths <= regimen.max);
}

export function calculateVolume(regimen, concentration, { selectedDose, weight } = {}) {
  if (!regimen || regimen.kind === "blocked") {
    throw new RangeError("No calculable regimen is available.");
  }

  let dose;
  if (regimen.kind === "fixed") {
    dose = regimen.dose;
  } else if (regimen.kind === "range") {
    dose = Number(selectedDose);
    if (!Number.isFinite(dose) || dose < regimen.minDose || dose > regimen.maxDose) {
      throw new RangeError("Select a dose within the supplied protocol range.");
    }
  } else if (regimen.kind === "weight") {
    const patientWeight = Number(weight);
    if (!Number.isFinite(patientWeight) || patientWeight <= 0) {
      throw new RangeError("Enter a valid patient weight.");
    }
    dose = Math.min(patientWeight * regimen.dosePerKg, regimen.maxDose);
  } else {
    throw new RangeError("The regimen has an unsupported dose type.");
  }

  if (regimen.unit === "mL") {
    return { dose, volume: dose, doseUnit: "mL", frequency: regimen.frequency };
  }
  if (!concentration || !Number.isFinite(concentration.amount) || concentration.amount <= 0) {
    throw new RangeError("A valid product concentration is required.");
  }

  let doseInConcentrationUnit;
  if (regimen.unit === concentration.unit) {
    doseInConcentrationUnit = dose;
  } else if (regimen.unit === "mg" && concentration.unit === "micrograms") {
    doseInConcentrationUnit = dose * 1000;
  } else if (regimen.unit === "micrograms" && concentration.unit === "mg") {
    doseInConcentrationUnit = dose / 1000;
  } else {
    throw new RangeError("Dose and concentration units are incompatible.");
  }

  return {
    dose,
    volume: doseInConcentrationUnit / concentration.amount,
    doseUnit: regimen.unit,
    frequency: regimen.frequency,
  };
}

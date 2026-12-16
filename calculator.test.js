import test from "node:test";
import assert from "node:assert/strict";
import { calculateVolume, regimensForAge } from "./calculator.js";
import { drugs } from "./drugs.js";

const byId = (id) => drugs.find((drug) => drug.id === id);
const regimenById = (drug, id) => drug.regimens.find((regimen) => regimen.id === id);

test("age selection respects supplied month boundaries", () => {
  const salbutamol = byId("salbutamol");
  assert.deepEqual(regimensForAge(salbutamol, 59).map((item) => item.id), ["asthma-under-5", "hyperkalaemia"]);
  assert.deepEqual(regimensForAge(salbutamol, 60).map((item) => item.id), ["asthma-5-11", "hyperkalaemia"]);
  assert.deepEqual(regimensForAge(salbutamol, 216), []);
});

test("calculates liquid volume across mg and microgram units", () => {
  const salbutamol = byId("salbutamol");
  const salbutamolResult = calculateVolume(
    regimenById(salbutamol, "asthma-under-5"),
    salbutamol.concentrations[0],
  );
  assert.equal(salbutamolResult.volume, 2.5);

  const budesonide = byId("budesonide");
  const budesonideRegimen = regimenById(budesonide, "croup-single");
  const budesonideResult = calculateVolume(budesonideRegimen, budesonide.concentrations[0]);
  assert.equal(budesonideResult.volume, 8);
});

test("enforces clinician-selected dose ranges", () => {
  const salbutamol = byId("salbutamol");
  const regimen = regimenById(salbutamol, "asthma-5-11");
  assert.equal(calculateVolume(regimen, salbutamol.concentrations[1], { selectedDose: 5 }).volume, 2.5);
  assert.equal(calculateVolume(regimen, salbutamol.concentrations[1], { selectedDose: 2.75 }).volume, 1.375);
  assert.throws(() => calculateVolume(regimen, salbutamol.concentrations[1], { selectedDose: 5.5 }), RangeError);
});

test("caps weight-based adrenaline at the supplied maximum", () => {
  const adrenaline = byId("adrenaline");
  const regimen = regimenById(adrenaline, "croup-1m-11");
  const result = calculateVolume(regimen, adrenaline.concentrations[0], { weight: 20 });
  assert.equal(result.dose, 5000);
  assert.equal(result.volume, 5);
});

test("does not calculate a blocked regimen", () => {
  const ipratropium = byId("ipratropium");
  const regimen = regimenById(ipratropium, "obstruction-12-17");
  assert.throws(() => calculateVolume(regimen, ipratropium.concentrations[0]), /No calculable regimen/);
});

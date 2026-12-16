export const drugs = [
  {
    id: "salbutamol",
    name: "Salbutamol (albuterol)",
    concentrations: [
      { label: "1 mg/mL", amount: 1, unit: "mg" },
      { label: "2 mg/mL", amount: 2, unit: "mg" },
    ],
    notes: [
      "In acute asthma, drive the nebuliser with oxygen at 6–8 L/min.",
      "Dilute with sterile sodium chloride 0.9% if required.",
      "In severe asthma, monitor plasma potassium, heart rate and blood glucose. Hypokalaemia risk may increase with hypoxia, corticosteroids or theophylline.",
    ],
    regimens: [
      { id: "asthma-under-5", indication: "Acute severe asthma / exacerbation", min: 0, max: 59, age: "Under 5 years", kind: "fixed", dose: 2.5, unit: "mg", frequency: "Every 20–30 minutes as needed." },
      { id: "asthma-5-11", indication: "Acute severe asthma / exacerbation", min: 60, max: 143, age: "5–11 years", kind: "range", minDose: 2.5, maxDose: 5, unit: "mg", frequency: "Every 20–30 minutes as needed." },
      { id: "asthma-12-17", indication: "Acute severe asthma / exacerbation", min: 144, max: 215, age: "12–17 years", kind: "fixed", dose: 5, unit: "mg", frequency: "Every 20–30 minutes as needed." },
      { id: "hyperkalaemia", indication: "Severe hyperkalaemia", min: 0, max: 215, age: "Neonate and child", kind: "range", minDose: 2.5, maxDose: 5, unit: "mg", frequency: "Repeated as needed.", note: "The supplied reference states that the IV route is preferred." },
    ],
  },
  {
    id: "terbutaline",
    name: "Terbutaline sulfate (Bricanyl Respules)",
    concentrations: [{ label: "5 mg / 2 mL (2.5 mg/mL)", amount: 2.5, unit: "mg" }],
    notes: [
      "Use an oxygen-driven nebuliser if available.",
      "May be mixed directly with ipratropium bromide solution.",
      "Lactic acidosis has been reported with high doses; hypokalaemia is a risk.",
    ],
    regimens: [
      { id: "asthma-1m-4", indication: "Moderate, severe or life-threatening acute asthma", min: 1, max: 59, age: "1 month–4 years", kind: "fixed", dose: 5, unit: "mg", frequency: "Every 20–30 minutes as required." },
      { id: "asthma-5-11", indication: "Moderate, severe or life-threatening acute asthma", min: 60, max: 143, age: "5–11 years", kind: "range", minDose: 5, maxDose: 10, unit: "mg", frequency: "Every 20–30 minutes as required." },
      { id: "asthma-12-17", indication: "Moderate, severe or life-threatening acute asthma", min: 144, max: 215, age: "12–17 years", kind: "fixed", dose: 10, unit: "mg", frequency: "Every 20–30 minutes as required." },
    ],
  },
  {
    id: "ipratropium",
    name: "Ipratropium bromide",
    concentrations: [{ label: "250 micrograms/mL (including 500 micrograms / 2 mL)", amount: 250, unit: "micrograms" }],
    notes: [
      "The supplied reference describes the acute severe asthma dose as unlicensed.",
      "Protect eyes: exposure may cause pupil dilation, ocular pain or acute angle-closure glaucoma.",
      "Avoid in bladder outflow obstruction or prostatic hyperplasia.",
    ],
    regimens: [
      { id: "obstruction-1m-11", indication: "Reversible airways obstruction / acute severe asthma exacerbation", min: 1, max: 143, age: "1 month–11 years", kind: "fixed", dose: 250, unit: "micrograms", frequency: "Every 20–30 minutes for the first 2 hours, then every 4–6 hours." },
      { id: "obstruction-12-17", indication: "Reversible airways obstruction / acute severe asthma exacerbation", min: 144, max: 215, age: "12–17 years", kind: "blocked", note: "The supplied text conflicts: the drug-specific entry says 500 micrograms every 4–6 hours, while the acute asthma protocol says 500 micrograms every 20–30 minutes for the first 2 hours. Verify and reconcile with the current local guideline before calculating." },
    ],
  },
  {
    id: "budesonide",
    name: "Budesonide (Pulmicort Respules)",
    concentrations: [
      { label: "250 micrograms/mL", amount: 250, unit: "micrograms" },
      { label: "500 micrograms/mL", amount: 500, unit: "micrograms" },
    ],
    notes: [
      "Jet nebuliser only; unsuitable for ultrasonic nebulisers.",
      "Rinse mouth with water after inhalation, or wipe the face if a mask is used.",
      "For prolonged paediatric use, the supplied reference advises monitoring height and weight annually.",
    ],
    regimens: [
      { id: "asthma-initial-under12", indication: "Asthma prophylaxis — initial dose", min: 3, max: 143, age: "3 months–11 years", kind: "range", minDose: 0.5, maxDose: 1, unit: "mg", frequency: "Twice daily." },
      { id: "asthma-maintenance-under12", indication: "Asthma prophylaxis — maintenance dose", min: 3, max: 143, age: "3 months–11 years", kind: "range", minDose: 250, maxDose: 500, unit: "micrograms", frequency: "Twice daily." },
      { id: "asthma-initial-12-17", indication: "Asthma prophylaxis — initial dose", min: 144, max: 215, age: "12–17 years", kind: "range", minDose: 1, maxDose: 2, unit: "mg", frequency: "Twice daily." },
      { id: "asthma-maintenance-12-17", indication: "Asthma prophylaxis — maintenance dose", min: 144, max: 215, age: "12–17 years", kind: "range", minDose: 0.5, maxDose: 1, unit: "mg", frequency: "Twice daily." },
      { id: "croup-single", indication: "Croup — single dose", min: 0, max: 215, age: "Child (age not specified in supplied text)", kind: "fixed", dose: 2, unit: "mg", frequency: "Single dose; may be repeated every 12 hours as needed.", ageUnspecified: true },
      { id: "croup-split", indication: "Croup — split dose", min: 0, max: 215, age: "Child (age not specified in supplied text)", kind: "fixed", dose: 1, unit: "mg", frequency: "Give 30 minutes apart; may be repeated every 12 hours as needed.", ageUnspecified: true, note: "The supplied text describes 1 mg doses 30 minutes apart." },
    ],
  },
  {
    id: "fluticasone",
    name: "Fluticasone propionate (Flixotide Nebules)",
    concentrations: [
      { label: "0.5 mg/mL", amount: 0.5, unit: "mg" },
      { label: "1 mg/mL", amount: 1, unit: "mg" },
    ],
    notes: [
      "Jet nebuliser only; unsuitable for ultrasonic nebulisers.",
      "Rinse mouth after inhalation.",
      "The supplied reference says the solution may be diluted with sterile sodium chloride 0.9%.",
    ],
    regimens: [
      { id: "asthma-4-15", indication: "Asthma prophylaxis", min: 48, max: 191, age: "4–15 years", kind: "fixed", dose: 1, unit: "mg", frequency: "Twice daily." },
      { id: "asthma-16-17", indication: "Asthma prophylaxis", min: 192, max: 215, age: "16–17 years", kind: "range", minDose: 0.5, maxDose: 2, unit: "mg", frequency: "Twice daily." },
    ],
  },
  {
    id: "dornase",
    name: "Dornase alfa (Pulmozyme)",
    concentrations: [{ label: "2.5 mg / 2.5 mL (1 mg/mL)", amount: 1, unit: "mg" }],
    notes: [
      "Jet nebuliser only; ultrasonic nebulisers are unsuitable.",
      "Administer undiluted at least 1 hour before chest physiotherapy.",
      "The supplied reference describes a 2–12 week trial to assess clinical benefit.",
    ],
    regimens: [
      { id: "cf-5-17", indication: "Cystic fibrosis (FVC > 40% predicted)", min: 60, max: 215, age: "5–17 years", kind: "fixed", dose: 2.5, unit: "mg", frequency: "Once daily.", note: "The supplied reference describes use under 5 years as unlicensed." },
    ],
  },
  {
    id: "hypertonic-saline",
    name: "Hypertonic sodium chloride",
    concentrations: [
      { label: "3%", amount: null, unit: "mL" },
      { label: "6%", amount: null, unit: "mL" },
      { label: "7%", amount: null, unit: "mL" },
    ],
    notes: [
      "The supplied reference advises pretreatment with an inhaled bronchodilator (salbutamol) to help prevent bronchospasm.",
      "May cause transient coughing, hoarseness or reversible bronchoconstriction.",
    ],
    regimens: [
      { id: "secretions", indication: "Mobilise lower airway secretions in cystic fibrosis / viral bronchiolitis", min: 0, max: 215, age: "Child (age not specified in supplied text)", kind: "fixed", dose: 4, unit: "mL", frequency: "2–4 times daily.", ageUnspecified: true },
    ],
  },
  {
    id: "mesna",
    name: "Mesna 20% solution",
    concentrations: [{ label: "20% solution", amount: null, unit: "mL" }],
    notes: ["The supplied reference advises monitoring for mucosal irritation and bronchospasm."],
    regimens: [
      { id: "cf-mucolytic", indication: "Mucolytic in cystic fibrosis (unlicensed indication)", min: 0, max: 215, age: "Child (age not specified in supplied text)", kind: "range", minDose: 3, maxDose: 6, unit: "mL", frequency: "Twice daily.", ageUnspecified: true },
    ],
  },
  {
    id: "adrenaline",
    name: "Adrenaline (epinephrine)",
    concentrations: [{ label: "1 in 1000 (1 mg/mL)", amount: 1, unit: "mg" }],
    notes: [
      "The supplied reference says to dilute with sterile sodium chloride 0.9% if required.",
      "Clinical effect lasts 2–3 hours; the supplied text advises close hospital monitoring for rebound severe airway obstruction.",
    ],
    regimens: [
      { id: "croup-1m-11", indication: "Severe croup uncontrolled by steroids", min: 1, max: 143, age: "1 month–11 years", kind: "weight", dosePerKg: 400, maxDose: 5000, unit: "micrograms", frequency: "May be repeated after 30 minutes if needed.", weightRequired: true, note: "400 micrograms/kg; maximum 5 mg (5 mL)." },
    ],
  },
  {
    id: "iloprost",
    name: "Iloprost (Ventavis)",
    concentrations: [{ label: "20 micrograms/mL", amount: 20, unit: "micrograms" }],
    notes: [
      "Use only specialized nebulisers listed in the product literature, in a well-ventilated room.",
      "Avoid contact with skin and eyes.",
    ],
    regimens: [
      { id: "pah-initial", indication: "Idiopathic / familial pulmonary arterial hypertension — initial dose", min: 96, max: 215, age: "8–17 years", kind: "fixed", dose: 2.5, unit: "micrograms", frequency: "Initially; then increase to the tolerated dose." },
      { id: "pah-maintenance", indication: "Idiopathic / familial pulmonary arterial hypertension — tolerated dose", min: 96, max: 215, age: "8–17 years", kind: "fixed", dose: 5, unit: "micrograms", frequency: "6–9 times daily as tolerated." },
    ],
  },
];

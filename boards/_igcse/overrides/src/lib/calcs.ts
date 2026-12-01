// IGCSE calculations and equations, per board and subject. Written by the site from each board's specification or syllabus
// (the equation statements) and the mark schemes; being checked by our tutor. Row: [name, equation or method, note or example, flag].
// Flags: Edexcel 'given' = on the formulae list printed in the paper, 'only' = bold (single science, Paper 2) content; Cambridge 'S' = Supplement.
export type Row = [string, string, string, string?];
export type Block = { title: string; rows: Row[] };
const E_PHYS: Block[] = [
  { title: 'Forces and motion', rows: [
    ['Average speed', 'average speed = distance moved ÷ time taken', 'v = s ÷ t. 300 m in 20 s: 15 m/s'],
    ['Acceleration', 'a = (v − u) ÷ t', 'From 5 m/s to 25 m/s in 4 s: 5 m/s²'],
    ['Speed, acceleration and distance', 'v² = u² + 2 a s', 'No time needed. From rest at 2 m/s² over 100 m: v = 20 m/s', 'given'],
    ['Force', 'F = m × a', '1200 kg at 2.5 m/s²: 3000 N'],
    ['Weight', 'W = m × g', 'g = 10 N/kg on Earth. 60 kg: 600 N'],
    ['Stopping distance', 'stopping distance = thinking distance + braking distance', 'Thinking distance = speed × reaction time'],
    ['Momentum', 'p = m × v', '0.5 kg at 12 m/s: 6 kg m/s', 'only'],
    ['Force and momentum', 'F = (mv − mu) ÷ t', 'A longer time for the same change in momentum gives a smaller force: crumple zones, seat belts', 'only given'],
    ['Moment', 'moment = force × perpendicular distance from the pivot', '20 N at 0.3 m: 6 N m. For balance, clockwise moments = anticlockwise moments', 'only'],
  ] },
  { title: 'Electricity', rows: [
    ['Power', 'P = I × V', '230 V, 5 A: 1150 W. Choose the fuse just above the working current'],
    ['Energy transferred', 'E = I × V × t', 'Time in seconds. 2 A at 12 V for 60 s: 1440 J', 'given'],
    ['Voltage and resistance', 'V = I × R', '0.4 A through 15 Ω: 6 V'],
    ['Charge', 'Q = I × t', '3 A for 2 minutes: 360 C'],
    ['Energy and charge', 'E = Q × V', '20 C through 12 V: 240 J. One volt is one joule per coulomb'],
  ] },
  { title: 'Waves', rows: [
    ['Wave speed', 'v = f × λ', '250 Hz, 1.32 m: 330 m/s'],
    ['Frequency and period', 'f = 1 ÷ T', 'Period 0.02 s: 50 Hz', 'given'],
    ['Refractive index', 'n = sin i ÷ sin r', 'Angles measured from the normal'],
    ['Critical angle', 'sin c = 1 ÷ n', 'n = 1.5: c = 42°'],
  ] },
  { title: 'Energy resources and energy transfers', rows: [
    ['Efficiency', 'efficiency = (useful energy output ÷ total energy output) × 100%', '300 J useful from 1200 J: 25%'],
    ['Work done', 'W = F × d', 'Distance in the direction of the force. Work done = energy transferred'],
    ['Gravitational potential energy', 'GPE = m × g × h', '2 kg raised 5 m: 100 J'],
    ['Kinetic energy', 'KE = ½ × m × v²', '1000 kg at 20 m/s: 200 000 J'],
    ['Power', 'P = W ÷ t', '6000 J in 30 s: 200 W', 'given'],
  ] },
  { title: 'Solids, liquids and gases', rows: [
    ['Density', 'ρ = m ÷ V', '540 g, 200 cm³: 2.7 g/cm³'],
    ['Pressure', 'p = F ÷ A', '600 N on 0.02 m²: 30 000 Pa'],
    ['Pressure difference in a liquid', 'p = h × ρ × g', '5 m of water (1000 kg/m³): 50 000 Pa'],
    ['Specific heat capacity', 'ΔQ = m × c × ΔT', '2 kg of water (4200 J/kg °C) heated by 10 °C: 84 000 J', 'only given'],
    ['Pressure and temperature', 'p₁ ÷ T₁ = p₂ ÷ T₂', 'Fixed mass at constant volume. Temperatures in kelvin (°C + 273)', 'given'],
    ['Pressure and volume', 'p₁ × V₁ = p₂ × V₂', 'Fixed mass at constant temperature', 'given'],
  ] },
  { title: 'Magnetism and electromagnetism', rows: [
    ['Transformer voltages', 'Vp ÷ Vs = Np ÷ Ns', '230 V on 1000 turns, 50 turns on the secondary: 11.5 V', 'only'],
    ['Transformer power', 'Vp × Ip = Vs × Is', 'For 100% efficiency: input power = output power', 'only'],
  ] },
  { title: 'Radioactivity and astrophysics', rows: [
    ['Half-life', 'activity halves in each half-life', 'After 3 half-lives one eighth remains: ½ × ½ × ½'],
    ['Orbital speed', 'v = (2 × π × r) ÷ T', 'r and T in matching units', 'given'],
    ['Red-shift', '(λ − λ₀) ÷ λ₀ = Δλ ÷ λ₀ = v ÷ c', 'Change in wavelength ÷ reference wavelength = velocity of the galaxy ÷ speed of light', 'only given'],
  ] },
];
const C_PHYS: Block[] = [
  { title: 'Motion, forces and energy', rows: [
    ['Speed', 'v = s ÷ t', 'Average speed = total distance ÷ total time'],
    ['Acceleration', 'a = Δv ÷ Δt', 'Also the gradient of a speed–time graph', 'S'],
    ['Weight', 'g = W ÷ m', 'g is 9.8 N/kg near the Earth\'s surface'],
    ['Density', 'ρ = m ÷ V', '540 g, 200 cm³: 2.7 g/cm³'],
    ['Spring constant', 'k = F ÷ x', 'Force per unit extension', 'S'],
    ['Force', 'F = m a', 'Force and acceleration are in the same direction', 'S'],
    ['Moment', 'moment = force × perpendicular distance from the pivot', 'For equilibrium: clockwise moments = anticlockwise moments and no resultant force'],
    ['Momentum', 'p = m v', '0.5 kg at 12 m/s: 6 kg m/s', 'S'],
    ['Impulse', 'impulse = F Δt = Δ(m v)', 'Impulse equals the change in momentum', 'S'],
    ['Force and momentum', 'F = Δp ÷ Δt', 'Resultant force is the change in momentum per unit time', 'S'],
    ['Kinetic energy', 'Eₖ = ½ m v²', '1000 kg at 20 m/s: 200 000 J', 'S'],
    ['Gravitational potential energy', 'ΔEₚ = m g Δh', '2 kg raised 5 m: 98 J', 'S'],
    ['Work done', 'W = F d = ΔE', 'Distance in the direction of the force'],
    ['Efficiency', 'efficiency = (useful energy output ÷ total energy input) × 100%', 'Or useful power output ÷ total power input', 'S'],
    ['Power', 'P = W ÷ t = ΔE ÷ t', '6000 J in 30 s: 200 W'],
    ['Pressure', 'p = F ÷ A', '600 N on 0.02 m²: 30 000 Pa'],
    ['Pressure in a liquid', 'Δp = ρ g Δh', 'Change in pressure beneath the surface of a liquid', 'S'],
  ] },
  { title: 'Thermal physics', rows: [
    ['Kelvin temperature', 'T (in K) = θ (in °C) + 273', '27 °C = 300 K'],
    ['Boyle\'s law', 'p V = constant', 'Fixed mass of gas at constant temperature: p₁V₁ = p₂V₂', 'S'],
    ['Specific heat capacity', 'c = ΔE ÷ (m Δθ)', 'Energy per unit mass per unit temperature increase', 'S'],
  ] },
  { title: 'Waves', rows: [
    ['Wave speed', 'v = f λ', '250 Hz, 1.32 m: 330 m/s'],
    ['Reflection', 'angle of incidence = angle of reflection', 'Both measured from the normal'],
    ['Refractive index', 'n = sin i ÷ sin r', 'Also the ratio of the speeds of the wave in the two regions', 'S'],
    ['Critical angle', 'n = 1 ÷ sin c', 'n = 1.5: c = 42°', 'S'],
  ] },
  { title: 'Electricity and magnetism', rows: [
    ['Current', 'I = Q ÷ t', 'Charge passing a point per unit time', 'S'],
    ['Electromotive force', 'E = W ÷ Q', 'Work done by the source per unit charge', 'S'],
    ['Potential difference', 'V = W ÷ Q', 'Work done per unit charge passing through a component', 'S'],
    ['Resistance', 'R = V ÷ I', '6 V, 0.4 A: 15 Ω'],
    ['Electrical power', 'P = I V', '230 V, 5 A: 1150 W'],
    ['Electrical energy', 'E = I V t', 'Time in seconds. 1 kWh is the energy transferred by 1 kW in 1 hour'],
    ['Resistors in series', 'R = R₁ + R₂', 'The combined resistance of two resistors in parallel is less than either'],
    ['Resistors in parallel', '1 ÷ R = 1 ÷ R₁ + 1 ÷ R₂', 'Two 6 Ω resistors in parallel: 3 Ω', 'S'],
    ['Potential divider', 'R₁ ÷ R₂ = V₁ ÷ V₂', 'The larger resistance takes the larger share of the p.d.', 'S'],
    ['Transformer voltages', 'Vp ÷ Vs = Np ÷ Ns', '230 V on 1000 turns, 50 turns on the secondary: 11.5 V'],
    ['Transformer power', 'Ip Vp = Is Vs', 'For 100% efficiency', 'S'],
    ['Power loss in cables', 'P = I² R', 'A higher transmission voltage means a smaller current and smaller losses', 'S'],
  ] },
  { title: 'Nuclear physics', rows: [
    ['Half-life', 'the time taken for half the nuclei of an isotope in a sample to decay', 'After 3 half-lives one eighth remains. Subtract background before using count rates'],
    ['Decay equations', 'nucleon and proton numbers balance on both sides', 'Alpha: nucleon number −4, proton number −2. Beta: proton number +1', 'S'],
  ] },
  { title: 'Space physics', rows: [
    ['Orbital speed', 'v = 2 π r ÷ T', 'r is the average orbital radius, T the orbital period', 'S'],
    ['Hubble constant', 'H₀ = v ÷ d', 'Speed of the galaxy ÷ its distance from the Earth. H₀ is about 2.2 × 10⁻¹⁸ per second', 'S'],
    ['Age of the Universe', 'd ÷ v = 1 ÷ H₀', 'An estimate for the age of the Universe', 'S'],
  ] },
];
const CHEM = (b: 'e' | 'c'): Block[] => {
  const o = b === 'e' ? 'only' : 'S';
  return [
    { title: 'Atoms and formula masses', rows: [
      ['Relative atomic mass from isotopes', 'Ar = Σ(isotope mass × % abundance) ÷ 100', '75% chlorine-35 and 25% chlorine-37: (35 × 75 + 37 × 25) ÷ 100 = 35.5', b === 'c' ? 'S' : ''],
      ['Relative formula mass', 'Mr = sum of the Ar of every atom in the formula', 'CaCO₃: 40 + 12 + (3 × 16) = 100'],
      ['Percentage by mass of an element', '(Ar × number of atoms ÷ Mr) × 100', 'N in NH₄NO₃: (2 × 14 ÷ 80) × 100 = 35%', b === 'c' ? 'S' : ''],
    ] },
    { title: 'Moles and reacting masses', rows: [
      ['Amount in moles', 'moles = mass ÷ molar mass', '4.4 g of CO₂ (Mr 44): 0.10 mol', b === 'c' ? 'S' : ''],
      ['Number of particles', 'particles = moles × 6.02 × 10²³', 'The Avogadro constant', b === 'c' ? 'S' : ''],
      ['Reacting masses', 'moles of known → ratio from the equation → moles of unknown → mass', '2Mg + O₂ → 2MgO: 2.4 g Mg is 0.10 mol, gives 0.10 mol MgO = 4.0 g', b === 'c' ? 'S' : ''],
      ['Percentage yield', '(actual yield ÷ theoretical yield) × 100', '3.0 g made, 4.0 g possible: 75%', b === 'c' ? 'S' : ''],
      ['Empirical formula', 'mass (or %) ÷ Ar for each element, then divide by the smallest', '2.4 g C and 0.8 g H: 0.2 and 0.8, ratio 1 : 4, CH₄', b === 'c' ? 'S' : ''],
      ['Molecular formula', 'Mr ÷ empirical formula mass gives the multiple', 'CH₂ with Mr 42: 42 ÷ 14 = 3, so C₃H₆', b === 'c' ? 'S' : ''],
      ['Water of crystallisation', 'moles of anhydrous salt : moles of water lost', 'Heat to constant mass, then find the ratio to get x in salt•xH₂O', b === 'c' ? 'S' : ''],
      ...(b === 'c' ? [['Percentage purity', '(mass of pure substance ÷ mass of impure sample) × 100', 'Find the pure mass from a titration or reacting-mass calculation', 'S'] as Row] : []),
    ] },
    { title: 'Gases and solutions', rows: [
      ['Molar gas volume', 'moles of gas = volume ÷ 24 dm³ (or ÷ 24 000 cm³)', 'At room temperature and pressure. 6 dm³ of any gas: 0.25 mol', o],
      ['Concentration', 'concentration (mol/dm³) = moles ÷ volume (dm³)', '0.5 mol in 250 cm³: 0.5 ÷ 0.25 = 2 mol/dm³. Divide cm³ by 1000', o],
      ['Concentration in g/dm³', 'g/dm³ = mol/dm³ × molar mass', '0.1 mol/dm³ NaOH (Mr 40): 4 g/dm³', o],
      ['Titration calculation', 'moles of known = c × V → ratio from the equation → c of unknown = moles ÷ V', '25.0 cm³ of 0.10 mol/dm³ NaOH needs 20.0 cm³ of HCl: 0.0025 mol each, so 0.125 mol/dm³', o],
    ] },
    { title: 'Energy changes and rates', rows: [
      ...(b === 'e' ? [['Heat energy change', 'Q = m × c × ΔT', 'm is the mass of water heated, c = 4.2 J/g/°C. 100 g heated by 20 °C: 8400 J'] as Row,
        ['Molar enthalpy change', 'ΔH = Q ÷ moles', 'In kJ/mol, with a negative sign for an exothermic reaction'] as Row] : []),
      ['Enthalpy change from bond energies', 'ΔH = energy to break bonds − energy released making bonds', 'Negative answer: exothermic', o],
      ['Mean rate of reaction', 'rate = change in amount of reactant or product ÷ time', '48 cm³ of gas in 120 s: 0.4 cm³/s. On a graph the gradient is the rate'],
    ] },
    { title: 'Analysis', rows: [
      ['Rf value', 'Rf = distance moved by the substance ÷ distance moved by the solvent', 'Measure from the baseline. Always less than 1', b === 'c' ? 'S' : ''],
      ...(b === 'e' ? [['Solubility', 'solubility = (mass of solute ÷ mass of solvent) × 100', 'In g per 100 g of solvent', 'only'] as Row] : []),
    ] },
  ];
};
const BIO = (b: 'e' | 'c'): Block[] => [
  { title: 'Cells and microscopes', rows: [
    ['Magnification', 'magnification = image size ÷ actual size', 'Image 30 mm, actual 0.06 mm: × 500. Use the same units for both'],
    ['Actual size', 'actual size = image size ÷ magnification', 'Image 45 mm at × 900: 0.05 mm = 50 µm', b === 'c' ? 'S' : ''],
    ['Unit conversion', '1 mm = 1000 µm', 'Multiply mm by 1000 to get µm', b === 'c' ? 'S' : ''],
    ['Surface area to volume ratio', 'surface area ÷ volume', '2 cm cube: 24 cm² ÷ 8 cm³ = 3 : 1. Smaller cubes have a larger ratio'],
  ] },
  { title: 'Experiments', rows: [
    ['Percentage change', '(final − initial) ÷ initial × 100', 'Potato cylinder 2.50 g to 2.15 g: −14%. Keep the sign'],
    ['Rate from time', 'rate = 1 ÷ time (or 1000 ÷ time)', 'Starch gone in 80 s: 0.0125 per second'],
    ['Rate from a change', 'rate = change ÷ time', '12 cm³ of oxygen in 4 minutes: 3 cm³/min. On a graph, the gradient'],
    ['Mean', 'sum of the values ÷ number of values', 'Leave out anomalous results first'],
    ...(b === 'e' ? [['Energy content of food', 'energy (J) = mass of water (g) × 4.2 × temperature rise (°C)', 'Divide by the mass of food burned for J per gram'] as Row] : []),
  ] },
  { title: 'Breathing, heart and exercise', rows: [
    ['Heart rate and breathing rate', 'beats or breaths per minute = number counted ÷ time in minutes', '18 beats in 15 s: 72 beats per minute'],
    ['Percentage increase', '(new − original) ÷ original × 100', 'Heart rate 70 to 126: 80% increase'],
  ] },
  { title: 'Inheritance', rows: [
    ['Genetic cross ratios', 'heterozygous × heterozygous gives 3 : 1; heterozygous × homozygous recessive gives 1 : 1', 'Use a Punnett square and state the phenotypes', b === 'c' ? 'S' : ''],
    ['Probability', 'number of offspring with the phenotype ÷ total', '1 in 4 = 0.25 = 25%'],
  ] },
  { title: 'Ecology', rows: [
    ['Estimating population size', 'mean number per quadrat × (total area ÷ quadrat area)', 'Mean 6 per 0.25 m² quadrat in 200 m²: 6 × 800 = 4800', b === 'c' ? 'S' : ''],
    ['Efficiency of energy transfer', '(energy passed to the next trophic level ÷ energy at the level below) × 100', '120 kJ from 1500 kJ: 8%'],
    ['Percentage of energy lost', '100 − percentage transferred', 'About 90% is lost at each level, in respiration, movement, heat, and waste'],
  ] },
];
export const CALCS: Record<string, Block[]> = {
  'edexcel-physics': E_PHYS, 'cambridge-physics': C_PHYS,
  'edexcel-chemistry': CHEM('e'), 'cambridge-chemistry': CHEM('c'),
  'edexcel-biology': BIO('e'), 'cambridge-biology': BIO('c'),
};

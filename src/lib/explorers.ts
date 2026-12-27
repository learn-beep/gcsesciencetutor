// Which topic pages carry an interactive explorer (see components/Explorer.astro and scripts/explorers.js).
// Wording is the site's own and is being checked by our tutor.
export const EXPLORERS: Record<string, { id: string; title: string; blurb: string; exam?: string }> = {
  'digestive-system-and-enzymes': {
    id: 'enzyme', title: 'enzymes and temperature',
    blurb: 'Slide the temperature up and down and see what happens to the rate of an enzyme-controlled reaction, and why.',
    exam: 'describe the graph in two parts: the rate rises up to the optimum temperature, then falls. Use the words "active site" and "denatured" when you explain the fall.',
  },
  'rates-of-reaction': {
    id: 'rate', title: 'reading a rate of reaction graph',
    blurb: 'Change how fast the reaction goes and how much reactant there is, and compare the new curve with the dashed one.',
    exam: 'when you sketch a second curve, get two things right: how steep it is at the start (the rate) and where it levels off (the amount of product).',
  },
  'speed-velocity-and-acceleration': {
    id: 'vt', title: 'what a velocity-time graph tells you',
    blurb: 'Set the starting velocity, the final velocity and the time. The gradient of the line is the acceleration and the area under it is the distance travelled.',
    exam: 'show the working: write the equation, substitute the numbers, then give the answer with its unit. Distance from the area under a velocity-time graph is higher tier.',
  },
};

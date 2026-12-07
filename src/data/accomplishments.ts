// Accomplishments on the About page, grouped by institution (newest first).
// icon: path to an image in /public (e.g. '/icons/jpmc.svg'); leave it out to show the monogram.
// monogram: 2–4 letters shown in the placeholder badge when there is no icon.

export const accomplishments = [
  {
    institution: 'JPMorganChase',
    years: '[YEAR] – [YEAR]',
    monogram: 'JPMC',
    items: [
      { year: '[YEAR]', text: '[Role, title or achievement]' },
      { year: '[YEAR]', text: '[Role, title or achievement]' },
    ],
  },
  {
    institution: 'University of St Andrews',
    years: '[YEAR] – [YEAR]',
    monogram: 'StA',
    items: [
      { year: '[YEAR]', text: '[Degree, award or achievement]' },
      { year: '[YEAR]', text: '[Degree, award or achievement]' },
    ],
  },
];

// Accomplishments on the About page, grouped by institution (newest first).
// icon: path to an image in /public (e.g. '/icons/jpmc.svg'); leave it out to show the monogram.
// monogram: 2–4 letters shown in the placeholder badge when there is no icon.
// Each item's icon is one of: role, flag, patent, people, heart, degree, award, star, book, code
// (drawn in src/components/Icon.astro; leave it out for no icon).

export const accomplishments = [
  {
    institution: 'JPMorganChase',
    years: '2019 – 2026',
    monogram: 'JPMC',
    items: [
      { icon: 'role', text: 'Joined as a first-year analyst and left as a Vice President and Lead Data Scientist' },
      { icon: 'flag', text: 'First data scientist and founding member of the JPMC Center for Economic Intelligence' },
      { icon: 'patent', text: 'Awarded a patent for distributed entity linkage' },
      { icon: 'people', text: 'Planned and delivered the very first class of data science interns at Chase and established it as a standard yearly program' },
      { icon: 'heart', text: 'Helped establish several JPMC Data for Good programs, including recruiting hackathons and workshops for non-profits' },
    ],
  },
  {
    institution: 'University of St Andrews',
    years: '2015 – 2019',
    monogram: 'StA',
    items: [
      { icon: 'degree', text: 'Graduated with a First Class honours degree in Psychology and Philosophy' },
      { icon: 'award', text: 'Awarded the Malcolm Jeeves Award for Top Performer in Senior Honours Psychology' },
      { icon: 'award', text: 'Received honorary life membership from the Students\' Association for extraordinary contributions to enhancing the student experience' },
    ],
  },
];

import { experiences, person } from '../data/profile';

const site = 'https://taewanham.com/';

/** schema.org Person for the home page and as the author of articles. */
export function personLd() {
  return {
    '@type': 'Person',
    name: person.name.en,
    alternateName: [person.nameHangul, person.nameHanja],
    url: site,
    sameAs: [person.contact.linkedin, person.contact.github].filter(Boolean),
    alumniOf: experiences
      .filter((e) => e.kind === 'education' && e.id !== 'ibm-qgss') // a summer school, not a university
      .map((e) => ({ '@type': 'CollegeOrUniversity', name: e.org.en })),
  };
}

export const navigationFeatures = [
  {
    id: 'calendar',
    label: 'Kalender',
    icon: '▦',
    description: 'Aktiviteter og affaldsdage',
    alwaysEnabled: true,
    roles: ['tenant', 'board'],
  },
  {
    id: 'documents',
    label: 'Dokumentarkiv',
    icon: '▧',
    description: 'Vedtægter, referater og andre dokumenter',
    roles: ['tenant', 'board'],
  },
  {
    id: 'contacts',
    label: 'Bestyrelse & vicevært',
    icon: '◉',
    description: 'Kontaktpersoner i foreningen',
    roles: ['tenant', 'board'],
  },
  {
    id: 'contractors',
    label: 'Godkendte håndværkere',
    icon: '⌂',
    description: 'Bestyrelsens liste over håndværkere',
    roles: ['tenant', 'board'],
  },
  {
    id: 'accounting',
    label: 'Regnskab',
    icon: '◫',
    description: 'Posteringer og årsregnskab',
    roles: ['board'],
  },
  {
    id: 'roomBookings',
    label: 'Festlokaler',
    icon: '⌂',
    description: 'Se ledige datoer og book lokale',
    roles: ['tenant', 'board'],
  },
  {
    id: 'maintenance',
    label: 'Fejlmeldinger',
    icon: '⚒',
    description: 'Send billeder og beskeder til viceværten',
    roles: ['tenant', 'board'],
  },
  {
    id: 'voting',
    label: 'Generalforsamlinger',
    icon: '✓',
    description: 'Se forslag og afgiv din stemme',
    roles: ['tenant', 'board'],
  },
  {
    id: 'announcements',
    label: 'Opslagstavle',
    icon: '▤',
    description: 'Beskeder til beboerne',
    roles: ['tenant', 'board'],
  },
];

export const initialEnabledFeatures = navigationFeatures.map((feature) => feature.id);
export const tenantFeatures = navigationFeatures
  .filter((feature) => feature.roles.includes('tenant'))
  .map((feature) => feature.id);

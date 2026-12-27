// The addresses of the lists of the museum, in one place: the templates, the redirects and llms.txt read them.

/** The classes with a list from A to Z, in the order of the page "Where am I?". */
export const AZ = ['place', 'object', 'person', 'state', 'event', 'route', 'monument', 'group', 'holder', 'work', 'source', 'topic'] as const;
/** The address of the list of each class: the three classes of the museum's own structure have their landing page. */
export const CLASS_INDEX: Readonly<Record<string, string>> = { ...Object.fromEntries(AZ.map((c) => [c, `/index/${c}/`])), period: '/seat/', story: '/series/', area: '/place/' };

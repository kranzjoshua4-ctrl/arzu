export const ROUTES = {
  home: "/",
  kontakt: "/kontakt",
  unternehmen: "/unternehmen",
  leistungen: "/#leistungen",
  ueberUns: "/#ueber-uns",
  unternehmenKontakt: "/kontakt?typ=unternehmen",
  impressum: "/impressum",
  kundenportal: "/kundenportal",
} as const;

export function unternehmenBranchePath(slug: string) {
  return `/unternehmen/${slug}` as const;
}

export const KONTAKT_PATH = ROUTES.kontakt;
export const UNTERNEHMEN_PATH = ROUTES.unternehmen;

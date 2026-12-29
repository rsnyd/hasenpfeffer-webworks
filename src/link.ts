// Every link and image on the site goes through here, so the site works at the
// top of a domain and inside a subfolder alike.
export const link = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

import { BASE_URL } from "@/constants/metadata";

export const revalidate = 43200; // 12 hour

const routes = ["/"];

export default function sitemap() {
  return getRoutes();
}

async function getRoutes() {
  const sitemap = routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  return sitemap;
}

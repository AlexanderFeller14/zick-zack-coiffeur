import type { MetadataRoute } from "next";

const routes = ["", "/leistungen", "/ueber-uns", "/kontakt", "/impressum", "/datenschutz"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://coiffeur-zick-zack.vercel.app${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8
  }));
}

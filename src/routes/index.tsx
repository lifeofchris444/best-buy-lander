import { createFileRoute } from "@tanstack/react-router";
import BestBuyLander from "@/components/best-buy-lander";

const description = "Discover how shoppers are unlocking hidden discounts on TVs, phones, tablets, game consoles, headphones, laptops and more.";
const siteUrl = "https://www.bestbuydiscounts.com";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Best Buy Discounts They Don't Advertise" },
      { name: "description", content: description },
      { name: "application-name", content: "Best Buy Discounts" },
      { name: "keywords", content: "Best Buy discounts, Best Buy deals, Best Buy discount program, Best Buy savings, TVs, laptops, phones, gaming, headphones, appliances, shopping deals" },
      { name: "robots", content: "index, follow" },
      { name: "googlebot", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "theme-color", content: "#FFFFFF" },
      { name: "apple-mobile-web-app-title", content: "Best Buy Discounts" },
      { property: "og:title", content: "Best Buy Discounts They Don't Advertise" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { property: "og:site_name", content: "Best Buy Discounts" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Best Buy Discounts They Don't Advertise" },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
  }),
  component: Index,
});

function Index() {
  return <main><BestBuyLander /></main>;
}

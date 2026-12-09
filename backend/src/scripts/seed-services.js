import mongoose from "mongoose";
import { connectDatabase } from "../config/database.js";
import Service from "../models/service.model.js";

const services = [
  {
    title: "Web Development",
    slug: "web-development",
    description: "Web applications, cloud infrastructure and scalable platforms.",
    features: [
      "Responsive frontend engineering",
      "Backend and API development",
      "Database solutions",
      "Cloud deployment",
    ],
    tags: ["Web development", "Next.js", "Node.js", "APIs"],
    imageUrl: "/images/heroes/web-development.webp",
  },
  {
    title: "Digital Marketing & SEO",
    slug: "digital-marketing",
    description: "SEO, digital campaigns and performance-driven growth.",
    features: [
      "Programmatic SEO",
      "Paid acquisition",
      "Conversion optimization",
      "Marketing analytics",
    ],
    tags: ["SEO", "Digital marketing", "Analytics", "Growth"],
    imageUrl: "/images/heroes/digital-marketing.webp",
  },
  {
    title: "Graphic Design & UI Systems",
    slug: "graphic-design",
    description: "Brand identity, creative design and digital experiences.",
    features: [
      "Visual identity systems",
      "Typography and color systems",
      "Scalable UI systems",
      "High-fidelity prototypes",
    ],
    tags: ["Graphic design", "UI/UX", "Brand identity", "Design systems"],
    imageUrl: "/images/heroes/graphic-design.webp",
  },
  {
    title: "AI Agents & Chatbots",
    slug: "ai-agents",
    description: "Intelligent automation, AI agents and conversational systems.",
    features: [
      "Autonomous AI agents",
      "Enterprise RAG systems",
      "AI workflow automation",
      "LLM integration and evaluation",
    ],
    tags: ["AI agents", "Chatbots", "Automation", "RAG"],
    imageUrl: "/images/heroes/ai-agents.webp",
  },
  {
    title: "WordPress & WooCommerce",
    slug: "wordpress",
    description: "Custom WordPress websites and e-commerce solutions.",
    features: [
      "Headless WordPress",
      "Custom Gutenberg blocks",
      "WooCommerce engineering",
      "Performance and security",
    ],
    tags: ["WordPress", "WooCommerce", "E-commerce", "Headless CMS"],
    imageUrl: "/images/heroes/wordpress-commerce.webp",
  },
];

async function seedServices() {
  await connectDatabase();

  let inserted = 0;
  let published = 0;

  for (const service of services) {
    const result = await Service.updateOne(
      { slug: service.slug },
      {
        $setOnInsert: service,
        $set: { isPublished: true },
      },
      { upsert: true, runValidators: true, setDefaultsOnInsert: true },
    );

    if (result.upsertedCount > 0) {
      inserted += 1;
    } else {
      published += 1;
    }
  }

  console.log(`Seeded ${inserted} new services and published ${published} existing services.`);
}

try {
  await seedServices();
} catch (error) {
  console.error("Could not seed services:", error.message);
  process.exitCode = 1;
} finally {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { cmsProductImage, loadCmsCategories, type CmsCategory } from "../cmsProducts";

export function Categories() {
  const [categories, setCategories] = useState<CmsCategory[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    loadCmsCategories(controller.signal)
      .then(setCategories)
      .catch(() => setCategories([]))
      .finally(() => setLoaded(true));
    return () => controller.abort();
  }, []);

  return (
    <section className="bg-background px-6 py-20 md:px-16">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span
            className="mb-3 block uppercase tracking-[0.4em] text-accent"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "12px", fontWeight: 600 }}
          >
            BROWSE BY
          </span>
          <h2
            className="leading-none text-foreground"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(32px, 4.5vw, 52px)", fontWeight: 800, letterSpacing: "-0.01em" }}
          >
            CATEGORIES
          </h2>
        </div>
      </div>

      {categories.length > 0 ? (
        <div className="grid grid-cols-2 grid-rows-2 gap-3 md:gap-4" style={{ minHeight: "560px" }}>
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`col-span-1 ${String(category.cardSize).toLowerCase() === "tall" ? "row-span-2" : "row-span-1"}`}
            >
              <Link
                to={category.path || "/collection"}
                className="group relative block h-full w-full overflow-hidden bg-card"
              >
                {category.image ? (
                  <ImageWithFallback
                    src={cmsProductImage(category.image)}
                    alt={category.description || category.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ minHeight: "200px" }}
                  />
                ) : <div className="h-full min-h-[200px]" />}
                <div className="absolute inset-0 transition-opacity duration-300" style={{ background: "linear-gradient(to top, rgba(8,8,8,0.75) 0%, rgba(8,8,8,0.15) 60%)" }} />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "rgba(200,168,75,0.12)" }} />
                <div className="absolute bottom-4 left-4 right-4">
                  {category.countLabel && <div className="mb-0.5 text-muted-foreground" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "11px", fontWeight: 600, letterSpacing: "0.15em" }}>{category.countLabel}</div>}
                  <h3 className="text-foreground transition-colors duration-200 group-hover:text-accent" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(20px, 3vw, 32px)", fontWeight: 800, letterSpacing: "0.03em" }}>
                    {category.name}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : loaded ? (
        <p className="py-10 text-sm text-muted-foreground">Categories are temporarily unavailable.</p>
      ) : null}
    </section>
  );
}

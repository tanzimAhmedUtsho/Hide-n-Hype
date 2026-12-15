import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { cmsProductImage, loadCmsLookbook, type CmsLookbookItem } from "../cmsProducts";

export function LookbookPage() {
  const [items, setItems] = useState<CmsLookbookItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    loadCmsLookbook(controller.signal)
      .then(result => { setItems(result); setFailed(false); })
      .catch(() => { setItems([]); setFailed(true); })
      .finally(() => setLoaded(true));
    return () => controller.abort();
  }, []);

  return (
    <div className="pb-16 pt-24">
      <div className="mb-12 px-6 md:px-16">
        <span className="mb-3 block uppercase tracking-[0.4em] text-accent" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "12px", fontWeight: 600 }}>
          STYLE STORIES
        </span>
        <h1 className="mb-4 leading-none text-foreground" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(40px, 6vw, 68px)", fontWeight: 800, letterSpacing: "-0.01em" }}>
          LOOKBOOK
        </h1>
        <p className="max-w-2xl text-muted-foreground" style={{ fontFamily: "'Barlow', sans-serif", fontSize: "16px", lineHeight: "1.6" }}>
          Experience Hide n Hype through our lens. Raw streets, bold styling, unapologetic attitude.
        </p>
      </div>

      <div className="px-6 md:px-16">
        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group relative overflow-hidden bg-card"
                style={{ aspectRatio: String(item.layout).toLowerCase() === "landscape" ? "4/3" : "3/4" }}
              >
                <ImageWithFallback
                  src={cmsProductImage(item.image)}
                  alt={item.alt || item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "linear-gradient(to top, rgba(8,8,8,0.9) 0%, rgba(8,8,8,0.3) 50%, transparent 100%)" }} />
                <div className="absolute bottom-0 left-0 right-0 translate-y-full p-6 transition-transform duration-300 group-hover:translate-y-0">
                  {item.season && <span className="mb-1 block uppercase tracking-widest text-accent" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "10px", fontWeight: 700 }}>{item.season}</span>}
                  <h2 className="text-foreground" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "20px", fontWeight: 800 }}>{item.title}</h2>
                </div>
              </motion.div>
            ))}
          </div>
        ) : loaded ? (
          <p className="py-10 text-sm text-muted-foreground">{failed ? "Lookbook is temporarily unavailable." : "No lookbook stories have been published yet."}</p>
        ) : null}
      </div>
    </div>
  );
}

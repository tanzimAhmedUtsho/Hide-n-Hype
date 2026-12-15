
import { Link } from "react-router";
import { CmsProductsGrid } from "./CmsProductsGrid";

export function NewArrivals() {
  return (
    <section id="new-arrivals" className="bg-background px-6 pt-12 pb-16 md:px-16 md:pt-14 md:pb-20">
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <span
            className="text-accent tracking-[0.4em] uppercase block mb-3"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "12px", fontWeight: 600 }}
          >
            JUST DROPPED
          </span>
          <h2
            className="collection-title text-foreground leading-none"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(32px, 4vw, 50px)", fontWeight: 800, letterSpacing: "-0.01em" }}
          >
            NEW ARRIVALS
          </h2>
        </div>
        <Link
          to="/collection"
          className="text-muted-foreground hover:text-accent transition-colors tracking-widest underline underline-offset-4"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", fontWeight: 600 }}
        >
          VIEW ALL PRODUCTS →
        </Link>
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <CmsProductsGrid collection="New Arrivals" />
      </div>
    </section>
  );
}

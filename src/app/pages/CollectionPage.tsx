import { Newsletter } from "../components/Newsletter";
import { CategoryFilter } from "../components/CategoryFilter";
import { CmsProductsGrid } from "../components/CmsProductsGrid";

export function CollectionPage() {
  return (
    <div className="pt-24">
      <div className="px-6 md:px-16 mb-8">
        <span
          className="text-accent tracking-[0.4em] uppercase block mb-3"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "12px", fontWeight: 600 }}
        >
          EXPLORE
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <h1
            className="text-foreground leading-none"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(40px, 6vw, 68px)", fontWeight: 800, letterSpacing: "-0.01em" }}
          >
            FULL COLLECTION
          </h1>
          <CategoryFilter currentCategory="all" />
        </div>
        <p
          className="text-muted-foreground max-w-2xl"
          style={{ fontFamily: "'Barlow', sans-serif", fontSize: "16px", lineHeight: "1.6" }}
        >
          Discover our complete range of streetwear essentials. From oversized tees to technical cargo pants, every piece is designed for the streets.
        </p>
      </div>

      {/* Products grid */}
      <div className="px-6 md:px-16 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <CmsProductsGrid />
        </div>
      </div>

      {/*<Newsletter />*/}
    </div>
  );
}

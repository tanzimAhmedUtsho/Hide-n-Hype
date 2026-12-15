
import { Newsletter } from "../components/Newsletter";
import { CmsProductsGrid } from "../components/CmsProductsGrid";

export function SalePage() {
  return (
    <div className="pt-24 pb-16">
      <div className="px-6 md:px-16 mb-8">
        <span
          className="text-red-600 tracking-[0.4em] uppercase block mb-3"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "12px", fontWeight: 600 }}
        >
          LIMITED TIME ONLY
        </span>
        <h1
          className="text-foreground leading-none mb-4"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(40px, 6vw, 68px)", fontWeight: 800, letterSpacing: "-0.01em" }}
        >
          SALE
        </h1>
        <p
          className="text-muted-foreground max-w-2xl"
          style={{ fontFamily: "'Barlow', sans-serif", fontSize: "16px", lineHeight: "1.6" }}
        >
          Up to 50% off on selected items. Limited stock. No returns on sale items.
        </p>
      </div>

      {/* Products grid */}
      <div className="px-6 md:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <CmsProductsGrid collection="Sale" />
        </div>
      </div>

      {/*<Newsletter />*/}
    </div>
  );
}

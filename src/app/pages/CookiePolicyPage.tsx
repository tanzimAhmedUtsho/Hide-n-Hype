import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function CookiePolicyPage() {
  return (
    <main className="px-6 pb-20 pt-28 md:px-16 md:pt-36">
      <div className="mx-auto max-w-5xl">
        <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.38em] text-accent" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Privacy / Cookies</span>
        <h1 className="mb-7 text-foreground leading-[0.9]" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(40px, 6vw, 68px)", fontWeight: 800, letterSpacing: "-0.025em" }}>COOKIE POLICY<span className="text-accent">.</span></h1>
        <p className="mb-12 max-w-3xl text-sm leading-7 text-muted-foreground md:text-base">Hide n Hype uses essential browser storage to remember your cookie choices. Google Tag Manager loads only after you allow analytics. If you separately allow advertising measurement and Meta Pixel is configured, Meta Pixel and server-side Conversions API may measure successful enquiries. These optional tools stay off without your choice. Landing-page UTM values are attached to an enquiry when you submit the form; they are not saved as advertising cookies.</p>

        <div className="divide-y divide-white/10 border-y border-white/10">
          <section className="grid gap-3 py-7 sm:grid-cols-[180px_1fr] sm:gap-8">
            <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Essential storage</h2>
            <p className="text-sm leading-7 text-muted-foreground">We use browser local storage to remember whether you allow or reject optional analytics. This preference storage is needed to respect your choice on later visits. It does not send your preference to an advertising platform.</p>
          </section>
          <section className="grid gap-3 py-7 sm:grid-cols-[180px_1fr] sm:gap-8">
            <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Google Tag Manager & Analytics</h2>
            <p className="text-sm leading-7 text-muted-foreground">If you allow analytics, we load Google Tag Manager. The Google Analytics 4 tag configured in our container measures page views and general site use. Google Analytics may use cookies or similar identifiers and process information such as page URL, browser/device details, and interactions. The container does not load when you reject optional analytics. Learn more in <a className="text-accent underline underline-offset-4" href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google’s privacy information</a>.</p>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">Advertising measurement is a separate choice. If you allow it and Meta Pixel is configured, the pixel may use Meta cookies such as _fbp and _fbc. After a successful enquiry, the site may also send Meta a server event with hashed email or phone for matching, plus browser and device signals. We send this event only when advertising measurement is allowed. Learn more in <a className="text-accent underline underline-offset-4" href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noreferrer">Meta’s privacy policy</a>.</p>
          </section>
          <section className="grid gap-3 py-7 sm:grid-cols-[180px_1fr] sm:gap-8">
            <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Change your choice</h2>
            <div>
              <p className="mb-4 text-sm leading-7 text-muted-foreground">You can change or withdraw your analytics choice at any time using Cookie Settings in the footer. You can also clear your browser’s site data to remove the saved preference.</p>
              <button onClick={() => window.dispatchEvent(new Event("hnh:open-cookie-settings"))} className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-accent-foreground transition hover:brightness-110" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Cookie Settings <ArrowRight size={14} /></button>
            </div>
          </section>
        </div>
        <p className="mt-7 text-xs text-muted-foreground">Updated 24 November 2026 · Read our <Link to="/privacy-policy" className="text-accent underline underline-offset-4">Privacy Policy</Link>.</p>
      </div>
    </main>
  );
}

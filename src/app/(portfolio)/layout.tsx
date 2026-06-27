import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header>
        <HeroSection />
        <Navbar />
      </header>

      <div className="mx-auto grid grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:grid-cols-1 lg:items-start lg:gap-y-10">
        <div
          className="mb-3 lg:mx-auto lg:w-full lg:px-8"
          style={{
            background:
              "radial-gradient(circle, transparent 20%, #ffffff 20%, #ffffff 80%, transparent 80%, transparent) 0% 0% / 64px 64px, radial-gradient(circle, transparent 20%, #ffffff 20%, #ffffff 80%, transparent 80%, transparent) 32px 32px / 64px 64px, linear-gradient(#f2f2f2 2px, transparent 2px) 0px -1px / 32px 32px, linear-gradient(90deg, #f2f2f2 2px, #ffffff 2px) -1px 0px / 32px 32px #ffffff",
            backgroundSize: "64px 64px, 64px 64px, 32px 32px, 32px 32px",
            backgroundColor: "#ffffff",
          }}
        >
          <div className="p-2 lg:p-10">
            <div className="pb-3">{children}</div>
          </div>
        </div>
      </div>
    </>
  );
}

import { Outlet, useLocation } from "react-router-dom";
import NavigationBar from "../components/navigation-bar";
import PageTransition from "../components/ui/page-transition";
import { WatermarkOverlay } from "../components/ui/watermark-overlay";
import { BRAND } from "../config/brands";

export default function RootLayout() {
  const location = useLocation();

  return (
    <div className="w-full">
      <WatermarkOverlay
              text={BRAND.shortName}
              subtext="DEFAULT · PREVIEW"
              density="normal"
            />
      <NavigationBar />
      <main className="w-full">
        <PageTransition key={location.pathname}>
          <Outlet />
        </PageTransition>
      </main>
    </div>
  );
}
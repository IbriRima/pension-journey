import { ConvexProvider } from "convex/react";
import { Navigate, Route, Routes } from "react-router-dom";
import { convex } from "../convexClient";
import { I18nProvider } from "@/lib/i18n";
import { SalesJourneyPage } from "@/pages/SalesJourneyPage";

export function PublicAppRoutes() {
  return (
    <ConvexProvider client={convex}>
      <I18nProvider>
        <Routes>
          <Route path="/" element={<SalesJourneyPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </I18nProvider>
    </ConvexProvider>
  );
}

import type { Metadata } from "next";
import { OfflineContent } from "./offline-content";

export const metadata: Metadata = {
  title: "Offline",
  description: "Você está offline",
};

export default function OfflinePage() {
  return <OfflineContent />;
}

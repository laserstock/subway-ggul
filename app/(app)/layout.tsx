import type { Metadata, Viewport } from "next";
import RootDocument from "../_components/RootDocument";
import { ROOT_METADATA, ROOT_VIEWPORT } from "../_lib/rootMeta";
import "../globals.css";

export const metadata: Metadata = ROOT_METADATA;
export const viewport: Viewport = ROOT_VIEWPORT;

/** Root layout for the Korean app screens (`/`, `/station`, `/luggage`, …): `<html lang="ko">`. */
export default function AppRootLayout({ children }: LayoutProps<"/">) {
  return <RootDocument lang="ko">{children}</RootDocument>;
}

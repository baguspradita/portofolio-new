import RootLayoutShell, {
  buildRootLayoutMetadata,
} from "@/components/RootLayoutShell";

export const metadata = buildRootLayoutMetadata("en");

export default function EnRootLayout({ children }) {
  return <RootLayoutShell lang="en">{children}</RootLayoutShell>;
}
import RootLayoutShell, {
  buildRootLayoutMetadata,
} from "@/components/RootLayoutShell";

export const metadata = buildRootLayoutMetadata("id");

export default function IdRootLayout({ children }) {
  return <RootLayoutShell lang="id">{children}</RootLayoutShell>;
}
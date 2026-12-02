import { Separator } from "@/components/ui/separator";
import { defaultContent } from "@/lib/default-content";

export default function Footer({ profile = defaultContent.profile }) {
  const brandHandle =
    profile?.brand_handle || defaultContent.profile.brand_handle;
  const fullName = profile?.full_name || defaultContent.profile.full_name;

  return (
    <footer className="py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Separator className="mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">{brandHandle}</p>
          <p>
            © {new Date().getFullYear()} {fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
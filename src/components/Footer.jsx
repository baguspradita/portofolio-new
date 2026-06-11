import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Separator className="mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">bagusprdta</p>
          <p>
            © {new Date().getFullYear()} Muhamad Bagus Pradita K.
          </p>
          <p className="text-xs">
            Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
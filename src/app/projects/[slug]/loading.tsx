import { Container } from "@/components/container";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function Loading() {
  return (
    <Container className="py-24">
      <div className="flex items-center justify-center gap-3">
        <LoadingSpinner />
        <p className="text-sm text-muted-foreground">Memuat detail project...</p>
      </div>
    </Container>
  );
}

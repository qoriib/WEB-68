import Link from "next/link";

import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="py-24">
      <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-8 text-center">
        <h1 className="text-2xl font-semibold">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-muted-foreground">
          Link yang kamu buka tidak tersedia. Kembali ke halaman utama.
        </p>
        <div className="mt-6">
          <Button asChild>
            <Link href="/">Kembali ke Home</Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center py-32">
      <Container className="max-w-2xl">
        <p className="mb-4 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-pigment">404</p>
        <h1 className="font-editorial text-display-md leading-[1.05] text-ink">
          Diese Seite wurde nicht gefunden.
        </h1>
        <p className="mt-6 max-w-md text-body-lg leading-relaxed text-muted">
          Möglicherweise wurde die Adresse falsch eingegeben oder die Seite existiert nicht mehr.
        </p>
        <Button href="/" withArrow className="mt-8">
          Zur Startseite
        </Button>
      </Container>
    </div>
  );
}

import Link from '@/components/link';
import { PageShell } from '@/components/page-shell';
export default function NotFound() {
  return (
    <PageShell title="Page not found" eyebrow="Big Suave · 404">
      <section className="page-content missing">
        <Link className="button" href="/">
          Back to Big Suave
        </Link>
      </section>
    </PageShell>
  );
}

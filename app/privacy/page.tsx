import type { Metadata } from "next";
import { site } from "@/config/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name} handles your information.`,
};

// TODO: this is a placeholder. Have the privacy policy reviewed before launch.
export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main" className="bg-white pb-24 pt-36 sm:pt-44">
        <Container className="max-w-3xl">
          <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-extrabold leading-none tracking-[-0.035em]">
            Privacy
          </h1>
          <p className="mt-4 text-muted">Last updated: TODO</p>

          <div className="mt-12 space-y-10 text-[17px] leading-relaxed text-ink/85">
            <section>
              <h2 className="mb-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-ink">
                What we collect
              </h2>
              <p>
                When you complete the snapshot and ask us to email your results, we collect your first
                name, email address, practice name (if you give it), your answers, and basic campaign
                information such as how you found us. We don&apos;t collect anything else through the form.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-ink">
                How we use it
              </h2>
              <p>
                We use your information to send your snapshot, follow up about your results, and, if you
                agreed, send occasional tips. You can unsubscribe at any time using the link in any email.
                We don&apos;t sell your information.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-ink">
                Where it&apos;s stored
              </h2>
              <p>
                Submissions are stored in our customer relationship management system. Scheduling a call
                is handled by our booking provider under its own privacy policy.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-ink">
                Contact
              </h2>
              <p>
                To access or delete your information, email{" "}
                <a href={`mailto:${site.contactEmail}`} className="font-semibold text-accent underline underline-offset-4">
                  {site.contactEmail}
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}

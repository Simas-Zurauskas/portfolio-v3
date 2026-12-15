import '@fontsource-variable/hanken-grotesk';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { portfolioMessages } from '@/messages';
import type { Locale } from '@/types';
import { Hero, WorkSection, AgentsSection, SecuritySection, ExperienceSection, HireSection, ContactSection } from './sections';
import { Page } from './Page';

export default async function HomeScreen({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const copy = await portfolioMessages(locale);
  return (
    <Page id="top" lang={locale}>
      <div className="site">
        <a className="skip" href="#main">
          {copy.Nav.SKIP}
        </a>
        <Nav skills={copy.Hero.SKILLS} />
        <main id="main">
          <Hero hero={copy.Hero} nav={copy.Nav} />
          <WorkSection copy={copy.Work} locale={locale} />
          <AgentsSection copy={copy.Agents} skills={copy.Hero.SKILLS} />
          <SecuritySection copy={copy.Security} />
          <ExperienceSection copy={copy.Experience} />
          <HireSection copy={copy.Hire} emailMe={copy.Nav.EMAIL_ME} locale={locale} />
          <ContactSection />
        </main>
        <Footer nav={copy.Nav} recaptcha={copy.Contact.RECAPTCHA} />
      </div>
    </Page>
  );
}

import ContactBand from '@/components/ContactBand';
import PageIntro from '@/components/PageIntro';
import ToolGrid from '@/components/ToolGrid';
import { pageMetadata } from '@/lib/metadata';
import { getAllProducts } from '@/lib/products';

export const metadata = pageMetadata({
  title: 'Open-source security tools',
  description: 'Free, open-source security tools for Microsoft Entra ID, built by Kulbir Jaglan.',
  path: '/products/',
});

export default function ToolsPage() {
  return (
    <>
      <PageIntro title="Open-source tools">
        <p>Security tools I build and give away.</p>
      </PageIntro>
      <div className="page">
        <ToolGrid tools={getAllProducts()} headingLevel="h2" />
      </div>
      <ContactBand />
    </>
  );
}

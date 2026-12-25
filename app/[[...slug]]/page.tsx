import { getPageImage, source } from '@/lib/source';
import { description, isPlaceholder, siteUrl } from '@/lib/seo';
import { Card, type CardProps } from 'fumadocs-ui/components/card';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/mdx-components';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { posix } from 'node:path';

export default async function Page(props: PageProps<'/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;

  // A section's cards link to its pages as `./page`, from its folder. A browser
  // would resolve that from the section's URL, which ends in no slash, and so
  // from the folder above.
  const sectionCard = ({ href, ...props }: CardProps) => (
    <Card
      href={href?.startsWith('./') ? posix.join('/', posix.dirname(page.path), href) : href}
      {...props}
    />
  );

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
            Card: sectionCard,
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(
  props: PageProps<'/[[...slug]]'>,
): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: await description(page),
    openGraph: {
      images: getPageImage(page).url,
    },
    alternates: {
      canonical: `${siteUrl}${page.url}`,
    },
    robots: (await isPlaceholder(page)) ? { index: false, follow: true } : undefined,
  };
}

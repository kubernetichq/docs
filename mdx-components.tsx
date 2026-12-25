import defaultMdxComponents from 'fumadocs-ui/mdx';
import { ImageZoom, type ImageZoomProps } from 'fumadocs-ui/components/image-zoom';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    // Screenshots are of whole screens: a click shows them in full size.
    img: (props) => <ImageZoom {...(props as ImageZoomProps)} />,
    Tab,
    Tabs,
    ...components,
  };
}

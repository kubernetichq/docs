import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/kubernetic-mark-black.svg" alt="" className="size-5 dark:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/kubernetic-mark-white.svg" alt="" className="hidden size-5 dark:block" />
          Kubernetic
        </>
      ),
      url: '/',
    },
    githubUrl: 'https://github.com/kubernetichq/kubernetic',
    links: [
      { text: 'Download', url: 'https://www.kubernetic.com', external: true },
      { text: 'Changelog', url: 'https://www.kubernetic.com/changelog', external: true },
      { text: 'Discord', url: 'https://discord.gg/rwMKFKtCv4', external: true },
    ],
  };
}

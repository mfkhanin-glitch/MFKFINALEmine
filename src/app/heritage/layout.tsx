import { PageSchema } from '@/components/seo/PageSchema';

export default function HeritageLayout({ children }: { children: React.ReactNode }) {
  return <>
    <PageSchema pagePath="/heritage" name="The MF.Khan Heritage ? Quality Conscious Since 1940" type="AboutPage" />
    {children}
  </>;
}

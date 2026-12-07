import SiteMarkup from './SiteMarkup';
import SitePageEffects from './SitePageEffects';

export default function SitePage({ page, servicePages, gtmId, children }) {
  return (
    <>
      {(page.headLinks || []).map((link, index) => (
        <link key={`${link.rel}-${link.href}-${index}`} {...link} />
      ))}
      {page.styles.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      {page.inlineStyles.map((style, index) => (
        <style key={index}>{style}</style>
      ))}
      <SitePageEffects
        page={page}
        scripts={page.scripts}
        servicePages={servicePages}
        gtmId={gtmId}
      />
      {children || <SiteMarkup nodes={page.content} />}
    </>
  );
}

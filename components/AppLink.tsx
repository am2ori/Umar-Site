import React from 'react';

/**
 * A link to a website that also has a phone app (LinkedIn...).
 *
 * The href is always the normal https address, so desktop browsers, search
 * engines and phones without the app all just open the web page. On top of
 * that, phones hand the link to the app when it is installed:
 *  - iOS: an https link is a Universal Link, so Safari opens the app by itself.
 *    A custom "linkedin://" scheme is deliberately not used: it shows an error
 *    dialog when the app is missing.
 *  - Android + Chrome: an intent link opens the app, and falls back to the same
 *    https page if the app is not installed.
 *  - In-app browsers (WhatsApp, Instagram...) and other browsers keep the plain
 *    https link, because they cannot hand over to an app reliably.
 * On phones the link opens in the same tab (no blank new tab), which is also
 * what lets iOS hand over to the app.
 */

const userAgent = () => (typeof navigator === 'undefined' ? '' : navigator.userAgent);

const isPhone = () => {
  const ua = userAgent();
  return /Android|iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
};

const canUseAndroidIntent = () => {
  const ua = userAgent();
  return /Android/.test(ua) && /Chrome\/\d+/.test(ua) && !/; wv\)|FBAN|FBAV|Instagram|Snapchat|Line\//.test(ua);
};

/** intent:// address that opens `androidPackage` and falls back to the web page. */
export const androidIntentUrl = (href: string, androidPackage: string) => {
  const { host, pathname, search } = new URL(href);
  return `intent://${host}${pathname}${search}#Intent;scheme=https;package=${androidPackage};S.browser_fallback_url=${encodeURIComponent(href)};end`;
};

interface AppLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  /** Android package of the app, e.g. com.linkedin.android. */
  androidPackage?: string;
}

const AppLink: React.FC<AppLinkProps> = ({ href, androidPackage, onClick, children, ...rest }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || !androidPackage || !canUseAndroidIntent()) return;
    e.preventDefault();
    window.location.href = androidIntentUrl(href, androidPackage);
  };

  return (
    <a
      href={href}
      target={isPhone() ? undefined : '_blank'}
      rel="noopener noreferrer"
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  );
};

export default AppLink;

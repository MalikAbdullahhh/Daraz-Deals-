import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from './site.json';

type Page = { title: string; description: string };
const PAGES = SEO.pages as Record<string, Page>;

const setAttr = (selector: string, attr: string, value: string) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/** Keeps title, description and canonical in sync with the current route (mirrors scripts/seo-build.mjs). */
export function useSeoMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const page = PAGES[path];
    const url = `${SEO.site}${path === '/' ? '/' : path}`;
    if (page) {
      document.title = page.title;
      setAttr('meta[name="description"]', 'content', page.description);
      setAttr('meta[property="og:title"]', 'content', page.title);
      setAttr('meta[property="og:description"]', 'content', page.description);
    }
    setAttr('link[rel="canonical"]', 'href', url);
    setAttr('meta[property="og:url"]', 'content', url);
  }, [pathname]);
}

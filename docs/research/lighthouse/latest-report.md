# Lighthouse Audit Report - 2026-12-06

**Audited at:** 2026-12-06T15:44:24.200Z
**URLs tested:** 5

## Summary

| Page | Performance | Accessibility | Best Practices | SEO | PWA | Status |
|------|-------------|---------------|----------------|-----|-----|--------|
| Homepage | 98 | 100 | 100 | 100 | N/A | ❌ FAIL |
| Photobooth | 98 | 95 | 96 | 100 | N/A | ❌ FAIL |
| Blog Index | 98 | 100 | 100 | 100 | N/A | ❌ FAIL |
| Layouts | 89 | 100 | 100 | 100 | N/A | ❌ FAIL |
| Features | N/A | N/A | N/A | N/A | N/A | ❌ FAIL |

## Detailed Results

### Homepage (https://sayps.github.io/)

**Scores:**
- performance: 98/100 (threshold: 90) ✅
- accessibility: 100/100 (threshold: 95) ✅
- best-practices: 100/100 (threshold: 90) ✅
- seo: 100/100 (threshold: 95) ✅
- agentic-browsing: 67/100 (threshold: 0) ✅

**Failed Audits (7):**

- **llms.txt does not follow recommendations** (0/100)
  - If your llms.txt file does not follow recommendations, large language models may not be able to understand how you want your website to be crawled or used for training. The [llms.txt](https://llmstxt.org/) file should be a Markdown file containing at least one H1 header. [Learn more about the llms.txt audit](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt).
- **Network dependency tree** (0/100)
  - [Avoid chaining critical requests](https://developer.chrome.com/docs/performance/insights/network-dependency-tree) by reducing the length of chains, reducing the download size of resources, or deferring the download of unnecessary resources to improve page load
- **Render-blocking requests** (0/100)
  - Requests are blocking the page’s initial render, which may delay LCP. [Deferring or inlining](https://developer.chrome.com/docs/performance/insights/render-blocking) can move these network requests out of the critical path.
  - Current: Est savings of 810 ms
- **Use efficient cache lifetimes** (50/100)
  - A long cache lifetime can speed up repeat visits to your page. [Learn more about caching](https://developer.chrome.com/docs/performance/insights/cache).
  - Current: Est savings of 10 KiB
- **First Contentful Paint** (88/100)
  - First Contentful Paint marks the time at which the first text or image is painted. [Learn more about the First Contentful Paint metric](https://developer.chrome.com/docs/lighthouse/performance/first-contentful-paint/).
  - Current: 1.9 s
- **Largest Contentful Paint** (98/100)
  - Largest Contentful Paint marks the time at which the largest text or image is painted. [Learn more about the Largest Contentful Paint metric](https://developer.chrome.com/docs/lighthouse/performance/lighthouse-largest-contentful-paint/)
  - Current: 1.9 s
- **Speed Index** (98/100)
  - Speed Index shows how quickly the contents of a page are visibly populated. [Learn more about the Speed Index metric](https://developer.chrome.com/docs/lighthouse/performance/speed-index/).
  - Current: 2.5 s

---

### Photobooth (https://sayps.github.io/photobooth/)

**Scores:**
- performance: 98/100 (threshold: 90) ✅
- accessibility: 95/100 (threshold: 95) ✅
- best-practices: 96/100 (threshold: 90) ✅
- seo: 100/100 (threshold: 95) ✅
- agentic-browsing: 66/100 (threshold: 0) ✅

**Failed Audits (12):**

- **Browser errors were logged to the console** (0/100)
  - Errors logged to the console indicate unresolved problems. They can come from network request failures and other browser concerns. [Learn more about this errors in console diagnostic audit](https://developer.chrome.com/docs/lighthouse/best-practices/errors-in-console/)
- **Background and foreground colors do not have a sufficient contrast ratio.** (0/100)
  - Low-contrast text is difficult or impossible for many users to read. [Learn how to provide sufficient color contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast).
- **llms.txt does not follow recommendations** (0/100)
  - If your llms.txt file does not follow recommendations, large language models may not be able to understand how you want your website to be crawled or used for training. The [llms.txt](https://llmstxt.org/) file should be a Markdown file containing at least one H1 header. [Learn more about the llms.txt audit](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt).
- **Page prevented back/forward cache restoration** (0/100)
  - Many navigations are performed by going back to a previous page, or forwards again. The back/forward cache (bfcache) can speed up these return navigations. [Learn more about the bfcache](https://developer.chrome.com/docs/lighthouse/performance/bf-cache/)
  - Current: 1 failure reason
- **Network dependency tree** (0/100)
  - [Avoid chaining critical requests](https://developer.chrome.com/docs/performance/insights/network-dependency-tree) by reducing the length of chains, reducing the download size of resources, or deferring the download of unnecessary resources to improve page load
- **Render-blocking requests** (0/100)
  - Requests are blocking the page’s initial render, which may delay LCP. [Deferring or inlining](https://developer.chrome.com/docs/performance/insights/render-blocking) can move these network requests out of the critical path.
  - Current: Est savings of 820 ms
- **Minify JavaScript** (50/100)
  - Minifying JavaScript files can reduce payload sizes and script parse time. [Learn how to minify JavaScript](https://developer.chrome.com/docs/lighthouse/performance/unminified-javascript/).
  - Current: Est savings of 5 KiB
- **Use efficient cache lifetimes** (50/100)
  - A long cache lifetime can speed up repeat visits to your page. [Learn more about caching](https://developer.chrome.com/docs/performance/insights/cache).
  - Current: Est savings of 10 KiB
- **First Contentful Paint** (90/100)
  - First Contentful Paint marks the time at which the first text or image is painted. [Learn more about the First Contentful Paint metric](https://developer.chrome.com/docs/lighthouse/performance/first-contentful-paint/).
  - Current: 1.8 s
- **Cumulative Layout Shift** (98/100)
  - Cumulative Layout Shift measures the movement of visible elements within the viewport. [Learn more about the Cumulative Layout Shift metric](https://web.dev/articles/cls).
  - Current: 0.06

---

### Blog Index (https://sayps.github.io/blog/)

**Scores:**
- performance: 98/100 (threshold: 90) ✅
- accessibility: 100/100 (threshold: 95) ✅
- best-practices: 100/100 (threshold: 90) ✅
- seo: 100/100 (threshold: 95) ✅
- agentic-browsing: 67/100 (threshold: 0) ✅

**Failed Audits (7):**

- **llms.txt does not follow recommendations** (0/100)
  - If your llms.txt file does not follow recommendations, large language models may not be able to understand how you want your website to be crawled or used for training. The [llms.txt](https://llmstxt.org/) file should be a Markdown file containing at least one H1 header. [Learn more about the llms.txt audit](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt).
- **Network dependency tree** (0/100)
  - [Avoid chaining critical requests](https://developer.chrome.com/docs/performance/insights/network-dependency-tree) by reducing the length of chains, reducing the download size of resources, or deferring the download of unnecessary resources to improve page load
- **Render-blocking requests** (0/100)
  - Requests are blocking the page’s initial render, which may delay LCP. [Deferring or inlining](https://developer.chrome.com/docs/performance/insights/render-blocking) can move these network requests out of the critical path.
  - Current: Est savings of 830 ms
- **Use efficient cache lifetimes** (50/100)
  - A long cache lifetime can speed up repeat visits to your page. [Learn more about caching](https://developer.chrome.com/docs/performance/insights/cache).
  - Current: Est savings of 10 KiB
- **First Contentful Paint** (88/100)
  - First Contentful Paint marks the time at which the first text or image is painted. [Learn more about the First Contentful Paint metric](https://developer.chrome.com/docs/lighthouse/performance/first-contentful-paint/).
  - Current: 1.9 s
- **Largest Contentful Paint** (98/100)
  - Largest Contentful Paint marks the time at which the largest text or image is painted. [Learn more about the Largest Contentful Paint metric](https://developer.chrome.com/docs/lighthouse/performance/lighthouse-largest-contentful-paint/)
  - Current: 1.9 s
- **Speed Index** (99/100)
  - Speed Index shows how quickly the contents of a page are visibly populated. [Learn more about the Speed Index metric](https://developer.chrome.com/docs/lighthouse/performance/speed-index/).
  - Current: 2.1 s

---

### Layouts (https://sayps.github.io/layouts/)

**Scores:**
- performance: 89/100 (threshold: 90) ⚠️
- accessibility: 100/100 (threshold: 95) ✅
- best-practices: 100/100 (threshold: 90) ✅
- seo: 100/100 (threshold: 95) ✅
- agentic-browsing: 67/100 (threshold: 0) ✅

**Failed Audits (10):**

- **Reduce initial server response time** (0/100)
  - Keep the server response time for the main document short because all other requests depend on it. [Learn more about the Time to First Byte metric](https://developer.chrome.com/docs/lighthouse/performance/time-to-first-byte/).
  - Current: Root document took 1,010 ms
- **llms.txt does not follow recommendations** (0/100)
  - If your llms.txt file does not follow recommendations, large language models may not be able to understand how you want your website to be crawled or used for training. The [llms.txt](https://llmstxt.org/) file should be a Markdown file containing at least one H1 header. [Learn more about the llms.txt audit](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt).
- **Document request latency** (0/100)
  - Your first network request is the most important. [Reduce its latency](https://developer.chrome.com/docs/performance/insights/document-latency) by avoiding redirects, ensuring a fast server response, and enabling text compression.
  - Current: Est savings of 910 ms
- **Network dependency tree** (0/100)
  - [Avoid chaining critical requests](https://developer.chrome.com/docs/performance/insights/network-dependency-tree) by reducing the length of chains, reducing the download size of resources, or deferring the download of unnecessary resources to improve page load
- **Render-blocking requests** (0/100)
  - Requests are blocking the page’s initial render, which may delay LCP. [Deferring or inlining](https://developer.chrome.com/docs/performance/insights/render-blocking) can move these network requests out of the critical path.
  - Current: Est savings of 1,730 ms
- **Use efficient cache lifetimes** (50/100)
  - A long cache lifetime can speed up repeat visits to your page. [Learn more about caching](https://developer.chrome.com/docs/performance/insights/cache).
  - Current: Est savings of 10 KiB
- **First Contentful Paint** (57/100)
  - First Contentful Paint marks the time at which the first text or image is painted. [Learn more about the First Contentful Paint metric](https://developer.chrome.com/docs/lighthouse/performance/first-contentful-paint/).
  - Current: 2.8 s
- **Speed Index** (72/100)
  - Speed Index shows how quickly the contents of a page are visibly populated. [Learn more about the Speed Index metric](https://developer.chrome.com/docs/lighthouse/performance/speed-index/).
  - Current: 4.5 s
- **Largest Contentful Paint** (83/100)
  - Largest Contentful Paint marks the time at which the largest text or image is painted. [Learn more about the Largest Contentful Paint metric](https://developer.chrome.com/docs/lighthouse/performance/lighthouse-largest-contentful-paint/)
  - Current: 2.8 s
- **Time to Interactive** (97/100)
  - Time to Interactive is the amount of time it takes for the page to become fully interactive. [Learn more about the Time to Interactive metric](https://developer.chrome.com/docs/lighthouse/performance/interactive/).
  - Current: 2.8 s

---

### Features (https://sayps.github.io/features/)

**Scores:**

---

## Recommendations

### Most Common Issues

- **llms.txt does not follow recommendations** (failed on 4/5 pages)
- **Network dependency tree** (failed on 4/5 pages)
- **Render-blocking requests** (failed on 4/5 pages)
- **Use efficient cache lifetimes** (failed on 4/5 pages)
- **First Contentful Paint** (failed on 4/5 pages)
- **Largest Contentful Paint** (failed on 4/5 pages)
- **Speed Index** (failed on 4/5 pages)

### Priority Fixes

1. **Performance**: Optimize images, enable compression, reduce JavaScript execution time
2. **Accessibility**: Fix color contrast, add ARIA labels, ensure keyboard navigation
3. **SEO**: Add meta descriptions, fix heading hierarchy, implement structured data
4. **PWA**: Ensure manifest is valid, service worker registers, works offline
5. **Best Practices**: Fix console errors, use HTTPS, avoid deprecated APIs

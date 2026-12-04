import { seoPages } from '../src/data/seo-pages.js';
import { blogPosts } from '../src/data/blog-posts.js';

let fail = 0;
const words = (s) => (s || '').split(/\s+/).filter(Boolean).length;

const blogSlugs = new Set(blogPosts.map((p) => p.slug));
for (const p of blogPosts) {
  const bodyWords =
    words(p.intro) +
    (p.keyTakeaways || []).reduce((n, t) => n + words(t), 0) +
    (p.sections || []).reduce(
      (n, s) =>
        n +
        words(s.heading) +
        (s.paragraphs || []).reduce((m, x) => m + words(x), 0) +
        (s.list || []).reduce((m, x) => m + words(x), 0) +
        words(s.callout) +
        (s.table ? JSON.stringify(s.table).split(/\s+/).length : 0),
      0,
    ) +
    (p.faqs || []).reduce((n, f) => n + words(f.q) + words(f.a), 0);

  const problems = [];
  if ((p.sections || []).length < 4) problems.push('sections<4');
  if (!p.faqs || p.faqs.length < 2) problems.push('faqs<2');
  if (!p.keyTakeaways || p.keyTakeaways.length < 3) problems.push('takeaways<3');
  if (bodyWords < 500) problems.push('thin(' + bodyWords + 'w)');
  for (const r of p.related || []) if (!blogSlugs.has(r)) problems.push('bad related ' + r);
  if (problems.length) {
    fail++;
    console.log('FAIL', p.slug, problems.join(', '));
  } else {
    console.log('ok  ', p.slug, bodyWords + 'w');
  }
}

const seoSlugs = new Set(seoPages.map((p) => p.slug));
const relatedBy = new Map(seoPages.map((p) => [p.slug, p.related || []]));
for (const p of seoPages) {
  const problems = [];
  if (!p.features || p.features.length < 3) problems.push('features<3');
  if (!p.steps || p.steps.length < 3) problems.push('steps<3');
  if (!p.faqs || p.faqs.length < 2) problems.push('faqs<2');
  if (!p.intro || words(p.intro) < 25) problems.push('thin intro');
  for (const r of p.related || []) {
    if (!seoSlugs.has(r)) problems.push('bad related ' + r);
    // Internal linking only counts if it goes both ways.
    else if (!(relatedBy.get(r) || []).includes(p.slug)) problems.push('one-way related ' + r);
  }
  if (!p.related || p.related.length < 2) problems.push('related<2');
  if (problems.length) {
    fail++;
    console.log('FAIL seo', p.slug, problems.join(', '));
  }
}

console.log('\nposts:', blogPosts.length, '| seo pages:', seoPages.length, '| failures:', fail);
process.exit(fail ? 1 : 0);

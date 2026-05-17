import React from 'react';
import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Clock3, ChevronRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { getBlogIndexPath, getBlogPostBySlug, getBlogPostPath, getLocaleLabels, getRelatedBlogPosts } from '../data/blog';
import {
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
} from '../lib/seo';
import { NotFoundPage } from './NotFoundPage';

function ArticleBody({ body }: { body: string }) {
  const blocks = body
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  let faqMode = false;

  return (
    <div className="space-y-6 text-lg leading-8 text-zinc-700">
      {blocks.map((block, index) => {
        if (block.startsWith('## ')) {
          const heading = block.replace(/^##\s+/, '').trim();

          if (heading === 'FAQ') {
            faqMode = true;
            return (
              <h2 key={`${heading}-${index}`} className="pt-4 text-3xl font-bold tracking-tight text-zinc-950">
                {heading}
              </h2>
            );
          }

          const HeadingTag = faqMode || heading.endsWith('?') ? 'h3' : 'h2';
          const className =
            HeadingTag === 'h3'
              ? 'pt-2 text-2xl font-semibold tracking-tight text-zinc-950'
              : 'pt-4 text-3xl font-bold tracking-tight text-zinc-950';

          return React.createElement(HeadingTag, { key: `${heading}-${index}`, className }, heading);
        }

        if (block.startsWith('- ')) {
          const items = block
            .split('\n')
            .map((line) => line.replace(/^-+\s*/, '').trim())
            .filter(Boolean);

          return (
            <ul key={`list-${index}`} className="space-y-3 pl-6 text-zinc-700 list-disc marker:text-amber-500">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        faqMode = false;

        return (
          <p key={`paragraph-${index}`} className="text-zinc-700">
            {block}
          </p>
        );
      })}
    </div>
  );
}

type BlogArticlePageProps = {
  locale?: 'fr' | 'en' | 'ar';
};

const localeMetaMap = {
  fr: 'fr_FR' as const,
  en: 'en_US' as const,
  ar: 'ar' as const,
};

export function BlogArticlePage({ locale = 'fr' }: BlogArticlePageProps) {
  const { blogSlug } = useParams();
  const post = blogSlug ? getBlogPostBySlug(blogSlug, locale) : undefined;

  if (!post) {
    return <NotFoundPage />;
  }

  const relatedPosts = getRelatedBlogPosts(post);
  const labels = getLocaleLabels(locale);
  const blogIndexPath = getBlogIndexPath(locale);
  const isArabic = locale === 'ar';

  return (
    <div className="min-h-screen bg-zinc-50 pt-32 pb-24 px-4" dir={isArabic ? 'rtl' : 'ltr'}>
      <Seo
        title={post.seoTitle}
        description={post.metaDescription}
        pathname={post.path}
        type="article"
        includeDefaultLocalSchema={false}
        locale={localeMetaMap[locale]}
        alternates={post.alternateLinks}
        schema={[
          buildBreadcrumbSchema([
            { name: 'Accueil', path: '/' },
            { name: labels.blog, path: blogIndexPath },
            { name: post.title, path: post.path },
          ]),
          buildBlogPostingSchema({
            headline: post.title,
            description: post.metaDescription,
            path: post.path,
            keywords: [post.primaryKeyword, ...post.secondaryKeywords],
          }),
        ]}
      />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[2rem] bg-zinc-950 text-white p-8 md:p-12 mb-10"
        >
          <div className="inline-flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-5 py-3 mb-6">
            <img
              src="/brand/logo.png"
              alt="Logo Optimum Drive"
              className="h-12 w-12 rounded-2xl object-cover"
            />
            <div className="text-left">
              <p className="text-sm font-semibold tracking-tight text-white">Optimum Drive</p>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">Editorial Riviera</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mb-6">
            {(['fr', 'en', 'ar'] as const).map((targetLocale) => (
              <Link
                key={targetLocale}
                to={getBlogPostPath(targetLocale, post.slug)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  locale === targetLocale
                    ? 'bg-white text-zinc-950'
                    : 'border border-white/10 bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                {targetLocale === 'fr' ? 'FR' : targetLocale === 'en' ? 'EN' : 'AR'}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-400 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              {locale === 'ar' ? 'الرئيسية' : locale === 'en' ? 'Home' : 'Accueil'}
            </Link>
            <ChevronRight size={14} />
            <Link to={blogIndexPath} className="hover:text-white transition-colors">
              {labels.blog}
            </Link>
            <ChevronRight size={14} />
            <span className="text-zinc-200">{post.primaryKeyword}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm mb-6">
            <span className="rounded-full border border-white/10 px-4 py-2 text-amber-300">
              {post.primaryKeyword}
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2 text-zinc-200">
              {post.articleType}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-zinc-200">
              <Clock3 size={16} />
              {post.readingTimeMinutes} min
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 max-w-5xl">{post.title}</h1>
          <p className="text-lg md:text-xl text-zinc-300 leading-relaxed max-w-4xl">
            {post.metaDescription}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start">
          <article className="rounded-[2rem] border border-zinc-200 bg-white p-8 md:p-12 shadow-sm">
            <ArticleBody body={post.body} />

            <section className="mt-14 rounded-[1.75rem] bg-zinc-950 p-8 text-white">
              <p className="text-sm uppercase tracking-[0.18em] text-amber-300 mb-3">{labels.readMore}</p>
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {labels.turnIntoPage}
              </h2>
              <p className="text-zinc-300 leading-relaxed mb-8">
                {labels.turnIntoPageCopy}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {post.pageLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="rounded-[1.25rem] border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition-colors"
                  >
                    <h3 className="text-lg font-semibold mb-2">{link.label}</h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">{link.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          </article>

          <aside className="space-y-6">
            <div className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">{labels.article}</p>
              <ul className="space-y-3 text-sm text-zinc-600">
                <li>
                  <span className="font-semibold text-zinc-950">
                    {locale === 'ar' ? 'الكلمة المفتاحية الرئيسية:' : locale === 'en' ? 'Primary keyword:' : 'Mot-cle principal:'}
                  </span>{' '}
                  {post.primaryKeyword}
                </li>
                <li>
                  <span className="font-semibold text-zinc-950">
                    {locale === 'ar' ? 'الجمهور:' : 'Audience:'}
                  </span>{' '}
                  {post.targetAudience}
                </li>
                <li>
                  <span className="font-semibold text-zinc-950">
                    {locale === 'ar' ? 'نية البحث:' : 'Intent:'}
                  </span>{' '}
                  {post.searchIntent}
                </li>
                <li>
                  <span className="font-semibold text-zinc-950">
                    {locale === 'ar' ? 'الكلمات المفتاحية الثانوية:' : locale === 'en' ? 'Secondary keywords:' : 'Mots-cles secondaires:'}
                  </span>{' '}
                  {post.secondaryKeywords.join(', ')}
                </li>
              </ul>
            </div>

            <div className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">{labels.related}</p>
              <div className="space-y-4">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.slug}
                    to={relatedPost.path}
                    className="block rounded-[1.25rem] border border-zinc-200 p-4 hover:border-amber-300 hover:bg-amber-50/20 transition-colors"
                  >
                    <h2 className="text-lg font-semibold tracking-tight text-zinc-950 mb-2">
                      {relatedPost.title}
                    </h2>
                    <p className="text-sm text-zinc-600 leading-relaxed">{relatedPost.metaDescription}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">{labels.continue}</p>
              <div className="flex flex-col gap-3">
                <Link
                  to={blogIndexPath}
                  className="inline-flex items-center justify-between rounded-full border border-zinc-200 px-4 py-3 font-medium text-zinc-900 hover:bg-zinc-50 transition-colors"
                >
                  {labels.backToBlog}
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/book"
                  className="inline-flex items-center justify-between rounded-full bg-zinc-950 px-4 py-3 font-semibold text-white hover:bg-zinc-800 transition-colors"
                >
                  {labels.bookRide}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

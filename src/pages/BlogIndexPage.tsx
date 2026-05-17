import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, FileText } from 'lucide-react';
import { Seo } from '../components/Seo';
import {
  blogPosts,
  blogPostsAr,
  blogPostsEn,
  featuredBlogPosts,
  featuredBlogPostsAr,
  featuredBlogPostsEn,
  getBlogIndexPath,
  getLocaleLabels,
} from '../data/blog';
import { buildBlogSchema, buildBreadcrumbSchema } from '../lib/seo';

type BlogIndexPageProps = {
  locale?: 'fr' | 'en' | 'ar';
};

const localeSeo = {
  fr: {
    title: 'Blog chauffeur prive Cote d’Azur | Optimum Drive',
    description:
      'Conseils, comparatifs et guides utiles autour du chauffeur prive a Nice, Monaco, Cannes, des transferts aeroport et des deplacements premium sur la Riviera.',
    h1: 'Conseils et contenus SEO autour du chauffeur prive sur la Cote d’Azur',
    intro:
      'Cette section editoriale couvre les recherches a forte intention autour de Nice, Monaco, Cannes, de l’aeroport Nice Cote d’Azur, des deplacements professionnels et des usages premium lies au transport prive.',
    coverage: 'Couverture editoriale',
    coverageTitle: 'Un blog pense pour soutenir les pages locales et les trajets a forte valeur commerciale',
    coverageCopy:
      'Les articles viennent renforcer les intentions autour du chauffeur prive a Nice, Monaco et Cannes, des transferts aeroport Nice vers Monaco ou Cannes, des alternatives a Uber ou au taxi selon le contexte, et des besoins business ou premium sur la Riviera.',
    themesTitle: 'Les themes deja publies',
    themes: [
      'Chauffeur prive a Nice, Cannes et Monaco',
      'Transferts aeroport Nice vers Monaco et Cannes',
      'Comparatifs d’usage entre taxi, Uber et chauffeur prive',
      'Deplacements professionnels, evenements et voyages premium',
    ],
    featuredTitle: 'Les premiers contenus a mettre en avant',
    allTitle: 'Index complet du blog Optimum Drive',
    cta: 'Reserver un trajet',
    localeMeta: 'fr_FR' as const,
  },
  en: {
    title: 'French Riviera private chauffeur blog | Optimum Drive',
    description:
      'Guides, comparisons and practical articles about private chauffeurs in Nice, Monaco and Cannes, airport transfers and premium travel on the Riviera.',
    h1: 'Editorial resources around private chauffeur travel on the French Riviera',
    intro:
      'This editorial section covers high-intent searches around Nice, Monaco, Cannes, Nice Côte d’Azur Airport, business travel and premium transport use cases on the Riviera.',
    coverage: 'Editorial coverage',
    coverageTitle: 'A blog designed to support local pages and high-value transfer intent',
    coverageCopy:
      'These articles support searches around private chauffeurs in Nice, Monaco and Cannes, Nice Airport transfers to Monaco or Cannes, Uber or taxi alternatives depending on context, and premium or business mobility on the Riviera.',
    themesTitle: 'Published themes',
    themes: [
      'Private chauffeur in Nice, Cannes and Monaco',
      'Nice Airport transfers to Monaco and Cannes',
      'Taxi, Uber and private chauffeur comparisons',
      'Business travel, events and premium stays',
    ],
    featuredTitle: 'Featured articles to highlight first',
    allTitle: 'Complete Optimum Drive blog index',
    cta: 'Book a ride',
    localeMeta: 'en_US' as const,
  },
  ar: {
    title: 'مدونة السائق الخاص على الريفييرا الفرنسية | Optimum Drive',
    description:
      'مقالات ودلائل ومقارنات حول السائق الخاص في نيس وموناكو وكان، وانتقالات المطار، والتنقلات المميزة على الريفييرا الفرنسية.',
    h1: 'محتوى تحريري حول السائق الخاص والتنقلات الراقية على الريفييرا الفرنسية',
    intro:
      'تغطي هذه المدونة نوايا البحث المهمة المتعلقة بنيس وموناكو وكان ومطار نيس كوت دازور والتنقلات المهنية والاستخدامات الراقية للنقل الخاص على الريفييرا.',
    coverage: 'التغطية التحريرية',
    coverageTitle: 'مدونة تدعم الصفحات المحلية وطلبات النقل ذات القيمة العالية',
    coverageCopy:
      'تدعم هذه المقالات البحث عن السائق الخاص في نيس وموناكو وكان، وانتقالات مطار نيس إلى موناكو أو كان، والمقارنة مع أوبر أو التاكسي بحسب الحاجة، والتنقلات المهنية والفاخرة على الريفييرا.',
    themesTitle: 'الموضوعات المنشورة',
    themes: [
      'سائق خاص في نيس وكان وموناكو',
      'انتقالات مطار نيس إلى موناكو وكان',
      'مقارنات بين التاكسي وأوبر والسائق الخاص',
      'رحلات العمل والفعاليات والإقامات الراقية',
    ],
    featuredTitle: 'مقالات بارزة للبدء بها',
    allTitle: 'الفهرس الكامل لمدونة Optimum Drive',
    cta: 'احجز رحلة',
    localeMeta: 'ar' as const,
  },
};

export function BlogIndexPage({ locale = 'fr' }: BlogIndexPageProps) {
  const config = localeSeo[locale];
  const allPosts = locale === 'fr' ? blogPosts : locale === 'en' ? blogPostsEn : blogPostsAr;
  const spotlightPosts =
    locale === 'fr' ? featuredBlogPosts : locale === 'en' ? featuredBlogPostsEn : featuredBlogPostsAr;
  const labels = getLocaleLabels(locale);
  const indexPath = getBlogIndexPath(locale);
  const isArabic = locale === 'ar';

  return (
    <div className="min-h-screen bg-zinc-50 pt-32 pb-24 px-4" dir={isArabic ? 'rtl' : 'ltr'}>
      <Seo
        title={config.title}
        description={config.description}
        pathname={indexPath}
        includeDefaultLocalSchema={false}
        locale={config.localeMeta}
        schema={[
          buildBreadcrumbSchema([
            { name: 'Accueil', path: '/' },
            { name: labels.blog, path: indexPath },
          ]),
          buildBlogSchema({
            name: `${labels.blog} Optimum Drive`,
            description: config.description,
            path: indexPath,
          }),
        ]}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mb-16"
        >
          <div className="flex flex-wrap gap-3 mb-4">
            {(['fr', 'en', 'ar'] as const).map((targetLocale) => (
              <Link
                key={targetLocale}
                to={getBlogIndexPath(targetLocale)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  locale === targetLocale
                    ? 'bg-zinc-950 text-white'
                    : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                }`}
              >
                {targetLocale === 'fr' ? 'FR' : targetLocale === 'en' ? 'EN' : 'AR'}
              </Link>
            ))}
          </div>
          <div className="inline-flex items-center gap-4 rounded-full border border-zinc-200 bg-white px-5 py-3 shadow-sm mb-6">
            <img
              src="/brand/logo.png"
              alt="Logo Optimum Drive"
              className="h-12 w-12 rounded-2xl object-cover"
            />
            <div className="text-left">
              <p className="text-sm font-semibold tracking-tight text-zinc-950">Optimum Drive</p>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Blog Riviera</p>
            </div>
          </div>
          <p className="text-sm uppercase tracking-[0.22em] text-zinc-500 mb-4">{labels.blog} Riviera</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-950 mb-6">
            {config.h1}
          </h1>
          <p className="text-lg md:text-xl text-zinc-600 leading-relaxed max-w-3xl">
            {config.intro}
          </p>
        </motion.div>

        <section className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 mb-16">
          <div className="rounded-[2rem] bg-zinc-950 text-white p-8 md:p-10">
            <p className="text-sm uppercase tracking-[0.18em] text-amber-300 mb-4">{config.coverage}</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              {config.coverageTitle}
            </h2>
            <p className="text-zinc-300 leading-relaxed mb-8">
              {config.coverageCopy}
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link
                to="/chauffeur-prive/nice"
                className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/5 transition-colors"
              >
                Nice
              </Link>
              <Link
                to="/chauffeur-prive/monaco"
                className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/5 transition-colors"
              >
                Monaco
              </Link>
              <Link
                to="/chauffeur-prive/cannes"
                className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/5 transition-colors"
              >
                Cannes
              </Link>
              <Link
                to="/transfert-aeroport/nice-cote-dazur"
                className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/5 transition-colors"
              >
                Aeroport Nice
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 text-zinc-500 mb-4">
              <FileText size={18} />
              <span className="text-sm uppercase tracking-[0.18em]">12 articles</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-4">
              {config.themesTitle}
            </h2>
            <ul className="space-y-3 text-zinc-600 leading-relaxed">
              {config.themes.map((theme) => (
                <li key={theme}>{theme}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mb-16">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">Articles phares</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-950">
                {config.featuredTitle}
              </h2>
            </div>
            <Link
              to="/book"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 font-semibold text-white hover:bg-zinc-800 transition-colors"
            >
              {config.cta}
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {spotlightPosts.map((post) => (
              <Link
                key={post.slug}
                to={post.path}
                className="group rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm hover:border-amber-300 hover:bg-amber-50/20 transition-colors"
              >
                <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">{post.primaryKeyword}</p>
                <h3 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3 group-hover:text-zinc-900">
                  {post.title}
                </h3>
                <p className="text-zinc-600 leading-relaxed mb-6">{post.metaDescription}</p>
                <div className="flex items-center justify-between text-sm text-zinc-500">
                  <span className="inline-flex items-center gap-2">
                    <Clock3 size={16} />
                    {post.readingTimeMinutes} min
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium text-zinc-900">
                    {labels.readMore}
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">{labels.blog}</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-950">
              {config.allTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {allPosts.map((post) => (
              <Link
                key={post.slug}
                to={post.path}
                className="rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm hover:border-zinc-300 hover:shadow-md transition-all"
              >
                <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500 mb-4">
                  <span className="rounded-full bg-zinc-100 px-3 py-1">{post.articleType}</span>
                  <span>{post.targetAudience}</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">{post.title}</h3>
                <p className="text-zinc-600 leading-relaxed mb-6">{post.excerpt}</p>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 text-sm text-zinc-500">
                    <Clock3 size={16} />
                    {post.readingTimeMinutes} min
                  </span>
                  <span className="inline-flex items-center gap-2 font-semibold text-zinc-900">
                    {labels.readMore}
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

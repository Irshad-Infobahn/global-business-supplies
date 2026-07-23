import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { TRADE_AREAS, getTradeAreaBySlug, pickL } from '@/data/tradeAreas';

const WHATSAPP_NUMBER = '23565555504';
const buildWhatsAppUrl = (msg: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const TradeAreaDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const area = getTradeAreaBySlug(slug);

  React.useEffect(() => {
    if (!area) return;
    const title = pickL(language, area.title);
    document.title = `${title} | Global Business & Supplies`;
    const desc = pickL(language, area.description);
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', desc);
  }, [language, area]);

  if (!area) return <Navigate to="/general-trade" replace />;

  const Icon = area.icon;
  const title = pickL(language, area.title);
  const tagline = pickL(language, area.tagline);
  const description = pickL(language, area.description);

  const labels = {
    badge: language === 'ar' ? 'مجالاتنا التجارية' : language === 'zh' ? '我们的业务领域' : language === 'fr' ? 'Nos Domaines Commerciaux' : 'Our Business Sectors',
    includes: language === 'ar' ? 'يشمل المجال' : language === 'zh' ? '涵盖内容' : language === 'fr' ? 'Inclus dans ce domaine' : "What's Included",
    related: language === 'ar' ? 'مجالات ذات صلة' : language === 'zh' ? '相关领域' : language === 'fr' ? 'Domaines Connexes' : 'Related Areas',
    quote: language === 'ar' ? 'طلب عرض سعر' : language === 'zh' ? '获取报价' : language === 'fr' ? 'Obtenir un devis' : 'Get a Quote',
    whatsapp: language === 'ar' ? 'واتساب' : 'WhatsApp',
    callUs: language === 'ar' ? 'اتصل بنا' : language === 'zh' ? '联系我们' : language === 'fr' ? 'Nous appeler' : 'Call Us',
    back: language === 'ar' ? 'العودة للتجارة العامة' : language === 'zh' ? '返回一般贸易' : language === 'fr' ? 'Retour au Commerce Général' : 'Back to General Trading',
    overview: language === 'ar' ? 'نظرة عامة' : language === 'zh' ? '概述' : language === 'fr' ? 'Aperçu' : 'Overview',
  };

  const quoteMsg = language === 'ar'
    ? `مرحباً! أرغب في الحصول على عرض سعر لمجال "${title}". يرجى تزويدي بالتفاصيل والأسعار. شكراً لكم.`
    : language === 'fr' ? `Bonjour ! Je souhaite obtenir un devis pour "${title}". Merci de me fournir les détails et les tarifs.`
    : language === 'zh' ? `您好！我想获取"${title}"的报价，请提供详细信息和价格。谢谢！`
    : `Hello! I would like to request a quote for "${title}". Please share details and pricing. Thank you.`;
  const whatsappMsg = language === 'ar'
    ? `مرحباً! أنا مهتم بمعرفة المزيد عن مجال "${title}". هل يمكنكم تزويدي بمزيد من المعلومات؟ شكراً!`
    : language === 'fr' ? `Bonjour ! Je suis intéressé par "${title}". Pourriez-vous me donner plus d'informations ? Merci !`
    : language === 'zh' ? `您好！我对"${title}"感兴趣，能否提供更多信息？谢谢！`
    : `Hello! I'm interested in learning more about "${title}". Could you please provide more information? Thank you!`;
  const quoteUrl = buildWhatsAppUrl(quoteMsg);
  const whatsappUrl = buildWhatsAppUrl(whatsappMsg);

  const related = TRADE_AREAS.filter((a) => a.slug !== area.slug).slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img src={area.image} alt={title} className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/80 to-[hsl(218,55%,22%)]/90" />
          </div>
          <div className="section-container relative z-10 py-14 md:py-20">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
              <span className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/40 rounded-full text-accent font-bold text-xs py-1.5 px-3 mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                {labels.badge}
              </span>
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${area.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">{title}</h1>
              </div>
              <p className="text-base md:text-lg text-accent font-semibold mb-3">{tagline}</p>
              <p className="text-sm md:text-base text-white/90 leading-relaxed mb-6">{description}</p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white">
                  <a href={quoteUrl} target="_blank" rel="noopener noreferrer">
                    <FileText className="h-5 w-5 me-2" />{labels.quote}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-2 border-white/40 bg-white/10 text-white hover:bg-white hover:text-primary backdrop-blur-sm">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5 me-2" />{labels.whatsapp}
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 lg:py-16 bg-gradient-to-b from-background to-muted/20">
          <div className="section-container max-w-5xl">
            <div className="bg-card border border-border rounded-2xl p-6 md:p-10 shadow-lg space-y-8">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-primary mb-3">{labels.overview}</h2>
                <p className="text-foreground leading-relaxed">{description}</p>
              </div>

              <div className="bg-muted/40 rounded-xl p-5">
                <div className="text-xs font-bold text-primary uppercase tracking-wider mb-3">{labels.includes}</div>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {area.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      <span className={`shrink-0 w-6 h-6 rounded-full bg-gradient-to-br ${area.gradient} text-white flex items-center justify-center text-[11px] font-bold mt-0.5`}>
                        {i + 1}
                      </span>
                      <span className="text-foreground leading-relaxed">{pickL(language, item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t border-border">
                <Button asChild className="bg-primary hover:bg-primary/90">
                  <a href={quoteUrl} target="_blank" rel="noopener noreferrer">
                    <FileText className="h-4 w-4 me-1.5" />{labels.quote}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4 me-1.5" />{labels.whatsapp}
                  </a>
                </Button>
                <Button asChild variant="ghost">
                  <a href="tel:+23565555504" dir="ltr">
                    <Phone className="h-4 w-4 me-1.5" />{labels.callUs}
                  </a>
                </Button>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-lg font-bold text-primary mb-4">{labels.related}</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((r) => {
                  const RIcon = r.icon;
                  return (
                    <Link
                      key={r.slug}
                      to={`/trade-areas/${r.slug}`}
                      className="group flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:border-accent hover:shadow-md transition-all"
                    >
                      <div className={`shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br ${r.gradient} flex items-center justify-center`}>
                        <RIcon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-primary text-sm group-hover:text-accent transition-colors line-clamp-1">
                          {pickL(language, r.title)}
                        </div>
                        <div className="text-xs text-muted-foreground line-clamp-1">{pickL(language, r.tagline)}</div>
                      </div>
                      <ArrowIcon className="h-4 w-4 text-muted-foreground group-hover:text-accent shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 text-center">
              <Button asChild variant="ghost">
                <Link to="/general-trade">
                  <ArrowIcon className="h-4 w-4 me-1.5 rotate-180" />
                  {labels.back}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default TradeAreaDetail;

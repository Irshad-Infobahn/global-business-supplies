import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import CategoryPage from '@/components/CategoryPage';
import { useLanguage } from '@/contexts/LanguageContext';
import heroImg from '@/assets/services/trade-import-export-african.jpg';
import { TRADE_AREAS, pickL } from '@/data/tradeAreas';

const ScopeOfTrade: React.FC = () => {
  const { language, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const heading = language === 'ar' ? 'التجارة العامة والاستيراد والتصدير'
    : language === 'fr' ? "Commerce général, import et export"
    : language === 'zh' ? '综合贸易、进口与出口'
    : 'General Trade, Import & Export';
  const intro = language === 'ar'
    ? 'اضغط على أي بطاقة لعرض التفاصيل الكاملة في صفحة مستقلة.'
    : language === 'fr'
    ? "Cliquez sur une carte pour voir tous les détails sur une page dédiée."
    : language === 'zh'
    ? '点击任意卡片以在专门页面查看完整详情。'
    : 'Click any card to view full details on a dedicated page.';
  const badgeText = language === 'ar' ? 'مجالاتنا التجارية'
    : language === 'fr' ? 'Nos Domaines'
    : language === 'zh' ? '我们的领域'
    : 'Our Business Sectors';
  const explore = language === 'ar' ? 'استكشف المجال'
    : language === 'fr' ? 'Découvrir'
    : language === 'zh' ? '了解详情'
    : 'Explore area';

  return (
    <section className="py-14 lg:py-20 bg-gradient-to-b from-muted/20 via-background to-muted/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full text-accent font-semibold text-xs py-1.5 px-3 mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            {badgeText}
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-primary mb-3">{heading}</h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">{intro}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {TRADE_AREAS.map((a, i) => {
            const Icon = a.icon;
            const title = pickL(language, a.title);
            const desc = pickL(language, a.description);
            return (
              <motion.div
                key={a.slug}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 8) * 0.04 }}
              >
                <Link
                  to={`/trade-areas/${a.slug}`}
                  className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-border block h-full"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={a.image}
                      alt={title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                    <div className={`absolute top-3 end-3 p-2.5 rounded-xl bg-gradient-to-br ${a.gradient} shadow-lg`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="absolute bottom-3 start-3 end-3">
                      <h3 className="font-bold text-base md:text-lg text-white drop-shadow-lg leading-snug">
                        {title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {desc}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                      {explore}
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div className={`h-1 bg-gradient-to-r ${a.gradient}`} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};


const GeneralTradeIntro: React.FC = () => {
  const { language } = useLanguage();
  const content = {
    ar: {
      title: 'مجالاتنا',
      subtitle: 'التجارة العامة والاستيراد والتصدير',
      tagline: 'شبكة توريد عالمية وتجارة دولية موثوقة',
      paragraphs: [
        'تقدم Global Business & Supplies (GBS) خدمات التجارة العامة والاستيراد والتصدير والتوريد في تشاد، من خلال توفير مجموعة واسعة من المنتجات والمعدات والمواد اللازمة للقطاع الحكومي، والقطاع الخاص، والمنظمات الدولية وغير الحكومية، والمشاريع التجارية والتنموية.',
        'وبصفتها شركة توريد وتجارة مقرها في تشاد، تعمل GBS على تلبية احتياجات السوق المحلي من خلال الاستيراد من الموردين والمصنعين الإقليميين والدوليين، والتوريد والتوزيع داخل تشاد، إلى جانب دعم تصدير بعض المنتجات والمواد المحلية إلى الأسواق الخارجية. كما تتعاون الشركة مع المصنعين والموردين والشركات الراغبة في العمل داخل السوق التشادية من خلال التوريد، والتوزيع، والتمثيل التجاري، وبناء شراكات طويلة الأمد.',
      ],
    },
    en: {
      title: 'Our Areas',
      subtitle: 'General Trade, Import & Export',
      tagline: 'A reliable global supply network and international trade',
      paragraphs: [
        'Global Business & Supplies (GBS) delivers general trade, import, export, and supply services in Chad by providing a wide range of products, equipment, and materials for the public sector, private sector, international organizations, NGOs, and commercial and development projects.',
        'As a Chad-based supply and trading company, GBS meets local market needs by importing from regional and international suppliers and manufacturers, supplying and distributing across Chad, and supporting the export of selected local products and materials to foreign markets. GBS also partners with manufacturers, suppliers, and companies wishing to operate in Chad through supply, distribution, commercial representation, and long-term partnerships.',
      ],
    },
    fr: {
      title: 'Nos Domaines',
      subtitle: 'Commerce Général, Import & Export',
      tagline: 'Un réseau d’approvisionnement mondial fiable et un commerce international',
      paragraphs: [
        "Global Business & Supplies (GBS) fournit des services de commerce général, d'importation, d'exportation et d'approvisionnement au Tchad en offrant une large gamme de produits, d'équipements et de matériaux destinés au secteur public, au secteur privé, aux organisations internationales et ONG, ainsi qu'aux projets commerciaux et de développement.",
        "Société de commerce et d'approvisionnement basée au Tchad, GBS répond aux besoins du marché local en important auprès de fournisseurs et fabricants régionaux et internationaux, en approvisionnant et distribuant sur tout le territoire, et en soutenant l'exportation de certains produits et matériaux locaux vers les marchés étrangers. GBS s'associe également avec les fabricants, fournisseurs et entreprises souhaitant opérer sur le marché tchadien via l'approvisionnement, la distribution, la représentation commerciale et des partenariats à long terme.",
      ],
    },
    zh: {
      title: '我们的领域',
      subtitle: '综合贸易、进口与出口',
      tagline: '可靠的全球供应网络与国际贸易',
      paragraphs: [
        'Global Business & Supplies (GBS) 在乍得提供综合贸易、进口、出口和供应服务，为政府部门、私营部门、国际组织和非政府组织以及商业和发展项目提供广泛的产品、设备和材料。',
        '作为一家总部位于乍得的供应与贸易公司，GBS 通过从区域和国际供应商及制造商进口、在乍得境内供应和分销，并支持部分本地产品和材料出口到国外市场，来满足本地市场需求。GBS 还与希望在乍得市场运营的制造商、供应商和公司合作，开展供应、分销、商业代表以及长期合作伙伴关系。',
      ],
    },
  } as const;
  const c = content[language as keyof typeof content] || content.en;
  return (
    <section className="py-12 lg:py-16 bg-gradient-to-b from-background to-muted/30">
      <div className="section-container max-w-5xl">
        <div className="bg-card border border-border rounded-2xl p-6 md:p-10 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 start-0 h-1.5 w-24 bg-gradient-to-r from-accent to-orange-500 rounded-br-lg" />
          <div className="mb-5">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-accent mb-2">{c.title}</span>
            <h2 className="text-2xl md:text-3xl font-bold text-primary leading-tight">{c.subtitle}</h2>
            <p className="text-base md:text-lg text-foreground/70 font-semibold mt-2">{c.tagline}</p>
          </div>
          <div className="space-y-4">
            {c.paragraphs.map((p, i) => (
              <p key={i} className="text-foreground leading-relaxed">{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const GeneralTrade: React.FC = () => (
  <CategoryPage
    heroImage={heroImg}
    badge={{ ar: 'مجالاتنا التجارية', en: 'Our Trade Categories', zh: '贸易类别', fr: 'Nos Catégories' }}
    title={{
      ar: 'التجارة العامة والاستيراد والتصدير',
      en: 'General Trade, Import & Export',
      zh: '综合贸易、进口与出口',
      fr: 'Commerce Général, Import & Export',
    }}
    tagline={{
      ar: 'شبكة استيراد وتصدير عالمية لجميع الفئات التجارية',
      en: 'Global import/export network across all commercial categories',
      zh: '涵盖所有商业类别的全球进出口网络',
      fr: 'Réseau import/export mondial couvrant toutes les catégories',
    }}
    intro={{
      ar: 'نغطي جميع فئات التجارة العامة والاستيراد والتصدير في السوق التشادي — من المواد الغذائية والأجهزة المنزلية إلى المعدات الثقيلة والصناعية، مروراً بمواد البناء والأثاث والمستلزمات المدرسية وأنظمة الأمن والسلامة.',
      en: 'We cover every category of general trade, import and export for the Chadian market — from food and home appliances to heavy and industrial equipment, construction materials, furniture, school supplies and safety systems.',
      zh: '我们覆盖乍得市场综合贸易、进出口的每个类别 — 从食品和家用电器到重型和工业设备,建筑材料、家具、学习用品和安全系统。',
      fr: 'Nous couvrons toutes les catégories du commerce général, import et export pour le marché tchadien — de l\'alimentation et l\'électroménager aux engins lourds et industriels, matériaux de construction, mobilier, fournitures scolaires et sécurité.',
    }}
    belowHero={<GeneralTradeIntro />}
    serviceSlugs={[
      'gt-fmcg',
      'gt-home-appliances',
      'gt-construction-materials',
      'gt-vehicles',
      'gt-trucks',
      'gt-heavy-machinery',
      'gt-furniture',
      'gt-school-supplies',
      'gt-safety-security',
    ]}
    extraContent={<ScopeOfTrade />}
  />
);

export default GeneralTrade;

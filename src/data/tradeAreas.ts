import {
  Utensils, SprayCan, Refrigerator, Scissors, Video, Zap, Hammer, Car, Truck,
  Sofa, BookOpen, Gamepad2, Shirt, Wheat, Cog, ShieldCheck, Globe2,
  type LucideIcon,
} from 'lucide-react';

import imgFoodFmcg from '@/assets/trade-areas/food-fmcg.jpg';
import imgHouseholdCare from '@/assets/trade-areas/household-care.jpg';
import imgAppliances from '@/assets/trade-areas/appliances-electronics.jpg';
import imgPersonalCare from '@/assets/trade-areas/personal-care-devices.jpg';
import imgSecurity from '@/assets/trade-areas/security-surveillance.jpg';
import imgGenerators from '@/assets/trade-areas/generators-electrical.jpg';
import imgBuilding from '@/assets/trade-areas/building-materials.jpg';
import imgVehicles from '@/assets/trade-areas/vehicles-commercial.jpg';
import imgHeavy from '@/assets/trade-areas/heavy-machinery.jpg';
import imgFurniture from '@/assets/trade-areas/furniture-fitout.jpg';
import imgSchool from '@/assets/trade-areas/school-educational.jpg';
import imgToys from '@/assets/trade-areas/toys-sports.jpg';
import imgClothing from '@/assets/trade-areas/clothing-textiles.jpg';
import imgAgri from '@/assets/trade-areas/agri-livestock.jpg';
import imgIndustrial from '@/assets/trade-areas/industrial-oilgas.jpg';
import imgSafety from '@/assets/trade-areas/safety-fire.jpg';
import imgExport from '@/assets/trade-areas/export-chad.jpg';

export type Lang = 'ar' | 'en' | 'zh' | 'fr';
export interface L { ar: string; en: string; zh: string; fr: string; }

export interface TradeArea {
  slug: string;
  icon: LucideIcon;
  image: string;
  gradient: string;
  title: L;
  tagline: L;
  description: L;
  items: L[];
}

export const TRADE_AREAS: TradeArea[] = [
  {
    slug: 'food-fmcg',
    icon: Utensils,
    image: imgFoodFmcg,
    gradient: 'from-orange-500 to-red-500',
    title: { ar: 'المواد الغذائية والاستهلاكية', en: 'Food & FMCG', fr: 'Alimentation & FMCG', zh: '食品与快消品' },
    tagline: { ar: 'منتجات غذائية واستهلاكية سريعة التداول', en: 'Food and fast-moving consumer goods', fr: 'Produits alimentaires et biens de grande consommation', zh: '食品和快速消费品' },
    description: {
      ar: 'المواد الغذائية والمنتجات الاستهلاكية سريعة التداول.',
      en: 'Food products and fast-moving consumer goods.',
      fr: 'Produits alimentaires et biens de consommation à rotation rapide.',
      zh: '食品和快速消费品。',
    },
    items: [
      { ar: 'الحبوب والبقوليات', en: 'Grains & pulses', fr: 'Céréales et légumineuses', zh: '谷物和豆类' },
      { ar: 'الزيوت والسكر والدقيق', en: 'Oils, sugar and flour', fr: 'Huiles, sucre et farine', zh: '油、糖和面粉' },
      { ar: 'المعلبات والأطعمة الجاهزة', en: 'Canned and packaged food', fr: 'Conserves et aliments emballés', zh: '罐装和包装食品' },
      { ar: 'المشروبات والألبان', en: 'Beverages and dairy', fr: 'Boissons et produits laitiers', zh: '饮料和乳制品' },
    ],
  },
  {
    slug: 'household-care',
    icon: SprayCan,
    image: imgHouseholdCare,
    gradient: 'from-sky-500 to-cyan-500',
    title: { ar: 'المنتجات المنزلية والعناية', en: 'Household & Personal Care', fr: 'Ménager & Soins', zh: '家居与个护' },
    tagline: { ar: 'منظفات ومنتجات عناية شخصية للأسر والمؤسسات', en: 'Detergents and personal care for homes and institutions', fr: 'Détergents et soins pour foyers et institutions', zh: '家庭和机构用洗涤剂和个人护理' },
    description: {
      ar: 'المنتجات المنزلية والمنظفات ومنتجات العناية الشخصية.',
      en: 'Household products, detergents and personal care.',
      fr: 'Produits ménagers, détergents et soins personnels.',
      zh: '家用产品、洗涤剂和个人护理产品。',
    },
    items: [
      { ar: 'مساحيق ومنظفات الغسيل', en: 'Laundry detergents & powders', fr: 'Lessives et poudres', zh: '洗衣粉和洗涤剂' },
      { ar: 'منظفات المنزل والمطبخ', en: 'Home & kitchen cleaners', fr: 'Nettoyants maison et cuisine', zh: '家居和厨房清洁剂' },
      { ar: 'العناية الشخصية والصحية', en: 'Personal & hygiene care', fr: 'Soins personnels et hygiène', zh: '个人及卫生护理' },
      { ar: 'مستلزمات الأطفال والعائلة', en: 'Baby & family essentials', fr: 'Essentiels bébé et famille', zh: '婴儿和家庭必需品' },
    ],
  },
  {
    slug: 'appliances-electronics',
    icon: Refrigerator,
    image: imgAppliances,
    gradient: 'from-indigo-500 to-blue-600',
    title: { ar: 'الأجهزة المنزلية والإلكترونيات', en: 'Appliances & Electronics', fr: 'Électroménager & Électronique', zh: '家电与电子' },
    tagline: { ar: 'أجهزة منزلية وإلكترونيات استهلاكية عالية الجودة', en: 'Quality home appliances and consumer electronics', fr: 'Électroménager et électronique grand public de qualité', zh: '优质家用电器和消费电子产品' },
    description: {
      ar: 'الأجهزة المنزلية والكهربائية والإلكترونيات الاستهلاكية.',
      en: 'Home appliances, electrical goods and consumer electronics.',
      fr: 'Électroménager, appareils électriques et électronique grand public.',
      zh: '家用电器、电气产品和消费电子产品。',
    },
    items: [
      { ar: 'الثلاجات والغسالات', en: 'Refrigerators & washers', fr: 'Réfrigérateurs et lave-linge', zh: '冰箱和洗衣机' },
      { ar: 'مكيفات الهواء والتبريد', en: 'Air conditioners & cooling', fr: 'Climatiseurs et refroidissement', zh: '空调和制冷' },
      { ar: 'التلفزيونات والصوتيات', en: 'TVs & audio systems', fr: 'Téléviseurs et audio', zh: '电视和音响' },
      { ar: 'أجهزة المطبخ الصغيرة', en: 'Small kitchen appliances', fr: 'Petit électroménager', zh: '小型厨房电器' },
    ],
  },
  {
    slug: 'personal-care-devices',
    icon: Scissors,
    image: imgPersonalCare,
    gradient: 'from-pink-500 to-rose-500',
    title: { ar: 'أجهزة العناية الشخصية', en: 'Personal Care Devices', fr: 'Appareils de Soins', zh: '个人护理设备' },
    tagline: { ar: 'أجهزة كهربائية للعناية الشخصية والمنزلية', en: 'Electric devices for personal and home care', fr: 'Appareils électriques de soins personnels et domestiques', zh: '个人和家庭护理电器' },
    description: {
      ar: 'أجهزة العناية المنزلية وأجهزة العناية الشخصية الكهربائية.',
      en: 'Home care devices and electric personal-care devices.',
      fr: 'Appareils de soins domestiques et électriques personnels.',
      zh: '家庭护理设备和电动个人护理设备。',
    },
    items: [
      { ar: 'مجففات ومصففات الشعر', en: 'Hair dryers & stylers', fr: 'Sèche-cheveux et coiffants', zh: '吹风机和造型器' },
      { ar: 'ماكينات الحلاقة والقص', en: 'Shavers & trimmers', fr: 'Rasoirs et tondeuses', zh: '剃须刀和修剪器' },
      { ar: 'فرش الأسنان الكهربائية', en: 'Electric toothbrushes', fr: 'Brosses à dents électriques', zh: '电动牙刷' },
      { ar: 'أجهزة العناية بالبشرة', en: 'Skincare devices', fr: 'Appareils de soin de la peau', zh: '皮肤护理设备' },
    ],
  },
  {
    slug: 'security-surveillance',
    icon: Video,
    image: imgSecurity,
    gradient: 'from-slate-600 to-zinc-700',
    title: { ar: 'أنظمة الأمن والمراقبة', en: 'Security & Surveillance', fr: 'Sûreté & Surveillance', zh: '安防与监控' },
    tagline: { ar: 'حلول متكاملة للأمن والمراقبة', en: 'Complete security and surveillance solutions', fr: 'Solutions complètes de sûreté et surveillance', zh: '完整的安防和监控解决方案' },
    description: {
      ar: 'أنظمة الأمن والمراقبة.',
      en: 'Security and surveillance systems.',
      fr: 'Systèmes de sûreté et surveillance.',
      zh: '安全和监控系统。',
    },
    items: [
      { ar: 'كاميرات مراقبة CCTV', en: 'CCTV cameras', fr: 'Caméras CCTV', zh: 'CCTV 摄像机' },
      { ar: 'أجهزة تسجيل NVR/DVR', en: 'NVR/DVR recorders', fr: 'Enregistreurs NVR/DVR', zh: 'NVR/DVR 录像机' },
      { ar: 'أنظمة التحكم بالدخول', en: 'Access control systems', fr: "Contrôle d'accès", zh: '门禁系统' },
      { ar: 'أنظمة الإنذار', en: 'Alarm systems', fr: "Systèmes d'alarme", zh: '报警系统' },
    ],
  },
  {
    slug: 'generators-electrical',
    icon: Zap,
    image: imgGenerators,
    gradient: 'from-yellow-500 to-amber-600',
    title: { ar: 'المولدات والمعدات الكهربائية', en: 'Generators & Electrical', fr: 'Générateurs & Électrique', zh: '发电机与电气' },
    tagline: { ar: 'مولدات وبطاريات ومحولات ومعدات كهربائية', en: 'Generators, batteries, transformers and electrical gear', fr: 'Générateurs, batteries, transformateurs et matériel électrique', zh: '发电机、电池、变压器和电气设备' },
    description: {
      ar: 'المولدات والبطاريات والمحولات والمعدات الكهربائية.',
      en: 'Generators, batteries, transformers and electrical equipment.',
      fr: 'Générateurs, batteries, transformateurs et équipements électriques.',
      zh: '发电机、电池、变压器和电气设备。',
    },
    items: [
      { ar: 'مولدات الديزل والبنزين', en: 'Diesel & petrol generators', fr: 'Groupes électrogènes diesel et essence', zh: '柴油和汽油发电机' },
      { ar: 'البطاريات الصناعية', en: 'Industrial batteries', fr: 'Batteries industrielles', zh: '工业电池' },
      { ar: 'المحولات ولوحات التوزيع', en: 'Transformers & distribution panels', fr: 'Transformateurs et tableaux de distribution', zh: '变压器和配电盘' },
      { ar: 'الكابلات والأدوات الكهربائية', en: 'Cables & electrical tools', fr: 'Câbles et outillage électrique', zh: '电缆和电气工具' },
    ],
  },
  {
    slug: 'building-materials',
    icon: Hammer,
    image: imgBuilding,
    gradient: 'from-stone-600 to-gray-700',
    title: { ar: 'مواد البناء والتشطيب', en: 'Building Materials', fr: 'Matériaux de Construction', zh: '建筑与装修材料' },
    tagline: { ar: 'كل ما يلزم للمشاريع من الأساس إلى التشطيب', en: 'Everything projects need from foundation to finish', fr: 'Tout pour les projets, des fondations aux finitions', zh: '从基础到装修的项目所需一切' },
    description: {
      ar: 'مواد البناء ومواد التشطيب والتجهيزات الصحية والكهربائية.',
      en: 'Building and finishing materials, sanitary and electrical fittings.',
      fr: 'Matériaux de construction, finitions, sanitaires et installations électriques.',
      zh: '建筑和装饰材料、卫生和电气配件。',
    },
    items: [
      { ar: 'الإسمنت والحديد والرمل', en: 'Cement, steel & sand', fr: 'Ciment, acier et sable', zh: '水泥、钢材和沙子' },
      { ar: 'الطوب والبلاط والسيراميك', en: 'Bricks, tiles & ceramics', fr: 'Briques, carrelages et céramiques', zh: '砖、瓷砖和陶瓷' },
      { ar: 'الأنابيب والتجهيزات الصحية', en: 'Pipes & sanitary fittings', fr: 'Tuyaux et sanitaires', zh: '管道和卫浴配件' },
      { ar: 'الدهانات ومواد التشطيب', en: 'Paints & finishing materials', fr: 'Peintures et matériaux de finition', zh: '油漆和装饰材料' },
    ],
  },
  {
    slug: 'vehicles-commercial',
    icon: Car,
    image: imgVehicles,
    gradient: 'from-red-500 to-orange-600',
    title: { ar: 'السيارات والمركبات التجارية', en: 'Vehicles & Trucks', fr: 'Véhicules & Camions', zh: '汽车与商用车辆' },
    tagline: { ar: 'سيارات ومركبات تجارية وشاحنات وحافلات', en: 'Cars, commercial vehicles, trucks and buses', fr: 'Voitures, véhicules commerciaux, camions et bus', zh: '汽车、商用车辆、卡车和巴士' },
    description: {
      ar: 'السيارات والمركبات التجارية والشاحنات والحافلات وقطع الغيار.',
      en: 'Cars, commercial vehicles, trucks, buses and spare parts.',
      fr: 'Voitures, véhicules commerciaux, camions, bus et pièces détachées.',
      zh: '汽车、商用车辆、卡车、巴士和备件。',
    },
    items: [
      { ar: 'السيارات الصغيرة والدفع الرباعي', en: 'Sedans and 4×4 vehicles', fr: 'Berlines et 4×4', zh: '轿车和四驱车' },
      { ar: 'الشاحنات والبيك أب', en: 'Trucks & pickups', fr: 'Camions et pick-ups', zh: '卡车和皮卡' },
      { ar: 'الحافلات والفانات', en: 'Buses & vans', fr: 'Bus et fourgons', zh: '巴士和面包车' },
      { ar: 'قطع الغيار الأصلية', en: 'Genuine spare parts', fr: "Pièces d'origine", zh: '原厂备件' },
    ],
  },
  {
    slug: 'heavy-machinery',
    icon: Truck,
    image: imgHeavy,
    gradient: 'from-amber-600 to-yellow-700',
    title: { ar: 'المعدات الثقيلة والآليات', en: 'Heavy Machinery', fr: 'Engins Lourds', zh: '重型机械' },
    tagline: { ar: 'معدات ثقيلة للمشاريع الإنشائية والتعدين', en: 'Heavy equipment for construction and mining projects', fr: 'Engins lourds pour projets de construction et miniers', zh: '用于建筑和采矿项目的重型设备' },
    description: {
      ar: 'المعدات الثقيلة والآليات ومعدات الورش وقطع غيار الشاحنات والمعدات الثقيلة.',
      en: 'Heavy machinery, workshop equipment and truck & heavy-equipment spare parts.',
      fr: "Engins lourds, équipements d'atelier et pièces pour camions et engins.",
      zh: '重型机械、车间设备以及卡车和重型设备备件。',
    },
    items: [
      { ar: 'الحفارات واللوادر', en: 'Excavators & loaders', fr: 'Pelles et chargeuses', zh: '挖掘机和装载机' },
      { ar: 'الجرافات والقلابات', en: 'Bulldozers & dump trucks', fr: 'Bulldozers et bennes', zh: '推土机和自卸车' },
      { ar: 'الرافعات الشوكية والأوناش', en: 'Forklifts & cranes', fr: 'Chariots élévateurs et grues', zh: '叉车和起重机' },
      { ar: 'معدات الورش وقطع الغيار', en: 'Workshop gear & spare parts', fr: "Outillage d'atelier et pièces", zh: '车间设备和备件' },
    ],
  },
  {
    slug: 'furniture-fitout',
    icon: Sofa,
    image: imgFurniture,
    gradient: 'from-emerald-500 to-teal-600',
    title: { ar: 'الأثاث والتجهيزات', en: 'Furniture & Fit-out', fr: 'Mobilier & Aménagement', zh: '家具与装饰' },
    tagline: { ar: 'أثاث وتجهيزات للمنازل والمكاتب والمرافق العامة', en: 'Furniture and fit-out for homes, offices and public facilities', fr: 'Mobilier et aménagement pour foyers, bureaux et espaces publics', zh: '家庭、办公和公共设施的家具与装饰' },
    description: {
      ar: 'الأثاث والتجهيزات للمنازل والمكاتب والمدارس والفنادق والمستشفيات والمرافق العامة.',
      en: 'Furniture and fit-out for homes, offices, schools, hotels, hospitals and public facilities.',
      fr: 'Mobilier et aménagement pour maisons, bureaux, écoles, hôtels, hôpitaux et administrations.',
      zh: '家庭、办公室、学校、酒店、医院和公共设施的家具和陈设。',
    },
    items: [
      { ar: 'أثاث المكاتب', en: 'Office furniture', fr: 'Mobilier de bureau', zh: '办公家具' },
      { ar: 'أثاث المنازل', en: 'Home furniture', fr: 'Mobilier résidentiel', zh: '家用家具' },
      { ar: 'تجهيزات الفنادق والمستشفيات', en: 'Hotel & hospital fit-out', fr: 'Aménagement hôtels et hôpitaux', zh: '酒店和医院陈设' },
      { ar: 'أثاث المدارس والمرافق العامة', en: 'School & public facility furniture', fr: 'Mobilier scolaire et public', zh: '学校和公共设施家具' },
    ],
  },
  {
    slug: 'school-educational',
    icon: BookOpen,
    image: imgSchool,
    gradient: 'from-blue-500 to-indigo-600',
    title: { ar: 'المستلزمات المدرسية والتعليمية', en: 'School & Educational', fr: 'Scolaire & Éducatif', zh: '学习与教育用品' },
    tagline: { ar: 'قرطاسية ومستلزمات مدرسية ووسائل تعليمية', en: 'Stationery, school supplies and educational aids', fr: "Papeterie, fournitures scolaires et supports pédagogiques", zh: '文具、学习用品和教学辅助工具' },
    description: {
      ar: 'المستلزمات المدرسية والقرطاسية والوسائل التعليمية وتجهيزات الفصول الدراسية.',
      en: 'School supplies, stationery, educational aids and classroom equipment.',
      fr: 'Fournitures scolaires, papeterie, matériel pédagogique et équipement des classes.',
      zh: '学习用品、文具、教学辅助工具和教室设备。',
    },
    items: [
      { ar: 'الدفاتر والكتب المدرسية', en: 'Notebooks & textbooks', fr: 'Cahiers et manuels', zh: '笔记本和教科书' },
      { ar: 'أدوات القرطاسية', en: 'Stationery items', fr: 'Articles de papeterie', zh: '文具用品' },
      { ar: 'الوسائل التعليمية', en: 'Educational aids', fr: 'Supports pédagogiques', zh: '教学辅助工具' },
      { ar: 'تجهيزات الفصول والمختبرات', en: 'Classroom & lab equipment', fr: 'Équipement classes et laboratoires', zh: '教室和实验室设备' },
    ],
  },
  {
    slug: 'toys-sports',
    icon: Gamepad2,
    image: imgToys,
    gradient: 'from-fuchsia-500 to-purple-600',
    title: { ar: 'الألعاب والرياضة', en: 'Toys & Sports', fr: 'Jouets & Sport', zh: '玩具与运动' },
    tagline: { ar: 'ألعاب أطفال وألعاب تعليمية ومنتجات رياضية', en: "Children's toys, educational games and sporting goods", fr: 'Jouets, jeux éducatifs et articles de sport', zh: '儿童玩具、教育游戏和运动用品' },
    description: {
      ar: 'ألعاب الأطفال والألعاب التعليمية والمنتجات الترفيهية والرياضية.',
      en: "Children's toys, educational games, recreational and sporting products.",
      fr: 'Jouets, jeux éducatifs, produits récréatifs et sportifs.',
      zh: '儿童玩具、教育游戏、娱乐和运动产品。',
    },
    items: [
      { ar: 'ألعاب الأطفال', en: "Children's toys", fr: 'Jouets pour enfants', zh: '儿童玩具' },
      { ar: 'الألعاب التعليمية', en: 'Educational games', fr: 'Jeux éducatifs', zh: '教育游戏' },
      { ar: 'الكرات والمعدات الرياضية', en: 'Balls & sports equipment', fr: 'Ballons et matériel de sport', zh: '球类和运动器材' },
      { ar: 'الألعاب الجماعية', en: 'Board & group games', fr: 'Jeux de société', zh: '棋盘和团体游戏' },
    ],
  },
  {
    slug: 'clothing-textiles',
    icon: Shirt,
    image: imgClothing,
    gradient: 'from-violet-500 to-purple-600',
    title: { ar: 'الملابس والمنسوجات', en: 'Clothing & Textiles', fr: 'Vêtements & Textiles', zh: '服装与纺织' },
    tagline: { ar: 'ملابس ومنسوجات وأزياء مدرسية ومهنية', en: 'Clothing, textiles, school and professional uniforms', fr: 'Vêtements, textiles, uniformes scolaires et professionnels', zh: '服装、纺织品、校服和职业制服' },
    description: {
      ar: 'الملابس والمنسوجات والزي المدرسي والزي المهني ومستلزماتها.',
      en: 'Clothing, textiles, school and professional uniforms and accessories.',
      fr: 'Vêtements, textiles, uniformes scolaires et professionnels.',
      zh: '服装、纺织品、校服和专业制服及配件。',
    },
    items: [
      { ar: 'الملابس الجاهزة', en: 'Ready-made clothing', fr: 'Prêt-à-porter', zh: '成衣' },
      { ar: 'المنسوجات والأقمشة', en: 'Textiles & fabrics', fr: 'Textiles et tissus', zh: '纺织品和面料' },
      { ar: 'الزي المدرسي', en: 'School uniforms', fr: 'Uniformes scolaires', zh: '校服' },
      { ar: 'الزي المهني وملابس العمل', en: 'Professional & work uniforms', fr: 'Uniformes professionnels et de travail', zh: '职业和工作制服' },
    ],
  },
  {
    slug: 'agri-livestock',
    icon: Wheat,
    image: imgAgri,
    gradient: 'from-green-500 to-lime-600',
    title: { ar: 'المعدات الزراعية والثروة الحيوانية', en: 'Agri & Livestock', fr: 'Agriculture & Élevage', zh: '农业与畜牧' },
    tagline: { ar: 'معدات وأنظمة ري وبذور وأسمدة ومستلزمات حيوانية', en: 'Equipment, irrigation, seeds, fertilizers and livestock supplies', fr: 'Équipements, irrigation, semences, engrais et élevage', zh: '设备、灌溉、种子、肥料和畜牧用品' },
    description: {
      ar: 'المعدات الزراعية وأنظمة الري والبذور والأسمدة والأعلاف ومستلزمات الثروة الحيوانية.',
      en: 'Agricultural equipment, irrigation systems, seeds, fertilizers, feed and livestock supplies.',
      fr: 'Équipements agricoles, irrigation, semences, engrais, aliments et élevage.',
      zh: '农业设备、灌溉系统、种子、肥料、饲料和畜牧用品。',
    },
    items: [
      { ar: 'الجرارات والمعدات الزراعية', en: 'Tractors & farm equipment', fr: 'Tracteurs et équipements agricoles', zh: '拖拉机和农业设备' },
      { ar: 'أنظمة الري', en: 'Irrigation systems', fr: "Systèmes d'irrigation", zh: '灌溉系统' },
      { ar: 'البذور والأسمدة', en: 'Seeds & fertilizers', fr: 'Semences et engrais', zh: '种子和肥料' },
      { ar: 'الأعلاف ومستلزمات الحيوانات', en: 'Feed & livestock supplies', fr: 'Aliments et élevage', zh: '饲料和畜牧用品' },
    ],
  },
  {
    slug: 'industrial-oilgas',
    icon: Cog,
    image: imgIndustrial,
    gradient: 'from-gray-600 to-slate-700',
    title: { ar: 'المعدات الصناعية والنفط والغاز', en: 'Industrial & Oil/Gas', fr: 'Industriel & Pétrole/Gaz', zh: '工业与油气' },
    tagline: { ar: 'معدات صناعية ومستلزمات النفط والغاز والتعدين', en: 'Industrial equipment and oil, gas and mining supplies', fr: 'Équipements industriels et fournitures pétrole, gaz et mines', zh: '工业设备和油气及采矿用品' },
    description: {
      ar: 'المعدات الصناعية ومستلزمات النفط والغاز ومعدات التعدين ومنتجات السلامة المهنية.',
      en: 'Industrial equipment, oil & gas and mining supplies, occupational safety products.',
      fr: 'Équipements industriels, fournitures pétrole/gaz, mines et sécurité au travail.',
      zh: '工业设备、石油天然气和矿业用品、职业安全产品。',
    },
    items: [
      { ar: 'المعدات الصناعية العامة', en: 'General industrial equipment', fr: 'Équipements industriels généraux', zh: '通用工业设备' },
      { ar: 'مستلزمات النفط والغاز', en: 'Oil & gas supplies', fr: 'Fournitures pétrole et gaz', zh: '石油和天然气用品' },
      { ar: 'معدات التعدين', en: 'Mining equipment', fr: 'Équipements miniers', zh: '采矿设备' },
      { ar: 'منتجات السلامة المهنية', en: 'Occupational safety products', fr: 'Sécurité au travail', zh: '职业安全产品' },
    ],
  },
  {
    slug: 'safety-fire',
    icon: ShieldCheck,
    image: imgSafety,
    gradient: 'from-rose-600 to-red-700',
    title: { ar: 'أنظمة السلامة والحريق', en: 'Safety & Fire Systems', fr: 'Sécurité & Incendie', zh: '安全与消防系统' },
    tagline: { ar: 'حلول متكاملة للحماية من الحرائق والسلامة', en: 'Integrated fire protection and safety solutions', fr: 'Solutions intégrées incendie et sécurité', zh: '综合消防和安全解决方案' },
    description: {
      ar: 'أنظمة الأمن والسلامة ومكافحة الحريق.',
      en: 'Security, safety and fire-fighting systems.',
      fr: "Systèmes de sûreté, sécurité et lutte contre l'incendie.",
      zh: '安全、安保和消防系统。',
    },
    items: [
      { ar: 'طفايات الحريق', en: 'Fire extinguishers', fr: 'Extincteurs', zh: '灭火器' },
      { ar: 'أنظمة إنذار الحريق', en: 'Fire alarm systems', fr: "Systèmes d'alarme incendie", zh: '火灾报警系统' },
      { ar: 'أنظمة الرش الآلي', en: 'Sprinkler systems', fr: "Systèmes de sprinklers", zh: '喷淋系统' },
      { ar: 'معدات السلامة الشخصية', en: 'Personal safety equipment', fr: 'Équipement de protection individuelle', zh: '个人安全装备' },
    ],
  },
  {
    slug: 'export-chad',
    icon: Globe2,
    image: imgExport,
    gradient: 'from-teal-500 to-emerald-600',
    title: { ar: 'التصدير من تشاد', en: 'Export from Chad', fr: 'Export depuis le Tchad', zh: '从乍得出口' },
    tagline: { ar: 'دعم تصدير المنتجات التشادية إلى الأسواق العالمية', en: 'Supporting exports of Chadian products to global markets', fr: 'Soutien à l’exportation de produits tchadiens vers les marchés mondiaux', zh: '支持乍得产品出口到全球市场' },
    description: {
      ar: 'التصدير من تشاد: دعم تصدير المنتجات التشادية إلى الأسواق الإقليمية والدولية (المنتجات الزراعية، الصمغ العربي، الثروة الحيوانية، الجلود، والمواد الخام).',
      en: 'Export from Chad: supporting exports of Chadian products to regional and international markets (agricultural crops, gum arabic, livestock, hides, and raw materials).',
      fr: "Export depuis le Tchad : soutien à l'exportation de produits tchadiens vers les marchés régionaux et internationaux (produits agricoles, gomme arabique, élevage, cuirs, matières premières).",
      zh: '从乍得出口：支持乍得产品出口到区域和国际市场（农产品、阿拉伯胶、畜牧业、皮革和原材料）。',
    },
    items: [
      { ar: 'المنتجات الزراعية', en: 'Agricultural crops', fr: 'Produits agricoles', zh: '农产品' },
      { ar: 'الصمغ العربي', en: 'Gum arabic', fr: 'Gomme arabique', zh: '阿拉伯胶' },
      { ar: 'الثروة الحيوانية والجلود', en: 'Livestock & hides', fr: 'Élevage et cuirs', zh: '畜牧业和皮革' },
      { ar: 'المواد الخام والقطن والسمسم', en: 'Raw materials, cotton & sesame', fr: 'Matières premières, coton et sésame', zh: '原材料、棉花和芝麻' },
    ],
  },
];

export const pickL = (lang: string, t: L): string => {
  if (lang === 'ar' || lang === 'zh' || lang === 'fr') return t[lang];
  return t.en;
};

export const getTradeAreaBySlug = (slug?: string) =>
  TRADE_AREAS.find((t) => t.slug === slug);

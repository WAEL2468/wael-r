const express = require('express');
const os = require('os');
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const app = express();

// 1. هنا بتحدد وتنشئ مجلد حفظ الصور (قبل multer)
const uploadDir = process.env.UPLOAD_DIR || path.join(os.tmpdir(), 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

// 2. بعدها بتستخدم uploadDir جوه multer لحفظ صور توثيق الدليفري
const upload = multer({ dest: uploadDir });

app.post('/api/delivery-proof', upload.single('photo'), (req, res) => {
  res.json({ ok: true, filePath: req.file.path });
});
// بيانات أولية حقيقية لمطاعم مركز قوص - محافظة قنا مع المنيو التفاعلي 3D
const SEED_DATA = {
  restaurants: [
    {
      id: 'r1',
      name: 'مطعم قوص الجديد للمشويات والسندوتشات',
      specialty: 'مشويات على الفحم • برجر • طواجن صعيدية',
      address: 'شارع الجمهورية، مدينة قوص، مركز قوص، محافظة قنا',
      phone: '01000000000',
      hours: '12:00 ظهراً - 2:00 صباحاً',
      rating: '4.9',
      badge: 'المنيو التفاعلي المتاح حالياً ⭐',
      featured: true,
      lat: 25.9142,
      lng: 32.7634,
      photo: '/images/meals/grill.jpg',
      menu: [
        {
          id: '1',
          name: 'برجر قوص الملكي دبل تشيز',
          category: 'sandwiches',
          price: 115,
          oldPrice: 135,
          weight: '220 جرام لحم صافي',
          calories: '790 سعرة',
          badge: 'الأكثر طلباً 🔥',
          description: 'برجر لحم بقري مشوي على اللهب مع طبقة جبنة شيدر سايحة، خس طازج، طماطم، وصوص قوص الخاص في خبز البريوش.',
          image: '/images/meals/burger.jpg',
          layers: [
            { id: 'l1', name: 'خبز بريوش ذهبي بالسمسم', weight: 'قطعة علوية', note: 'مخبوز طازج ومدهون بالزبدة', art: 'bunTop', removable: false },
            { id: 'l2', name: 'صوص قوص المدخن الكريمي', weight: '35 جرام', note: 'خلطة التوابل والمدخن السرية', art: 'sauce', removable: true },
            { id: 'l3', name: 'شريحة جبنة شيدر حمراء سايحة', weight: '40 جرام', note: 'منصهرة مباشرة فوق اللحم الساخن', art: 'cheese', removable: true },
            { id: 'l4', name: 'قطعة برجر لحم بقري مشوي على اللهب', weight: '220 جرام', note: 'لحم بلدي صافي 100% بعصارة الشواء', art: 'patty', removable: false },
            { id: 'l5', name: 'أوراق خس كابوتشا مقرمش', weight: '30 جرام', note: 'طازج ومغسول يومياً', art: 'lettuce', removable: true },
            { id: 'l6', name: 'شرائح طماطم بلدي طازجة', weight: '40 جرام', note: 'نكهة منعشة ومتوازنة', art: 'tomato', removable: true },
            { id: 'l7', name: 'شرائح خيار مخلل مقرمش', weight: '25 جرام', note: 'مخلل قوص الخاص', art: 'pickles', removable: true },
            { id: 'l8', name: 'قاعدة خبز البريوش المحمص', weight: 'قطعة سفلية', note: 'محمصة لتحافظ على تماسك البرجر', art: 'bunBottom', removable: false }
          ],
          extras: [
            { id: 'ex_cheese', name: 'شريحة جبنة شيدر سايحة إضافية', price: 20, art: 'cheese' },
            { id: 'ex_patty', name: 'قطعة لحم برجر مشوي إضافية', price: 45, art: 'patty' },
            { id: 'ex_sauce', name: 'صوص تكساس باربكيو إضافي', price: 12, art: 'sauce' }
          ]
        },
        {
          id: '2',
          name: 'تشيز برجر كلاسيك على الفحم',
          category: 'sandwiches',
          price: 95,
          weight: '160 جرام لحم',
          calories: '640 سعرة',
          badge: 'سعر مميز',
          description: 'سندوتش برجر كلاسيكي مشوي مع الجبنة الشيدر والخس والطماطم والمخلل في خبز طازج.',
          image: '/images/meals/burger.jpg',
          layers: [
            { id: 'l1', name: 'خبز برجر طري بالسمسم', weight: 'قطعة علوية', note: 'طازج من الفرن', art: 'bunTop', removable: false },
            { id: 'l2', name: 'جبنة شيدر صفراء ذائبة', weight: '30 جرام', note: 'طعم غني وكريمي', art: 'cheese', removable: true },
            { id: 'l3', name: 'برجر لحم مشوي على الفحم', weight: '160 جرام', note: 'متبل بالملح والفلفل الأسود', art: 'patty', removable: false },
            { id: 'l4', name: 'خس طازج وطماطم ومخلل', weight: '60 جرام', note: 'خضروات طازجة', art: 'lettuce', removable: true },
            { id: 'l5', name: 'قاعدة خبز البرجر المحمص', weight: 'قطعة سفلية', note: 'قاعدة متماسكة', art: 'bunBottom', removable: false }
          ],
          extras: [
            { id: 'ex_cheese', name: 'إضافة شريحة شيدر', price: 20, art: 'cheese' },
            { id: 'ex_sauce', name: 'صوص رانش أو باربكيو', price: 12, art: 'sauce' }
          ]
        },
        {
          id: '3',
          name: 'سندوتش شاورما لحم سوري كبير',
          category: 'sandwiches',
          price: 85,
          weight: 'خبز صاج محمص',
          calories: '580 سعرة',
          badge: 'الأكثر مبيعاً',
          description: 'شرائح شاورما اللحم البتلو المتبلة مع البقدونس، الطماطم، وصوص الطحينة داخل خبز الصاج.',
          image: '/images/meals/shawarma.jpg',
          layers: [
            { id: 'l1', name: 'طبقة خبز صاج محمص على الجريل', weight: 'طبقة علوية', note: 'مقرمش من الخارج وطري من الداخل', art: 'flatBread', removable: false },
            { id: 'l2', name: 'صوص طحينة بالسمسم ودبس الرمان', weight: '45 جرام', note: 'نكهة شرقية أصيلة', art: 'sauce', removable: true },
            { id: 'l3', name: 'شرائح شاورما لحم بتلو مشوية', weight: '160 جرام', note: 'تتبيلة الشاورما السورية', art: 'grillSkewer', removable: false },
            { id: 'l4', name: 'خيار مخلل وطماطم وبقدونس', weight: '50 جرام', note: 'قرمشة وانتعاش', art: 'pickles', removable: true },
            { id: 'l5', name: 'قاعدة خبز الصاج المدهون بعصارة اللحم', weight: 'قاعدة سفلية', note: 'غنية بالنكهة', art: 'flatBread', removable: false }
          ],
          extras: [
            { id: 'ex_cheese', name: 'إضافة جبنة موتزاريلا سايحة', price: 18, art: 'cheese' },
            { id: 'ex_sauce', name: 'إكسترا صوص طحينة', price: 10, art: 'sauce' }
          ]
        },
        {
          id: '4',
          name: 'حواوشي قوص البلدي باللحم والجبن',
          category: 'sandwiches',
          price: 65,
          weight: 'رغيف بلدي كامل',
          calories: '610 سعرة',
          description: 'عيش بلدي مقرمش محشو باللحم المفروم المتبل والفلفل الحار والجبنة الرومي والموتزاريلا.',
          image: '/images/meals/shawarma.jpg',
          layers: [
            { id: 'l1', name: 'نصف رغيف بلدي مدهون بالسمن البلدي', weight: 'وجه مقرمش', note: 'مخبوز على الفحم والفرن', art: 'flatBread', removable: false },
            { id: 'l2', name: 'جبنة رومي قديمة وموتزاريلا ذائبة', weight: '50 جرام', note: 'ميكس جبن مطاطي', art: 'cheese', removable: true },
            { id: 'l3', name: 'خلطة لحم مفروم بلدي متبل', weight: '160 جرام', note: 'بهارات حواوشي قوص السرية', art: 'patty', removable: false },
            { id: 'l4', name: 'قاعدة الرغيف البلدي المقرمش', weight: 'قاعدة سفلية', note: 'متشربة بعصارة اللحم', art: 'flatBread', removable: false }
          ],
          extras: [
            { id: 'ex_cheese', name: 'دبل جبنة موتزاريلا ورومي', price: 15, art: 'cheese' },
            { id: 'ex_pickles', name: 'فلفل هالبينو حار', price: 10, art: 'pickles' }
          ]
        },
        {
          id: '5',
          name: 'كباب بتلو مشوي على الفحم',
          category: 'grills',
          price: 260,
          oldPrice: 290,
          weight: 'ربع كيلو + أرز',
          calories: '740 سعرة',
          badge: 'تخصص المشويات',
          description: 'قطع لحم بتلو طازج متبل بخلطة قوص السرية مشوية على الفحم مع أرز بسمتي وسلطات.',
          image: '/images/meals/grill.jpg',
          layers: [
            { id: 'l1', name: 'صوص طحينة بالسمسم المحمص', weight: '50 جرام', note: 'تقدم مع المشويات', art: 'sauce', removable: true },
            { id: 'l2', name: 'أسياخ لحم بتلو مشوي على الفحم', weight: '250 جرام صافي', note: 'متبل 24 ساعة بخلطة قوص', art: 'grillSkewer', removable: false },
            { id: 'l3', name: 'طماطم وخضروات مشوية على السيخ', weight: '70 جرام', note: 'نكهة الشواء المدخنة', art: 'tomato', removable: true },
            { id: 'l4', name: 'أرز بسمتي ذهبي بالمكسرات', weight: '200 جرام', note: 'مطهو بالمرق والزعفران', art: 'goldenRice', removable: false },
            { id: 'l5', name: 'عيش بلدي محمص بالفرن', weight: 'قاعدة التقديم', note: 'يمتص عصارة المشويات', art: 'flatBread', removable: false }
          ],
          extras: [
            { id: 'ex_skewer', name: 'سيخ كفتة ضاني إضافي', price: 65, art: 'grillSkewer' },
            { id: 'ex_sauce', name: 'علبة طحينة إضافية', price: 15, art: 'sauce' }
          ]
        },
        {
          id: '6',
          name: 'كفتة الحاتي الضاني الفاخرة',
          category: 'grills',
          price: 185,
          weight: 'ربع كيلو + أرز',
          calories: '690 سعرة',
          badge: 'طازج يومياً',
          description: 'كفتة لحم ضاني مفروم على السيخ مع طحينة، سلطة بلدي، وعيش بلدي ساخن.',
          image: '/images/meals/grill.jpg',
          layers: [
            { id: 'l1', name: 'صوص طحينة بالكمون والليمون', weight: '50 جرام', note: 'تحضير يومي', art: 'sauce', removable: true },
            { id: 'l2', name: 'أسياخ كفتة ضاني مشوية على الفحم', weight: '250 جرام', note: 'لحم ضاني مفروم طازج', art: 'grillSkewer', removable: false },
            { id: 'l3', name: 'سلطة خضراء بلدي طازجة', weight: '90 جرام', note: 'خيار، طماطم، جرجير', art: 'lettuce', removable: true },
            { id: 'l4', name: 'أرز بسمتي مبهر وعيش بلدي', weight: '180 جرام', note: 'قاعدة الطبق الساخن', art: 'goldenRice', removable: false }
          ],
          extras: [
            { id: 'ex_skewer', name: 'سيخ كفتة إضافي', price: 60, art: 'grillSkewer' }
          ]
        },
        {
          id: '7',
          name: 'طاجن لحمة بالبصل المكرمل (فخار)',
          category: 'tajines',
          price: 195,
          weight: 'طاجن فخار كبير',
          calories: '780 سعرة',
          badge: 'تخصص صعيدي',
          description: 'مكعبات لحم موزة دايبة في الفرن الصعيدي مع البصل المكرمل والبهارات الشرقية.',
          image: '/images/meals/koshari.jpg',
          layers: [
            { id: 'l1', name: 'غلاف عجين مخبوز بالسمسم', weight: 'غطاء مقرمش', note: 'يحبس البخار والنكهة بالداخل', art: 'flatBread', removable: true },
            { id: 'l2', name: 'مكعبات لحم موزة بتلو دايبة', weight: '250 جرام', note: 'تسوية 3 ساعات في الفرن', art: 'patty', removable: false },
            { id: 'l3', name: 'صوص البصل المكرمل والتوابل', weight: '150 جرام', note: 'نكهة صعيدية غنية', art: 'sauce', removable: false },
            { id: 'l4', name: 'طاجن فخار قناوي أصلي ساخن', weight: 'وعاء الفخار', note: 'يحتفظ بالحرارة لأطول وقت', art: 'clayTajine', removable: false }
          ],
          extras: [
            { id: 'ex_rice', name: 'طبق أرز بسمتي جانبي', price: 35, art: 'goldenRice' }
          ]
        },
        {
          id: '8',
          name: 'صينية لمّة العيلة الملكية',
          category: 'family',
          price: 650,
          oldPrice: 720,
          weight: 'تكفي 4 - 5 أفراد',
          calories: '2450 سعرة',
          badge: 'توفير 70 ج.م',
          description: 'تشكيلة فاخرة من الكباب، الكفتة، الشيش طاووق، 4 حواوشي، أرز بسمتي كبير، و6 سلطات.',
          image: '/images/meals/grill.jpg',
          layers: [
            { id: 'l1', name: 'أسياخ كباب وكفتة وشيش طاووق', weight: '1000 جرام مشويات', note: 'تشكيلة مشويات قوص الفاخرة', art: 'grillSkewer', removable: false },
            { id: 'l2', name: '4 أرباع حواوشي بلدي بالجبن', weight: '350 جرام', note: 'مقرمش ومحشو لحم بلدي', art: 'cheese', removable: false },
            { id: 'l3', name: 'فرش أرز بسمتي ملكي بالمكسرات', weight: '600 جرام', note: 'يكفي 5 أفراد براحة', art: 'goldenRice', removable: false },
            { id: 'l4', name: '6 أطباق سلطات وطحينة ومخلل', weight: 'مقبلات الصينية', note: 'طحينة، بابا غنوج، مخلل', art: 'sauce', removable: false }
          ],
          extras: [
            { id: 'ex_skewer', name: 'ربع كيلو كفتة مشوية إضافي', price: 140, art: 'grillSkewer' }
          ]
        },
        {
          id: '9',
          name: 'تشكيلة مقبلات قوص (طحينة، بابا غنوج، مخلل)',
          category: 'sides',
          price: 45,
          weight: '3 أطباق متنوعة',
          calories: '310 سعرة',
          description: 'سلطة طحينة بالسمسم المحمص، بابا غنوج مشوي على الفحم، ومخللات بلدي.',
          image: '/images/meals/koshari.jpg',
          layers: [
            { id: 'l1', name: 'سلطة طحينة بالسمسم المحمص', weight: '120 جرام', note: 'تحضير يومي طازج', art: 'sauce', removable: false },
            { id: 'l2', name: 'مخلل بلدي مشكل مقرمش', weight: '100 جرام', note: 'خيار، لفت، جزر، زيتون', art: 'pickles', removable: false },
            { id: 'l3', name: 'خبز بلدي محمص للتغميس', weight: 'رغيفين', note: 'مخبوز طازجاً', art: 'flatBread', removable: false }
          ],
          extras: []
        }
      ]
    },
    {
      id: 'r2',
      name: 'مطعم الحمزاوي (Elhamzawy Restaurant)',
      specialty: 'مشويات • وجبات سريعة • كريب وبيتزا',
      address: 'شارع النصر، مدينة قوص، مركز قوص، محافظة قنا',
      phone: '01110707670',
      hours: 'مفتوح 24 ساعة',
      rating: '4.0',
      badge: 'مفتوح 24 ساعة',
      featured: false,
      lat: 25.9165,
      lng: 32.7612,
      photo: '/images/meals/pizza.jpg',
      menu: [
        { id: 'h1', name: 'كريب شاورما فراخ سوري', category: 'sandwiches', price: 115, weight: 'كريب كبير', calories: '620 سعرة', description: 'كريب مقرمش محشو شاورما فراخ + جبنة موتزاريلا + ثومية.', image: '/images/meals/shawarma.jpg', layers: [], extras: [] },
        { id: 'h2', name: 'بيتزا بيبروني وموتزاريلا لارج', category: 'family', price: 145, weight: 'عائلي', calories: '880 سعرة', description: 'عجينة إيطالية هشة مع شرائح بيبروني وجبنة موتزاريلا.', image: '/images/meals/pizza.jpg', layers: [], extras: [] }
      ]
    },
    {
      id: 'r3',
      name: 'مطعم زاد بريك (Zad Break)',
      specialty: 'وجبات سريعة • برجر • بروستد وبيتزا',
      address: 'شارع طريق النصر، مدينة قوص، مركز قوص، محافظة قنا',
      phone: '01111169916',
      hours: '9:00 صباحاً - 2:00 صباحاً',
      rating: '3.6',
      badge: 'شارع النصر',
      featured: false,
      lat: 25.9178,
      lng: 32.7601,
      photo: '/images/meals/broast.jpg',
      menu: [
        { id: 'z1', name: 'وجبة فرايد تشيكن زاد 4 قطع', category: 'grills', price: 185, weight: '4 قطع + أرز', calories: '810 سعرة', description: '4 قطع دجاج مقرمش + أرز ريزو + بطاطس + ثومية وخبز.', image: '/images/meals/broast.jpg', layers: [], extras: [] }
      ]
    },
    {
      id: 'r4',
      name: 'مطعم وكافيه فول السندلاوي',
      specialty: 'مأكولات شعبية • فول وفلافل • إفطار وعشاء',
      address: 'الكلالسة، مركز قوص، محافظة قنا',
      phone: '01122373002',
      hours: 'مفتوح 24 ساعة',
      rating: '3.9',
      badge: 'الكلالسة - قوص',
      featured: false,
      lat: 25.8995,
      lng: 32.752,
      photo: '/images/meals/koshari.jpg',
      menu: []
    },
    {
      id: 'r5',
      name: 'مطعم أبو محمود',
      specialty: 'مأكولات مصرية وشعبية ووجبات سريعة',
      address: 'المسيد، مركز قوص، محافظة قنا',
      phone: '01065603583',
      hours: '6:00 صباحاً - 12:00 منتصف الليل',
      rating: '3.7',
      badge: 'المسيد - قوص',
      featured: false,
      lat: 25.884,
      lng: 32.7485,
      photo: '/images/meals/grill.jpg',
      menu: []
    },
    {
      id: 'r6',
      name: 'مطعم الترامسي',
      specialty: 'مشويات ووجبات بلدي',
      address: 'أبو عباس، مدينة قوص، مركز قوص، محافظة قنا',
      phone: '',
      hours: 'يومياً',
      rating: '5.0',
      badge: 'أبو عباس - قوص',
      featured: false,
      lat: 25.9125,
      lng: 32.766,
      photo: '/images/meals/grill.jpg',
      menu: []
    }
  ],
  orders: [
    {
      id: 'QUS-1041',
      restaurantId: 'r1',
      restaurant: { name: 'مطعم قوص الجديد للمشويات والسندوتشات', phone: '01000000000', lat: 25.9142, lng: 32.7634 },
      items: [
        { name: 'برجر قوص الملكي دبل تشيز', price: 115, qty: 2 },
        { name: 'تشكيلة مقبلات قوص', price: 45, qty: 1 }
      ],
      subtotal: 275,
      fee: 20,
      total: 295,
      collectedAmount: 295,
      settled: false,
      riderId: 'r1',
      zone: 'مدينة قوص (المركز)',
      customer: { name: 'أحمد عبدالرحمن', phone: '01098765432', address: 'قوص - بجوار محطة سكة حديد قوص', lat: 25.9218, lng: 32.7565 },
      status: 'اتسلم',
      note: 'تم التسليم وتصوير العميل وتحصيل المبلغ كاملاً',
      driver: { lat: 25.9218, lng: 32.7565, at: new Date().toISOString() },
      proof: '',
      createdAt: new Date(Date.now() - 3600 * 1000).toISOString(),
      deliveredAt: new Date(Date.now() - 1800 * 1000).toISOString()
    },
    {
      id: 'QUS-1042',
      restaurantId: 'r1',
      restaurant: { name: 'مطعم قوص الجديد للمشويات والسندوتشات', phone: '01000000000', lat: 25.9142, lng: 32.7634 },
      items: [{ name: 'كباب بتلو مشوي على الفحم', price: 260, qty: 1 }],
      subtotal: 260,
      fee: 20,
      total: 280,
      collectedAmount: 0,
      settled: false,
      riderId: 'r1',
      zone: 'شارع النصر - قوص',
      customer: { name: 'محمود سيد', phone: '01144556677', address: 'شارع النصر بجوار مسجد النور', lat: 25.9182, lng: 32.7592 },
      status: 'في الطريق',
      note: '',
      driver: { lat: 25.9162, lng: 32.7612, at: new Date().toISOString() },
      proof: '',
      createdAt: new Date(Date.now() - 900 * 1000).toISOString()
    }
  ]
};

const load = () => {
  if (!fs.existsSync(DB)) {
    fs.writeFileSync(DB, JSON.stringify(SEED_DATA, null, 2));
    return JSON.parse(JSON.stringify(SEED_DATA));
  }
  return JSON.parse(fs.readFileSync(DB, 'utf8'));
};

const save = (d) => fs.writeFileSync(DB, JSON.stringify(d, null, 2));
const uid = () => 'QUS-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 4).toUpperCase();

const up = multer({
  storage: multer.diskStorage({
    destination: UP,
    filename: (q, f, cb) => cb(null, uid() + path.extname(f.originalname || '.jpg'))
  }),
  limits: { fileSize: 8e6 },
  fileFilter: (q, f, cb) => cb(null, /^image\//.test(f.mimetype))
});

const role = (...r) => (q, s, n) => {
  const p = q.get('x-pass');
  if ((r.includes('admin') && p === ADMIN) || (r.includes('driver') && p === DRIVER)) return n();
  return s.status(401).json({ error: 'كلمة السر غلط' });
};

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(UP));

const pic = (f) => (f ? '/uploads/' + f.filename : '');

// التحقق من كلمة السر
app.post('/api/auth/check', (q, s) => {
  const { role: targetRole, pass } = q.body || {};
  if (targetRole === 'admin' && pass === ADMIN) return s.json({ ok: true });
  if (targetRole === 'driver' && pass === DRIVER) return s.json({ ok: true });
  return s.status(401).json({ error: 'كلمة السر غير صحيحة' });
});

// المطاعم والمنيو
app.get('/api/restaurants', (q, s) => s.json(load().restaurants));

app.post('/api/restaurants', role('admin'), up.single('photo'), (q, s) => {
  const d = load(), b = q.body;
  const r = {
    id: uid(),
    name: b.name,
    specialty: b.specialty || 'مأكولات ومشويات',
    phone: b.phone || '',
    address: b.address || '',
    hours: b.hours || 'يومياً',
    rating: b.rating || '4.5',
    badge: b.badge || 'جديد في قوص',
    lat: +(b.lat || 25.9142),
    lng: +(b.lng || 32.7634),
    photo: pic(q.file) || '/images/meals/grill.jpg',
    menu: []
  };
  d.restaurants.push(r);
  save(d);
  s.json(r);
});

app.delete('/api/restaurants/:id', role('admin'), (q, s) => {
  const d = load();
  d.restaurants = d.restaurants.filter((r) => r.id !== q.params.id);
  save(d);
  s.json({ ok: 1 });
});

app.post('/api/restaurants/:id/items', role('admin'), up.single('photo'), (q, s) => {
  const d = load();
  const r = d.restaurants.find((x) => x.id === q.params.id);
  if (!r) return s.status(404).json({ error: 'المطعم مش موجود' });
  const i = {
    id: uid(),
    name: q.body.name,
    category: q.body.category || 'sandwiches',
    price: +q.body.price,
    weight: q.body.weight || 'وجبة كاملة',
    calories: q.body.calories || '600 سعرة',
    description: q.body.description || 'وجبة طازجة — توصيل سريع داخل مركز قوص',
    image: pic(q.file) || q.body.photoUrl || '/images/meals/grill.jpg',
    layers: [],
    extras: []
  };
  r.menu.unshift(i);
  save(d);
  s.json(i);
});

app.patch('/api/restaurants/:rid/items/:iid', role('admin'), (q, s) => {
  const d = load();
  const r = d.restaurants.find((x) => x.id === q.params.rid);
  if (!r) return s.status(404).json({ error: 'المطعم مش موجود' });
  const item = r.menu.find((i) => String(i.id) === String(q.params.iid));
  if (!item) return s.status(404).json({ error: 'الوجبة مش موجودة' });
  if (q.body.price !== undefined) item.price = +q.body.price;
  if (q.body.name !== undefined) item.name = q.body.name;
  save(d);
  s.json(item);
});

app.delete('/api/restaurants/:rid/items/:iid', role('admin'), (q, s) => {
  const d = load();
  const r = d.restaurants.find((x) => x.id === q.params.rid);
  if (r) r.menu = r.menu.filter((i) => String(i.id) !== String(q.params.iid));
  save(d);
  s.json({ ok: 1 });
});

// الطلبات، GPS، وتوثيق التسليم والتحصيل
app.post('/api/orders', (q, s) => {
  const d = load(), b = q.body;
  const r = d.restaurants.find((x) => x.id === b.restaurantId) || d.restaurants[0];
  if (!r || !b.customer?.phone || !b.items?.length) {
    return s.status(400).json({ error: 'البيانات ناقصة' });
  }
  const items = b.items
    .map((x) => {
      const m = r.menu.find((i) => String(i.id) === String(x.itemId));
      const price = x.customPrice ? +x.customPrice : m ? m.price : 0;
      const name = x.customName || (m ? m.name : '');
      if (!name || !price) return null;
      return { name, price, qty: Math.max(1, +x.qty | 0) };
    })
    .filter(Boolean);

  if (!items.length) return s.status(400).json({ error: 'لم يتم العثور على وجبات صالحة' });

  const sub = items.reduce((a, i) => a + i.price * i.qty, 0);
  const fee = b.deliveryFee !== undefined ? +b.deliveryFee : FEE;
  const o = {
    id: uid(),
    restaurantId: r.id,
    restaurant: { name: r.name, phone: r.phone, lat: r.lat, lng: r.lng },
    items,
    subtotal: sub,
    fee,
    total: sub + fee,
    collectedAmount: 0,
    settled: false,
    riderId: b.riderId || 'r1',
    zone: b.zone || 'مدينة قوص (المركز)',
    customer: b.customer,
    status: 'جديد',
    note: '',
    driver: { lat: r.lat, lng: r.lng, at: new Date().toISOString() },
    proof: '',
    createdAt: new Date().toISOString()
  };
  d.orders.unshift(o);
  save(d);
  s.json(o);
});

app.get('/api/orders/:id', (q, s) => {
  const o = load().orders.find((x) => x.id === q.params.id);
  o ? s.json(o) : s.status(404).json({ error: 'الأوردر مش موجود' });
});

app.get('/api/orders', role('admin', 'driver'), (q, s) => s.json(load().orders));

const edit = (fn) => (q, s) => {
  const d = load();
  const o = d.orders.find((x) => x.id === q.params.id);
  if (!o) return s.status(404).json({ error: 'الأوردر مش موجود' });
  fn(o, q);
  save(d);
  s.json(o);
};

app.post('/api/orders/:id/status', role('admin', 'driver'), edit((o, q) => {
  if (q.body.status) o.status = q.body.status;
  if (q.body.collectedAmount !== undefined) o.collectedAmount = +q.body.collectedAmount;
  if (q.body.note !== undefined) o.note = q.body.note;
}));

app.post('/api/orders/:id/location', role('driver', 'admin'), edit((o, q) => {
  o.driver = { lat: +q.body.lat, lng: +q.body.lng, at: new Date().toISOString() };
}));

app.post('/api/orders/:id/proof', role('driver', 'admin'), up.single('photo'), edit((o, q) => {
  if (q.file) o.proof = pic(q.file);
  o.status = q.body.status || 'اتسلم';
  if (q.body.collectedAmount !== undefined) o.collectedAmount = +q.body.collectedAmount;
  if (q.body.note !== undefined) o.note = q.body.note;
  o.deliveredAt = new Date().toISOString();
}));

app.post('/api/riders/:riderId/settle', role('admin'), (q, s) => {
  const d = load();
  d.orders.forEach((o) => {
    if (o.riderId === q.params.riderId && Number(o.collectedAmount) > 0) {
      o.settled = true;
    }
  });
  save(d);
  s.json({ ok: true });
});

app.listen(process.env.PORT || 3000, () =>
  console.log('شغال على http://localhost:' + (process.env.PORT || 3000))
);

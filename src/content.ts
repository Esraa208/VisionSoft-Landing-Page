import type { IconName } from './components/Icon'
import { defaultCompanyConfig } from './config/defaultCompany'
import type { CompanyConfig, Lang, SocialPlatformId } from './config/types'

export type { Lang }

const SOCIAL_META: Record<SocialPlatformId, { icon: IconName; label: { ar: string; en: string } }> = {
  facebook: { icon: 'facebook', label: { ar: 'فيسبوك', en: 'Facebook' } },
  instagram: { icon: 'instagram', label: { ar: 'إنستجرام', en: 'Instagram' } },
  linkedin: { icon: 'linkedin', label: { ar: 'لينكدإن', en: 'LinkedIn' } },
  x: { icon: 'x', label: { ar: 'إكس', en: 'X' } },
}

function buildAr(company: CompanyConfig) {
  const brandName = company.brand.name.ar
  const navLinks = [
    { href: '#preview', label: 'تتبع الشحنة' },
    { href: '#process', label: 'كيف نعمل' },
    { href: '#why', label: 'المميزات' },
    { href: '#services', label: 'الخدمات' },
    { href: '#work', label: 'عن الشركة' },
    { href: '#contact', label: 'تواصل معنا' },
    { href: '#register', label: 'التسجيل' },
  ]

  return {
    meta: {
      title: `${brandName} — نوصّل أعمالك إلى كل مكان`,
    },
    nav: {
      skip: 'تخطَّ إلى المحتوى',
      links: navLinks,
      start: 'دخول النظام',
      login: 'دخول النظام',
      menu: 'القائمة',
      close: 'إغلاق',
      brand: brandName,
      langAr: 'ع',
      langEn: 'EN',
      langArLabel: 'العربية',
      langEnLabel: 'English',
    },
    hero: {
      badge: 'شحن وتوصيل لكل المحافظات',
      titleLead: 'نوصّل أعمالك',
      titleAccent: 'إلى كل مكان',
      lede: 'تتبّع شحنتك، تواصل معنا، وابدأ الشحن بخطوات بسيطة.',
      primary: 'تتبع الآن',
      secondary: 'سجّل كعميل',
      courierCta: 'سجّل كمندوب',
      apps: {
        title: company.apps?.title?.ar ?? `تطبيق ${brandName}`,
        androidSub: 'متاح على',
        androidLabel: 'Google Play',
        iosSub: 'حمّل من',
        iosLabel: 'App Store',
        androidHref: company.apps?.androidHref?.trim() || undefined,
        iosHref: company.apps?.iosHref?.trim() || undefined,
      },
      assurances: ['ضمان وسلامة الطرود', 'التزام دقيق بالمواعيد', 'تحصيل فوري للأموال'],
      console: {
        badge: 'معاينة المنصة',
        title: 'تتبع فوري للشحنات',
        lede: 'اكتب رقم البوليصة أو رقم الهاتف لمتابعة الشحنة',
        waybillLabel: 'رقم البوليصة أو الهاتف',
        sample: 'VS-0482-7731',
        stages: ['تم الاستلام', 'خرج للتوصيل', 'في الطريق', 'تسليم ناجح'],
        placeholder: 'أدخل رقم البوليصة أو رقم الهاتف...',
        action: 'تتبع الآن',
      },
    },
    stats: [
      ...(company.heroStats[0]?.value?.trim()
        ? [{ value: company.heroStats[0].value.trim(), label: 'شحنة تم توصيلها بنجاح', icon: 'box' as const }]
        : []),
      { value: company.slaRate?.trim() || '99.4%', label: 'نسبة التوصيل في الموعد', icon: 'clock' as const },
      ...(company.heroStats[1]?.value?.trim()
        ? [{ value: company.heroStats[1].value.trim(), label: 'متجر وتاجر شريك معنا', icon: 'users' as const }]
        : []),
      { value: '24/7', label: 'متابعة ودعم مستمر', icon: 'headset' as const },
    ],
    process: {
      eyebrow: 'كيف نعمل',
      title: 'شحن سهل في 4 خطوات بسيطة',
      lede: 'صممنا منظومة الشحن لتكون سهلة وسلسة بدون أي تعقيد لك ولعملائك.',
      steps: [
        {
          n: '1',
          title: 'سجل حسابك كعميل',
          body: 'أنشئ حسابك كعميل خلال دقيقة واحدة وبدون أي تعقيد.',
        },
        {
          n: '2',
          title: 'استلام من بابك',
          body: 'نستلم الطرود مباشرة من باب متجرك أو مستودعك في الوقت المتفق عليه.',
        },
        {
          n: '3',
          title: 'تتبع فوري للشحنة',
          body: 'تابع خط سير الشحنة وتحديثات وصولها للعميل لحظة بلحظة.',
        },
        {
          n: '4',
          title: 'تحصيل وتسليم المستحقات',
          body: 'تسليم الشحنة للعميل وتحصيل أموالك وتحويلها لحسابك بانتظام ودقة.',
        },
      ],
    },
    preview: {
      eyebrow: 'منصة التتبع',
      title: 'أين شحنتك الآن؟',
      lede: 'أدخل رقم البوليصة أو رقم هاتف الشحنة لعرض مسار الشحنة وحالتها الحالية بدقة تامة.',
      fieldLabel: 'تتبع شحنة محلية',
      placeholder: 'اكتب رقم البوليصة أو رقم هاتف الشحنة هنا...',
      button: 'تتبع الآن',
      error: 'اكتب رقم البوليصة أو رقم الهاتف.',
      notFoundWaybill: 'لم يتم العثور على شحنة بهذا الرقم.',
      notFoundPhone: 'لا توجد شحنات نشطة مرتبطة بهذا الرقم (تُخفى الشحنات المسلمة بعد مرور ٢٤ ساعة).',
      resultLabel: 'حالة الشحنة',
      stages: ['انتظار موافقة', 'مخزن الشحن', 'قيد التوصيل', 'تم التسليم'],
      senderLabel: 'الراسل',
      recipientLabel: 'المستلم',
      addressLabel: 'العنوان',
      contentLabel: 'محتوى الشحنة',
      quantityLabel: 'الكمية',
      totalLabel: 'اجمالي الشحنة',
      privacyTitle: 'حماية خصوصية بيانات الشحنة',
      privacyBody: 'أدخل آخر ٤ أرقام من رقم الهاتف المسجل على الشحنة لإظهار التفاصيل.',
      last4Placeholder: 'آخر ٤ أرقام',
      verifyButton: 'عرض التفاصيل',
      verifyError: 'آخر ٤ أرقام غير مطابقة لرقم هاتف الشحنة.',
      verifiedBadge: 'تم التحقق من الخصوصية',
      shipmentsFoundLabel: 'الشحنات المتاحة لهذا الرقم',
      deliveredHint: 'تظهر الشحنات المسلمة لمدة ٢٤ ساعة فقط من وقت التسليم.',
      empty: 'أدخل رقم البوليصة أو رقم الهاتف ليظهر مسار الشحنة وحالتها هنا.',
    },
    why: {
      eyebrow: 'لماذا نحن الخيار الأفضل',
      title: 'مميزات متكاملة تساعد أعمالك على النمو',
      lede: 'نقدم لك أدوات وخدمات متطورة تجعل تجربة الشحن سهلة وسريعة وموثوقة.',
      coverageUnit: 'محافظة',
      points: [
        {
          title: 'توصيل سريع وبدقة عالية',
          body: 'نصل بشحنتك في الوقت المحدد بدقة، لنوفر لك ولعملائك تجربة مريحة وسريعة.',
        },
        {
          title: 'تتبع فوري ومباشر',
          body: 'شاهد مسار شحنتك وتحديثات حالتها أولاً بأول من أي جهاز وبضغطة زر.',
        },
        {
          title: 'حماية وأمان كامل للطرود',
          body: 'عناية تامة بالطرود وتغليف آمن يضمن وصول منتجاتك بحالتها الأصلية.',
        },
        {
          title: 'تحصيل أموال فوري ومنتظم',
          body: 'تحصيل مبالغ الدفع عند الاستلام مع تحويل مستحقاتك المالية بسرعة ودقة.',
        },
        {
          title: 'تغطية شاملة لكل المناطق',
          body: 'شبكة توصيل واسعة تصل لكل المدن والمحافظات بدون استثناء.',
        },
        {
          title: 'خدمة عملاء على مدار الساعة',
          body: 'فريق عمل متعاون وجاهز دائماً لمساعدتك والإجابة على أي استفسار فوراً.',
        },
      ],
    },
    services: {
      eyebrow: 'خدماتنا اللوجستية',
      title: 'حلول شحن تناسب جميع احتياجاتك',
      lede: 'سواء كنت تدير متجراً كبيراً أو شحنات دورية، تجد معنا الخدمة المناسبة تماماً.',
      featured: {
        id: 'ecommerce',
        icon: 'box' as const,
        tag: 'الأكثر طلباً',
        title: 'شحن المتاجر الإلكترونية',
        body: 'حلول متكاملة للمتاجر: استلام الطلبات من متجرك، توصيل سريع، تحصيل أموال، وإدارة المرتجعات بسهولة.',
        metrics: [
          { value: '24h', label: 'استلام سريع من بابك' },
          { value: 'COD', label: 'تحصيل وتحويل منتظم' },
        ],
      },
      items: company.services.map((item) => ({
        id: item.id,
        icon: item.icon,
        tag: item.tag?.ar ?? '',
        title: item.title.ar,
        body: item.body.ar,
      })),
    },
    work: {
      eyebrow: 'عن الشركة',
      title: 'ريادة في الحلول اللوجستية',
      lede: 'نقدّم خدمات شحن مرنة ومتابعة واضحة تساعد عملاءنا على النمو بثقة.',
      panel: 'شريكك اللوجستي الموثوق',
      items: [
        { title: 'التزام صارم بمواعيد الاستلام والتسليم' },
        { title: 'أمان وحماية تامة لجميع الطرود والبضائع' },
        { title: 'أسعار تنافسية وشفافة بدون أي رسوم خفية' },
      ],
    },
    contact: {
      eyebrow: 'انضم كشريك شحن',
      title: `التسجيل في ${brandName}`,
      lede: 'اختر نوع الحساب وأرسل بياناتك وسيقوم فريقنا بتفعيل حسابك مباشرة.',
      tabs: {
        client: 'تسجيل كعميل',
        courier: 'تسجيل كمندوب',
      },
      nameAr: 'الاسم',
      nameEn: 'الاسم بالإنجليزية',
      storeName: 'اسم المتجر',
      phone: 'الهاتف',
      nationalId: 'الرقم القومي',
      username: 'اسم الدخول',
      password: 'كلمة المرور',
      address: 'العنوان',
      returnsAddress: 'عنوان تسليم المرتجعات',
      allowOpen: 'السماح بفتح الشحنات',
      allowOpenYes: 'نعم',
      allowOpenNo: 'لا',
      nameArPh: 'مثال: أحمد محمد',
      nameEnPh: 'Ahmed Mohamed',
      storeNamePh: 'مثال: متجر السعادة',
      phonePh: '01012345678',
      nationalIdPh: '14 رقماً',
      usernamePh: 'username',
      passwordPh: '••••••••',
      addressPh: 'اسم الشارع، رقم المبنى، علامة مميزة...',
      returnsAddressPh: 'عنوان تسليم المرتجعات للعميل',
      submitClient: 'سجّل كعميل',
      submitCourier: 'سجّل كمندوب',
      reset: 'إلغاء',
      governorates: company.governorates.ar,
      errors: {
        nameAr: 'اكتب الاسم.',
        nameEn: 'اكتب الاسم بالإنجليزية بحروف صحيحة.',
        phone: 'اكتب رقم هاتف صحيح.',
        nationalId: 'الرقم القومي يجب أن يكون ١٤ رقماً.',
        username: 'اكتب اسم دخول من ٣ أحرف على الأقل بدون مسافات.',
        password: 'كلمة المرور ٦ أحرف على الأقل.',
      },
      successTitle: 'تم استلام بيانات التسجيل',
      successBody: 'لم تُرسل كلمة المرور إلى أي جهة. افتح واتساب أو البريد لإيصال البيانات.',
      whatsapp: 'إرسال عبر واتساب',
      emailCta: 'إرسال عبر البريد',
      edit: 'تعديل البيانات',
      studioEmail: company.contact.email?.trim() ?? '',
      whatsappPhone: company.contact.whatsapp?.trim() ?? '',
      callLabel: 'اتصل بنا',
      callPhone: {
        display: company.contact.phone?.display?.trim() ?? '',
        href: company.contact.phone?.href?.trim() ?? '',
      },
      reachTitle: 'أو تواصل معنا مباشرة',
      whatsappLabel: 'واتساب',
      emailLabel: 'البريد الإلكتروني',
    },
    login: {
      title: 'تسجيل الدخول',
      email: 'البريد الإلكتروني أو الهاتف المحمول',
      emailPh: 'name@example.com',
      password: 'كلمة المرور',
      passwordPh: 'كلمة المرور',
      submit: 'تسجيل الدخول',
      error: 'تحقق من البريد وكلمة المرور.',
    },
    footer: {
      blurb: 'حلول شحن موثوقة.',
      linksTitle: 'روابط سريعة',
      contactTitle: 'تواصل معنا',
      socialTitle: 'تابعنا',
      appsTitle: 'حمّل التطبيق',
      social: (company.contact.social ?? [])
        .filter((item) => Boolean(item.href?.trim()))
        .map((item) => {
          const meta = SOCIAL_META[item.id]
          return {
            id: item.id,
            label: meta.label.ar,
            href: item.href!.trim(),
            icon: meta.icon,
          }
        }),
      rights: `© 2026 ${brandName} — جميع الحقوق محفوظة`,
    },
  }
}

function buildEn(company: CompanyConfig): ReturnType<typeof buildAr> {
  const brandName = company.brand.name.en
  const navLinks = [
    { href: '#preview', label: 'Track shipment' },
    { href: '#process', label: 'How it works' },
    { href: '#why', label: 'Features' },
    { href: '#services', label: 'Services' },
    { href: '#work', label: 'About' },
    { href: '#contact', label: 'Contact' },
    { href: '#register', label: 'Register' },
  ]

  return {
    meta: {
      title: `${brandName} — We deliver your business everywhere`,
    },
    nav: {
      skip: 'Skip to content',
      links: navLinks,
      start: 'System login',
      login: 'System login',
      menu: 'Menu',
      close: 'Close',
      brand: brandName,
      langAr: 'ع',
      langEn: 'EN',
      langArLabel: 'العربية',
      langEnLabel: 'English',
    },
    hero: {
      badge: 'Shipping and delivery across every governorate',
      titleLead: 'We deliver your business',
      titleAccent: 'everywhere',
      lede: 'Track your shipment, talk to us, and start shipping in a few simple steps.',
      primary: 'Track now',
      secondary: 'Register as a client',
      courierCta: 'Register as a courier',
      apps: {
        title: company.apps?.title?.en ?? `${brandName} App`,
        androidSub: 'Get it on',
        androidLabel: 'Google Play',
        iosSub: 'Download on',
        iosLabel: 'App Store',
        androidHref: company.apps?.androidHref?.trim() || undefined,
        iosHref: company.apps?.iosHref?.trim() || undefined,
      },
      assurances: ['Parcel safety guaranteed', 'On-time pickup and delivery', 'Instant cash collection'],
      console: {
        badge: 'Product preview',
        title: 'Live shipment tracking',
        lede: 'Enter the waybill or phone number to follow the shipment',
        waybillLabel: 'Waybill or phone number',
        sample: 'VS-0482-7731',
        stages: ['Received', 'Out for delivery', 'On the way', 'Delivered'],
        placeholder: 'Enter waybill or phone number...',
        action: 'Track now',
      },
    },
    stats: [
      ...(company.heroStats[0]?.value?.trim()
        ? [{ value: company.heroStats[0].value.trim(), label: 'Shipments delivered', icon: 'box' as const }]
        : []),
      { value: company.slaRate?.trim() || '99.4%', label: 'Delivered on time', icon: 'clock' as const },
      ...(company.heroStats[1]?.value?.trim()
        ? [{ value: company.heroStats[1].value.trim(), label: 'Stores and merchant partners', icon: 'users' as const }]
        : []),
      { value: '24/7', label: 'Tracking and support', icon: 'headset' as const },
    ],
    process: {
      eyebrow: 'How it works',
      title: 'Easy shipping in 4 simple steps',
      lede: 'We designed the shipping system to stay simple for you and for your customers.',
      steps: [
        {
          n: '1',
          title: 'Create your client account',
          body: 'Open a client account in one minute, with nothing complicated.',
        },
        {
          n: '2',
          title: 'Pickup at your door',
          body: 'We collect parcels from your store or warehouse at the agreed time.',
        },
        {
          n: '3',
          title: 'Live shipment tracking',
          body: 'Follow the route and delivery updates as they happen.',
        },
        {
          n: '4',
          title: 'Delivery and payouts',
          body: 'We deliver to the customer and transfer what you are owed, on time.',
        },
      ],
    },
    preview: {
      eyebrow: 'Tracking',
      title: 'Where is your shipment?',
      lede: 'Enter the waybill number or shipment phone number to see the route and current status.',
      fieldLabel: 'Track a local shipment',
      placeholder: 'Enter waybill number or shipment phone...',
      button: 'Track now',
      error: 'Enter a waybill or phone number.',
      notFoundWaybill: 'No shipment was found with this waybill number.',
      notFoundPhone: 'No active shipments found for this phone (delivered shipments hide after 24 hours).',
      resultLabel: 'Shipment status',
      stages: ['Waiting for approval', 'Shipping warehouse', 'Out for delivery', 'Delivered'],
      senderLabel: 'Sender',
      recipientLabel: 'Recipient',
      addressLabel: 'Address',
      contentLabel: 'Shipment contents',
      quantityLabel: 'Quantity',
      totalLabel: 'Shipment total',
      privacyTitle: 'Shipment privacy protection',
      privacyBody: 'Enter the last 4 digits of the shipment phone number to view full details.',
      last4Placeholder: 'Last 4 digits',
      verifyButton: 'Unlock details',
      verifyError: 'The last 4 digits do not match the shipment phone number.',
      verifiedBadge: 'Privacy verified',
      shipmentsFoundLabel: 'Shipments for this phone number',
      deliveredHint: 'Delivered shipments remain visible for 24 hours after delivery.',
      empty: 'Enter a waybill or phone number to see the shipment route and status here.',
    },
    why: {
      eyebrow: 'Why we are the better choice',
      title: 'Features that help your business grow',
      lede: 'Tools and services that make shipping simple, fast, and reliable.',
      coverageUnit: 'governorates',
      points: [
        {
          title: 'Fast, accurate delivery',
          body: 'We arrive in the promised window, so you and your customers get a smooth delivery.',
        },
        {
          title: 'Live tracking',
          body: 'See the route and status updates from any device, in one tap.',
        },
        {
          title: 'Full parcel protection',
          body: 'Careful handling and secure packing so products arrive as they left.',
        },
        {
          title: 'Regular cash collection',
          body: 'Cash on delivery is collected and transferred to you quickly and accurately.',
        },
        {
          title: 'Coverage across regions',
          body: 'A wide network that reaches cities and governorates.',
        },
        {
          title: 'Support around the clock',
          body: 'A team ready to help and answer questions as they come in.',
        },
      ],
    },
    services: {
      eyebrow: 'Logistics services',
      title: 'Shipping that fits what you need',
      lede: 'Whether you run a large store or ship on a schedule, there is a service that fits.',
      featured: {
        id: 'ecommerce',
        icon: 'box' as const,
        tag: 'Most requested',
        title: 'E-commerce shipping',
        body: 'Pickup from your store, fast delivery, cash collection, and easy returns.',
        metrics: [
          { value: '24h', label: 'Rapid doorstep pickup' },
          { value: 'COD', label: 'Automated cash collection' },
        ],
      },
      items: company.services.map((item) => ({
        id: item.id,
        icon: item.icon,
        tag: item.tag?.en ?? '',
        title: item.title.en,
        body: item.body.en,
      })),
    },
    work: {
      eyebrow: 'About',
      title: 'Logistics, handled with care',
      lede: 'Flexible shipping and clear tracking that help our customers grow with confidence.',
      panel: 'Your trusted logistics partner',
      items: [
        { title: 'Strict pickup and delivery times' },
        { title: 'Full protection for every parcel' },
        { title: 'Clear prices, with no hidden fees' },
      ],
    },
    contact: {
      eyebrow: 'Join as a shipping partner',
      title: `Register with ${brandName}`,
      lede: 'Choose your account type and submit your details so our team can activate your account.',
      tabs: {
        client: 'Register as a client',
        courier: 'Register as a courier',
      },
      nameAr: 'Name',
      nameEn: 'Name in English',
      storeName: 'Store name',
      phone: 'Phone',
      nationalId: 'National ID',
      username: 'Username',
      password: 'Password',
      address: 'Address',
      returnsAddress: 'Returns delivery address',
      allowOpen: 'Allow opening shipments',
      allowOpenYes: 'Yes',
      allowOpenNo: 'No',
      nameArPh: 'Example: Ahmed Mohamed',
      nameEnPh: 'Ahmed Mohamed',
      storeNamePh: 'Example: Happiness Store',
      phonePh: '01012345678',
      nationalIdPh: '14 digits',
      usernamePh: 'username',
      passwordPh: '••••••••',
      addressPh: 'Street, building, landmark...',
      returnsAddressPh: 'Where we deliver returns',
      submitClient: 'Register as a client',
      submitCourier: 'Register as a courier',
      reset: 'Clear',
      governorates: company.governorates.en,
      errors: {
        nameAr: 'Enter your name.',
        nameEn: 'Enter a valid English name.',
        phone: 'Enter a valid phone number.',
        nationalId: 'National ID must be 14 digits.',
        username: 'Use a username of at least 3 characters, with no spaces.',
        password: 'Use at least 6 characters.',
      },
      successTitle: 'Registration details received',
      successBody: 'The password was not sent anywhere. Open WhatsApp or email to deliver the details.',
      whatsapp: 'Send on WhatsApp',
      emailCta: 'Send by email',
      edit: 'Edit details',
      studioEmail: company.contact.email?.trim() ?? '',
      whatsappPhone: company.contact.whatsapp?.trim() ?? '',
      callLabel: 'Call us',
      callPhone: {
        display: company.contact.phone?.display?.trim() ?? '',
        href: company.contact.phone?.href?.trim() ?? '',
      },
      reachTitle: 'Or reach us directly',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Email',
    },
    login: {
      title: 'Sign in',
      email: 'Email or mobile number',
      emailPh: 'name@example.com',
      password: 'Password',
      passwordPh: 'Password',
      submit: 'Sign in',
      error: 'Check the email and password.',
    },
    footer: {
      blurb: 'Reliable shipping.',
      linksTitle: 'Quick links',
      contactTitle: 'Get in touch',
      socialTitle: 'Follow us',
      appsTitle: 'Download app',
      social: (company.contact.social ?? [])
        .filter((item) => Boolean(item.href?.trim()))
        .map((item) => {
          const meta = SOCIAL_META[item.id]
          return {
            id: item.id,
            label: meta.label.en,
            href: item.href!.trim(),
            icon: meta.icon,
          }
        }),
      rights: `© 2026 ${brandName} — All rights reserved`,
    },
  }
}

export function buildContent(company: CompanyConfig) {
  return {
    ar: buildAr(company),
    en: buildEn(company),
  }
}

export function getCopy(lang: Lang, company: CompanyConfig = defaultCompanyConfig) {
  return lang === 'ar' ? buildAr(company) : buildEn(company)
}

export type Copy = ReturnType<typeof buildAr>

export function displayFont(lang: Lang) {
  return lang === 'en' ? 'font-display tracking-tight leading-[1.1]' : 'leading-[1.35]'
}

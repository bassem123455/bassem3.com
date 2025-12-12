// JavaScript code here

const i18n = new I18Next({
    lng: 'ar', // لغة المستخدم الافتراضية
    resources: {
      ar: {
        translation: {
          'welcome': 'مرحبًا بكم في موقعنا الإلكتروني!',
          'products': 'المنتجات',
          'about': 'عنّا',
          'contact': 'اتصل بنا'
        }
      },
      en: {
        translation: {
          'welcome': 'Welcome to our website!',
          'products': 'Products',
          'about': 'About Us',
          'contact': 'Contact Us'
        }
      }
    }
  });
   i18n.t('welcome'); // ترجمة "welcome" إلى اللغة الحالية للمستخدم



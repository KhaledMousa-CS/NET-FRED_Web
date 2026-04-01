# NetFred Frontend

<div align="center">
  <img src="public/logo.png" alt="NetFred Logo" width="200"/>
  
  <h3>🛡️ نظام حماية متكامل للخصوصية والأمان على الإنترنت</h3>
  
  [![Angular](https://img.shields.io/badge/Angular-18-DD0031?logo=angular)](https://angular.io/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?logo=typescript)](https://www.typescriptlang.org/)
  [![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
</div>

---

## 📖 نبذة عن المشروع

NetFred هو نظام حماية متكامل يجمع بين:
- 🔒 **إخفاء الهوية الكامل**: تغيير عنوان MAC و IP تلقائياً
- 🧠 **كشف التتبع الذكي**: نظام AI لكشف محاولات التتبع
- 🛡️ **تحليل سمعة السيرفرات**: فحص الوجهات قبل الاتصال
- 🤖 **استجابة تلقائية**: اتخاذ قرارات أمنية فورية
- 📊 **لوحة تحكم متقدمة**: مراقبة شاملة لحالة الأمان

---

## 🚀 البدء السريع

### المتطلبات
- Node.js (v18 أو أحدث)
- npm (v9 أو أحدث)
- Angular CLI (v18)

### التثبيت

```bash
# 1. Clone المشروع
git clone https://github.com/netfred/netfred-frontend.git
cd netfred-frontend

# 2. تثبيت Dependencies
npm install

# 3. تشغيل Development Server
npm start
```

افتح المتصفح على: `http://localhost:4200`

---

## 📂 هيكل المشروع

```
netfred-frontend/
├── src/
│   ├── app/
│   │   ├── components/          # Reusable Components
│   │   │   ├── feature-card/
│   │   │   ├── footer/
│   │   │   ├── hero-section/
│   │   │   ├── navbar/
│   │   │   └── team-member/
│   │   ├── pages/              # Page Components
│   │   │   ├── home/
│   │   │   ├── features/
│   │   │   ├── download/
│   │   │   ├── team/
│   │   │   ├── contact/
│   │   │   └── chat/
│   │   ├── services/           # Services
│   │   │   ├── chatbot.service.ts
│   │   │   └── contact.service.ts
│   │   ├── app.component.*
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── public/                     # Static Assets
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🛠️ الأوامر المتاحة

```bash
# تشغيل Development Server
npm start
# أو
ng serve

# Build للإنتاج
npm run build
# أو
ng build

# تشغيل الاختبارات
npm test
# أو
ng test

# Build مع مراقبة التغييرات
npm run watch
# أو
ng build --watch
```

---

## 🎨 المميزات التقنية

### التقنيات المستخدمة
- **Angular 18**: أحدث إصدار مع Standalone Components
- **TypeScript 5.4**: Type safety كامل
- **SCSS**: Styling متقدم
- **RxJS**: Reactive programming
- **Font Awesome**: أيقونات احترافية
- **Cairo Font**: خط عربي احترافي

### المميزات
- ✅ Standalone Components (بدون NgModules)
- ✅ Lazy Loading للصفحات
- ✅ RTL Support كامل
- ✅ Responsive Design
- ✅ Dark Theme
- ✅ Animations متقدمة
- ✅ SEO Optimized
- ✅ Accessibility (a11y)

---

## 📄 الصفحات

| الصفحة | المسار | الوصف |
|--------|--------|-------|
| الرئيسية | `/home` | الصفحة الرئيسية مع Hero Section |
| المميزات | `/features` | شرح تفصيلي للمميزات |
| التحميل | `/download` | تحميل النظام لأنظمة التشغيل المختلفة |
| الفريق | `/team` | أعضاء الفريق |
| تواصل معنا | `/contact` | نموذج التواصل |
| الشات بوت | `/chat` | مساعد ذكي للإجابة على الأسئلة |

---

## 🎯 الفئة المستهدفة

1. **المستخدمين العاديين**: حماية تلقائية من النصب والتتبع
2. **خبراء الأمن السيبراني**: أدوات متقدمة للاختبار والتحليل
3. **الصحفيين والنشطاء**: حماية كاملة للخصوصية والهوية

---

## 🤝 المساهمة

نرحب بجميع المساهمات! للمساهمة:

1. Fork المشروع
2. أنشئ branch جديد (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push للـ branch (`git push origin feature/AmazingFeature`)
5. افتح Pull Request

---

## 📞 التواصل

- **Email**: support@netfred.com
- **GitHub**: [@netfred](https://github.com/netfred)
- **Telegram**: [@netfred](https://t.me/netfred)
- **Discord**: [discord.gg/netfred](https://discord.gg/netfred)

---

## 📜 الترخيص

هذا المشروع مرخص تحت [MIT License](LICENSE) - مفتوح المصدر ومجاني للاستخدام.

---

## 🌟 دعم المشروع

إذا أعجبك المشروع:
- ⭐ ضع نجمة على GitHub
- 🔄 شارك المشروع مع أصدقائك
- 🐛 أبلغ عن أي مشاكل
- 💡 اقترح مميزات جديدة

---

<div align="center">
  <p>صُنع بـ ❤️ من فريق NetFred</p>
  <p>© 2024 NetFred. جميع الحقوق محفوظة.</p>
</div>
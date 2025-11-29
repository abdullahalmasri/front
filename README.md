# HWKM Angular Application

تم تحويل المشروع من HTML/JavaScript إلى Angular بنجاح.

## المميزات

- ✅ تم تحويل جميع صفحات HTML إلى Angular Components
- ✅ تم الحفاظ على جميع البيانات والوظائف JavaScript
- ✅ تم الحفاظ على جميع ملفات CSS كما هي
- ✅ تم إنشاء Services للترجمة والبيانات
- ✅ تم إنشاء Shared Components (Header, Sidebar, Footer)
- ✅ تم إعداد Routing للتنقل بين الصفحات
- ✅ تم الحفاظ على جميع الصور والموارد

## البنية

```
src/
├── app/
│   ├── components/          # المكونات المشتركة
│   │   ├── header/
│   │   ├── sidebar/
│   │   └── footer/
│   ├── pages/               # صفحات التطبيق
│   │   ├── home/
│   │   ├── login/
│   │   ├── users/
│   │   ├── governance/
│   │   ├── general-assembly/
│   │   ├── board-directors/
│   │   ├── committees/
│   │   ├── internal-audit/
│   │   ├── compliance-risks/
│   │   ├── consultations/
│   │   ├── company-settings/
│   │   └── settings/
│   ├── services/             # الخدمات
│   │   ├── translation.ts   # خدمة الترجمة
│   │   └── data.ts          # خدمة البيانات والوظائف المساعدة
│   ├── app.ts               # المكون الرئيسي
│   ├── app.routes.ts        # Routes
│   └── app.config.ts        # إعدادات التطبيق
├── assets/                  # الموارد (صور، ملفات)
└── styles.css              # جميع أنماط CSS الأصلية
```

## التشغيل

```bash
# تثبيت المكتبات
npm install

# تشغيل التطبيق في وضع التطوير
npm start
# أو
ng serve

# بناء التطبيق للإنتاج
npm run build
# أو
ng build
```

## الصفحات المتاحة

- `/login` - تسجيل الدخول
- `/home` - الرئيسية
- `/company-settings` - إعدادات الشركة
- `/users` - المستخدمين
- `/governance` - الحوكمة
- `/general-assembly` - الجمعية العامة
- `/board-directors` - مجلس الإدارة
- `/committees` - اللجان
- `/internal-audit` - المراجع الداخلية
- `/compliance-risks` - الالتزام والمخاطر
- `/consultations` - الاستشارات
- `/settings` - الإعدادات

## ملاحظات

- جميع البيانات محفوظة في localStorage كما في النسخة الأصلية
- جميع وظائف JavaScript تم تحويلها إلى Angular Services و Components
- CSS الأصلي محفوظ بالكامل في `src/styles.css`
- الصور موجودة في `src/assets/`

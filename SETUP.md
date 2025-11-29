# كيفية تشغيل التطبيق محلياً

## المتطلبات الأساسية

1. **Node.js** - الإصدار 18 أو أحدث
   - تحقق من الإصدار: `node --version`
   - تحميل من: https://nodejs.org/

2. **npm** - يأتي مع Node.js
   - تحقق من الإصدار: `npm --version`

## خطوات التشغيل

### 1. تثبيت المكتبات

افتح Terminal في مجلد المشروع وقم بتشغيل:

```bash
npm install
```

هذا الأمر سيقوم بتثبيت جميع المكتبات المطلوبة المذكورة في `package.json`.

### 2. تشغيل التطبيق في وضع التطوير

بعد اكتمال التثبيت، قم بتشغيل:

```bash
npm start
```

أو:

```bash
ng serve
```

### 3. الوصول للتطبيق

بعد تشغيل الأمر، سترى رسالة مثل:

```
✔ Browser application bundle generation complete.
Initial chunk files   | Names         |  Size
...
** Angular Live Development Server is listening on localhost:4200 **
```

افتح المتصفح وانتقل إلى:

```
http://localhost:4200
```

أو:

```
http://localhost:4200/#/login
```

## الأوامر المتاحة

### تشغيل التطبيق
```bash
npm start
# أو
ng serve
```

### تشغيل مع فتح المتصفح تلقائياً
```bash
ng serve --open
```

### تشغيل على منفذ مختلف
```bash
ng serve --port 4201
```

### بناء التطبيق للإنتاج
```bash
npm run build
# أو
ng build
```

الملفات المبنية ستكون في مجلد `dist/hwkm-angular/browser/`

### بناء مع مراقبة التغييرات
```bash
npm run watch
```

### تشغيل الاختبارات
```bash
npm test
```

## استكشاف الأخطاء

### مشكلة: `ng: command not found`
**الحل:** تأكد من تثبيت Angular CLI:
```bash
npm install -g @angular/cli
```

### مشكلة: Port 4200 مستخدم
**الحل:** استخدم منفذ آخر:
```bash
ng serve --port 4201
```

### مشكلة: أخطاء في التثبيت
**الحل:** احذف `node_modules` و `package-lock.json` وأعد التثبيت:
```bash
rm -rf node_modules package-lock.json
npm install
```

### مشكلة: الملفات لا تُحفظ
**الحل:** تأكد من أن التطبيق يعمل على `localhost` وليس `127.0.0.1` لأن `localStorage` قد لا يعمل بشكل صحيح على بعض الإعدادات.

## ملاحظات مهمة

1. **التخزين المحلي**: التطبيق يستخدم `localStorage` لحفظ الملفات والبيانات محلياً
2. **Hash Routing**: التطبيق يستخدم Hash routing (`#/home`) للعمل بدون باكتند
3. **Hot Reload**: أي تغيير في الكود سيتم تحديثه تلقائياً في المتصفح

## الصفحات المتاحة

- `/#/login` - تسجيل الدخول
- `/#/home` - الرئيسية
- `/#/company-settings` - إعدادات الشركة
- `/#/users` - المستخدمين
- `/#/governance` - الحوكمة
- `/#/general-assembly` - الجمعية العامة
- `/#/board-directors` - مجلس الإدارة
- `/#/committees` - اللجان
- `/#/internal-audit` - المراجع الداخلية
- `/#/compliance-risks` - الالتزام والمخاطر
- `/#/consultations` - الاستشارات
- `/#/settings` - الإعدادات

## معلومات إضافية

- **مجلد الكود**: `src/app/`
- **الملفات الثابتة**: `src/assets/`
- **الأنماط**: `src/styles.css`
- **البناء**: `dist/hwkm-angular/browser/`


# Nexus CRM — Next.js + TypeScript + Tailwind CSS

MC CRM — CRM frontend demo loyihasi. Next.js App Router, TypeScript va Tailwind CSS bilan modullarga ajratilgan.

## Sahifalar

- `/` — Dashboard, KPI, yo'nalishlar va so'nggi vazifalar
- `/login` — telefon + parol bilan kirish UI
- `/register` — ism, familiya, yo'nalish, telefon, parol bilan ro'yxatdan o'tish UI
- `/tasks` — vazifalar, statuslar, qidirish, filtr va demo vazifa yaratish
- `/directions/[name]` — har bir yo'nalishning vazifalari va KPI
- `/leads` — marketing lidlari, manba/status filtrlari va demo lid yaratish
- `/calls` — kiruvchi/chiquvchi qo'ng'iroqlar ro'yxati
- `/employees` — xodimlar ro'yxati, qidirish, filtr va demo xodim qo'shish
- `/handbook` — xodimlar uchun ichki qo'llanma
- `/reports` — haftalik/oylik hisobot UI va Telegram/Email yuborish tugmalari
- `/automation` — workflow qoidalari, Round-robin / workload-based taqsimlash, SLA va eskalatsiya, notification kanallari
- `/settings` — tashkilot va integratsiya sozlamalari

## Hozirgi holat va backend integratsiyasi

Bu to'liq frontend prototip. Ma'lumotlar demo arraylardan olinadi; ayrim qo'shish/filtrlash va tugma amallari brauzer ichida demo sifatida ishlaydi. Kirish/ro'yxatdan o'tish, Google OAuth, haqiqiy ma'lumotlarni saqlash, bir nechta foydalanuvchi o'rtasida sinxronlash, Telegram/SMS/Email jo'natish, SLA scheduler, Click/Payme webhook va haqiqiy avtomatik eskalatsiya hali backend endpointlarga ulanishi kerak.

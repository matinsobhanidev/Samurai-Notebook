<div align="center">

# Samurai Notebook

### The way of the brush

A samurai-inspired desktop notebook for organizing thoughts, ideas, and notes in a calm, focused workspace.

[فارسی](#فارسی) · [English](#english)

</div>

---

## English

### Overview

Samurai Notebook is a desktop note-taking application built with Electron. Its samurai-inspired interface combines a scroll-like writing space with shelves for organizing notes.

The application supports English and Persian interfaces, including right-to-left (RTL) and left-to-right (LTR) writing direction.

### Screenshots

| English interface | رابط فارسی |
|:---:|:---:|
| ![Samurai Notebook English interface](screenshots/samurai-notebook-en.jpg) | ![رابط فارسی Samurai Notebook](screenshots/samurai-notebook-fa.jpg) |

### Features

- **Note organization:** Create notes and organize them into shelves and sub-shelves.
- **Rich-text editor:** Format text with headings, paragraph styles, bold, italic, underline, strikethrough, colors, and highlighting.
- **Writing tools:** Add links, images, tables, dividers, lists, numbered lists, and checklists.
- **Paper styles:** Choose plain, lined, or grid paper, and adjust text size and line spacing.
- **Persian and English:** Switch the interface language and use RTL or LTR text direction.
- **Themes and animations:** Customize the appearance and animation settings.
- **Recycle bin:** Restore deleted notes or permanently delete them.
- **Local data:** Notes are stored locally on your computer.

### Built with

- Electron
- HTML
- CSS
- JavaScript
- electron-builder

### Installation

1. Open the [Releases](https://github.com/matinsobhanidev/Samurai-Notebook/releases) page.
2. Download the latest `Samurai-Notebook-Setup-<version>.exe` installer.
3. Run the installer and follow the setup instructions.
4. Launch Samurai Notebook from the Start menu or desktop shortcut.

> The installer is intended for 64-bit Windows. If no release is available yet, the installer has not been published.

### Run from source

**Requirements:** Node.js 18 or later and npm.

```bash
git clone https://github.com/matinsobhanidev/Samurai-Notebook.git
cd Samurai-Notebook
npm install
npm start
```

### Build the Windows installer

Run these commands on Windows:

```bash
npm install
npm run dist
```

The installer will be generated in the `dist` directory. The current project configuration names it:

```text
dist/Samurai-Notebook-Setup-3.2.0.exe
```

### Data and privacy

Samurai Notebook stores notes locally on the device using Electron's application data directory (`samurai-notes.json`). The project does not currently document cloud synchronization.

### License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## فارسی

### معرفی

Samurai Notebook یک برنامه دسکتاپ یادداشت‌برداری است که با Electron ساخته شده است. این برنامه با الهام از فرهنگ و زیبایی‌شناسی سامورایی، محیطی شبیه طومار برای نوشتن و قفسه‌هایی برای دسته‌بندی یادداشت‌ها فراهم می‌کند.

برنامه از رابط فارسی و انگلیسی و همچنین نوشتار راست‌چین و چپ‌چین پشتیبانی می‌کند.

### تصاویر برنامه

| رابط انگلیسی | رابط فارسی |
|:---:|:---:|
| ![رابط انگلیسی Samurai Notebook](screenshots/samurai-notebook-en.jpg) | ![رابط فارسی Samurai Notebook](screenshots/samurai-notebook-fa.jpg) |

### امکانات

- **مدیریت یادداشت‌ها:** ساخت یادداشت و دسته‌بندی آن‌ها در قفسه‌ها و زیرقفسه‌ها.
- **ویرایشگر متن پیشرفته:** پشتیبانی از عنوان‌ها، سبک پاراگراف، ضخیم، مورب، زیرخط‌دار، خط‌خورده، رنگ متن و هایلایت.
- **ابزارهای نوشتاری:** افزودن لینک، تصویر، جدول، جداکننده، فهرست، فهرست شماره‌دار و چک‌لیست.
- **سبک‌های کاغذ:** انتخاب کاغذ ساده، خط‌دار یا شطرنجی و تنظیم اندازه متن و فاصله خطوط.
- **فارسی و انگلیسی:** تغییر زبان رابط کاربری و پشتیبانی از نوشتار راست‌چین و چپ‌چین.
- **شخصی‌سازی:** تغییر تم و تنظیمات انیمیشن.
- **سطل بازیافت:** بازگردانی یادداشت‌های حذف‌شده یا حذف دائمی آن‌ها.
- **ذخیره‌سازی محلی:** یادداشت‌ها روی دستگاه کاربر ذخیره می‌شوند.

### فناوری‌های استفاده‌شده

- Electron
- HTML
- CSS
- JavaScript
- electron-builder

### نصب برنامه

1. وارد صفحه [Releases](https://github.com/matinsobhanidev/Samurai-Notebook/releases) شوید.
2. آخرین فایل نصب با نام `Samurai-Notebook-Setup-<version>.exe` را دریافت کنید.
3. فایل نصب را اجرا و مراحل نصب را دنبال کنید.
4. برنامه را از منوی Start یا میانبر دسکتاپ اجرا کنید.

> فایل نصب برای ویندوز ۶۴ بیتی در نظر گرفته شده است. اگر هنوز Release منتشر نشده، فایل نصب هنوز در دسترس نیست.

### اجرای پروژه از روی سورس کد

**پیش‌نیازها:** نصب Node.js نسخه ۱۸ یا جدیدتر و npm.

```bash
git clone https://github.com/matinsobhanidev/Samurai-Notebook.git
cd Samurai-Notebook
npm install
npm start
```

### ساخت فایل نصب ویندوز

دستورهای زیر را در ویندوز اجرا کنید:

```bash
npm install
npm run dist
```

فایل نصب با توجه به تنظیمات فعلی پروژه در پوشه `dist` ساخته می‌شود:

```text
dist/Samurai-Notebook-Setup-3.2.0.exe
```

### اطلاعات و حریم خصوصی

یادداشت‌ها به‌صورت محلی و در پوشه اطلاعات برنامه Electron روی دستگاه ذخیره می‌شوند (`samurai-notes.json`). در نسخه فعلی، همگام‌سازی ابری مستند نشده است.

### مجوز انتشار

این پروژه تحت مجوز MIT منتشر شده است. برای اطلاعات بیشتر فایل [LICENSE](LICENSE) را مطالعه کنید.

---

<div align="center">

**Samurai Notebook — The way of the brush**

Made by **Matin Sobhani**

</div>

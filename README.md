<div align="center">

<img src="images/pocketdroid-android-emulator-windows.png" alt="PocketDroid, a free lightweight Android emulator for Windows 10 and 11, showing an Android 11 home screen with Google Play" width="100%">

# PocketDroid: lightweight Android emulator for Windows

**Run Android apps and install APK files on your Windows PC or laptop, in a clean phone-shaped window.**

[**Download for Windows**](https://github.com/mdraiyanuddinad65/PocketDroid/releases/latest/download/PocketDroid-Setup.exe) · [Website](https://mdraiyanuddinad65.github.io/PocketDroid/) · [All releases](https://github.com/mdraiyanuddinad65/PocketDroid/releases) · [FAQ](#frequently-asked-questions) · [বাংলা](#বাংলা)

</div>

## What is PocketDroid?

PocketDroid is a free Android emulator for Windows 10 and Windows 11. It runs a full Android 11 phone with the Google Play Store on a PC or laptop, and it installs APK files by drag and drop. It leaves out gaming extras and keeps to one job: running Android apps on a computer simply.

| | |
| --- | --- |
| **Platform** | Windows 10 and 11, 64-bit (Intel or AMD) |
| **Android version** | Android 11 (API 30) |
| **Google Play Store** | Included, sign in with your own Google account |
| **App files** | `.apk`, `.apks`, `.xapk`, `.apkm` |
| **App types** | x86, x86-64, 32-bit ARM and 64-bit ARM |
| **Price** | Free |
| **Latest version** | 1.0.3 |

## Features

- **Install APK files by drag and drop**, or double-click the file in Explorer
- **Google Play Store** built in
- **Phone-style design** with rounded icons, a dock, app search and gesture navigation
- **Quick start**: closing the window saves the phone, so the next start took 5 to 15 seconds on our test laptop
- **Turns by itself** when a game or video needs landscape
- **PC keyboard, mouse wheel and shared clipboard**, including Bangla and other non-English text
- **Your apps and files stay** when you update or uninstall PocketDroid

<p align="center">
  <img src="images/pocketdroid-home-screen.png" alt="PocketDroid home screen with app icons and dock on Windows" height="420">
  &nbsp;&nbsp;
  <img src="images/pocketdroid-landscape.png" alt="PocketDroid running Android settings in landscape on a PC" height="250">
</p>

## How to install PocketDroid

1. [Download **PocketDroid-Setup.exe**](https://github.com/mdraiyanuddinad65/PocketDroid/releases/latest/download/PocketDroid-Setup.exe) (109 MB) and open it.
2. If Windows shows "Unknown publisher", choose **More info**, then **Run anyway**. The installer is not code-signed yet. You can [check the file](#is-pocketdroid-safe) first.
3. Open PocketDroid, read Google's license and accept it. It then downloads Android from Google once, about 1.9 GB.
4. Wait for the first start, which takes a few minutes. Later starts are much faster.

To install an app, drop its APK file on the phone or open the Play Store.

## System requirements

| | Needed |
| --- | --- |
| Windows | 10 or 11, 64-bit |
| Processor | Intel or AMD with virtualization (VT-x or AMD-V) turned on |
| Memory | 8 GB or more; PocketDroid uses about 2.5 to 3.7 GB while it runs |
| Storage | 12 GB free |
| Internet | For the first setup |

### How to turn on virtualization

1. Open the Start menu and search for **Turn Windows features on or off**.
2. Tick **Windows Hypervisor Platform**, choose **OK** and restart the PC.
3. If PocketDroid still says virtualization is off, turn on **Intel VT-x** or **AMD SVM** in the BIOS.

## Shortcuts

| Action | Keys |
| --- | --- |
| Back | `Esc` or right-click |
| Home | `Home` |
| Scroll | Mouse wheel |
| Copy, cut, paste | `Ctrl` + `C` / `X` / `V` |
| Window size | `Ctrl` + `+` / `-` |
| Search apps | Start typing on the home screen |

## Frequently asked questions

### How do I install an APK on Windows?

Install PocketDroid, open it, and drag the APK file onto the phone window. The app appears on the home screen when it is installed. You can also double-click the APK file in Explorer.

### Is PocketDroid free?

Yes. PocketDroid is free to download and use.

### Does PocketDroid have the Google Play Store?

Yes. The Play Store is included. Sign in with your Google account to download apps.

### Can PocketDroid run on a low-end laptop?

It needs 8 GB of memory and a 64-bit processor with virtualization. On a laptop with an Intel Core i5-8365U and 16 GB of memory, scrolling ran at about 55 frames per second. Heavy 3D games need a stronger PC.

### Is PocketDroid an alternative to BlueStacks or NoxPlayer?

Yes, if you mainly want to install and use Android apps. PocketDroid has no gaming tools such as key mapping, macros or several phones at once. For those, a gaming emulator suits you better.

### Is PocketDroid safe?

PocketDroid needs no PocketDroid account and has no ads or tracking of its own. It contacts one server itself, Google's Android download server. Android, Google Play and the apps you install make their own connections, as on any phone.

To check that your download is the original file, run this in PowerShell and compare it with the SHA-256 on the [release page](https://github.com/mdraiyanuddinad65/PocketDroid/releases/latest):

```powershell
Get-FileHash .\PocketDroid-Setup.exe -Algorithm SHA256
```

### Why is a new phone slow at first?

Google updates its own apps during the first 10 to 15 minutes. Until that is done, apps can be slow or close by themselves.

### Does PocketDroid work on Mac, Linux or Windows on ARM?

No. It runs only on 64-bit Windows 10 and 11 with an Intel or AMD processor.

### Why does an app not work?

Some banking apps and games block emulators. Apps that need a SIM card, Bluetooth devices or a newer Android version than 11 will not work either.

## বাংলা

**PocketDroid** হলো Windows 10 ও 11-এর জন্য একটি ফ্রি ও হালকা Android emulator। এটি দিয়ে কম্পিউটার বা ল্যাপটপে Android অ্যাপ চালানো যায়, APK ফাইল টেনে এনে ইনস্টল করা যায়, আর Google Play Store ব্যবহার করা যায়।

**যেভাবে ইনস্টল করবেন**

1. [PocketDroid-Setup.exe ডাউনলোড করুন](https://github.com/mdraiyanuddinad65/PocketDroid/releases/latest/download/PocketDroid-Setup.exe) এবং খুলুন।
2. "Unknown publisher" দেখালে **More info**, তারপর **Run anyway** চাপুন।
3. অ্যাপ খুলে Google-এর লাইসেন্স মেনে নিন। প্রথমবার প্রায় 1.9 GB ডাউনলোড হবে।
4. APK ফাইল ফোনের উপর টেনে ছাড়ুন, অথবা Play Store থেকে অ্যাপ নিন।

কম্পিউটারে কমপক্ষে 8 GB RAM, 12 GB ফাঁকা জায়গা এবং virtualization চালু থাকতে হবে।

## Help

Something not working? [Open an issue](https://github.com/mdraiyanuddinad65/PocketDroid/issues) and say what you did and what happened. The error screen has a **Show the log file** button. The log can contain your Windows user name, so remove it before you attach the file.

## Legal

PocketDroid does not contain Google's Android image or engine. It downloads them from Google after you accept Google's license, which is written for developing and testing Android apps.

PocketDroid is an independent project. It is not made or endorsed by Google, Apple, BlueStacks or NoxPlayer. Android and Google Play are trademarks of Google LLC.

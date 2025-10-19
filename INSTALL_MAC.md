# Cara Install NoteLabs di macOS

NoteLabs adalah aplikasi notepad modern yang dibangun dengan Wails dan Go.

## Download & Extract

1. Download file `NoteLabs.zip` atau `NoteLabs.app`
2. Jika dalam format zip, extract terlebih dahulu

## Instalasi

### Opsi 1: Install ke Applications (Direkomendasikan)

1. Drag `NoteLabs.app` ke folder `/Applications`
2. Buka folder Applications
3. **Klik kanan** pada `NoteLabs.app` → pilih **"Open"** (jangan double-click)
4. Klik **"Open"** pada dialog konfirmasi
5. Aplikasi akan terbuka dan dapat digunakan

### Opsi 2: Menggunakan Terminal (Jika Opsi 1 Gagal)

1. Buka Terminal
2. Jalankan perintah berikut:

```bash
# Navigasi ke folder tempat NoteLabs.app berada
cd ~/Downloads  # atau folder lain tempat file berada

# Hapus atribut quarantine
xattr -cr NoteLabs.app

# Pindahkan ke Applications (opsional)
mv NoteLabs.app /Applications/

# Buka aplikasi
open /Applications/NoteLabs.app
```

### Opsi 3: Menggunakan Helper Script

Kami menyediakan script otomatis untuk mempermudah instalasi:

```bash
# Download dan jalankan helper script
chmod +x install_notelabs.sh
./install_notelabs.sh
```

## Troubleshooting

### Error: "NoteLabs.app is damaged and can't be opened"

**Penyebab:** macOS Gatekeeper memblokir aplikasi yang tidak signed

**Solusi:**
```bash
xattr -cr /Applications/NoteLabs.app
```

### Error: "NoteLabs.app cannot be opened because the developer cannot be verified"

**Solusi 1:** Klik kanan → Open (bukan double-click)

**Solusi 2:** Via System Settings
1. Buka System Settings → Privacy & Security
2. Scroll ke bawah, cari pesan tentang NoteLabs
3. Klik "Open Anyway"

### Aplikasi tidak bisa dibuka sama sekali

**Cek apakah Mac Anda kompatibel:**
- macOS 10.13 (High Sierra) atau lebih baru
- Intel atau Apple Silicon (M1/M2/M3)

**Reset semua atribut:**
```bash
sudo xattr -cr /Applications/NoteLabs.app
sudo chmod -R 755 /Applications/NoteLabs.app
```

## Uninstall

Untuk menghapus NoteLabs:

```bash
# Hapus aplikasi
rm -rf /Applications/NoteLabs.app

# Hapus preferences (opsional)
rm -rf ~/Library/Preferences/com.wails.NoteLabs.plist
```

## Informasi Teknis

- **Platform:** Universal Binary (Intel + Apple Silicon)
- **Minimum OS:** macOS 10.13 (High Sierra)
- **Framework:** Wails v2
- **Backend:** Go
- **Frontend:** JavaScript, HTML5, CSS3

## Keamanan

Aplikasi ini dibangun menggunakan framework Wails yang aman dan open-source. 
Karena aplikasi tidak signed dengan Apple Developer Certificate, macOS akan 
menampilkan peringatan keamanan saat pertama kali dibuka.

Ini adalah perilaku normal untuk aplikasi yang tidak didistribusikan melalui 
Mac App Store atau tidak memiliki Developer ID signature.

## Dukungan

Jika mengalami masalah:
1. Coba metode instalasi alternatif di atas
2. Pastikan macOS Anda up-to-date
3. Hubungi developer atau buat issue di repository

## Fitur Utama

### v2.0 Features
- 🎯 **Multi-Tab Support** - Buka banyak file sekaligus
- 💾 **Auto-Save** - Otomatis simpan ke temporary file
- 🔄 **Session Restoration** - Restore semua tab saat app dibuka kembali

### Fitur Lengkap
- New Tab, Open, Save, Save As, Close Tab
- Undo/Redo
- Find & Replace
- Word Wrap
- Font customization
- Zoom controls
- Status bar dengan informasi line/column
- Dan banyak lagi!

## Verifikasi Build

Untuk memverifikasi bahwa aplikasi adalah Universal Binary:

```bash
file /Applications/NoteLabs.app/Contents/MacOS/NoteLabs
# Output: Mach-O universal binary with 2 architectures: [x86_64] [arm64]

lipo -info /Applications/NoteLabs.app/Contents/MacOS/NoteLabs
# Output: Architectures in the fat file: x86_64 arm64
```

---

**NoteLabs v2.0** - Modern notepad untuk macOS

Developed by **ArtonLabs** (https://www.artonlabs.com/)


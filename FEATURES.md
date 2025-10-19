# NoteLabs - New Features Documentation

## Version 2.0.0 - Major Update

NoteLabs telah diperbarui dengan fitur-fitur baru yang powerful, mirip dengan Windows Notepad modern!

---

## 🎯 Fitur Baru Utama

### 1. Multi-Tab Support 📑

Sekarang Anda dapat membuka dan mengedit beberapa file sekaligus dalam tab yang berbeda!

**Cara Menggunakan:**
- **New Tab**: Tekan `Ctrl+T` atau klik tombol `+` di tab bar
- **Open in New Tab**: Tekan `Ctrl+O` atau File → Open in New Tab
- **Switch Tab**: Klik pada tab yang ingin Anda aktifkan
- **Close Tab**: Klik tombol `×` pada tab atau tekan `Ctrl+W`

**Fitur Tab:**
- ✓ Buka banyak file sekaligus
- ✓ Switch antar tab dengan mudah
- ✓ Setiap tab menunjukkan nama file dan status modified (•)
- ✓ Tab bar dengan scroll horizontal untuk banyak tab
- ✓ Tombol close di setiap tab
- ✓ Indikator tab aktif dengan highlight biru

### 2. Auto-Save to Temporary Files 💾

NoteLabs sekarang otomatis menyimpan pekerjaan Anda ke file temporary!

**Cara Kerja:**
- Setiap kali Anda mengetik, perubahan otomatis disimpan setelah 1 detik tidak mengetik
- File disimpan ke folder temporary di `~/.notelabs/temp/`
- Indikator "Auto-saved" muncul di status bar saat berhasil auto-save
- Tidak perlu khawatir kehilangan pekerjaan saat aplikasi crash!

**Keuntungan:**
- ✓ Perlindungan otomatis dari kehilangan data
- ✓ Tidak mengganggu workflow Anda
- ✓ Bekerja di background tanpa notifikasi yang mengganggu
- ✓ File temporary dibersihkan otomatis saat tidak dibutuhkan

### 3. Session Restoration 🔄

Aplikasi mengingat semua tab dan pekerjaan Anda!

**Cara Kerja:**
- Saat Anda menutup NoteLabs, session disimpan otomatis
- Saat membuka kembali, semua tab dan konten akan restored
- Termasuk file yang belum disave (Untitled)
- Posisi cursor juga diingat!

**Skenario Penggunaan:**
1. **Kerja Interrupted**: Tutup aplikasi kapan saja, buka lagi nanti, semua masih ada!
2. **Multiple Drafts**: Buat beberapa draft notes, semua tersimpan otomatis
3. **Power Failure**: Jika komputer mati tiba-tiba, pekerjaan Anda tetap aman

---

## 📋 Keyboard Shortcuts Baru

| Aksi | Shortcut |
|------|----------|
| New Tab | Ctrl+T |
| Close Tab | Ctrl+W |
| Open in New Tab | Ctrl+O |
| Save Current Tab | Ctrl+S |
| Save As | Ctrl+Shift+S |

---

## 🎨 UI/UX Improvements

### Tab Bar
- Modern tab design dengan rounded edges
- Tab aktif ditandai dengan border biru
- Tab dengan perubahan belum disimpan menunjukkan dot (•)
- Smooth hover effects
- Close button dengan hover effect merah

### Status Bar
- Tambahan indikator "Auto-saved" yang muncul sementara
- Menampilkan informasi tab aktif
- Tetap menampilkan line/column, zoom, dan encoding

### Auto-Save Indicator
- Muncul dengan smooth fade animation
- Warna hijau untuk menunjukkan berhasil
- Hilang otomatis setelah 2 detik
- Tidak mengganggu workflow

---

## 💡 Tips & Best Practices

### Multi-Tab Workflow

1. **Organizing Multiple Files**
   - Buka semua file yang berhubungan dalam tab berbeda
   - Switch antar tab untuk referensi atau compare
   - Setiap tab independen dengan undo/redo sendiri

2. **Working with Drafts**
   - Buat tab baru untuk setiap ide atau draft
   - Biarkan auto-save menjaga pekerjaan Anda
   - Save ke file permanent saat siap

3. **Efficient Editing**
   - Gunakan `Ctrl+T` untuk quick new tab
   - `Ctrl+W` untuk close tab yang sudah selesai
   - Tab akan diingat sampai Anda save atau close secara explicit

### Auto-Save Management

1. **Trust the Auto-Save**
   - Tidak perlu sering-sering `Ctrl+S` untuk draft
   - Auto-save bekerja setiap 1 detik setelah Anda berhenti mengetik
   - File temporary dijaga sampai Anda save ke lokasi permanent

2. **Permanent Save**
   - Gunakan `Ctrl+S` atau `Ctrl+Shift+S` untuk save ke file permanent
   - Auto-save hanya untuk recovery, bukan pengganti save
   - Save permanent saat pekerjaan selesai atau sebelum close app

3. **Session Persistence**
   - Tutup app kapan saja, work-in-progress tetap aman
   - Buka app lagi, lanjutkan tepat di mana Anda tinggalkan
   - Tabs, content, dan cursor position semua di-restore

---

## 🔧 Technical Details

### File Storage
- **Session File**: `~/.notelabs/session.json`
- **Temp Files**: `~/.notelabs/temp/[tab-id].txt`
- **Auto-cleanup**: Temp files untuk closed tabs dihapus otomatis

### Session Data Structure
Session menyimpan:
- Semua tab info (ID, filename, filepath, content)
- Status dirty (modified) untuk setiap tab
- Active tab ID
- Cursor position di setiap tab
- Timestamp last modified

### Auto-Save Timing
- **Debounce**: 1 detik setelah terakhir mengetik
- **On Tab Switch**: Content disave sebelum switch
- **On Close**: Session disave saat close tab atau exit app

---

## 🚀 Migration from v1.0

Jika Anda upgrade dari NoteLabs v1.0:

1. **Tidak Ada Data Loss**: Tab lama (jika ada) tetap aman
2. **New Features Auto-Active**: Multi-tab dan auto-save langsung bekerja
3. **Backward Compatible**: Semua shortcut lama masih berfungsi
4. **File Format**: Tetap menggunakan text files biasa

---

## 🐛 Troubleshooting

### "Tab Tidak Muncul Setelah Restart"
- Cek folder `~/.notelabs/` ada dan writable
- Session file mungkin corrupt, akan create new session
- Temp files mungkin dihapus manual, akan create new

### "Auto-Save Tidak Bekerja"
- Pastikan `~/.notelabs/temp/` folder ada
- Cek permissions folder (harus writable)
- Auto-save indicator harus muncul setelah 1 detik mengetik

### "Terlalu Banyak Tab Terbuka"
- Gunakan `Ctrl+W` untuk close tab yang tidak digunakan
- Tab bar bisa di-scroll horizontal
- Semua tab tetap di-maintain sampai explicitly closed

### "Session Tidak Restored"
- Cek `~/.notelabs/session.json` exists
- File mungkin corrupt, akan create fresh session
- Previous session backup otomatis dibuat

---

## 📖 Related Documentation

- `README.md` - Overview dan installation
- `USAGE.md` - User guide lengkap
- `QUICKSTART.md` - Quick start guide
- `BUILD.md` - Build instructions

---

## 🎉 Selamat Menikmati NoteLabs v2.0!

Dengan multi-tab dan auto-save, NoteLabs sekarang lebih powerful dan aman untuk semua pekerjaan text editing Anda!

**Feedback & Issues**: Silakan laporkan bug atau request fitur di repository project.

Developed by **ArtonLabs** (https://www.artonlabs.com/)

© 2025 ArtonLabs - Built with ❤️ using Wails and Go


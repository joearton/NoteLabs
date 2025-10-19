# Build Instructions for NoteLabs

This document provides detailed instructions for building NoteLabs on different platforms.

## Prerequisites

### All Platforms
1. **Go**: Version 1.18 or later
   ```bash
   go version
   ```

2. **Node.js**: Version 15 or later
   ```bash
   node --version
   npm --version
   ```

3. **Wails CLI**: Latest version
   ```bash
   go install github.com/wailsapp/wails/v2/cmd/wails@latest
   ```

### macOS Specific
- Xcode Command Line Tools
  ```bash
  xcode-select --install
  ```

### Windows Specific
- WebView2 Runtime (usually pre-installed on Windows 10/11)
- Download from: https://developer.microsoft.com/en-us/microsoft-edge/webview2/

### Linux Specific
Required packages (Ubuntu/Debian):
```bash
sudo apt install gcc libgtk-3-dev libwebkit2gtk-4.0-dev
```

Required packages (Fedora/RHEL):
```bash
sudo dnf install gcc gtk3-devel webkit2gtk3-devel
```

## Development

### 1. Install Dependencies

First, install the frontend dependencies:
```bash
cd frontend
npm install
cd ..
```

### 2. Run Development Server

```bash
wails dev
```

This will:
- Start the frontend development server with hot reload
- Launch the application window
- Enable auto-reload on code changes
- Provide debug console access

## Production Build

### macOS

#### Universal Binary (Apple Silicon + Intel)
```bash
wails build -platform darwin/universal
```

#### Apple Silicon Only
```bash
wails build -platform darwin/arm64
```

#### Intel Only
```bash
wails build -platform darwin/amd64
```

The `.app` bundle will be created in `build/bin/NoteLabs.app`

#### Creating DMG Installer
```bash
# Using create-dmg (install with: brew install create-dmg)
create-dmg \
  --volname "NoteLabs Installer" \
  --window-pos 200 120 \
  --window-size 600 400 \
  --icon-size 100 \
  --icon "NoteLabs.app" 175 120 \
  --hide-extension "NoteLabs.app" \
  --app-drop-link 425 120 \
  "NoteLabs-Installer.dmg" \
  "build/bin/"
```

### Windows

#### Standard Build
```bash
wails build
```

#### With Console (for debugging)
```bash
wails build -debug
```

#### Optimized Build (smaller size)
```bash
wails build -ldflags "-s -w"
```

The `.exe` file will be created in `build/bin/NoteLabs.exe`

#### Creating Windows Installer
The project includes NSIS configuration in `build/windows/installer/`.

To build installer:
```bash
wails build -nsis
```

### Linux

#### Standard Build
```bash
wails build
```

#### Static Build (more portable)
```bash
wails build -tags static
```

The binary will be created in `build/bin/NoteLabs`

#### Creating AppImage
```bash
# After building, use appimagetool
# Download from https://github.com/AppImage/AppImageKit/releases
./appimagetool-x86_64.AppImage build/bin/ NoteLabs.AppImage
```

## Build Options

### Common Build Flags

```bash
# Debug build with DevTools
wails build -debug

# Skip frontend build (use existing dist)
wails build -skipbindings

# Clean build (remove previous build artifacts)
wails build -clean

# Specify output directory
wails build -o ./dist

# Minimize binary size
wails build -ldflags "-s -w"

# Build with upx compression (requires upx installed)
wails build -upx

# Build for specific platform
wails build -platform darwin/amd64
wails build -platform windows/amd64
wails build -platform linux/amd64
```

### Platform Options

Available platform targets:
- `darwin/amd64` - macOS Intel
- `darwin/arm64` - macOS Apple Silicon
- `darwin/universal` - macOS Universal Binary
- `windows/amd64` - Windows 64-bit
- `windows/arm64` - Windows ARM64
- `linux/amd64` - Linux 64-bit
- `linux/arm64` - Linux ARM64

## Build Size Optimization

### 1. Minimize Go Binary
```bash
wails build -ldflags "-s -w"
```
- `-s`: Omit symbol table
- `-w`: Omit DWARF debug info

### 2. Use UPX Compression
```bash
# Install UPX first
# macOS: brew install upx
# Linux: apt install upx-ucl
# Windows: Download from https://upx.github.io/

wails build -upx
```

### 3. Optimize Frontend Assets
Before building, optimize frontend:
```bash
cd frontend
npm run build -- --minify
cd ..
```

## Cross-Platform Builds

### From macOS

Build for Windows:
```bash
wails build -platform windows/amd64
```

Build for Linux:
```bash
wails build -platform linux/amd64
```

### From Linux

Build for Windows:
```bash
# Install mingw-w64 first
# Ubuntu: sudo apt install mingw-w64
wails build -platform windows/amd64
```

Build for macOS:
```bash
# Requires osxcross - complex setup
# See: https://github.com/tpoechtrager/osxcross
```

### From Windows

Build for Linux (using WSL):
```bash
wsl -- wails build -platform linux/amd64
```

## Troubleshooting

### Build Fails on macOS
```bash
# Clear Wails build cache
rm -rf build/bin
rm -rf frontend/dist

# Reinstall dependencies
cd frontend
rm -rf node_modules
npm install
cd ..

# Try building again
wails build
```

### Build Fails on Windows
```powershell
# Clear build cache
Remove-Item -Recurse -Force build\bin
Remove-Item -Recurse -Force frontend\dist

# Reinstall dependencies
cd frontend
Remove-Item -Recurse -Force node_modules
npm install
cd ..

# Try building again
wails build
```

### Frontend Build Issues
```bash
# Update Wails CLI
go install github.com/wailsapp/wails/v2/cmd/wails@latest

# Rebuild bindings
wails generate bindings

# Clean and rebuild
wails build -clean
```

### Runtime Errors
```bash
# Build with debug mode
wails build -debug

# Run from terminal to see logs
./build/bin/NoteLabs
```

## Verification

After building, verify the application:

### macOS
```bash
open build/bin/NoteLabs.app
```

### Windows
```bash
.\build\bin\NoteLabs.exe
```

### Linux
```bash
./build/bin/NoteLabs
```

## Distribution

### Code Signing (macOS)
```bash
codesign -s "Developer ID Application: YOUR_NAME" build/bin/NoteLabs.app
```

### Notarization (macOS)
```bash
# Create zip
ditto -c -k --keepParent build/bin/NoteLabs.app NoteLabs.zip

# Submit for notarization
xcrun notarytool submit NoteLabs.zip \
  --apple-id "your@email.com" \
  --password "app-specific-password" \
  --team-id "TEAM_ID"
```

### Code Signing (Windows)
```bash
signtool sign /f certificate.pfx /p password /t http://timestamp.digicert.com build\bin\NoteLabs.exe
```

## Continuous Integration

Example GitHub Actions workflow is available in `.github/workflows/build.yml` (create if needed).

## Performance Tips

1. **Use Release Builds**: Always use production builds for distribution
2. **Enable Optimizations**: Use `-ldflags "-s -w"` for smaller binaries
3. **Minimize Assets**: Compress images and remove unused fonts
4. **Test on Target Platform**: Always test builds on the target OS

## Support

For build issues:
1. Check Wails documentation: https://wails.io
2. Search Wails GitHub issues
3. Ask in Wails Discord community


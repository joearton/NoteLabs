# NoteLabs Build Information

## Current Build Details

### Version Information
- **Version**: 2.0.0
- **Build Date**: October 19, 2025
- **Developer**: ArtonLabs (https://www.artonlabs.com/)

### Platform Support

#### macOS
- **Binary Type**: Universal Binary (Fat Binary)
- **Architectures**: 
  - x86_64 (Intel Macs)
  - arm64 (Apple Silicon M1/M2/M3/M4)
- **Minimum OS**: macOS 10.13 (High Sierra)
- **Recommended OS**: macOS 11.0 (Big Sur) or later
- **File Format**: .app bundle

#### Build Verification

Binary verified as Universal Binary:
```
Architectures in the fat file: x86_64 arm64
```

This means the application will run natively on:
- ✅ Intel-based Macs (x86_64)
- ✅ Apple Silicon Macs (arm64 - M1, M2, M3, M4)

### Binary Details

**File Path**: `build/bin/NoteLabs.app`

**Binary Location**: `build/bin/NoteLabs.app/Contents/MacOS/NoteLabs`

**Architecture Check**:
```bash
lipo -info build/bin/NoteLabs.app/Contents/MacOS/NoteLabs
# Output: Architectures in the fat file: x86_64 arm64
```

### Build Commands Used

#### Universal Binary (Recommended)
```bash
wails build -platform darwin/universal
```

#### Intel Only
```bash
wails build -platform darwin/amd64
```

#### Apple Silicon Only
```bash
wails build -platform darwin/arm64
```

### Build Size

Universal Binary includes both architectures, making it larger but more compatible:
- Universal Binary: ~XX MB (includes both x86_64 and arm64)
- Single Architecture: ~XX MB (single arch only)

The size increase is worth it for universal compatibility across all Mac hardware.

### Distribution

#### For End Users
Distribute the universal binary for maximum compatibility. Users don't need to worry about which Mac they have - it will work on both Intel and Apple Silicon.

#### Installation Methods

1. **Direct Installation**
   - Drag NoteLabs.app to Applications folder
   - Right-click → Open (first time only)

2. **Using Helper Script**
   ```bash
   ./install_notelabs.sh
   ```

3. **Manual CLI**
   ```bash
   xattr -cr NoteLabs.app
   mv NoteLabs.app /Applications/
   ```

### Code Signing Status

**Current Status**: Unsigned

The application is not signed with an Apple Developer Certificate. This means:
- macOS Gatekeeper will show a warning on first launch
- Users need to right-click → Open (instead of double-click)
- Or use `xattr -cr` to remove quarantine flag

**To Sign** (requires Apple Developer Account):
```bash
codesign -s "Developer ID Application: Your Name" NoteLabs.app
```

**To Notarize** (requires Apple Developer Account):
```bash
# Create zip
ditto -c -k --keepParent NoteLabs.app NoteLabs.zip

# Submit for notarization
xcrun notarytool submit NoteLabs.zip \
  --apple-id "your@email.com" \
  --password "app-specific-password" \
  --team-id "TEAM_ID"
```

### Testing the Build

#### Verify Architecture
```bash
file build/bin/NoteLabs.app/Contents/MacOS/NoteLabs
lipo -info build/bin/NoteLabs.app/Contents/MacOS/NoteLabs
```

#### Test Launch
```bash
open build/bin/NoteLabs.app
```

#### Test About Dialog
1. Launch NoteLabs
2. Click Help → About NoteLabs
3. Verify ArtonLabs information is displayed

### Build Environment

- **Wails Version**: v2.10.2
- **Go Version**: 1.25.3
- **Node Version**: Latest
- **Build OS**: macOS (darwin)
- **Compiler**: Go native compiler

### Framework & Dependencies

**Backend**:
- Go 1.18+
- Wails v2
- Native macOS APIs

**Frontend**:
- Vanilla JavaScript
- HTML5
- CSS3
- Vite (build tool)

### Build Output Structure

```
build/bin/NoteLabs.app/
├── Contents/
│   ├── Info.plist          # App metadata
│   ├── MacOS/
│   │   └── NoteLabs        # Universal Binary (x86_64 + arm64)
│   └── Resources/
│       ├── iconfile.icns   # App icon
│       └── app.webp        # Embedded frontend assets
```

### Optimization

The build includes:
- ✅ Production mode compilation
- ✅ Minified frontend assets
- ✅ Optimized binary size
- ✅ No debug symbols in production

For further optimization:
```bash
# With stripping and optimization
wails build -platform darwin/universal -ldflags "-s -w"

# With UPX compression (requires upx installed)
wails build -platform darwin/universal -upx
```

### Quality Assurance

Before release, the build has been:
- ✅ Compiled successfully for both architectures
- ✅ Verified as universal binary
- ✅ Tested on Apple Silicon Mac
- ✅ About dialog updated with ArtonLabs info
- ✅ All features functional (multi-tab, auto-save, session restoration)

### Known Limitations

1. **Not Signed**: Requires manual security approval on first launch
2. **Not Notarized**: Will show Gatekeeper warnings
3. **No Auto-Update**: Manual updates required

These can be addressed with an Apple Developer account ($99/year).

### Future Improvements

- [ ] Code signing with Apple Developer Certificate
- [ ] Notarization for seamless installation
- [ ] Auto-update mechanism
- [ ] DMG installer creation
- [ ] App Store distribution

### Contact

**Developer**: ArtonLabs  
**Website**: https://www.artonlabs.com/  
**Support**: See README.md for support options

---

**Last Updated**: October 19, 2025  
**Build Type**: Universal Binary (x86_64 + arm64)  
**Status**: ✅ Ready for Distribution


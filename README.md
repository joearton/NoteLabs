# NoteLabs

<p align="center">
  <strong>A modern, feature-rich notepad application built with Wails and Go</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.0.0-blue.svg" alt="Version">
  <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-lightgrey.svg" alt="Platform">
</p>

NoteLabs is a modern, feature-rich notepad application built with [Wails](https://wails.io) and Go. It provides a clean, intuitive interface similar to Windows Notepad with additional modern features like **multi-tab support**, **automatic saving**, and **session restoration**.

## ✨ What's New in v2.0

### 🎯 Multi-Tab Support
- Open multiple files simultaneously in different tabs
- Easy tab switching and management
- Each tab maintains its own content and state
- Visual indicators for unsaved changes

### 💾 Auto-Save to Temporary Files
- Automatic content saving every second after you stop typing
- Protection against data loss from crashes or unexpected closures
- Seamless background operation without interrupting your workflow

### 🔄 Session Restoration
- Automatically saves and restores all open tabs when you close and reopen the app
- Remembers cursor positions and unsaved content
- Resume exactly where you left off, even with unsaved drafts

**See [FEATURES.md](FEATURES.md) for detailed documentation of new features.**

### 🚀 Quick Start

```bash
# Clone and install
git clone <repository-url>
cd NoteLabs
cd frontend && npm install && cd ..

# Run in development mode
wails dev

# Or build for production
wails build
open build/bin/NoteLabs.app  # macOS
```

---

## Features

### File Operations
- **New Tab** - Create a new tab (Ctrl+T)
- **Open in New Tab** - Open existing text files in a new tab (Ctrl+O)
- **Save** - Save current tab (Ctrl+S)
- **Save As** - Save with a new name (Ctrl+Shift+S)
- **Close Tab** - Close active tab (Ctrl+W)
- Automatic save confirmation when closing unsaved files
- Multi-tab support for working with multiple files

### Text Editing
- **Undo/Redo** - Standard undo functionality (Ctrl+Z)
- **Cut/Copy/Paste** - Clipboard operations (Ctrl+X/C/V)
- **Select All** - Select entire document (Ctrl+A)
- **Find** - Search for text with case-sensitive option (Ctrl+F)
- **Replace** - Find and replace text (Ctrl+H)
- Replace All - Replace all occurrences at once

### Formatting
- **Word Wrap** - Toggle word wrap on/off
- **Font Selection** - Choose from multiple font families
- **Font Size** - Adjust text size (12-24px)

### View Options
- **Zoom In/Out** - Increase or decrease text size (Ctrl+/Ctrl-)
- **Reset Zoom** - Return to 100% zoom (Ctrl+0)
- **Status Bar** - Toggle status bar visibility
- Real-time line and column position tracking

### User Interface
- Clean, modern design
- **Tab Bar** - Visual tabs for managing multiple open files
- Menu bar with File, Edit, Format, View, and Help menus
- Status bar showing:
  - Current filename and modified status
  - Auto-save indicator
  - Line and column position
  - Zoom level
  - Encoding (UTF-8)
- Modal dialogs for Find and Replace operations
- Customizable font settings

### Auto-Save & Session Management
- **Auto-Save** - Content automatically saved to temporary files every second
- **Session Persistence** - All tabs and content restored on app restart
- **Crash Recovery** - Never lose your work, even with unsaved files
- **Background Operation** - Auto-save works seamlessly without interruption

## Why NoteLabs?

| Feature | NoteLabs v2.0 | Windows Notepad | Other Editors |
|---------|---------------|-----------------|---------------|
| Multi-Tab | ✅ | ✅ (Win 11) | ✅ |
| Auto-Save to Temp | ✅ | ✅ | ⚠️ Varies |
| Session Restoration | ✅ | ✅ | ⚠️ Varies |
| Cross-Platform | ✅ | ❌ | ✅ |
| Lightweight | ✅ | ✅ | ⚠️ Varies |
| Open Source | ✅ | ❌ | ✅ |
| Modern UI | ✅ | ✅ | ✅ |
| Built with Go | ✅ | ❌ | ❌ |

## Technology Stack

- **Backend**: Go
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Framework**: Wails v2
- **Build Tool**: Vite

## Prerequisites

- Go 1.18 or later
- Node.js 15 or later
- Wails CLI (`go install github.com/wailsapp/wails/v2/cmd/wails@latest`)

### Platform-Specific Requirements

#### macOS
- Xcode Command Line Tools

#### Windows
- WebView2 Runtime (usually pre-installed on Windows 10/11)

#### Linux
- gcc
- gtk3
- webkit2gtk

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd NoteLabs
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
cd ..
```

3. Run in development mode:
```bash
wails dev
```

## Building

### Development Build
```bash
wails dev
```

### Production Build

#### macOS
```bash
wails build
```

The application will be created in `build/bin/NoteLabs.app`

#### Windows
```bash
wails build
```

The application will be created in `build/bin/NoteLabs.exe`

#### Linux
```bash
wails build
```

The application will be created in `build/bin/NoteLabs`

### Build with specific flags
```bash
# Build with debug info
wails build -debug

# Build with specific platform
wails build -platform darwin/amd64

# Build with optimizations
wails build -ldflags "-s -w"
```

## File Locations

NoteLabs stores its data in the following locations:

### Session & Temporary Files
- **Session File**: `~/.notelabs/session.json`
  - Stores all tab information, content, and cursor positions
  - Updated automatically when you make changes
  
- **Temporary Files**: `~/.notelabs/temp/[tab-id].txt`
  - Each tab has its own temporary file
  - Auto-saved every 1 second after you stop typing
  - Automatically cleaned up when tabs are closed

### Where is my data stored?
- **macOS**: `/Users/[username]/.notelabs/`
- **Windows**: `C:\Users\[username]\.notelabs\`
- **Linux**: `/home/[username]/.notelabs/`

**Note**: The `.notelabs` folder is hidden by default. These files are for crash recovery and session restoration only. Always save your work to permanent locations using `Ctrl+S`.

## Usage Tips

### Best Practices
1. **Multiple Drafts**: Use tabs for different ideas or projects
2. **Quick Notes**: Create a new tab (`Ctrl+T`) for quick notes without saving
3. **File Comparison**: Open related files in different tabs to compare
4. **Trust Auto-Save**: Work freely knowing your content is being saved automatically
5. **Permanent Save**: Use `Ctrl+S` when you want to save to a specific location

### Common Workflows

**Writing Multiple Documents:**
```
1. Open NoteLabs
2. Create tabs for each document (Ctrl+T)
3. Write in each tab
4. Auto-save protects your work
5. Save to permanent locations when ready (Ctrl+S)
```

**Editing Existing Files:**
```
1. Open files in new tabs (Ctrl+O)
2. Edit as needed
3. Auto-save preserves changes
4. Save permanently (Ctrl+S)
```

**Recovery from Crash:**
```
1. App crashes or system restarts
2. Open NoteLabs again
3. All tabs and unsaved content restored automatically!
```

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| New Tab | Ctrl+T |
| Close Tab | Ctrl+W |
| Open in New Tab | Ctrl+O |
| Save | Ctrl+S |
| Save As | Ctrl+Shift+S |
| Find | Ctrl+F |
| Replace | Ctrl+H |
| Undo | Ctrl+Z |
| Cut | Ctrl+X |
| Copy | Ctrl+C |
| Paste | Ctrl+V |
| Select All | Ctrl+A |
| Zoom In | Ctrl++ |
| Zoom Out | Ctrl+- |
| Reset Zoom | Ctrl+0 |

## Project Structure

```
NoteLabs/
├── app.go              # Backend Go logic (tab management, file ops, auto-save)
├── main.go             # Application entry point & configuration
├── go.mod & go.sum     # Go dependencies
├── wails.json          # Wails project configuration
├── LICENSE             # MIT License
├── README.md           # This file
├── FEATURES.md         # Detailed feature documentation
├── USAGE.md            # Complete user guide
├── QUICKSTART.md       # Quick start guide
├── BUILD.md            # Build instructions for all platforms
├── build/              # Build assets and output
│   ├── appicon.png     # Application icon
│   ├── bin/            # Built binaries
│   ├── darwin/         # macOS specific files
│   └── windows/        # Windows specific files
└── frontend/           # Frontend application
    ├── index.html      # Main UI (menu bar, tabs, dialogs)
    ├── src/
    │   ├── main.js     # Application logic & event handlers
    │   └── style.css   # Modern styling & animations
    ├── wailsjs/        # Auto-generated Wails bindings
    └── package.json    # Frontend dependencies
```

## Backend API

The Go backend exposes the following methods to the frontend:

**Tab Management:**
- `CreateNewTab()` - Creates a new empty tab
- `GetAllTabs()` - Returns all open tabs
- `GetActiveTab()` - Returns currently active tab
- `SwitchTab(tabID)` - Switches to specified tab
- `CloseTab(tabID)` - Closes specified tab
- `UpdateTabContent(tabID, content, cursorPos)` - Updates tab content and auto-saves

**File Operations:**
- `OpenFileInNewTab()` - Opens a file in a new tab
- `SaveTabFile(tabID, content)` - Saves tab's content to file
- `SaveTabFileAs(tabID, content)` - Saves tab with new filename

**Session Management:**
- `SaveSession()` - Saves current session to disk
- `CleanupOldTempFiles()` - Removes unused temporary files

**Text Operations:**
- `FindText(content, searchText, caseSensitive)` - Finds text matches
- `ReplaceText(content, findText, replaceText, caseSensitive)` - Replaces text

**Dialogs:**
- `ShowMessageDialog(title, message)` - Shows info dialog
- `ShowErrorDialog(title, message)` - Shows error dialog
- `ShowQuestionDialog(title, message)` - Shows question dialog with Yes/No/Cancel

## FAQ

### How does auto-save work?
Auto-save triggers 1 second after you stop typing. It saves content to temporary files in `~/.notelabs/temp/`. This is separate from the permanent save (`Ctrl+S`).

### Will I lose my work if the app crashes?
No! Auto-save and session restoration ensure all your tabs and content are recovered when you reopen the app.

### Can I have unlimited tabs?
Yes, but for best performance, keep it reasonable (under 50 tabs). The UI has horizontal scrolling for many tabs.

### Where are my files saved?
- **Auto-save**: Temporary location `~/.notelabs/temp/`
- **Permanent save** (`Ctrl+S`): Location you choose in save dialog

### Does auto-save replace manual save?
No. Auto-save is for crash recovery. Always use `Ctrl+S` to save to your desired permanent location.

### Can I disable auto-save?
Currently auto-save is always enabled as it's a core safety feature. It doesn't interfere with your workflow.

### What happens to unsaved tabs when I close the app?
They're preserved in the session and restored when you open the app again!

## Troubleshooting

### Tabs not restored after restart
- Check that `~/.notelabs/` folder exists and is writable
- Verify `session.json` file exists
- If corrupted, delete the folder and restart (will create fresh session)

### Auto-save not working
- Check permissions on `~/.notelabs/temp/` folder
- Look for "Auto-saved" indicator in status bar
- Check console/logs for errors

### App runs slow with many tabs
- Close unused tabs with `Ctrl+W`
- Keep active tabs under 20-30 for best performance
- Large files (>10MB) may slow down auto-save

### Cannot save file
- Check file permissions
- Ensure disk space available
- Try "Save As" to different location

## Contributing

Contributions are welcome! Here's how you can help:

1. **Report Bugs**: Create an issue with details and steps to reproduce
2. **Suggest Features**: Open an issue with your feature request
3. **Submit PRs**: Fork, create feature branch, and submit pull request
4. **Improve Docs**: Help make documentation better
5. **Share**: Tell others about NoteLabs!

### Development Setup
```bash
# Fork and clone the repo
git clone https://github.com/yourusername/NoteLabs.git
cd NoteLabs

# Install dependencies
cd frontend && npm install && cd ..

# Run in dev mode
wails dev

# Make your changes and test
# Submit pull request
```

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- **Developed by**: [ArtonLabs](https://www.artonlabs.com/)
- Built with [Wails](https://wails.io)
- Inspired by Windows Notepad
- Modern UI design principles

## Documentation

- 📖 **[README.md](README.md)** - This file (overview & getting started)
- ✨ **[FEATURES.md](FEATURES.md)** - Detailed feature documentation
- 🚀 **[QUICKSTART.md](QUICKSTART.md)** - Get started in 30 seconds
- 📚 **[USAGE.md](USAGE.md)** - Complete user guide with tips
- 🔨 **[BUILD.md](BUILD.md)** - Build instructions for all platforms
- 📋 **[CHANGELOG.md](CHANGELOG.md)** - Version history and release notes
- 🍎 **[INSTALL_MAC.md](INSTALL_MAC.md)** - macOS installation guide (Bahasa Indonesia)
- ℹ️ **[BUILD_INFO.md](BUILD_INFO.md)** - Technical build information

## Support & Community

- **Issues**: [Create an issue](https://github.com/yourusername/NoteLabs/issues) for bugs or features
- **Discussions**: Share ideas and ask questions
- **Email**: For private inquiries
- **Wails Community**: [Wails Discord](https://wails.io/discord) for Wails-specific questions

## Roadmap

Future features we're considering:

- [ ] Syntax highlighting for code
- [ ] Theme support (dark mode, custom themes)
- [ ] Plugin system
- [ ] Cloud sync (optional)
- [ ] Collaborative editing
- [ ] More file format support
- [ ] Advanced search (regex)
- [ ] Macros and snippets

**Vote or suggest features in Issues!**

## Version History

### v2.0.0 (Current)
- 🆕 Multi-tab support for opening multiple files
- 🆕 Auto-save to temporary files
- 🆕 Session restoration on app restart
- 🆕 Tab bar UI with visual indicators
- 🆕 Automatic crash recovery
- 🆕 Enhanced keyboard shortcuts (Ctrl+T, Ctrl+W)
- Improved user experience and workflow

### v1.0.0
- Initial release
- Basic notepad functionality
- Find and Replace features
- Font customization
- Zoom controls
- Modern UI design

---

<p align="center">
  <strong>Developed by <a href="https://www.artonlabs.com/">ArtonLabs</a></strong><br>
  <sub>Built with ❤️ using <a href="https://wails.io">Wails</a> and Go</sub>
</p>

<p align="center">
  <sub>If NoteLabs is useful to you, please consider ⭐ starring the repo!</sub>
</p>

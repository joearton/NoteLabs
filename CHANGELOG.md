# Changelog

All notable changes to NoteLabs will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2025-10-19

### 🎉 Major Release - Multi-Tab & Auto-Save

This is a major update bringing NoteLabs in line with modern notepad applications like Windows 11 Notepad.

### ✨ Added

#### Multi-Tab Support
- **Tab Bar UI**: Visual tab interface for managing multiple documents
- **Create New Tab**: `Ctrl+T` keyboard shortcut to create new tabs
- **Close Tab**: `Ctrl+W` keyboard shortcut to close active tab
- **Open in New Tab**: `Ctrl+O` opens files in new tabs instead of replacing current content
- **Tab Switching**: Click tabs to switch between documents
- **Tab Indicators**: Visual indicators showing:
  - Active tab (blue highlight)
  - Modified tabs (dot indicator)
  - Tab close button (×) with hover effects
- **Tab Scrolling**: Horizontal scrolling for many tabs
- **Independent Tab States**: Each tab maintains its own:
  - Content
  - File path
  - Modified state
  - Cursor position
  - Undo/redo history

#### Auto-Save System
- **Automatic Saving**: Content auto-saved to temporary files every 1 second after typing stops
- **Temp File Storage**: Each tab has its own temporary file in `~/.notelabs/temp/`
- **Visual Feedback**: "Auto-saved" indicator appears in status bar with fade animation
- **Background Operation**: Non-intrusive, works seamlessly without interrupting workflow
- **Crash Recovery**: All content recoverable even if app crashes

#### Session Restoration
- **Session Persistence**: All tabs and content saved when app closes
- **Auto-Restore**: Complete session restored when app reopens
- **Cursor Memory**: Cursor positions remembered for each tab
- **Unsaved Drafts**: Even "Untitled" tabs are preserved
- **Session File**: Stored in `~/.notelabs/session.json`
- **Automatic Cleanup**: Old temp files cleaned up automatically

### 🔄 Changed

#### File Menu
- "New" → "New Tab" with new behavior (creates tab instead of replacing)
- "Open" → "Open in New Tab" (opens in new tab)
- Added "Close Tab" option
- Updated keyboard shortcuts

#### Backend Architecture
- Complete rewrite of file handling system
- New tab management system with unique IDs
- Session management with JSON serialization
- Temporary file system for crash recovery

#### Frontend Architecture
- Tab state management system
- Auto-save debouncing (1 second delay)
- Session restoration on initialization
- Enhanced keyboard shortcut handling

#### UI/UX
- Added tab bar between menu bar and editor
- Updated status bar with auto-save indicator
- Enhanced visual feedback for user actions
- Improved document title showing active tab name

### 🐛 Fixed
- File operations now work correctly with multiple tabs
- Each tab has independent undo/redo state
- Improved save confirmation dialogs
- Better handling of unsaved changes

### 📝 Documentation
- Added `FEATURES.md` with detailed feature documentation
- Updated `README.md` with v2.0 information
- Added FAQ section
- Added troubleshooting guide
- Enhanced usage examples

### 🛠️ Technical

#### Backend Changes
- New `TabData` struct for tab state management
- New `SessionData` struct for session persistence
- `CreateNewTab()` - Creates new tab
- `GetAllTabs()` - Returns all tabs
- `GetActiveTab()` - Returns active tab
- `SwitchTab(tabID)` - Switches between tabs
- `CloseTab(tabID)` - Closes specific tab
- `UpdateTabContent()` - Updates and auto-saves content
- `OpenFileInNewTab()` - Opens file in new tab
- `SaveTabFile()` - Saves specific tab
- `SaveTabFileAs()` - Save as for specific tab
- `SaveSession()` - Persists session to disk
- `CleanupOldTempFiles()` - Removes unused temp files

#### Frontend Changes
- Tab rendering and management system
- Auto-save with debouncing
- Session restoration logic
- Enhanced keyboard event handling
- Tab UI with animations

### 📊 Performance
- Efficient auto-save with debouncing
- Lazy loading of tab content
- Optimized session serialization
- Smart temp file cleanup

---

## [1.0.0] - 2025-10-18

### 🎉 Initial Release

The first stable release of NoteLabs - a modern notepad application built with Wails and Go.

### ✨ Features

#### File Operations
- **New File**: Create new document
- **Open File**: Open existing text files with file dialog
- **Save**: Save current document
- **Save As**: Save with new filename or location
- **Exit**: Quit application with unsaved changes prompt

#### Text Editing
- **Undo**: Standard undo functionality (`Ctrl+Z`)
- **Cut/Copy/Paste**: Full clipboard support
- **Select All**: Select entire document (`Ctrl+A`)
- **Find**: Search for text with case-sensitive option
- **Find Next**: Navigate through search results
- **Replace**: Find and replace text
- **Replace All**: Replace all occurrences at once

#### Formatting
- **Word Wrap**: Toggle word wrap on/off
- **Font Family**: Multiple font options (Monospace, Consolas, Courier New, Arial, etc.)
- **Font Size**: Adjustable from 12-24px

#### View
- **Zoom In**: Increase text size (`Ctrl++`)
- **Zoom Out**: Decrease text size (`Ctrl+-`)
- **Reset Zoom**: Return to 100% (`Ctrl+0`)
- **Status Bar**: Toggle visibility
- **Line/Column Display**: Real-time cursor position

#### User Interface
- Clean, modern design
- Menu bar (File, Edit, Format, View, Help)
- Status bar with document info
- Modal dialogs for Find and Replace
- Font customization dialog

#### Technical
- Built with Wails v2
- Go backend
- Vanilla JavaScript frontend
- Cross-platform (macOS, Windows, Linux)
- Lightweight and fast

### 🎨 Design
- Minimalist interface
- Intuitive menu structure
- Keyboard shortcuts for all major functions
- Professional color scheme
- Smooth animations

### 📚 Documentation
- Comprehensive README
- Quick start guide (QUICKSTART.md)
- Detailed usage guide (USAGE.md)
- Build instructions (BUILD.md)
- MIT License

---

## Release Notes Format

### Types of Changes
- `✨ Added` - New features
- `🔄 Changed` - Changes in existing functionality
- `🐛 Fixed` - Bug fixes
- `🗑️ Deprecated` - Soon-to-be removed features
- `❌ Removed` - Removed features
- `🔒 Security` - Vulnerability fixes
- `📝 Documentation` - Documentation changes
- `🛠️ Technical` - Internal/technical changes
- `📊 Performance` - Performance improvements

---

## Links

- [GitHub Repository](https://github.com/yourusername/NoteLabs)
- [Issue Tracker](https://github.com/yourusername/NoteLabs/issues)
- [Discussions](https://github.com/yourusername/NoteLabs/discussions)

---

**Note**: For detailed feature documentation, see [FEATURES.md](FEATURES.md)


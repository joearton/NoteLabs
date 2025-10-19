# NoteLabs

NoteLabs is a modern, feature-rich notepad application built with [Wails](https://wails.io) and Go. It provides a clean, intuitive interface similar to Windows Notepad with additional modern features.

## Features

### File Operations
- **New File** - Create a new document (Ctrl+N)
- **Open File** - Open existing text files (Ctrl+O)
- **Save** - Save current file (Ctrl+S)
- **Save As** - Save with a new name (Ctrl+Shift+S)
- Automatic save confirmation when closing unsaved files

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
- Menu bar with File, Edit, Format, View, and Help menus
- Status bar showing:
  - Current filename and modified status
  - Line and column position
  - Zoom level
  - Encoding (UTF-8)
- Modal dialogs for Find and Replace operations
- Customizable font settings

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

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| New File | Ctrl+N |
| Open File | Ctrl+O |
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
├── app.go              # Backend application logic
├── main.go             # Application entry point
├── go.mod              # Go dependencies
├── wails.json          # Wails configuration
├── build/              # Build assets and configurations
│   ├── appicon.png     # Application icon
│   ├── darwin/         # macOS specific files
│   └── windows/        # Windows specific files
└── frontend/           # Frontend application
    ├── index.html      # Main HTML file
    ├── src/
    │   ├── main.js     # Main JavaScript file
    │   └── style.css   # Application styles
    └── package.json    # Frontend dependencies
```

## Backend API

The Go backend exposes the following methods to the frontend:

- `NewFile()` - Creates a new file
- `OpenFile()` - Opens a file dialog and reads selected file
- `SaveFile(content)` - Saves current file
- `SaveFileAs(content)` - Saves file with new name
- `GetCurrentFileName()` - Returns current filename
- `FindText(content, searchText, caseSensitive)` - Finds text matches
- `ReplaceText(content, findText, replaceText, caseSensitive)` - Replaces text
- `ShowMessageDialog(title, message)` - Shows info dialog
- `ShowErrorDialog(title, message)` - Shows error dialog
- `ShowQuestionDialog(title, message)` - Shows question dialog with Yes/No/Cancel

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Built with [Wails](https://wails.io)
- Inspired by Windows Notepad
- Modern UI design principles

## Support

For issues, questions, or suggestions, please create an issue in the repository.

## Version History

### v1.0.0
- Initial release
- Basic notepad functionality
- Find and Replace features
- Font customization
- Zoom controls
- Modern UI design

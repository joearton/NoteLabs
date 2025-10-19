# NoteLabs Quick Start Guide

Get up and running with NoteLabs in minutes!

## Installation & Running

### Development Mode (For Developers)

```bash
# 1. Navigate to project directory
cd NoteLabs

# 2. Install frontend dependencies (first time only)
cd frontend
npm install
cd ..

# 3. Run in development mode
wails dev
```

### Production Build

```bash
# Build the application
wails build

# Run the built application
# macOS:
open build/bin/NoteLabs.app

# Windows:
.\build\bin\NoteLabs.exe

# Linux:
./build/bin/NoteLabs
```

## Basic Usage (30 Seconds)

### 1. Create Your First Note
- Launch NoteLabs
- Start typing immediately
- Press `Ctrl+S` (or `Cmd+S` on Mac) to save
- Choose a location and filename
- Click Save

### 2. Open an Existing File
- Press `Ctrl+O` (or `Cmd+O` on Mac)
- Browse to your file
- Click Open

### 3. Find Text
- Press `Ctrl+F` (or `Cmd+F` on Mac)
- Type your search term
- Press "Find Next"

## Most Used Keyboard Shortcuts

```
Ctrl+N    New File
Ctrl+O    Open File
Ctrl+S    Save
Ctrl+F    Find
Ctrl+H    Replace
Ctrl+A    Select All
Ctrl++    Zoom In
Ctrl+-    Zoom Out
```

*Note: On macOS, use Cmd instead of Ctrl*

## 5 Essential Features

### 1. Auto-Save Prompts
NoteLabs always asks before you lose work. The asterisk (*) in the title shows unsaved changes.

### 2. Word Wrap
Toggle in **Format → Word Wrap** for comfortable reading.

### 3. Find & Replace
- `Ctrl+F` for finding text
- `Ctrl+H` for replacing text
- Use "Replace All" for bulk changes

### 4. Zoom Controls
- `Ctrl++` to zoom in
- `Ctrl+-` to zoom out
- `Ctrl+0` to reset

### 5. Font Customization
Go to **Format → Font...** to change typeface and size.

## First-Time Tips

✓ **The title bar** shows your filename and save status  
✓ **The status bar** shows line/column position and zoom level  
✓ **All dialogs** have keyboard shortcuts for quick access  
✓ **Changes are protected** - you'll be prompted before losing work  
✓ **Search wraps around** - it starts from top when reaching the end  

## Common File Types

NoteLabs works great with:
- `.txt` - Plain text files
- `.md` - Markdown files
- `.json` - JSON configuration
- `.csv` - Comma-separated values
- `.log` - Log files
- `.ini` - Configuration files
- Any text-based file format

## Customization

### Change Font (for code or reading comfort)
1. **Format → Font...**
2. Choose font family (Consolas recommended for code)
3. Choose size (14px is default)
4. Click OK

### Adjust Zoom (temporary size change)
- Zoom in: `Ctrl++`
- Zoom out: `Ctrl+-`
- Reset: `Ctrl+0`

### Toggle Word Wrap
- **Format → Word Wrap**
- Enable for prose, disable for code

## Need Help?

### In-App
- **Help → About NoteLabs** for version info

### Documentation
- `README.md` - Complete feature list
- `USAGE.md` - Detailed user guide
- `BUILD.md` - Building from source

## What's Different from Other Notepads?

| Feature | NoteLabs | Others |
|---------|----------|--------|
| Modern UI | ✓ Clean, minimal | Varies |
| Cross-Platform | ✓ Mac, Win, Linux | Platform-specific |
| Built with Go | ✓ Fast & efficient | Various |
| Open Source | ✓ | Some |
| Find & Replace | ✓ | Most |
| Font Customization | ✓ | Most |
| Zoom Controls | ✓ | Some |
| Auto-save prompts | ✓ | Most |

## You're Ready!

That's all you need to know to start using NoteLabs. The interface is intuitive - explore the menus to discover more features.

**Happy writing!** 📝

---

*For detailed information, see USAGE.md*  
*For build instructions, see BUILD.md*  
*For contributing, see README.md*


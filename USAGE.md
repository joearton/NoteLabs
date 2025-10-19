# NoteLabs User Guide

Welcome to NoteLabs! This guide will help you get the most out of your notepad application.

## Getting Started

### Opening NoteLabs

- **macOS**: Double-click `NoteLabs.app` or open from Applications folder
- **Windows**: Double-click `NoteLabs.exe`
- **Linux**: Run `./NoteLabs` from terminal or create a desktop shortcut

### First Launch

When you first open NoteLabs, you'll see:
- A clean, empty text editor
- Menu bar at the top (File, Edit, Format, View, Help)
- Status bar at the bottom showing position and document info

## Basic Operations

### Creating a New Document

1. Click **File → New** or press `Ctrl+N` (Windows/Linux) or `Cmd+N` (macOS)
2. If you have unsaved changes, you'll be prompted to save
3. A new, empty document will open

### Opening an Existing File

1. Click **File → Open...** or press `Ctrl+O`
2. Navigate to your file in the file dialog
3. Select the file and click Open
4. The file content will load into the editor

**Supported file types:**
- `.txt` - Text files
- All file types are supported (displayed as text)

### Saving Your Work

#### Save (Ctrl+S)
- Saves changes to the current file
- If the file hasn't been saved before, acts like "Save As"

#### Save As (Ctrl+Shift+S)
- Saves the file with a new name or location
- Opens a save dialog to choose location and filename

**Tips:**
- The title bar shows an asterisk (*) when you have unsaved changes
- The status bar also shows the modified indicator
- You'll be prompted to save when closing or creating a new file

### Exiting the Application

1. Click **File → Exit**
2. If you have unsaved changes, you'll be prompted to save
3. Choose "Yes" to save, "No" to discard, or "Cancel" to return to editing

## Text Editing Features

### Basic Editing

- **Type**: Simply start typing in the editor
- **Undo**: `Ctrl+Z` - Undo your last action
- **Cut**: `Ctrl+X` - Cut selected text
- **Copy**: `Ctrl+C` - Copy selected text
- **Paste**: `Ctrl+V` - Paste from clipboard
- **Select All**: `Ctrl+A` - Select all text in the document

### Find Text

1. Press `Ctrl+F` or click **Edit → Find...**
2. Enter the text you want to find
3. Check "Match case" for case-sensitive search
4. Click "Find Next" to jump to the next occurrence
5. Keep clicking "Find Next" to cycle through all matches

**Tips:**
- The search wraps around to the beginning when it reaches the end
- Found text is automatically highlighted and scrolled into view

### Replace Text

1. Press `Ctrl+H` or click **Edit → Replace...**
2. Enter the text to find in "Find what"
3. Enter the replacement text in "Replace with"
4. Choose your options:
   - Check "Match case" for case-sensitive replacement

**Options:**
- **Replace**: Replaces the next occurrence
- **Replace All**: Replaces all occurrences at once
- **Cancel**: Closes the dialog without changes

## Formatting Options

### Word Wrap

Toggle word wrap on or off:
- Click **Format → Word Wrap**
- Checkmark indicates word wrap is enabled
- When off, long lines will require horizontal scrolling

**When to use:**
- **Word Wrap ON**: For general text editing, notes, and writing
- **Word Wrap OFF**: For code, logs, or viewing structured data

### Font Customization

1. Click **Format → Font...**
2. Choose your preferences:
   - **Font Family**: Monospace, Consolas, Courier New, Arial, Times New Roman, Georgia
   - **Font Size**: 12, 14, 16, 18, 20, or 24 pixels
3. Click "OK" to apply changes

**Recommended fonts:**
- **Monospace/Consolas**: For code and technical writing
- **Arial**: For general text
- **Times New Roman**: For formal documents

## View Options

### Zoom Controls

Change the text size without changing the font size:

- **Zoom In**: `Ctrl++` or **View → Zoom In** (up to 500%)
- **Zoom Out**: `Ctrl+-` or **View → Zoom Out** (down to 10%)
- **Reset Zoom**: `Ctrl+0` or **View → Reset Zoom** (back to 100%)

**Tips:**
- Zoom is temporary and doesn't affect the saved file
- Current zoom level is shown in the status bar
- Use zoom for quick readability adjustments

### Status Bar

Toggle the status bar:
- Click **View → Status Bar**
- Checkmark indicates status bar is visible

**Status Bar Information:**
- **Left side**: Current filename and modified indicator (*)
- **Right side**: 
  - Line and column position (Ln X, Col Y)
  - Zoom level (100%)
  - File encoding (UTF-8)

## Keyboard Shortcuts Reference

### File Operations
| Action | Windows/Linux | macOS |
|--------|---------------|-------|
| New File | Ctrl+N | Cmd+N |
| Open File | Ctrl+O | Cmd+O |
| Save | Ctrl+S | Cmd+S |
| Save As | Ctrl+Shift+S | Cmd+Shift+S |

### Editing
| Action | Windows/Linux | macOS |
|--------|---------------|-------|
| Undo | Ctrl+Z | Cmd+Z |
| Cut | Ctrl+X | Cmd+X |
| Copy | Ctrl+C | Cmd+C |
| Paste | Ctrl+V | Cmd+V |
| Select All | Ctrl+A | Cmd+A |
| Find | Ctrl+F | Cmd+F |
| Replace | Ctrl+H | Cmd+H |

### View
| Action | Windows/Linux | macOS |
|--------|---------------|-------|
| Zoom In | Ctrl++ | Cmd++ |
| Zoom Out | Ctrl+- | Cmd+- |
| Reset Zoom | Ctrl+0 | Cmd+0 |

## Tips and Tricks

### 1. Quick Navigation
- Use `Ctrl+F` to quickly jump to specific text
- The status bar shows your current position
- Click anywhere in the text to move the cursor

### 2. Efficient Editing
- Use `Ctrl+A` to select all before copying entire documents
- Double-click a word to select it
- Triple-click a line to select it (browser dependent)

### 3. File Management
- Save frequently with `Ctrl+S`
- Use "Save As" to create document versions
- The asterisk (*) in the title reminds you of unsaved changes

### 4. Comfortable Reading
- Adjust zoom for better readability
- Enable word wrap for easier reading
- Choose a comfortable font size in Settings

### 5. Finding Text
- Use case-sensitive search for precise matches
- Find dialog stays open so you can find multiple occurrences
- Search wraps around automatically

### 6. Bulk Operations
- Use "Replace All" to change multiple instances at once
- Be careful with Replace All - changes are immediate
- Verify your search text before replacing

## Common Tasks

### Writing a Quick Note
1. Open NoteLabs
2. Start typing
3. Press `Ctrl+S` to save
4. Choose location and filename

### Editing a Configuration File
1. Open NoteLabs
2. Press `Ctrl+O` to open file dialog
3. Navigate to your config file
4. Make your edits
5. Press `Ctrl+S` to save

### Viewing Log Files
1. Open the log file
2. Turn off word wrap (Format → Word Wrap)
3. Use Find (`Ctrl+F`) to search for specific entries
4. Zoom out if needed for overview

### Writing Code Snippets
1. Create new file
2. Set font to Monospace or Consolas
3. Turn off word wrap
4. Type or paste your code
5. Save with appropriate extension

## Troubleshooting

### Text Looks Too Small/Large
- Use Zoom controls (`Ctrl++` or `Ctrl+-`)
- Or change font size in Format → Font

### Long Lines Extend Off Screen
- Enable word wrap: Format → Word Wrap
- Or scroll horizontally

### Can't Find My File
- Use File → Open and navigate carefully
- Check the correct folder/directory
- Look at the title bar for current filename

### Changes Not Saving
- Make sure you press `Ctrl+S` after making changes
- Check file permissions (read-only files can't be saved)
- Try Save As to save to a different location

### Text Not Wrapping
- Check that word wrap is enabled: Format → Word Wrap
- Look for the checkmark next to Word Wrap in the menu

## Best Practices

1. **Save Regularly**: Don't wait until you're done - save as you work
2. **Use Descriptive Names**: Save files with clear, meaningful names
3. **Organize Files**: Keep related files in dedicated folders
4. **Back Up Important Files**: Keep copies of important documents
5. **Check Before Replacing**: Review search text before using Replace All
6. **Choose Right Font**: Use monospace for code, regular fonts for text
7. **Use Find Feature**: Don't scroll manually - use Find to locate text

## About NoteLabs

NoteLabs is designed to be a simple, fast, and reliable text editor for everyday use. Whether you're writing notes, editing configuration files, or working with code snippets, NoteLabs provides the essential tools you need without unnecessary complexity.

### Version Information
Current version: 1.0.0

### Support
For help, suggestions, or bug reports, please visit the project repository.

---

**Happy Editing with NoteLabs!**


import './style.css';

import {
    NewFile,
    OpenFile,
    SaveFile,
    SaveFileAs,
    GetCurrentFileName,
    SetDirty,
    IsDirty,
    FindText,
    ReplaceText,
    ShowMessageDialog,
    ShowErrorDialog,
    ShowQuestionDialog
} from '../wailsjs/go/main/App';

import { Quit } from '../wailsjs/runtime/runtime';

// Global state
let currentFilename = 'Untitled';
let isDirty = false;
let currentZoom = 100;
let wordWrapEnabled = true;
let statusBarVisible = true;
let currentFontFamily = 'Consolas, monospace';
let currentFontSize = 14;
let findSearchIndex = 0;
let findResults = [];

// Get DOM elements
const textEditor = document.getElementById('text-editor');
const filenameDisplay = document.getElementById('filename-display');
const modifiedIndicator = document.getElementById('modified-indicator');
const lineColDisplay = document.getElementById('line-col-display');
const zoomDisplay = document.getElementById('zoom-display');
const statusBar = document.getElementById('status-bar');

// Initialize
function init() {
    updateTitle();
    updateStatusBar();
    
    // Text editor event listeners
    textEditor.addEventListener('input', handleTextChange);
    textEditor.addEventListener('keydown', handleKeyDown);
    textEditor.addEventListener('click', updateCursorPosition);
    textEditor.addEventListener('keyup', updateCursorPosition);
    
    // Click outside to close menus
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.menu-item')) {
            closeAllMenus();
        }
    });
    
    // Apply initial font settings
    applyFontSettings();
    
    // Focus on text editor
    textEditor.focus();
}

// Handle text changes
function handleTextChange() {
    if (!isDirty) {
        isDirty = true;
        SetDirty(true);
        updateTitle();
    }
    updateStatusBar();
}

// Handle keyboard shortcuts
function handleKeyDown(e) {
    // Ctrl/Cmd key combinations
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const modKey = isMac ? e.metaKey : e.ctrlKey;
    
    if (modKey) {
        switch(e.key.toLowerCase()) {
            case 'n':
                e.preventDefault();
                newFile();
                break;
            case 'o':
                e.preventDefault();
                openFile();
                break;
            case 's':
                e.preventDefault();
                if (e.shiftKey) {
                    saveFileAs();
                } else {
                    saveFile();
                }
                break;
            case 'f':
                e.preventDefault();
                showFindDialog();
                break;
            case 'h':
                e.preventDefault();
                showReplaceDialog();
                break;
            case 'a':
                // Let default select all work
                break;
            case '=':
            case '+':
                e.preventDefault();
                zoomIn();
                break;
            case '-':
                e.preventDefault();
                zoomOut();
                break;
            case '0':
                e.preventDefault();
                resetZoom();
                break;
        }
    }
}

// Update cursor position
function updateCursorPosition() {
    const pos = textEditor.selectionStart;
    const text = textEditor.value.substring(0, pos);
    const lines = text.split('\n');
    const line = lines.length;
    const col = lines[lines.length - 1].length + 1;
    
    lineColDisplay.textContent = `Ln ${line}, Col ${col}`;
}

// Update title
function updateTitle() {
    const modified = isDirty ? '*' : '';
    document.title = `${modified}${currentFilename} - NoteLabs`;
    filenameDisplay.textContent = currentFilename;
    modifiedIndicator.textContent = modified;
}

// Update status bar
function updateStatusBar() {
    updateCursorPosition();
    zoomDisplay.textContent = `${currentZoom}%`;
}

// Apply font settings
function applyFontSettings() {
    textEditor.style.fontFamily = currentFontFamily;
    textEditor.style.fontSize = `${currentFontSize}px`;
}

// Menu functions
window.toggleMenu = function(menuId) {
    const menu = document.getElementById(menuId);
    const isOpen = menu.classList.contains('show');
    
    closeAllMenus();
    
    if (!isOpen) {
        menu.classList.add('show');
    }
};

function closeAllMenus() {
    document.querySelectorAll('.menu-dropdown').forEach(menu => {
        menu.classList.remove('show');
    });
}

// File menu functions
window.newFile = async function() {
    closeAllMenus();
    
    if (isDirty) {
        try {
            const result = await ShowQuestionDialog(
                'NoteLabs',
                'Do you want to save changes?'
            );
            
            if (result === 'Yes') {
                await saveFile();
            } else if (result === 'Cancel') {
                return;
            }
        } catch (err) {
            console.error('Error showing dialog:', err);
        }
    }
    
    try {
        const success = await NewFile();
        if (success) {
            textEditor.value = '';
            currentFilename = 'Untitled';
            isDirty = false;
            updateTitle();
            updateStatusBar();
        }
    } catch (err) {
        console.error('Error creating new file:', err);
    }
};

window.openFile = async function() {
    closeAllMenus();
    
    if (isDirty) {
        try {
            const result = await ShowQuestionDialog(
                'NoteLabs',
                'Do you want to save changes?'
            );
            
            if (result === 'Yes') {
                await saveFile();
            } else if (result === 'Cancel') {
                return;
            }
        } catch (err) {
            console.error('Error showing dialog:', err);
        }
    }
    
    try {
        const result = await OpenFile();
        
        if (result.success) {
            textEditor.value = result.content;
            currentFilename = result.filename;
            isDirty = false;
            updateTitle();
            updateStatusBar();
        } else if (result.error && result.error !== 'No file selected') {
            await ShowErrorDialog('Error', `Failed to open file: ${result.error}`);
        }
    } catch (err) {
        console.error('Error opening file:', err);
        await ShowErrorDialog('Error', 'Failed to open file');
    }
};

window.saveFile = async function() {
    closeAllMenus();
    
    try {
        const content = textEditor.value;
        const result = await SaveFile(content);
        
        if (result.success) {
            currentFilename = result.filename;
            isDirty = false;
            updateTitle();
            updateStatusBar();
        } else if (result.error) {
            await ShowErrorDialog('Error', `Failed to save file: ${result.error}`);
        }
    } catch (err) {
        console.error('Error saving file:', err);
        await ShowErrorDialog('Error', 'Failed to save file');
    }
};

window.saveFileAs = async function() {
    closeAllMenus();
    
    try {
        const content = textEditor.value;
        const result = await SaveFileAs(content);
        
        if (result.success) {
            currentFilename = result.filename;
            isDirty = false;
            updateTitle();
            updateStatusBar();
        } else if (result.error && result.error !== 'No file path selected') {
            await ShowErrorDialog('Error', `Failed to save file: ${result.error}`);
        }
    } catch (err) {
        console.error('Error saving file:', err);
        await ShowErrorDialog('Error', 'Failed to save file');
    }
};

window.exitApp = async function() {
    closeAllMenus();
    
    if (isDirty) {
        try {
            const result = await ShowQuestionDialog(
                'NoteLabs',
                'Do you want to save changes before exiting?'
            );
            
            if (result === 'Yes') {
                await saveFile();
            } else if (result === 'Cancel') {
                return;
            }
        } catch (err) {
            console.error('Error showing dialog:', err);
        }
    }
    
    Quit();
};

// Edit menu functions
window.undo = function() {
    closeAllMenus();
    document.execCommand('undo');
};

window.cut = function() {
    closeAllMenus();
    document.execCommand('cut');
};

window.copy = function() {
    closeAllMenus();
    document.execCommand('copy');
};

window.paste = function() {
    closeAllMenus();
    document.execCommand('paste');
};

window.selectAll = function() {
    closeAllMenus();
    textEditor.select();
};

// Find dialog functions
window.showFindDialog = function() {
    closeAllMenus();
    const dialog = document.getElementById('find-dialog');
    dialog.classList.add('show');
    document.getElementById('find-input').focus();
    findSearchIndex = 0;
    findResults = [];
};

window.closeFindDialog = function() {
    document.getElementById('find-dialog').classList.remove('show');
};

window.findNext = async function() {
    const searchText = document.getElementById('find-input').value;
    const caseSensitive = document.getElementById('find-case-sensitive').checked;
    
    if (!searchText) {
        await ShowMessageDialog('Find', 'Please enter text to find');
        return;
    }
    
    try {
        const content = textEditor.value;
        const results = await FindText(content, searchText, caseSensitive);
        
        if (results && results.length > 0) {
            findResults = results;
            
            if (findSearchIndex >= findResults.length) {
                findSearchIndex = 0;
            }
            
            const result = findResults[findSearchIndex];
            textEditor.focus();
            textEditor.setSelectionRange(result.index, result.index + result.length);
            textEditor.scrollTop = textEditor.scrollHeight * (result.index / content.length);
            
            findSearchIndex++;
        } else {
            await ShowMessageDialog('Find', 'Cannot find the text you specified');
            findSearchIndex = 0;
        }
    } catch (err) {
        console.error('Error finding text:', err);
    }
};

// Replace dialog functions
window.showReplaceDialog = function() {
    closeAllMenus();
    const dialog = document.getElementById('replace-dialog');
    dialog.classList.add('show');
    document.getElementById('replace-find-input').focus();
};

window.closeReplaceDialog = function() {
    document.getElementById('replace-dialog').classList.remove('show');
};

window.replaceNext = async function() {
    const findText = document.getElementById('replace-find-input').value;
    const replaceWith = document.getElementById('replace-with-input').value;
    const caseSensitive = document.getElementById('replace-case-sensitive').checked;
    
    if (!findText) {
        await ShowMessageDialog('Replace', 'Please enter text to find');
        return;
    }
    
    try {
        const content = textEditor.value;
        const results = await FindText(content, findText, caseSensitive);
        
        if (results && results.length > 0) {
            const result = results[0];
            const before = content.substring(0, result.index);
            const after = content.substring(result.index + result.length);
            textEditor.value = before + replaceWith + after;
            textEditor.setSelectionRange(result.index, result.index + replaceWith.length);
            handleTextChange();
        } else {
            await ShowMessageDialog('Replace', 'Cannot find the text you specified');
        }
    } catch (err) {
        console.error('Error replacing text:', err);
    }
};

window.replaceAll = async function() {
    const findText = document.getElementById('replace-find-input').value;
    const replaceWith = document.getElementById('replace-with-input').value;
    const caseSensitive = document.getElementById('replace-case-sensitive').checked;
    
    if (!findText) {
        await ShowMessageDialog('Replace', 'Please enter text to find');
        return;
    }
    
    try {
        const content = textEditor.value;
        const newContent = await ReplaceText(content, findText, replaceWith, caseSensitive);
        
        if (newContent !== content) {
            textEditor.value = newContent;
            handleTextChange();
            
            // Count replacements
            const results = await FindText(content, findText, caseSensitive);
            await ShowMessageDialog('Replace All', `Replaced ${results.length} occurrence(s)`);
        } else {
            await ShowMessageDialog('Replace', 'Cannot find the text you specified');
        }
    } catch (err) {
        console.error('Error replacing all:', err);
    }
};

// Format menu functions
window.toggleWordWrap = function() {
    closeAllMenus();
    wordWrapEnabled = !wordWrapEnabled;
    
    if (wordWrapEnabled) {
        textEditor.classList.remove('no-wrap');
        document.getElementById('word-wrap-check').style.visibility = 'visible';
    } else {
        textEditor.classList.add('no-wrap');
        document.getElementById('word-wrap-check').style.visibility = 'hidden';
    }
};

window.showFontDialog = function() {
    closeAllMenus();
    const dialog = document.getElementById('font-dialog');
    
    // Set current values
    document.getElementById('font-family-select').value = currentFontFamily;
    document.getElementById('font-size-select').value = currentFontSize;
    
    dialog.classList.add('show');
};

window.closeFontDialog = function() {
    document.getElementById('font-dialog').classList.remove('show');
};

window.applyFont = function() {
    currentFontFamily = document.getElementById('font-family-select').value;
    currentFontSize = parseInt(document.getElementById('font-size-select').value);
    applyFontSettings();
    closeFontDialog();
};

// View menu functions
window.zoomIn = function() {
    closeAllMenus();
    if (currentZoom < 500) {
        currentZoom += 10;
        updateZoom();
    }
};

window.zoomOut = function() {
    closeAllMenus();
    if (currentZoom > 10) {
        currentZoom -= 10;
        updateZoom();
    }
};

window.resetZoom = function() {
    closeAllMenus();
    currentZoom = 100;
    updateZoom();
};

function updateZoom() {
    const scaledSize = (currentFontSize * currentZoom) / 100;
    textEditor.style.fontSize = `${scaledSize}px`;
    updateStatusBar();
}

window.toggleStatusBar = function() {
    closeAllMenus();
    statusBarVisible = !statusBarVisible;
    
    if (statusBarVisible) {
        statusBar.classList.remove('hidden');
        document.getElementById('status-bar-check').style.visibility = 'visible';
    } else {
        statusBar.classList.add('hidden');
        document.getElementById('status-bar-check').style.visibility = 'hidden';
    }
};

// Help menu functions
window.showAbout = async function() {
    closeAllMenus();
    await ShowMessageDialog(
        'About NoteLabs',
        'NoteLabs v1.0.0\n\nA modern notepad application built with Wails and Go.\n\n© 2025 NoteLabs'
    );
};

// Initialize the app
init();

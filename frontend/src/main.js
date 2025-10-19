import './style.css';

import {
    CreateNewTab,
    GetAllTabs,
    GetActiveTab,
    SwitchTab,
    CloseTab,
    UpdateTabContent,
    OpenFileInNewTab,
    SaveTabFile,
    SaveTabFileAs,
    FindText,
    ReplaceText,
    ShowMessageDialog,
    ShowErrorDialog,
    ShowQuestionDialog,
    SaveSession,
    CleanupOldTempFiles
} from '../wailsjs/go/main/App';

import { Quit } from '../wailsjs/runtime/runtime';

// Global state
let tabs = [];
let activeTabId = null;
let currentZoom = 100;
let wordWrapEnabled = true;
let statusBarVisible = true;
let currentFontFamily = 'Consolas, monospace';
let currentFontSize = 14;
let findSearchIndex = 0;
let findResults = [];
let autoSaveTimer = null;
let isInitialized = false;

// Get DOM elements
const textEditor = document.getElementById('text-editor');
const filenameDisplay = document.getElementById('filename-display');
const modifiedIndicator = document.getElementById('modified-indicator');
const autoSaveIndicator = document.getElementById('auto-save-indicator');
const lineColDisplay = document.getElementById('line-col-display');
const zoomDisplay = document.getElementById('zoom-display');
const statusBar = document.getElementById('status-bar');
const tabsContainer = document.getElementById('tabs-container');

// Initialize
async function init() {
    try {
        // Load previous session
        const allTabs = await GetAllTabs();
        
        if (allTabs && allTabs.length > 0) {
            // Restore previous session
            tabs = allTabs;
            
            // Find active tab
            const activeTab = tabs.find(t => t.isActive);
            if (activeTab) {
                activeTabId = activeTab.id;
            } else if (tabs.length > 0) {
                activeTabId = tabs[0].id;
                tabs[0].isActive = true;
            }
            
            renderTabs();
            loadActiveTab();
        } else {
            // Create first tab
            await createNewTab();
        }
        
        // Cleanup old temp files
        CleanupOldTempFiles();
        
    } catch (err) {
        console.error('Error loading session:', err);
        // Create a new tab if session loading fails
        await createNewTab();
    }
    
    isInitialized = true;
    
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
    
    updateStatusBar();
}

// Get active tab object
function getActiveTab() {
    return tabs.find(t => t.id === activeTabId);
}

// Render tabs in the tab bar
function renderTabs() {
    tabsContainer.innerHTML = '';
    
    tabs.forEach(tab => {
        const tabElement = document.createElement('div');
        tabElement.className = 'tab' + (tab.isActive ? ' active' : '');
        tabElement.dataset.tabId = tab.id;
        
        const tabTitle = document.createElement('span');
        tabTitle.className = 'tab-title';
        tabTitle.textContent = tab.fileName + (tab.isDirty ? ' •' : '');
        tabTitle.onclick = () => switchToTab(tab.id);
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'tab-close';
        closeBtn.innerHTML = '×';
        closeBtn.onclick = (e) => {
            e.stopPropagation();
            closeTab(tab.id);
        };
        
        tabElement.appendChild(tabTitle);
        tabElement.appendChild(closeBtn);
        tabsContainer.appendChild(tabElement);
    });
}

// Load active tab content into editor
function loadActiveTab() {
    const tab = getActiveTab();
    if (!tab) return;
    
    textEditor.value = tab.content || '';
    
    // Restore cursor position
    if (tab.cursorPos) {
        textEditor.setSelectionRange(tab.cursorPos, tab.cursorPos);
    }
    
    updateTitle();
    updateStatusBar();
}

// Create new tab
async function createNewTab() {
    try {
        const newTab = await CreateNewTab();
        
        // Update local state
        tabs.forEach(t => t.isActive = false);
        tabs.push(newTab);
        activeTabId = newTab.id;
        
        renderTabs();
        loadActiveTab();
        
        textEditor.focus();
    } catch (err) {
        console.error('Error creating new tab:', err);
    }
}

// Switch to a different tab
async function switchToTab(tabId) {
    if (tabId === activeTabId) return;
    
    try {
        // Save current tab content before switching
        const currentTab = getActiveTab();
        if (currentTab && isInitialized) {
            await saveCurrentTabContent();
        }
        
        await SwitchTab(tabId);
        
        // Update local state
        tabs.forEach(t => t.isActive = (t.id === tabId));
        activeTabId = tabId;
        
        renderTabs();
        loadActiveTab();
        
        textEditor.focus();
    } catch (err) {
        console.error('Error switching tab:', err);
    }
}

// Close a tab
async function closeTab(tabId) {
    const tab = tabs.find(t => t.id === tabId);
    if (!tab) return;
    
    // Check if tab has unsaved changes
    if (tab.isDirty && tab.filePath) {
        try {
            const result = await ShowQuestionDialog(
                'NoteLabs',
                `Do you want to save changes to ${tab.fileName}?`
            );
            
            if (result === 'Yes') {
                await saveTabContent(tabId);
            } else if (result === 'Cancel') {
                return;
            }
        } catch (err) {
            console.error('Error showing dialog:', err);
        }
    }
    
    try {
        await CloseTab(tabId);
        
        // Remove from local state
        tabs = tabs.filter(t => t.id !== tabId);
        
        // If no tabs left, create a new one
        if (tabs.length === 0) {
            await createNewTab();
        } else {
            // Switch to another tab
            const nextTab = tabs.find(t => t.isActive);
            if (nextTab) {
                activeTabId = nextTab.id;
            } else {
                activeTabId = tabs[0].id;
                tabs[0].isActive = true;
            }
            
            renderTabs();
            loadActiveTab();
        }
    } catch (err) {
        console.error('Error closing tab:', err);
    }
}

// Save current tab content to backend (auto-save)
async function saveCurrentTabContent() {
    const tab = getActiveTab();
    if (!tab) return;
    
    const content = textEditor.value;
    const cursorPos = textEditor.selectionStart;
    
    try {
        await UpdateTabContent(tab.id, content, cursorPos);
        
        // Update local state
        tab.content = content;
        tab.cursorPos = cursorPos;
        
        // Show auto-save indicator
        showAutoSaveIndicator();
    } catch (err) {
        console.error('Error auto-saving:', err);
    }
}

// Show auto-save indicator
function showAutoSaveIndicator() {
    autoSaveIndicator.style.opacity = '1';
    setTimeout(() => {
        autoSaveIndicator.style.opacity = '0';
    }, 2000);
}

// Handle text changes with auto-save
function handleTextChange() {
    const tab = getActiveTab();
    if (!tab) return;
    
    tab.isDirty = true;
    tab.content = textEditor.value;
    
    updateTitle();
    renderTabs();
    updateStatusBar();
    
    // Debounced auto-save (save after 1 second of no typing)
    if (autoSaveTimer) {
        clearTimeout(autoSaveTimer);
    }
    
    autoSaveTimer = setTimeout(() => {
        saveCurrentTabContent();
    }, 1000);
}

// Handle keyboard shortcuts
function handleKeyDown(e) {
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const modKey = isMac ? e.metaKey : e.ctrlKey;
    
    if (modKey) {
        switch(e.key.toLowerCase()) {
            case 't':
                e.preventDefault();
                newTab();
                break;
            case 'w':
                e.preventDefault();
                closeActiveTab();
                break;
            case 'o':
                e.preventDefault();
                openFileInNewTab();
                break;
            case 's':
                e.preventDefault();
                if (e.shiftKey) {
                    saveActiveTabAs();
                } else {
                    saveActiveTab();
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
    const tab = getActiveTab();
    if (!tab) return;
    
    const modified = tab.isDirty ? '*' : '';
    document.title = `${modified}${tab.fileName} - NoteLabs`;
    filenameDisplay.textContent = tab.fileName;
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
window.newTab = async function() {
    closeAllMenus();
    await createNewTab();
};

window.openFileInNewTab = async function() {
    closeAllMenus();
    
    try {
        const result = await OpenFileInNewTab();
        
        if (result.success) {
            // Update local state
            tabs.forEach(t => t.isActive = false);
            tabs.push(result.tab);
            activeTabId = result.tab.id;
            
            renderTabs();
            loadActiveTab();
        } else if (result.error && result.error !== 'No file selected') {
            await ShowErrorDialog('Error', `Failed to open file: ${result.error}`);
        }
    } catch (err) {
        console.error('Error opening file:', err);
        await ShowErrorDialog('Error', 'Failed to open file');
    }
};

window.saveActiveTab = async function() {
    closeAllMenus();
    await saveTabContent(activeTabId);
};

window.saveActiveTabAs = async function() {
    closeAllMenus();
    await saveTabContentAs(activeTabId);
};

async function saveTabContent(tabId) {
    const tab = tabs.find(t => t.id === tabId);
    if (!tab) return;
    
    try {
        const content = textEditor.value;
        const result = await SaveTabFile(tabId, content);
        
        if (result.success) {
            // Update local state
            Object.assign(tab, result.tab);
            tab.isDirty = false;
            
            renderTabs();
            updateTitle();
            updateStatusBar();
        } else if (result.error) {
            await ShowErrorDialog('Error', `Failed to save file: ${result.error}`);
        }
    } catch (err) {
        console.error('Error saving file:', err);
        await ShowErrorDialog('Error', 'Failed to save file');
    }
}

async function saveTabContentAs(tabId) {
    const tab = tabs.find(t => t.id === tabId);
    if (!tab) return;
    
    try {
        const content = textEditor.value;
        const result = await SaveTabFileAs(tabId, content);
        
        if (result.success) {
            // Update local state
            Object.assign(tab, result.tab);
            tab.isDirty = false;
            
            renderTabs();
            updateTitle();
            updateStatusBar();
        } else if (result.error && result.error !== 'No file path selected') {
            await ShowErrorDialog('Error', `Failed to save file: ${result.error}`);
        }
    } catch (err) {
        console.error('Error saving file:', err);
        await ShowErrorDialog('Error', 'Failed to save file');
    }
}

window.closeActiveTab = async function() {
    closeAllMenus();
    if (activeTabId) {
        await closeTab(activeTabId);
    }
};

window.exitApp = async function() {
    closeAllMenus();
    
    // Check all tabs for unsaved changes
    const dirtyTabs = tabs.filter(t => t.isDirty && t.filePath);
    
    if (dirtyTabs.length > 0) {
        try {
            const result = await ShowQuestionDialog(
                'NoteLabs',
                `You have ${dirtyTabs.length} unsaved file(s). Do you want to save them before exiting?`
            );
            
            if (result === 'Yes') {
                for (const tab of dirtyTabs) {
                    await saveTabContent(tab.id);
                }
            } else if (result === 'Cancel') {
                return;
            }
        } catch (err) {
            console.error('Error showing dialog:', err);
        }
    }
    
    await SaveSession();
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
        'NoteLabs v2.0.0\n\nA modern notepad application with multi-tab support and auto-save.\n\nBuilt with Wails and Go.\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nDeveloped by ArtonLabs\nhttps://www.artonlabs.com/\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nFeatures:\n• Multi-tab support\n• Auto-save to temporary files\n• Session restoration\n• Modern UI/UX\n\n© 2025 ArtonLabs. All rights reserved.'
    );
};

// Initialize the app
init();

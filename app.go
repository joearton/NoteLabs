package main

import (
	"context"
	"crypto/md5"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

// TabData represents a single tab's data
type TabData struct {
	ID           string    `json:"id"`
	FilePath     string    `json:"filePath"`
	FileName     string    `json:"fileName"`
	Content      string    `json:"content"`
	IsDirty      bool      `json:"isDirty"`
	IsActive     bool      `json:"isActive"`
	TempFilePath string    `json:"tempFilePath"`
	LastSaved    time.Time `json:"lastSaved"`
	CursorPos    int       `json:"cursorPos"`
}

// SessionData represents the entire session
type SessionData struct {
	Tabs         []TabData `json:"tabs"`
	ActiveTabID  string    `json:"activeTabId"`
	LastModified time.Time `json:"lastModified"`
}

// App struct
type App struct {
	ctx            context.Context
	tabs           map[string]*TabData
	activeTabID    string
	tempDir        string
	sessionFile    string
	autoSaveTimer  *time.Timer
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{
		tabs: make(map[string]*TabData),
	}
}

// startup is called when the app starts
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
	
	// Setup temp directory for auto-save
	homeDir, _ := os.UserHomeDir()
	a.tempDir = filepath.Join(homeDir, ".notelabs", "temp")
	os.MkdirAll(a.tempDir, 0755)
	
	a.sessionFile = filepath.Join(homeDir, ".notelabs", "session.json")
	
	// Load previous session
	a.loadSession()
}

// generateTabID generates a unique tab ID
func (a *App) generateTabID() string {
	return fmt.Sprintf("tab_%d_%x", time.Now().UnixNano(), md5.Sum([]byte(time.Now().String())))
}

// GetSession returns the current session data
func (a *App) GetSession() SessionData {
	var tabs []TabData
	for _, tab := range a.tabs {
		tabs = append(tabs, *tab)
	}
	
	return SessionData{
		Tabs:         tabs,
		ActiveTabID:  a.activeTabID,
		LastModified: time.Now(),
	}
}

// loadSession loads the previous session from disk
func (a *App) loadSession() {
	data, err := os.ReadFile(a.sessionFile)
	if err != nil {
		return // No previous session
	}
	
	var session SessionData
	if err := json.Unmarshal(data, &session); err != nil {
		return
	}
	
	// Restore tabs
	for _, tabData := range session.Tabs {
		// Load content from temp file if it exists
		if tabData.TempFilePath != "" {
			if content, err := os.ReadFile(tabData.TempFilePath); err == nil {
				tabData.Content = string(content)
			}
		}
		
		tab := tabData
		a.tabs[tab.ID] = &tab
	}
	
	a.activeTabID = session.ActiveTabID
}

// SaveSession saves the current session to disk
func (a *App) SaveSession() error {
	session := a.GetSession()
	data, err := json.Marshal(session)
	if err != nil {
		return err
	}
	
	return os.WriteFile(a.sessionFile, data, 0644)
}

// CreateNewTab creates a new empty tab
func (a *App) CreateNewTab() TabData {
	tabID := a.generateTabID()
	
	tab := &TabData{
		ID:           tabID,
		FilePath:     "",
		FileName:     "Untitled",
		Content:      "",
		IsDirty:      false,
		IsActive:     true,
		TempFilePath: filepath.Join(a.tempDir, tabID+".txt"),
		LastSaved:    time.Now(),
		CursorPos:    0,
	}
	
	// Deactivate other tabs
	for _, t := range a.tabs {
		t.IsActive = false
	}
	
	a.tabs[tabID] = tab
	a.activeTabID = tabID
	
	a.SaveSession()
	
	return *tab
}

// GetAllTabs returns all tabs
func (a *App) GetAllTabs() []TabData {
	var tabs []TabData
	for _, tab := range a.tabs {
		tabs = append(tabs, *tab)
	}
	return tabs
}

// GetActiveTab returns the currently active tab
func (a *App) GetActiveTab() *TabData {
	if a.activeTabID == "" {
		return nil
	}
	return a.tabs[a.activeTabID]
}

// SwitchTab switches to a different tab
func (a *App) SwitchTab(tabID string) bool {
	if _, exists := a.tabs[tabID]; !exists {
		return false
	}
	
	// Deactivate all tabs
	for _, tab := range a.tabs {
		tab.IsActive = false
	}
	
	// Activate the selected tab
	a.tabs[tabID].IsActive = true
	a.activeTabID = tabID
	
	a.SaveSession()
	
	return true
}

// CloseTab closes a specific tab
func (a *App) CloseTab(tabID string) bool {
	tab, exists := a.tabs[tabID]
	if !exists {
		return false
	}
	
	// Clean up temp file
	if tab.TempFilePath != "" {
		os.Remove(tab.TempFilePath)
	}
	
	delete(a.tabs, tabID)
	
	// If this was the active tab, activate another one
	if a.activeTabID == tabID {
		a.activeTabID = ""
		for id := range a.tabs {
			a.activeTabID = id
			a.tabs[id].IsActive = true
			break
		}
	}
	
	a.SaveSession()
	
	return true
}

// UpdateTabContent updates the content of a tab and auto-saves to temp file
func (a *App) UpdateTabContent(tabID string, content string, cursorPos int) error {
	tab, exists := a.tabs[tabID]
	if !exists {
		return fmt.Errorf("tab not found")
	}
	
	tab.Content = content
	tab.CursorPos = cursorPos
	tab.IsDirty = true
	tab.LastSaved = time.Now()
	
	// Auto-save to temp file
	if tab.TempFilePath != "" {
		if err := os.WriteFile(tab.TempFilePath, []byte(content), 0644); err != nil {
			return err
		}
	}
	
	// Save session periodically
	a.SaveSession()
	
	return nil
}

// OpenFileInNewTab opens a file in a new tab
func (a *App) OpenFileInNewTab() map[string]interface{} {
	result := make(map[string]interface{})
	
	filePath, err := runtime.OpenFileDialog(a.ctx, runtime.OpenDialogOptions{
		Title: "Open File",
		Filters: []runtime.FileFilter{
			{
				DisplayName: "Text Files (*.txt)",
				Pattern:     "*.txt",
			},
			{
				DisplayName: "All Files (*.*)",
				Pattern:     "*.*",
			},
		},
	})

	if err != nil {
		result["success"] = false
		result["error"] = err.Error()
		return result
	}

	if filePath == "" {
		result["success"] = false
		result["error"] = "No file selected"
		return result
	}

	content, err := os.ReadFile(filePath)
	if err != nil {
		result["success"] = false
		result["error"] = err.Error()
		return result
	}

	// Create new tab
	tabID := a.generateTabID()
	tab := &TabData{
		ID:           tabID,
		FilePath:     filePath,
		FileName:     filepath.Base(filePath),
		Content:      string(content),
		IsDirty:      false,
		IsActive:     true,
		TempFilePath: filepath.Join(a.tempDir, tabID+".txt"),
		LastSaved:    time.Now(),
		CursorPos:    0,
	}
	
	// Deactivate other tabs
	for _, t := range a.tabs {
		t.IsActive = false
	}
	
	a.tabs[tabID] = tab
	a.activeTabID = tabID
	
	// Save to temp file
	os.WriteFile(tab.TempFilePath, content, 0644)
	
	a.SaveSession()

	result["success"] = true
	result["tab"] = *tab
	return result
}

// SaveTabFile saves a specific tab's content
func (a *App) SaveTabFile(tabID string, content string) map[string]interface{} {
	result := make(map[string]interface{})
	
	tab, exists := a.tabs[tabID]
	if !exists {
		result["success"] = false
		result["error"] = "Tab not found"
		return result
	}

	if tab.FilePath == "" {
		return a.SaveTabFileAs(tabID, content)
	}

	err := os.WriteFile(tab.FilePath, []byte(content), 0644)
	if err != nil {
		result["success"] = false
		result["error"] = err.Error()
		return result
	}

	tab.Content = content
	tab.IsDirty = false
	tab.LastSaved = time.Now()
	
	// Update temp file
	os.WriteFile(tab.TempFilePath, []byte(content), 0644)
	
	a.SaveSession()

	result["success"] = true
	result["tab"] = *tab
	return result
}

// SaveTabFileAs saves the tab with a new name
func (a *App) SaveTabFileAs(tabID string, content string) map[string]interface{} {
	result := make(map[string]interface{})
	
	tab, exists := a.tabs[tabID]
	if !exists {
		result["success"] = false
		result["error"] = "Tab not found"
		return result
	}

	filePath, err := runtime.SaveFileDialog(a.ctx, runtime.SaveDialogOptions{
		Title:           "Save File As",
		DefaultFilename: tab.FileName,
		Filters: []runtime.FileFilter{
			{
				DisplayName: "Text Files (*.txt)",
				Pattern:     "*.txt",
			},
			{
				DisplayName: "All Files (*.*)",
				Pattern:     "*.*",
			},
		},
	})

	if err != nil {
		result["success"] = false
		result["error"] = err.Error()
		return result
	}

	if filePath == "" {
		result["success"] = false
		result["error"] = "No file path selected"
		return result
	}

	err = os.WriteFile(filePath, []byte(content), 0644)
	if err != nil {
		result["success"] = false
		result["error"] = err.Error()
		return result
	}

	tab.FilePath = filePath
	tab.FileName = filepath.Base(filePath)
	tab.Content = content
	tab.IsDirty = false
	tab.LastSaved = time.Now()
	
	// Update temp file
	os.WriteFile(tab.TempFilePath, []byte(content), 0644)
	
	a.SaveSession()

	result["success"] = true
	result["tab"] = *tab
	return result
}

// FindText searches for text in content
func (a *App) FindText(content, searchText string, caseSensitive bool) []map[string]interface{} {
	var results []map[string]interface{}
	
	searchIn := content
	searchFor := searchText
	
	if !caseSensitive {
		searchIn = strings.ToLower(content)
		searchFor = strings.ToLower(searchText)
	}
	
	start := 0
	for {
		index := strings.Index(searchIn[start:], searchFor)
		if index == -1 {
			break
		}
		
		actualIndex := start + index
		result := make(map[string]interface{})
		result["index"] = actualIndex
		result["length"] = len(searchText)
		results = append(results, result)
		
		start = actualIndex + 1
	}
	
	return results
}

// ReplaceText replaces text in content
func (a *App) ReplaceText(content, findText, replaceText string, caseSensitive bool) string {
	if !caseSensitive {
		return caseInsensitiveReplace(content, findText, replaceText)
	}
	return strings.ReplaceAll(content, findText, replaceText)
}

// caseInsensitiveReplace performs case-insensitive string replacement
func caseInsensitiveReplace(content, findText, replaceText string) string {
	if findText == "" {
		return content
	}
	
	lowerContent := strings.ToLower(content)
	lowerFind := strings.ToLower(findText)
	
	var result strings.Builder
	start := 0
	
	for {
		index := strings.Index(lowerContent[start:], lowerFind)
		if index == -1 {
			result.WriteString(content[start:])
			break
		}
		
		actualIndex := start + index
		result.WriteString(content[start:actualIndex])
		result.WriteString(replaceText)
		start = actualIndex + len(findText)
	}
	
	return result.String()
}

// ShowMessageDialog shows a message dialog
func (a *App) ShowMessageDialog(title, message string) {
	runtime.MessageDialog(a.ctx, runtime.MessageDialogOptions{
		Type:    runtime.InfoDialog,
		Title:   title,
		Message: message,
	})
}

// ShowErrorDialog shows an error dialog
func (a *App) ShowErrorDialog(title, message string) {
	runtime.MessageDialog(a.ctx, runtime.MessageDialogOptions{
		Type:    runtime.ErrorDialog,
		Title:   title,
		Message: message,
	})
}

// ShowQuestionDialog shows a question dialog
func (a *App) ShowQuestionDialog(title, message string) (string, error) {
	return runtime.MessageDialog(a.ctx, runtime.MessageDialogOptions{
		Type:    runtime.QuestionDialog,
		Title:   title,
		Message: message,
		Buttons: []string{"Yes", "No", "Cancel"},
	})
}

// CleanupOldTempFiles removes old temporary files
func (a *App) CleanupOldTempFiles() {
	// Remove temp files for tabs that are closed
	files, err := os.ReadDir(a.tempDir)
	if err != nil {
		return
	}
	
	for _, file := range files {
		// Check if this temp file belongs to an active tab
		isActive := false
		for _, tab := range a.tabs {
			if filepath.Base(tab.TempFilePath) == file.Name() {
				isActive = true
				break
			}
		}
		
		if !isActive {
			os.Remove(filepath.Join(a.tempDir, file.Name()))
		}
	}
}

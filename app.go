package main

import (
	"context"
	"os"
	"path/filepath"
	"strings"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

// App struct
type App struct {
	ctx          context.Context
	currentFile  string
	content      string
	isDirty      bool
	isModified   bool
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{
		currentFile: "",
		content:     "",
		isDirty:     false,
		isModified:  false,
	}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

// NewFile creates a new file
func (a *App) NewFile() bool {
	if a.isDirty {
		return false // Frontend will handle confirmation
	}
	a.currentFile = ""
	a.content = ""
	a.isDirty = false
	a.isModified = false
	return true
}

// OpenFile opens a file dialog and reads the selected file
func (a *App) OpenFile() map[string]interface{} {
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

	a.currentFile = filePath
	a.content = string(content)
	a.isDirty = false
	a.isModified = false

	result["success"] = true
	result["content"] = a.content
	result["filename"] = filepath.Base(filePath)
	result["filepath"] = filePath
	return result
}

// SaveFile saves the current file
func (a *App) SaveFile(content string) map[string]interface{} {
	result := make(map[string]interface{})

	if a.currentFile == "" {
		return a.SaveFileAs(content)
	}

	err := os.WriteFile(a.currentFile, []byte(content), 0644)
	if err != nil {
		result["success"] = false
		result["error"] = err.Error()
		return result
	}

	a.content = content
	a.isDirty = false
	a.isModified = false

	result["success"] = true
	result["filename"] = filepath.Base(a.currentFile)
	result["filepath"] = a.currentFile
	return result
}

// SaveFileAs saves the file with a new name
func (a *App) SaveFileAs(content string) map[string]interface{} {
	result := make(map[string]interface{})

	filePath, err := runtime.SaveFileDialog(a.ctx, runtime.SaveDialogOptions{
		Title:           "Save File As",
		DefaultFilename: "Untitled.txt",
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

	a.currentFile = filePath
	a.content = content
	a.isDirty = false
	a.isModified = false

	result["success"] = true
	result["filename"] = filepath.Base(filePath)
	result["filepath"] = filePath
	return result
}

// GetCurrentFile returns the current file path
func (a *App) GetCurrentFile() string {
	return a.currentFile
}

// GetCurrentFileName returns the current file name
func (a *App) GetCurrentFileName() string {
	if a.currentFile == "" {
		return "Untitled"
	}
	return filepath.Base(a.currentFile)
}

// SetDirty sets the dirty flag
func (a *App) SetDirty(dirty bool) {
	a.isDirty = dirty
}

// IsDirty returns the dirty flag
func (a *App) IsDirty() bool {
	return a.isDirty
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
		// Case insensitive replacement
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

// GetFileInfo returns information about the current file
func (a *App) GetFileInfo() map[string]interface{} {
	result := make(map[string]interface{})
	
	if a.currentFile == "" {
		result["exists"] = false
		result["filename"] = "Untitled"
		return result
	}
	
	info, err := os.Stat(a.currentFile)
	if err != nil {
		result["exists"] = false
		result["error"] = err.Error()
		return result
	}
	
	result["exists"] = true
	result["filename"] = info.Name()
	result["size"] = info.Size()
	result["modified"] = info.ModTime()
	result["filepath"] = a.currentFile
	
	return result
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

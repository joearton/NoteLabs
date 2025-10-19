#!/bin/bash

# NoteLabs Installation Helper Script for macOS
# This script helps install NoteLabs and bypass macOS Gatekeeper restrictions

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Print colored messages
print_info() {
    echo -e "${BLUE}ℹ ${NC}$1"
}

print_success() {
    echo -e "${GREEN}✓ ${NC}$1"
}

print_warning() {
    echo -e "${YELLOW}⚠ ${NC}$1"
}

print_error() {
    echo -e "${RED}✗ ${NC}$1"
}

# Print header
echo ""
echo "=========================================="
echo "  NoteLabs Installation Helper for macOS  "
echo "=========================================="
echo ""

# Check if running on macOS
if [[ "$OSTYPE" != "darwin"* ]]; then
    print_error "This script is for macOS only!"
    exit 1
fi

# Find NoteLabs.app
APP_PATH=""

# Check current directory
if [ -d "NoteLabs.app" ]; then
    APP_PATH="./NoteLabs.app"
    print_info "Found NoteLabs.app in current directory"
# Check if in build/bin
elif [ -d "build/bin/NoteLabs.app" ]; then
    APP_PATH="build/bin/NoteLabs.app"
    print_info "Found NoteLabs.app in build/bin"
# Check Downloads folder
elif [ -d "$HOME/Downloads/NoteLabs.app" ]; then
    APP_PATH="$HOME/Downloads/NoteLabs.app"
    print_info "Found NoteLabs.app in Downloads folder"
else
    print_error "NoteLabs.app not found!"
    echo ""
    echo "Please make sure NoteLabs.app is in one of these locations:"
    echo "  - Current directory"
    echo "  - build/bin/"
    echo "  - ~/Downloads/"
    echo ""
    echo "Or specify the path manually:"
    read -p "Enter path to NoteLabs.app: " APP_PATH
    
    if [ ! -d "$APP_PATH" ]; then
        print_error "Invalid path: $APP_PATH"
        exit 1
    fi
fi

print_success "NoteLabs.app found at: $APP_PATH"
echo ""

# Remove quarantine attributes
print_info "Removing quarantine attributes..."
if xattr -cr "$APP_PATH" 2>/dev/null; then
    print_success "Quarantine attributes removed"
else
    print_warning "Could not remove some attributes (this is usually OK)"
fi

# Fix permissions
print_info "Setting proper permissions..."
chmod -R 755 "$APP_PATH" 2>/dev/null || true
print_success "Permissions set"

# Ask user if they want to move to Applications
echo ""
read -p "Do you want to move NoteLabs to Applications folder? (y/n): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    INSTALL_PATH="/Applications/NoteLabs.app"
    
    # Check if already exists
    if [ -d "$INSTALL_PATH" ]; then
        print_warning "NoteLabs already exists in Applications"
        read -p "Do you want to replace it? (y/n): " -n 1 -r
        echo ""
        
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            print_info "Removing old version..."
            rm -rf "$INSTALL_PATH"
            print_success "Old version removed"
        else
            print_info "Installation cancelled"
            exit 0
        fi
    fi
    
    # Copy to Applications
    print_info "Copying to Applications folder..."
    cp -R "$APP_PATH" "$INSTALL_PATH"
    print_success "NoteLabs installed to Applications"
    
    # Try to open
    echo ""
    read -p "Do you want to open NoteLabs now? (y/n): " -n 1 -r
    echo ""
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_info "Opening NoteLabs..."
        open "$INSTALL_PATH"
        print_success "NoteLabs opened!"
    fi
else
    print_info "NoteLabs prepared but not moved to Applications"
    
    # Try to open from current location
    echo ""
    read -p "Do you want to open NoteLabs now? (y/n): " -n 1 -r
    echo ""
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_info "Opening NoteLabs..."
        open "$APP_PATH"
        print_success "NoteLabs opened!"
    fi
fi

# Final instructions
echo ""
echo "=========================================="
print_success "Installation complete!"
echo "=========================================="
echo ""
print_info "If macOS blocks the app with a security warning:"
echo "  1. Right-click NoteLabs.app → Open (don't double-click)"
echo "  2. Click 'Open' on the confirmation dialog"
echo ""
print_info "Or via System Settings:"
echo "  1. System Settings → Privacy & Security"
echo "  2. Scroll down and click 'Open Anyway'"
echo ""
print_info "For more help, see INSTALL_MAC.md"
echo ""


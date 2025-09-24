# Plasmo + Tailwind CSS Starter Template

**🚀 A Modern Browser Extension Starter Template**

A powerful and modern starter template for building browser extensions using the [Plasmo Framework](https://plasmo.com/) and [Tailwind CSS](https://tailwindcss.com/).

## ✨ Features

- 🔥 **Plasmo Framework** - Next-gen browser extension development framework
- 🎨 **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- 🧩 **shadcn/ui Components** - Beautiful and accessible UI components
- 📱 **TypeScript Support** - Full TypeScript support with type safety
- 🌐 **Internationalization (i18n)** - Multi-language support built-in
- 📦 **Modern Build System** - Hot reload and optimized production builds
- ⚡ **Hot Reload** - Instant development feedback
- 🎯 **Clean Architecture** - Well-structured and maintainable codebase

## 🛠️ Tech Stack

- **Framework**: [Plasmo](https://plasmo.com/)
- **UI Library**: [React 18](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: Plasmo (Built on top of Webpack)

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ 
- npm, yarn, or pnpm

### Installation

1. **Clone this template**
   ```bash
   git clone <repository-url>
   cd plasmo-tailwind-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start development**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Load extension in browser**
   - Open Chrome/Edge and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `build/chrome-mv3-dev` folder

## 📁 Project Structure

```
plasmo-tailwind-starter/
├── components/          # React components
│   └── ui/             # shadcn/ui components
├── contents/           # Content scripts
├── locales/            # Internationalization files
│   ├── en/            # English translations
│   └── zh_CN/         # Chinese translations
├── utils/              # Utility functions
├── popup.tsx           # Extension popup
├── options.tsx         # Options page
├── style.css           # Global styles
├── tailwind.config.js  # Tailwind configuration
└── package.json        # Project configuration
```

## 🎨 UI Components

This template includes commonly used shadcn/ui components:

- `Button` - Customizable button component
- `Card` - Container component with header and content
- `Input` - Form input component
- `Label` - Form label component
- `Select` - Dropdown select component
- `Checkbox` - Checkbox input component
- `RadioGroup` - Radio button group component

## 🌐 Internationalization

The template includes built-in i18n support:

- English (`en`) and Chinese (`zh_CN`) translations included
- Easy to add more languages
- Automatic language detection
- Usage: `t("keyName")` in components

### Adding New Languages

1. Create a new folder in `locales/` (e.g., `locales/fr/`)
2. Add `messages.json` with translations
3. Update the language detection logic in `utils/i18n.ts`

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development mode with hot reload
- `npm run build` - Build for production
- `npm run package` - Package extension for distribution

### Adding New Features

1. **Popup Window**: Edit `popup.tsx`
2. **Options Page**: Edit `options.tsx`
3. **Content Scripts**: Add files to `contents/` folder
4. **Background Scripts**: Add files to `background/` folder
5. **UI Components**: Add to `components/` folder

### Styling

- Use Tailwind CSS classes for styling
- Global styles in `style.css`
- Component-specific styles using Tailwind
- CSS variables for theme customization

## 📦 Building for Production

```bash
npm run build
```

The built extension will be in the `build/` folder:
- `build/chrome-mv3-prod/` - Chrome/Edge extension
- `build/firefox-mv2-prod/` - Firefox extension (if configured)

## 🚀 Distribution

```bash
npm run package
```

This creates a `.zip` file ready for upload to browser extension stores.

## 🎯 Example Usage

The template includes example implementations:

1. **Popup Interface** - Clean, modern popup with gradient design
2. **Options Page** - Settings page with form controls
3. **Content Script Example** - Basic content script functionality
4. **Storage Integration** - Chrome storage API usage examples
5. **i18n Implementation** - Multi-language support examples

## 🔍 Browser Compatibility

- ✅ Chrome (Manifest V3)
- ✅ Edge (Manifest V3) 
- ✅ Firefox (Manifest V2, with configuration)
- ✅ Safari (with additional setup)

## 📚 Learning Resources

- [Plasmo Documentation](https://docs.plasmo.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/docs)
- [Chrome Extension API](https://developer.chrome.com/docs/extensions/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this template for your projects.

## 🙏 Acknowledgments

- [Plasmo Team](https://plasmo.com/) for the amazing framework
- [shadcn](https://twitter.com/shadcn) for the beautiful UI components
- [Tailwind CSS Team](https://tailwindcss.com/) for the utility-first CSS framework

---

**Ready to build amazing browser extensions! 🚀**

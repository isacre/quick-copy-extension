# Quick Copy Extension

A Chrome extension that allows you to save and copy links quickly and easily. Organize your favorite links and copy them with a single click.

![Quick Copy Extension](./src/assets/copy.png)

## 🚀 Features

- ✅ Save links with custom title
- ✅ Search saved links
- ✅ Copy links to clipboard with one click
- ✅ Remove unwanted links
- ✅ Local storage (all data stays in your browser)

## 📦 Development Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create the build:
   ```bash
   npm run build
   ```

The build will be generated in the `dist/` folder, ready to be packaged and executed in Chrome.

4. Load the extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the project's `dist/` folder

## 📋 Technologies Used

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Chrome Extensions API (Manifest V3)

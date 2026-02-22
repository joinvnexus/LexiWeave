# LexiWeave 🕸️

A Chrome extension that helps you learn Spanish or French by replacing English words on any webpage with translations.

## What It Does

When you browse any website, LexiWeave automatically replaces some English words with their translations (Spanish or French). For example:

- "hello" → "hola" (Spanish) or "bonjour" (French)
- "world" → "mundo" (Spanish) or "monde" (French)  
- "friend" → "amigo" (Spanish) or "ami" (French)

## How It Works - Step by Step

### 1. The Popup (Your Control Panel)
When you click the extension icon, you see:

- **Enable Extension** toggle - Turn it ON/OFF
- **Target Language** - Choose Spanish or French
- **Replacement Frequency** - Choose how many words to replace (1-30%)
- Shows "Active on this page" when running

### 2. The Content Script (The Brain)
This runs on every webpage you visit:

- Scans all text on the page (but ignores buttons, menus, code blocks)
- Finds matching words from its dictionary
- Randomly replaces some of them based on your chosen percentage
- Wraps translated words in special blue highlighting

### 3. The Storage (Memory)
Saves your settings so they persist:
- Whether extension is ON/OFF
- Which language you chose
- What percentage to replace

### 4. The Tooltip Feature
When you hover over any translated blue word:
- A black bubble appears
- Shows you the original English word
- Helps you learn while browsing

## Smart Features

✅ Works on modern websites (Facebook, Twitter, React apps) - doesn't break them  
✅ Ignores code - won't translate programming code or scripts  
✅ Preserves capitalization - "Hello" becomes "Hola" (capitalized)  
✅ Real-time updates - change settings and pages update immediately  
✅ Dynamic content - works on pages that load content after scrolling  

## Supported Words

The MVP version includes 15 common words:

| English | Spanish | French |
|---------|---------|--------|
| hello | hola | bonjour |
| world | mundo | monde |
| friend | amigo | ami |
| good | bueno | bon |
| food | comida | nourriture |
| water | agua | eau |
| house | casa | maison |
| car | coche | voiture |
| book | libro | livre |
| dog | perro | chien |
| cat | gato | chat |
| day | día | jour |
| night | noche | nuit |
| big | grande | grand |
| small | pequeño | petit |

## Technical Implementation

### TreeWalker
Efficiently finds text nodes without slowing down the page. It walks through the DOM tree and filters out non-text elements.

### MutationObserver  
Watches for new content (like infinite scroll) and processes new text nodes automatically.

### WeakSet
Remembers what's already processed to avoid double-translation and improve performance.

### CSS Tooltips
Pure CSS tooltips - no JavaScript needed for hover effects. The tooltip shows the original English word when you hover over a translated word.

## Installation

1. Clone this repository
2. Run `npm install`
3. Run `npm run dev` to start development
4. Load the extension in Chrome from the `dist` folder

## Building

```
npm run build
```

This will create the production build in the `dist` folder.

## License

MIT

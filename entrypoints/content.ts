import { defineContentScript } from 'wxt/sandbox';
import { StorageManager } from '../utils/storage';
import type { Language } from '../types';

// Hardcoded dictionary for MVP
const DICTIONARY: Record<string, { es: string; fr: string }> = {
  'hello': { es: 'hola', fr: 'bonjour' },
  'world': { es: 'mundo', fr: 'monde' },
  'friend': { es: 'amigo', fr: 'ami' },
  'good': { es: 'bueno', fr: 'bon' },
  'food': { es: 'comida', fr: 'nourriture' },
  'water': { es: 'agua', fr: 'eau' },
  'house': { es: 'casa', fr: 'maison' },
  'car': { es: 'coche', fr: 'voiture' },
  'book': { es: 'libro', fr: 'livre' },
  'dog': { es: 'perro', fr: 'chien' },
  'cat': { es: 'gato', fr: 'chat' },
  'day': { es: 'día', fr: 'jour' },
  'night': { es: 'noche', fr: 'nuit' },
  'big': { es: 'grande', fr: 'grand' },
  'small': { es: 'pequeño', fr: 'petit' },
};

class LexiWeaveContent {
  private enabled = true;
  private targetLanguage: Language = 'es';
  private difficulty = 10;
  private observer: MutationObserver | null = null;
  private processedNodes = new WeakSet<Node>();

  constructor() {
    this.initialize();
  }

  private async initialize(): Promise<void> {
    // Load initial settings
    const settings = await StorageManager.getAllSettings();
    this.enabled = settings.isEnabled;
    this.targetLanguage = settings.targetLanguage;
    this.difficulty = settings.difficulty;

    // Watch for changes
    StorageManager.watchEnabled((enabled) => {
      this.enabled = enabled;
      this.toggleProcessing();
    });

    StorageManager.watchLanguage((language) => {
      this.targetLanguage = language;
      if (this.enabled) {
        this.processDocument();
      }
    });

    StorageManager.watchDifficulty((difficulty) => {
      this.difficulty = difficulty;
      if (this.enabled) {
        this.processDocument();
      }
    });

    // Start processing if enabled
    if (this.enabled) {
      this.startProcessing();
    }
  }

  private toggleProcessing(): void {
    if (this.enabled) {
      this.startProcessing();
    } else {
      this.stopProcessing();
      this.restoreOriginalText();
    }
  }

  private startProcessing(): void {
    this.processDocument();
    this.observeMutations();
  }

  private stopProcessing(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }

  private restoreOriginalText(): void {
    const highlights = document.querySelectorAll('.lexi-highlight');
    highlights.forEach((element) => {
      const originalText = element.getAttribute('data-original');
      if (originalText && element.parentNode) {
        const textNode = document.createTextNode(originalText);
        element.parentNode.replaceChild(textNode, element);
      }
    });
  }

  private observeMutations(): void {
    this.observer = new MutationObserver((mutations) => {
      let shouldProcess = false;
      
      for (const mutation of mutations) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          shouldProcess = true;
          break;
        }
      }

      if (shouldProcess) {
        this.processDocument();
      }
    });

    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  private shouldProcessNode(node: Node): boolean {
    if (node.nodeType !== Node.TEXT_NODE) return false;
    
    const parent = node.parentElement;
    if (!parent) return false;

    // Skip if already processed
    if (this.processedNodes.has(node)) return false;

    // Skip script, style, and other non-content elements
    const skipTags = ['script', 'style', 'noscript', 'textarea', 'input', 'code', 'pre'];
    if (skipTags.includes(parent.tagName.toLowerCase())) return false;

    // Skip contenteditable elements
    if (parent.isContentEditable) return false;

    // Skip if parent already contains our highlight spans
    if (parent.classList.contains('lexi-highlight')) return false;

    return true;
  }

  private processDocument(): void {
    if (!this.enabled) return;

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          return this.shouldProcessNode(node) 
            ? NodeFilter.FILTER_ACCEPT 
            : NodeFilter.FILTER_REJECT;
        }
      }
    );

    const textNodes: Text[] = [];
    let node: Text | null;
    
    while (node = walker.nextNode() as Text | null) {
      textNodes.push(node);
    }

    textNodes.forEach(node => this.processTextNode(node));
  }

  private processTextNode(textNode: Text): void {
    const text = textNode.textContent || '';
    if (!text.trim() || text.length < 3) return;

    const words = text.split(/\b/);
    let hasReplacement = false;
    const fragment = document.createDocumentFragment();

    for (const word of words) {
      if (this.shouldReplaceWord(word)) {
        const replacement = this.createReplacementSpan(word);
        fragment.appendChild(replacement);
        hasReplacement = true;
      } else {
        fragment.appendChild(document.createTextNode(word));
      }
    }

    if (hasReplacement && textNode.parentNode) {
      textNode.parentNode.replaceChild(fragment, textNode);
      this.processedNodes.add(textNode);
    }
  }

  private shouldReplaceWord(word: string): boolean {
    const cleanWord = word.toLowerCase().replace(/[^a-z]/g, '');
    
    // Check if word is in dictionary
    if (!DICTIONARY[cleanWord]) return false;

    // Random selection based on difficulty percentage
    const shouldReplace = Math.random() * 100 < this.difficulty;
    
    return shouldReplace && cleanWord.length > 1;
  }

  private createReplacementSpan(originalWord: string): HTMLSpanElement {
    const cleanWord = originalWord.toLowerCase().replace(/[^a-z]/g, '');
    const translation = DICTIONARY[cleanWord][this.targetLanguage];
    
    // Preserve original capitalization
    let displayWord = translation;
    if (originalWord[0] === originalWord[0]?.toUpperCase()) {
      displayWord = displayWord.charAt(0).toUpperCase() + displayWord.slice(1);
    }

    const span = document.createElement('span');
    span.className = 'lexi-highlight';
    span.textContent = displayWord;
    span.setAttribute('data-original', originalWord);
    
    return span;
  }
}

export default defineContentScript({
  matches: ['<all_urls>'],
  main() {
    new LexiWeaveContent();
  }
});
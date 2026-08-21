/**
 * Blofyr Landing Page — Typewriter Effect
 * Character-by-character reveal with syntax highlighting
 */

(function() {
  'use strict';

  // ============================================
  // Syntax Highlighting Tokenizer
  // ============================================
  
  const TOKEN_TYPES = {
    KEYWORD: 'code-keyword',
    FUNCTION: 'code-fn',
    STRING: 'code-string',
    COMMENT: 'code-comment',
    NUMBER: 'code-num',
    OPERATOR: 'code-operator'
  };
  
  /**
   * Tokenize JavaScript code for syntax highlighting
   * @param {string} code - Raw code string
   * @returns {Array<{text: string, type: string}>} Array of tokens
   */
  function tokenizeCode(code) {
    const tokens = [];
    const keywords = ['const', 'let', 'var', 'return', 'function', 'async', 'await'];
    
    let i = 0;
    while (i < code.length) {
      const char = code[i];
      
      // Preserve newlines
      if (char === '\n') {
        tokens.push({ text: char, type: null });
        i++;
        continue;
      }
      
      // Skip whitespace (preserve it for formatting)
      if (char === ' ' || char === '\t') {
        tokens.push({ text: char, type: null });
        i++;
        continue;
      }
      
      // Check for comments
      if (char === '/' && code[i + 1] === '/') {
        let comment = '';
        while (i < code.length && code[i] !== '\n') {
          comment += code[i];
          i++;
        }
        tokens.push({ text: comment, type: TOKEN_TYPES.COMMENT });
        continue;
      }
      
      // Check for strings
      if (char === '"' || char === "'" || char === '`') {
        const quote = char;
        let str = char;
        i++;
        while (i < code.length && code[i] !== quote) {
          if (code[i] === '\\' && i + 1 < code.length) {
            str += code[i] + code[i + 1];
            i += 2;
          } else {
            str += code[i];
            i++;
          }
        }
        if (i < code.length) {
          str += code[i];
          i++;
        }
        tokens.push({ text: str, type: TOKEN_TYPES.STRING });
        continue;
      }
      
      // Check for keywords
      let isKeyword = false;
      for (const kw of keywords) {
        if (code.slice(i, i + kw.length) === kw) {
          const nextChar = code[i + kw.length];
          if (!nextChar || !/[a-zA-Z0-9_$]/.test(nextChar)) {
            tokens.push({ text: kw, type: TOKEN_TYPES.KEYWORD });
            i += kw.length;
            isKeyword = true;
            break;
          }
        }
      }
      if (isKeyword) continue;
      
      // Check for numbers
      if (/[0-9]/.test(char)) {
        let num = '';
        while (i < code.length && /[0-9]/.test(code[i])) {
          num += code[i];
          i++;
        }
        tokens.push({ text: num, type: TOKEN_TYPES.NUMBER });
        continue;
      }
      
      // Check for identifiers (functions and variables)
      if (/[a-zA-Z_$]/.test(char)) {
        let identifier = '';
        while (i < code.length && /[a-zA-Z0-9_$]/.test(code[i])) {
          identifier += code[i];
          i++;
        }
        
        // Check if this is a function call (followed by parenthesis)
        let nextNonSpace = i;
        while (nextNonSpace < code.length && code[nextNonSpace] === ' ') {
          nextNonSpace++;
        }
        
        if (code[nextNonSpace] === '(') {
          tokens.push({ text: identifier, type: TOKEN_TYPES.FUNCTION });
        } else {
          tokens.push({ text: identifier, type: null });
        }
        continue;
      }
      
      // Operators and punctuation
      if (/[+\-*/=<>{}[\]():;,.]/.test(char)) {
        tokens.push({ text: char, type: TOKEN_TYPES.OPERATOR });
        i++;
        continue;
      }
      
      // Default - just add the character
      tokens.push({ text: char, type: null });
      i++;
    }
    
    return tokens;
  }

  // ============================================
  // Typewriter Class
  // ============================================
  
  class Typewriter {
    constructor(element, options = {}) {
      this.element = element;
      this.options = {
        typingSpeed: options.typingSpeed || 40,
        cursorChar: options.cursorChar || '|',
        onComplete: options.onComplete || null,
        onStart: options.onStart || null
      };
      
      this.tokens = [];
      this.currentIndex = 0;
      this.isTyping = false;
      this.isPaused = false;
      this.timeoutId = null;
      this.cursorElement = null;
    }

    /**
     * Initialize with code snippet
     * @param {string} code - The code to type
     */
    init(code) {
      // Clear existing content
      this.element.innerHTML = '';
      
      // Tokenize the code
      this.tokens = tokenizeCode(code);
      this.currentIndex = 0;
      
      // Create cursor element
      this.cursorElement = document.createElement('span');
      this.cursorElement.className = 'editor__cursor';
      this.cursorElement.textContent = this.options.cursorChar;
      this.element.appendChild(this.cursorElement);
    }

    /**
     * Start typing
     * @param {string} code - Optional code to type
     */
    start(code) {
      if (code) {
        this.init(code);
      }

      if (this.tokens.length === 0) return;

      // Call onStart callback
      if (this.options.onStart) {
        this.options.onStart();
      }

      this.isTyping = true;
      this.isPaused = false;
      this.typeNextChar();
    }

    /**
     * Type next character
     */
    typeNextChar() {
      if (!this.isTyping || this.isPaused) return;

      if (this.currentIndex >= this.tokens.length) {
        this.finish();
        return;
      }

      const token = this.tokens[this.currentIndex];
      
      // Create span for the token
      const span = document.createElement('span');
      span.textContent = token.text;
      
      if (token.type) {
        span.className = token.type;
      }
      
      // Insert before cursor
      this.element.insertBefore(span, this.cursorElement);
      
      this.currentIndex++;

      // Schedule next character
      this.timeoutId = setTimeout(() => {
        this.typeNextChar();
      }, this.options.typingSpeed);
    }

    /**
     * Finish typing
     */
    finish() {
      this.isTyping = false;
      
      // Remove cursor blinking
      if (this.cursorElement) {
        this.cursorElement.style.animation = 'none';
      }

      // Call onComplete callback
      if (this.options.onComplete) {
        this.options.onComplete();
      }
    }

    /**
     * Stop typing
     */
    stop() {
      this.isTyping = false;
      this.isPaused = false;
      
      if (this.timeoutId) {
        clearTimeout(this.timeoutId);
        this.timeoutId = null;
      }
    }

    /**
     * Pause typing
     */
    pause() {
      this.isPaused = true;
    }

    /**
     * Resume typing
     */
    resume() {
      this.isPaused = false;
      if (this.isTyping) {
        this.typeNextChar();
      }
    }

    /**
     * Reset typewriter
     */
    reset() {
      this.stop();
      this.element.innerHTML = '';
      this.tokens = [];
      this.currentIndex = 0;
      
      // Recreate cursor
      this.cursorElement = document.createElement('span');
      this.cursorElement.className = 'editor__cursor';
      this.cursorElement.textContent = this.options.cursorChar;
      this.element.appendChild(this.cursorElement);
    }

    /**
     * Check if currently typing
     */
    get isRunning() {
      return this.isTyping;
    }
  }

  // Export for global use
  window.Typewriter = Typewriter;

})();
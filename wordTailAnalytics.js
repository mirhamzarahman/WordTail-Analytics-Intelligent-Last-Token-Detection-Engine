/**
 * WordTail Analytics
 * -----------------------------------------
 * A lightweight utility for extracting the
 * length of the final meaningful word from
 * any text input.
 *
 * Concept:
 * Useful for document processing, search
 * indexing, logging systems, metadata
 * generation, and NLP preprocessing.
 */

class WordTailAnalytics {
    /**
     * Returns the length of the last meaningful word.
     *
     * @param {string} text
     * @returns {number}
     */
    static getLastWordLength(text) {
        if (typeof text !== "string") {
            throw new TypeError("Input must be a string.");
        }

        let pointer = text.length - 1;

        // Ignore trailing spaces
        while (pointer >= 0 && text[pointer] === " ") {
            pointer--;
        }

        let lastWordLength = 0;

        // Count characters of the final word
        while (pointer >= 0 && text[pointer] !== " ") {
            lastWordLength++;
            pointer--;
        }

        return lastWordLength;
    }
}

/* ---------------- Example ---------------- */

const message = "   Project deployment completed successfully   ";

console.log(
    "Last word length:",
    WordTailAnalytics.getLastWordLength(message)
);

module.exports = WordTailAnalytics;

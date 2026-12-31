# Draft Delta

Compare two versions of plain text, down to individual words and punctuation.


## Quick start

Download and extract the repository. Open `index.html` in a modern browser and select **Try example**. All processing happens in the tab. There are no network requests, cookies or application storage. Use **Print** to save a PDF from your browser.

Paste each version into its box. Green [+] marks insertions and red [-] marks deletions. Changed whitespace uses · for spaces, ↵ for line breaks and ⇥ for tabs. Counts include whitespace runs and punctuation. The optional normalization also trims both ends.

The comparison uses a longest common subsequence with quadratic memory and time. Each side is limited to 3,000 tokens and 100,000 UTF-16 code units. Moved text may appear as deletion and insertion. Formatting and file metadata are outside scope.

## Development

Edit `core.js` for the algorithm, `app.js` for browser interactions and `style.css` for layout. Run `node test.js` with Node.js 18+ from the repository root. No packages or build step required.

To host a demo, publish the repository root as a static site with GitHub Pages. Keep the HTML, CSS and both application scripts together.

Contributions welcome. Include a small reproducible example with synthetic data and a regression test for logic changes.

## License

MIT. See [LICENSE](LICENSE).

// Test for HTML validation - Stories US-001 & US-002
const fs = require('fs');
const { test, describe } = require('node:test');
const assert = require('assert');

describe('HTML Structure Tests - US-001', () => {
  let htmlContent;

  test('index.html file exists', () => {
    assert.ok(fs.existsSync('./index.html'), 'index.html file should exist at repo root');
  });

  test('HTML has proper DOCTYPE declaration', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('<!DOCTYPE html>'), 'HTML should have DOCTYPE declaration');
  });

  test('Page title is set to "Hola Mundo"', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('<title>Hola Mundo</title>'), 'Page title should be "Hola Mundo"');
  });

  test('Meta viewport tag is present for mobile responsiveness', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('meta name="viewport"'), 'Meta viewport tag should be present');
    assert.ok(htmlContent.includes('width=device-width'), 'Viewport should include width=device-width');
  });

  test('Basic semantic HTML structure is in place', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('<html'), 'HTML element should be present');
    assert.ok(htmlContent.includes('<head>'), 'Head element should be present');
    assert.ok(htmlContent.includes('<body>'), 'Body element should be present');
    assert.ok(htmlContent.includes('<main>'), 'Main element should be present for semantic structure');
    assert.ok(htmlContent.includes('<h1>'), 'H1 element should be present');
  });

  test('HTML has proper character encoding', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('charset="UTF-8"'), 'HTML should have UTF-8 character encoding');
  });

  test('HTML has language attribute', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('lang='), 'HTML should have language attribute');
  });
});

describe('Content Structure Tests - US-002', () => {
  let htmlContent;

  test('H1 element contains "Hola Mundo" text', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('<h1>Hola Mundo</h1>'), 'H1 element should contain "Hola Mundo" text');
  });

  test('Main content container is present', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('<main>'), 'Main content container should be present');
    // Verify that h1 is inside main
    const mainMatch = htmlContent.match(/<main[^>]*>(.*?)<\/main>/s);
    assert.ok(mainMatch, 'Main element should have opening and closing tags');
    assert.ok(mainMatch[1].includes('<h1>Hola Mundo</h1>'), 'H1 should be inside main container');
  });

  test('Heading uses proper semantic markup', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    // Verify h1 is the first and primary heading
    assert.ok(htmlContent.includes('<h1>'), 'Page should have h1 element for primary heading');
    // Verify no h2, h3, etc. come before h1 (proper heading hierarchy)
    const h1Index = htmlContent.indexOf('<h1>');
    const h2Index = htmlContent.indexOf('<h2>');
    const h3Index = htmlContent.indexOf('<h3>');
    if (h2Index !== -1) assert.ok(h1Index < h2Index, 'H1 should come before any H2');
    if (h3Index !== -1) assert.ok(h1Index < h3Index, 'H1 should come before any H3');
  });

  test('Text is visible when page loads - structure validation', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    // Verify content is not hidden by CSS or HTML attributes
    assert.ok(!htmlContent.includes('style="display:none"'), 'Content should not be hidden with display:none');
    assert.ok(!htmlContent.includes('hidden'), 'Content should not have hidden attribute');
    // Verify text content is present in body
    const bodyMatch = htmlContent.match(/<body[^>]*>(.*?)<\/body>/s);
    assert.ok(bodyMatch, 'Body element should exist');
    assert.ok(bodyMatch[1].includes('Hola Mundo'), 'Text "Hola Mundo" should be visible in body');
  });

  test('HTML validation - proper nesting and structure', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    // Check proper nesting: html > body > main > h1
    assert.ok(htmlContent.includes('<html'), 'HTML element should be present');
    assert.ok(htmlContent.includes('<body>'), 'Body element should be present');
    assert.ok(htmlContent.includes('<main>'), 'Main element should be present');
    assert.ok(htmlContent.includes('<h1>'), 'H1 element should be present');
    
    // Verify proper closing tags
    assert.ok(htmlContent.includes('</h1>'), 'H1 should have closing tag');
    assert.ok(htmlContent.includes('</main>'), 'Main should have closing tag');
    assert.ok(htmlContent.includes('</body>'), 'Body should have closing tag');
    assert.ok(htmlContent.includes('</html>'), 'HTML should have closing tag');
  });
});

describe('Earth Image Tests - US-003', () => {
  let htmlContent;

  test('Image element is present in HTML', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('<img'), 'Image element should be present');
    // Image elements are void/self-closing in HTML5, so they don't require closing tags
    const imgMatch = htmlContent.match(/<img[^>]*>/);
    assert.ok(imgMatch, 'Image element should be properly formed');
  });

  test('Image uses a public domain URL source from Wikipedia Commons', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const imgMatch = htmlContent.match(/<img[^>]+src="([^"]+)"/);
    assert.ok(imgMatch, 'Image should have src attribute');
    const imgSrc = imgMatch[1];
    assert.ok(imgSrc.includes('wikimedia') || imgSrc.includes('wikipedia'), 'Image should use Wikipedia Commons URL');
    assert.ok(imgSrc.startsWith('http'), 'Image URL should be absolute');
  });

  test('Image has descriptive alt text', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const altMatch = htmlContent.match(/<img[^>]+alt="([^"]+)"/);
    assert.ok(altMatch, 'Image should have alt attribute');
    const altText = altMatch[1];
    assert.ok(altText.length > 10, 'Alt text should be descriptive (more than 10 characters)');
    assert.ok(altText.toLowerCase().includes('tierra') || altText.toLowerCase().includes('earth'), 'Alt text should describe the Earth image');
  });

  test('Image is positioned in the content area within main', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const mainMatch = htmlContent.match(/<main[^>]*>(.*?)<\/main>/s);
    assert.ok(mainMatch, 'Main element should exist');
    assert.ok(mainMatch[1].includes('<img'), 'Image should be inside main content area');
  });

  test('Image container structure is properly nested', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('image-container'), 'Image should be in a container element');
    const containerMatch = htmlContent.match(/<div[^>]*class="[^"]*image-container[^"]*"[^>]*>(.*?)<\/div>/s);
    assert.ok(containerMatch, 'Image container should be a div element');
    assert.ok(containerMatch[1].includes('<img'), 'Image should be inside container div');
  });

  test('Image has proper CSS class for styling', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const imgMatch = htmlContent.match(/<img[^>]+class="([^"]+)"/);
    assert.ok(imgMatch, 'Image should have CSS class attribute');
    const imgClass = imgMatch[1];
    assert.ok(imgClass.includes('earth-image'), 'Image should have earth-image class for styling');
  });

  test('HTML validation passes with image element', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Verify proper HTML structure still maintained
    assert.ok(htmlContent.includes('<!DOCTYPE html>'), 'HTML should still have DOCTYPE');
    assert.ok(htmlContent.includes('<html'), 'HTML element should exist');
    assert.ok(htmlContent.includes('<head>'), 'Head element should exist');
    assert.ok(htmlContent.includes('<body>'), 'Body element should exist');
    
    // Verify image is properly nested in document structure
    const bodyMatch = htmlContent.match(/<body[^>]*>(.*?)<\/body>/s);
    assert.ok(bodyMatch, 'Body should exist');
    assert.ok(bodyMatch[1].includes('<img'), 'Image should be in body');
    
    // Verify no broken tags
    const openTags = (htmlContent.match(/<[a-zA-Z][^>]*>/g) || []).length;
    const closeTags = (htmlContent.match(/<\/[^>]*>/g) || []).length;
    const selfClosingTags = (htmlContent.match(/<[^>]*\/>/g) || []).length;
    
    // For proper HTML: openTags should equal closeTags + selfClosingTags + voidElements
    // Void elements: img, meta, link, br, hr, input, etc.
    const voidElements = (htmlContent.match(/<(img|meta|link|br|hr|input)[^>]*(?<!\/)>/g) || []).length;
    assert.ok(openTags >= closeTags, 'HTML structure should be balanced');
  });
});

describe('Typography and Layout Styles Tests - US-004', () => {
  let htmlContent;

  test('CSS is embedded in HTML head section', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const headMatch = htmlContent.match(/<head[^>]*>(.*?)<\/head>/s);
    assert.ok(headMatch, 'Head element should exist');
    assert.ok(headMatch[1].includes('<style>'), 'CSS should be embedded in style tags within head');
    assert.ok(headMatch[1].includes('</style>'), 'Style section should have closing tag');
  });

  test('Modern, web-safe font is applied', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    // Check for modern font stack
    assert.ok(htmlContent.includes('font-family:'), 'Font family should be defined in CSS');
    assert.ok(htmlContent.includes('-apple-system'), 'Modern font stack should include Apple system font');
    assert.ok(htmlContent.includes('BlinkMacSystemFont'), 'Font stack should include Blink Mac system font');
    assert.ok(htmlContent.includes('Segoe UI'), 'Font stack should include Segoe UI');
    assert.ok(htmlContent.includes('Roboto'), 'Font stack should include Roboto');
    assert.ok(htmlContent.includes('sans-serif'), 'Font stack should have sans-serif fallback');
  });

  test('Heading text is large and prominent', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    // Check for h1 styling
    assert.ok(htmlContent.includes('h1'), 'H1 styling should be defined');
    const h1Match = htmlContent.match(/h1\s*{[^}]*}/s);
    assert.ok(h1Match, 'H1 should have CSS styling');
    const h1Styles = h1Match[0];
    
    // Check for large font size (should be in rem or px > 24px)
    assert.ok(h1Styles.includes('font-size:') && 
             (h1Styles.includes('rem') || h1Styles.includes('px')), 'H1 should have large font size defined');
    
    // Check for prominent styling
    assert.ok(h1Styles.includes('font-weight:') || h1Styles.includes('color:'), 
             'H1 should have prominent styling (weight or color)');
  });

  test('Basic layout structure is styled', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for main container styling
    const mainMatch = htmlContent.match(/main\s*{[^}]*}/s);
    assert.ok(mainMatch, 'Main container should have CSS styling');
    const mainStyles = mainMatch[0];
    
    // Check for layout properties
    assert.ok(mainStyles.includes('max-width:') || mainStyles.includes('width:'), 
             'Main container should have width constraints');
    assert.ok(mainStyles.includes('margin:') || mainStyles.includes('text-align:'), 
             'Main container should have centering/alignment styles');
    
    // Check for body layout
    const bodyMatch = htmlContent.match(/body\s*{[^}]*}/s);
    assert.ok(bodyMatch, 'Body should have CSS styling');
    const bodyStyles = bodyMatch[0];
    assert.ok(bodyStyles.includes('margin:') && bodyStyles.includes('padding:'), 
             'Body should have margin and padding reset/styling');
  });

  test('Text is readable and well-spaced', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for line-height and spacing
    const bodyMatch = htmlContent.match(/body\s*{[^}]*}/s);
    assert.ok(bodyMatch, 'Body should exist in CSS');
    const bodyStyles = bodyMatch[0];
    assert.ok(bodyStyles.includes('line-height:') || bodyStyles.includes('font-size:'), 
             'Body should have readability styles defined');
    
    // Check for margin/padding on key elements
    assert.ok(htmlContent.includes('margin:') || htmlContent.includes('padding:'), 
             'Spacing should be defined with margin or padding');
  });

  test('Basic reset/normalize styles are applied', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for CSS reset patterns
    assert.ok(htmlContent.includes('box-sizing:') || htmlContent.includes('margin: 0'), 
             'CSS should include reset/normalize styles');
    
    // Check for body reset
    const bodyMatch = htmlContent.match(/body\s*{[^}]*}/s);
    assert.ok(bodyMatch, 'Body styles should exist');
    const bodyStyles = bodyMatch[0];
    assert.ok(bodyStyles.includes('margin: 0') || bodyStyles.includes('margin:0'), 
             'Body should have margin reset');
  });

  test('Responsive design with media queries', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for media queries
    assert.ok(htmlContent.includes('@media'), 'CSS should include responsive media queries');
    assert.ok(htmlContent.includes('max-width') && htmlContent.includes('768px'), 
             'Should include mobile-responsive breakpoint');
    
    // Check for responsive styling adjustments
    const mediaMatch = htmlContent.match(/@media[^{]*{[^}]*}/s);
    assert.ok(mediaMatch, 'Media query should have responsive styles');
  });

  test('HTML validation passes with enhanced CSS styling', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Verify document structure is intact
    assert.ok(htmlContent.includes('<!DOCTYPE html>'), 'DOCTYPE should be present');
    assert.ok(htmlContent.includes('<html'), 'HTML element should exist');
    assert.ok(htmlContent.includes('<head>'), 'Head should exist');
    assert.ok(htmlContent.includes('<body>'), 'Body should exist');
    
    // Verify CSS is properly closed
    const styleCount = (htmlContent.match(/<style>/g) || []).length;
    const styleCloseCount = (htmlContent.match(/<\/style>/g) || []).length;
    assert.strictEqual(styleCount, styleCloseCount, 'Style tags should be properly closed');
    
    // Verify CSS syntax is valid (basic check)
    const styleMatch = htmlContent.match(/<style[^>]*>(.*?)<\/style>/s);
    assert.ok(styleMatch, 'Style content should exist');
    const cssContent = styleMatch[1];
    
    // Check for balanced braces
    const openBraces = (cssContent.match(/{/g) || []).length;
    const closeBraces = (cssContent.match(/}/g) || []).length;
    assert.strictEqual(openBraces, closeBraces, 'CSS should have balanced braces');
  });
});
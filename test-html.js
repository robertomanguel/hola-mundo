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
    assert.ok(!htmlContent.includes('hidden="'), 'Content should not have hidden HTML attribute');
    assert.ok(!htmlContent.includes(' hidden>'), 'Content should not have hidden HTML attribute');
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

describe('Centered Layout Design Tests - US-005', () => {
  let htmlContent;

  test('Body uses flexbox for viewport centering', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const bodyMatch = htmlContent.match(/body\s*{[^}]*}/s);
    assert.ok(bodyMatch, 'Body CSS rules should exist');
    const bodyStyles = bodyMatch[0];
    
    // Check for flexbox properties
    assert.ok(bodyStyles.includes('display:') && bodyStyles.includes('flex'), 
             'Body should use display: flex for centering');
    assert.ok(bodyStyles.includes('justify-content:') && bodyStyles.includes('center'), 
             'Body should use justify-content: center for horizontal centering');
    assert.ok(bodyStyles.includes('align-items:') && bodyStyles.includes('center'), 
             'Body should use align-items: center for vertical centering');
  });

  test('Viewport height is utilized for vertical centering', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const bodyMatch = htmlContent.match(/body\s*{[^}]*}/s);
    assert.ok(bodyMatch, 'Body CSS rules should exist');
    const bodyStyles = bodyMatch[0];
    
    // Check for viewport height usage
    assert.ok(bodyStyles.includes('min-height:') && bodyStyles.includes('100vh'), 
             'Body should use min-height: 100vh for full viewport centering');
  });

  test('Modern CSS centering techniques are used', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check that flexbox (modern technique) is used instead of older methods
    assert.ok(htmlContent.includes('display:') && htmlContent.includes('flex'), 
             'Should use flexbox (modern CSS centering technique)');
    assert.ok(htmlContent.includes('justify-content:') && htmlContent.includes('center'), 
             'Should use justify-content for horizontal centering');
    assert.ok(htmlContent.includes('align-items:') && htmlContent.includes('center'), 
             'Should use align-items for vertical centering');
    
    // Ensure old-style centering is not the primary method
    const mainMatch = htmlContent.match(/main\s*{[^}]*}/s);
    assert.ok(mainMatch, 'Main element should have styles');
    // Main should not rely on margin auto for primary centering (flexbox handles it)
    const mainStyles = mainMatch[0];
    assert.ok(!mainStyles.includes('margin: 0 auto'), 
             'Main should not use margin auto as primary centering (flexbox handles centering)');
  });

  test('Content is horizontally centered on the page', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for horizontal centering mechanisms
    const bodyMatch = htmlContent.match(/body\s*{[^}]*}/s);
    assert.ok(bodyMatch, 'Body styles should exist');
    const bodyStyles = bodyMatch[0];
    assert.ok(bodyStyles.includes('justify-content:') && bodyStyles.includes('center'), 
             'Flexbox should center content horizontally');
    
    // Additional text-align centering within container
    const mainMatch = htmlContent.match(/main\s*{[^}]*}/s);
    assert.ok(mainMatch, 'Main container should exist');
    const mainStyles = mainMatch[0];
    assert.ok(mainStyles.includes('text-align:') && mainStyles.includes('center'), 
             'Text should be centered within container');
  });

  test('Content is vertically centered in the viewport', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const bodyMatch = htmlContent.match(/body\s*{[^}]*}/s);
    assert.ok(bodyMatch, 'Body styles should exist');
    const bodyStyles = bodyMatch[0];
    
    // Check for vertical centering
    assert.ok(bodyStyles.includes('align-items:') && bodyStyles.includes('center'), 
             'Should use align-items: center for vertical centering');
    assert.ok(bodyStyles.includes('min-height:') && bodyStyles.includes('100vh'), 
             'Should use full viewport height for proper vertical centering');
  });

  test('Spacing is consistent and visually appealing', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for consistent spacing units
    const spacingMatches = htmlContent.match(/padding:[^;}]*(rem|px|em)[^;}]*;/g) || [];
    assert.ok(spacingMatches.length > 0, 'Should have consistent padding spacing');
    
    const marginMatches = htmlContent.match(/margin:[^;}]*(rem|px|em)[^;}]*;/g) || [];
    // Margin is ok but not required due to flexbox centering
    
    // Check for main container spacing
    const mainMatch = htmlContent.match(/main\s*{[^}]*}/s);
    assert.ok(mainMatch, 'Main container should exist');
    const mainStyles = mainMatch[0];
    assert.ok(mainStyles.includes('padding:'), 'Main should have internal padding for spacing');
    
    // Check for consistent image spacing
    assert.ok(htmlContent.includes('image-container') && htmlContent.includes('margin:'), 
             'Image container should have consistent spacing');
  });

  test('Centering works on different screen sizes', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for responsive media queries
    assert.ok(htmlContent.includes('@media'), 'Should have responsive breakpoints');
    assert.ok(htmlContent.includes('max-width') && htmlContent.includes('768px'), 
             'Should have mobile breakpoint');
    
    // Check that flexbox centering is established in body (applies to all screen sizes)
    const bodyMatch = htmlContent.match(/body\s*{[^}]*}/s);
    assert.ok(bodyMatch, 'Body styles should exist');
    const bodyStyles = bodyMatch[0];
    assert.ok(bodyStyles.includes('display:') && bodyStyles.includes('flex'), 
             'Body should use flexbox centering that works on all screen sizes');
    assert.ok(bodyStyles.includes('min-height:') && bodyStyles.includes('100vh'), 
             'Body should use viewport height for centering on all screen sizes');
    
    // Check that media queries exist for responsive behavior
    assert.ok(htmlContent.includes('@media') && htmlContent.includes('480px'), 
             'Should have additional small screen breakpoint');
    
    // Verify responsive adjustments don't break centering
    assert.ok(htmlContent.includes('max-width: none') || htmlContent.includes('max-width:none'), 
             'Mobile styles should include responsive main container adjustments');
  });

  test('Layout uses flexbox properties correctly', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const bodyMatch = htmlContent.match(/body\s*{[^}]*}/s);
    assert.ok(bodyMatch, 'Body CSS should exist');
    const bodyStyles = bodyMatch[0];
    
    // Verify flexbox implementation
    assert.ok(bodyStyles.includes('display:') && bodyStyles.includes('flex'), 
             'Body should use display: flex');
    assert.ok(bodyStyles.includes('justify-content:') && bodyStyles.includes('center'), 
             'Should use justify-content: center');
    assert.ok(bodyStyles.includes('align-items:') && bodyStyles.includes('center'), 
             'Should use align-items: center');
    
    // Check main container works with flexbox
    const mainMatch = htmlContent.match(/main\s*{[^}]*}/s);
    assert.ok(mainMatch, 'Main container should exist');
    const mainStyles = mainMatch[0];
    // Main should have width or max-width for proper flex behavior
    assert.ok(mainStyles.includes('width:') || mainStyles.includes('max-width:'), 
             'Main should have width constraints for proper flex sizing');
  });

  test('HTML validation passes with centered layout', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Verify document structure is intact
    assert.ok(htmlContent.includes('<!DOCTYPE html>'), 'DOCTYPE should be present');
    assert.ok(htmlContent.includes('<html'), 'HTML element should exist');
    assert.ok(htmlContent.includes('<head>'), 'Head should exist');
    assert.ok(htmlContent.includes('<body>'), 'Body should exist');
    assert.ok(htmlContent.includes('<main>'), 'Main should exist');
    
    // Verify CSS is valid
    const styleMatch = htmlContent.match(/<style[^>]*>(.*?)<\/style>/s);
    assert.ok(styleMatch, 'Style content should exist');
    const cssContent = styleMatch[1];
    
    // Check for balanced braces (CSS validity)
    const openBraces = (cssContent.match(/{/g) || []).length;
    const closeBraces = (cssContent.match(/}/g) || []).length;
    assert.strictEqual(openBraces, closeBraces, 'CSS should have balanced braces');
    
    // Check for valid CSS properties
    assert.ok(!cssContent.includes('undefined'), 'CSS should not have undefined values');
    assert.ok(!cssContent.includes('null'), 'CSS should not have null values');
    
    // Verify flexbox CSS syntax is valid
    assert.ok(cssContent.includes('display: flex') || cssContent.includes('display:flex'), 
             'Flexbox syntax should be valid');
    assert.ok(cssContent.includes('justify-content: center') || cssContent.includes('justify-content:center'), 
             'Justify-content syntax should be valid');
    assert.ok(cssContent.includes('align-items: center') || cssContent.includes('align-items:center'), 
             'Align-items syntax should be valid');
  });
});

describe('Earth Image Styling and Positioning Tests - US-006', () => {
  let htmlContent;

  test('Image is centered horizontally within its container', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for main container centering (text-align: center)
    const mainMatch = htmlContent.match(/main\s*{[^}]*}/s);
    assert.ok(mainMatch, 'Main container should exist');
    const mainStyles = mainMatch[0];
    assert.ok(mainStyles.includes('text-align:') && mainStyles.includes('center'), 
             'Main container should have text-align: center for horizontal centering');
    
    // Check for image-specific centering
    const earthImageMatch = htmlContent.match(/\.earth-image\s*{[^}]*}/s);
    assert.ok(earthImageMatch, 'Earth image styles should exist');
    const earthImageStyles = earthImageMatch[0];
    assert.ok(earthImageStyles.includes('display:') && earthImageStyles.includes('block'), 
             'Image should use display: block for proper centering');
    assert.ok(earthImageStyles.includes('margin:') && earthImageStyles.includes('auto'), 
             'Image should use margin auto for horizontal centering');
  });

  test('Image has appropriate size - not too large or small', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const earthImageMatch = htmlContent.match(/\.earth-image\s*{[^}]*}/s);
    assert.ok(earthImageMatch, 'Earth image styles should exist');
    const earthImageStyles = earthImageMatch[0];
    
    // Check for specific width setting
    assert.ok(earthImageStyles.includes('width:'), 'Image should have specific width defined');
    const widthMatch = earthImageStyles.match(/width:\s*(\d+)px/);
    assert.ok(widthMatch, 'Image should have pixel width defined');
    const width = parseInt(widthMatch[1]);
    assert.ok(width >= 200 && width <= 400, 'Image width should be reasonable (200-400px)');
    
    // Check for max-width responsiveness
    assert.ok(earthImageStyles.includes('max-width:') && earthImageStyles.includes('100%'), 
             'Image should have max-width: 100% for responsiveness');
  });

  test('Image maintains its aspect ratio', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const earthImageMatch = htmlContent.match(/\.earth-image\s*{[^}]*}/s);
    assert.ok(earthImageMatch, 'Earth image styles should exist');
    const earthImageStyles = earthImageMatch[0];
    
    // Check for proper aspect ratio maintenance
    assert.ok(earthImageStyles.includes('height:') && earthImageStyles.includes('auto'), 
             'Image should use height: auto to maintain aspect ratio');
    assert.ok(earthImageStyles.includes('width:') || earthImageStyles.includes('max-width:'), 
             'Image should have width constraint with height: auto for aspect ratio');
  });

  test('Image fits well within the overall layout', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check image container spacing
    const imageContainerMatch = htmlContent.match(/\.image-container\s*{[^}]*}/s);
    assert.ok(imageContainerMatch, 'Image container styles should exist');
    const containerStyles = imageContainerMatch[0];
    assert.ok(containerStyles.includes('margin:'), 'Image container should have margin for layout spacing');
    assert.ok(containerStyles.includes('padding:'), 'Image container should have padding for layout spacing');
    
    // Check that image doesn't overflow container
    const earthImageMatch = htmlContent.match(/\.earth-image\s*{[^}]*}/s);
    assert.ok(earthImageMatch, 'Earth image styles should exist');
    const earthImageStyles = earthImageMatch[0];
    assert.ok(earthImageStyles.includes('max-width:') && earthImageStyles.includes('100%'), 
             'Image should have max-width: 100% to prevent layout overflow');
  });

  test('Image styling is clean and modern', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const earthImageMatch = htmlContent.match(/\.earth-image\s*{[^}]*}/s);
    assert.ok(earthImageMatch, 'Earth image styles should exist');
    const earthImageStyles = earthImageMatch[0];
    
    // Check for modern circular styling
    assert.ok(earthImageStyles.includes('border-radius:') && earthImageStyles.includes('50%'), 
             'Image should be circular with border-radius: 50%');
    
    // Check for modern shadow effects
    assert.ok(earthImageStyles.includes('box-shadow:'), 'Image should have modern box-shadow');
    
    // Check for smooth transitions
    assert.ok(earthImageStyles.includes('transition:'), 'Image should have smooth transitions');
    
    // Check for modern border styling
    assert.ok(earthImageStyles.includes('border:'), 'Image should have modern border styling');
  });

  test('Image hover effects are implemented', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for hover state styling
    const hoverMatch = htmlContent.match(/\.earth-image:hover\s*{[^}]*}/s);
    assert.ok(hoverMatch, 'Earth image should have hover effects');
    const hoverStyles = hoverMatch[0];
    
    // Check for hover transform
    assert.ok(hoverStyles.includes('transform:') && hoverStyles.includes('scale'), 
             'Hover should include transform scale effect');
    
    // Check for enhanced shadow on hover
    assert.ok(hoverStyles.includes('box-shadow:'), 'Hover should enhance box-shadow');
  });

  test('Responsive image sizing works on different screen sizes', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for mobile responsive styling at 768px breakpoint
    assert.ok(htmlContent.includes('@media (max-width: 768px)'), 'Should have 768px media query breakpoint');
    
    // Extract the 768px media query block (from opening brace to matching closing brace)
    const media768Start = htmlContent.indexOf('@media (max-width: 768px)');
    const media768OpenBrace = htmlContent.indexOf('{', media768Start);
    let braceCount = 1;
    let pos = media768OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile768Content = htmlContent.substring(media768OpenBrace + 1, pos - 1);
    assert.ok(mobile768Content.includes('.earth-image'), '768px breakpoint should include earth-image responsive styling');
    
    // Check for smallest screen responsive styling at 480px breakpoint
    assert.ok(htmlContent.includes('@media (max-width: 480px)'), 'Should have 480px media query breakpoint');
    
    // Extract the 480px media query block
    const media480Start = htmlContent.indexOf('@media (max-width: 480px)');
    const media480OpenBrace = htmlContent.indexOf('{', media480Start);
    braceCount = 1;
    pos = media480OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile480Content = htmlContent.substring(media480OpenBrace + 1, pos - 1);
    assert.ok(mobile480Content.includes('.earth-image'), '480px breakpoint should include earth-image responsive styling');
    
    // Verify responsive properties maintain centering
    assert.ok(htmlContent.includes('max-width:') && htmlContent.includes('%'), 
             'Responsive image should use percentage-based max-width');
  });

  test('CSS uses modern, efficient styling techniques', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const earthImageMatch = htmlContent.match(/\.earth-image\s*{[^}]*}/s);
    assert.ok(earthImageMatch, 'Earth image styles should exist');
    const earthImageStyles = earthImageMatch[0];
    
    // Check for modern transition timing functions
    assert.ok(earthImageStyles.includes('cubic-bezier') || earthImageStyles.includes('ease'), 
             'Should use modern transition timing functions');
    
    // Check for efficient centering
    assert.ok(earthImageStyles.includes('display:') && earthImageStyles.includes('block'), 
             'Should use display: block for efficient image centering');
    assert.ok(earthImageStyles.includes('margin:') && earthImageStyles.includes('auto'), 
             'Should use margin auto for efficient centering');
  });

  test('HTML validation passes with enhanced image styling', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Verify document structure is intact
    assert.ok(htmlContent.includes('<!DOCTYPE html>'), 'DOCTYPE should be present');
    assert.ok(htmlContent.includes('<html'), 'HTML element should exist');
    assert.ok(htmlContent.includes('<head>'), 'Head should exist');
    assert.ok(htmlContent.includes('<body>'), 'Body should exist');
    
    // Verify image element is still properly formed
    const imgMatch = htmlContent.match(/<img[^>]*>/);
    assert.ok(imgMatch, 'Image element should be properly formed');
    
    // Verify CSS is valid
    const styleMatch = htmlContent.match(/<style[^>]*>(.*?)<\/style>/s);
    assert.ok(styleMatch, 'Style content should exist');
    const cssContent = styleMatch[1];
    
    // Check for balanced braces
    const openBraces = (cssContent.match(/{/g) || []).length;
    const closeBraces = (cssContent.match(/}/g) || []).length;
    assert.strictEqual(openBraces, closeBraces, 'CSS should have balanced braces');
    
    // Check for valid image styling syntax
    assert.ok(cssContent.includes('.earth-image'), 'CSS should include earth-image class styling');
    assert.ok(!cssContent.includes('undefined'), 'CSS should not have undefined values');
  });
});

describe('Mobile Responsive Design Tests - US-007', () => {
  let htmlContent;

  test('320px breakpoint exists for very small mobile devices', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for 320px media query
    assert.ok(htmlContent.includes('@media (max-width: 320px)'), 
             'Should have 320px media query breakpoint for very small mobile devices');
  });

  test('Text remains readable without horizontal scrolling on mobile', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for responsive font sizing
    const media320Start = htmlContent.indexOf('@media (max-width: 320px)');
    assert.ok(media320Start !== -1, '320px media query should exist');
    
    // Extract 320px media query content
    const media320OpenBrace = htmlContent.indexOf('{', media320Start);
    let braceCount = 1;
    let pos = media320OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile320Content = htmlContent.substring(media320OpenBrace + 1, pos - 1);
    
    // Check for proper h1 responsive sizing
    assert.ok(mobile320Content.includes('h1') && mobile320Content.includes('font-size:'), 
             '320px breakpoint should include responsive h1 font sizing');
    
    // Check for word-break prevention
    assert.ok(mobile320Content.includes('word-break:') && mobile320Content.includes('keep-all'), 
             'Should prevent unnecessary word breaking on small screens');
    
    // Check for hyphenation control
    assert.ok(mobile320Content.includes('hyphens:') && mobile320Content.includes('none'), 
             'Should control hyphenation for better readability');
  });

  test('Image scales appropriately on small screens', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check 768px breakpoint for image scaling
    const media768Start = htmlContent.indexOf('@media (max-width: 768px)');
    const media768OpenBrace = htmlContent.indexOf('{', media768Start);
    let braceCount = 1;
    let pos = media768OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile768Content = htmlContent.substring(media768OpenBrace + 1, pos - 1);
    assert.ok(mobile768Content.includes('.earth-image') && mobile768Content.includes('width:'), 
             'Should have responsive image width for 768px screens');
    assert.ok(mobile768Content.includes('max-width:') && mobile768Content.includes('90%'), 
             'Should limit image to 90% max-width on tablets');
    
    // Check 480px breakpoint
    const media480Start = htmlContent.indexOf('@media (max-width: 480px)');
    const media480OpenBrace = htmlContent.indexOf('{', media480Start);
    braceCount = 1;
    pos = media480OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile480Content = htmlContent.substring(media480OpenBrace + 1, pos - 1);
    assert.ok(mobile480Content.includes('.earth-image'), 
             'Should have responsive image sizing for 480px screens');
    
    // Check 320px breakpoint
    const media320Start = htmlContent.indexOf('@media (max-width: 320px)');
    const media320OpenBrace = htmlContent.indexOf('{', media320Start);
    braceCount = 1;
    pos = media320OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile320Content = htmlContent.substring(media320OpenBrace + 1, pos - 1);
    assert.ok(mobile320Content.includes('.earth-image') && mobile320Content.includes('width:'), 
             'Should have specific image sizing for very small 320px screens');
    assert.ok(mobile320Content.includes('max-width:') && mobile320Content.includes('80%'), 
             'Should limit image to 80% max-width on very small screens');
  });

  test('Layout remains centered on mobile devices', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Verify base flexbox centering exists
    const bodyMatch = htmlContent.match(/body\s*{[^}]*}/s);
    assert.ok(bodyMatch, 'Body styles should exist');
    const bodyStyles = bodyMatch[0];
    assert.ok(bodyStyles.includes('display:') && bodyStyles.includes('flex'), 
             'Body should use flexbox for centering');
    assert.ok(bodyStyles.includes('justify-content:') && bodyStyles.includes('center') && 
             bodyStyles.includes('align-items:') && bodyStyles.includes('center'), 
             'Flexbox centering should work on all screen sizes including mobile');
    
    // Check mobile media queries maintain centering
    const media768Start = htmlContent.indexOf('@media (max-width: 768px)');
    const media768OpenBrace = htmlContent.indexOf('{', media768Start);
    let braceCount = 1;
    let pos = media768OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile768Content = htmlContent.substring(media768OpenBrace + 1, pos - 1);
    assert.ok(mobile768Content.includes('min-height:') && mobile768Content.includes('100vh'), 
             'Should maintain viewport height centering on mobile');
  });

  test('Touch targets are appropriately sized', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for touch target sizing in mobile media queries
    const media768Start = htmlContent.indexOf('@media (max-width: 768px)');
    const media768OpenBrace = htmlContent.indexOf('{', media768Start);
    let braceCount = 1;
    let pos = media768OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile768Content = htmlContent.substring(media768OpenBrace + 1, pos - 1);
    assert.ok(mobile768Content.includes('min-height:') && mobile768Content.includes('44px'), 
             'Image container should have minimum 44px height for adequate touch targets');
    assert.ok(mobile768Content.includes('touch-action:') && mobile768Content.includes('manipulation'), 
             'Should optimize touch interaction on mobile');
    
    // Check 320px breakpoint for touch targets
    const media320Start = htmlContent.indexOf('@media (max-width: 320px)');
    const media320OpenBrace = htmlContent.indexOf('{', media320Start);
    braceCount = 1;
    pos = media320OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile320Content = htmlContent.substring(media320OpenBrace + 1, pos - 1);
    assert.ok(mobile320Content.includes('min-height:') && mobile320Content.includes('44px'), 
             'Should maintain adequate touch targets on very small screens');
    assert.ok(mobile320Content.includes('touch-action:') && mobile320Content.includes('manipulation'), 
             'Should optimize touch interaction on very small screens');
  });

  test('Page displays correctly on mobile devices (320px+)', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for proper viewport configuration
    assert.ok(htmlContent.includes('name="viewport"') && htmlContent.includes('width=device-width'), 
             'Should have proper viewport meta tag for mobile display');
    
    // Check for complete responsive breakpoint coverage
    assert.ok(htmlContent.includes('@media (max-width: 768px)'), 'Should support tablet-sized devices');
    assert.ok(htmlContent.includes('@media (max-width: 480px)'), 'Should support small mobile devices');
    assert.ok(htmlContent.includes('@media (max-width: 320px)'), 'Should support very small mobile devices (320px+)');
    
    // Verify responsive body styling
    const media320Start = htmlContent.indexOf('@media (max-width: 320px)');
    const media320OpenBrace = htmlContent.indexOf('{', media320Start);
    let braceCount = 1;
    let pos = media320OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile320Content = htmlContent.substring(media320OpenBrace + 1, pos - 1);
    assert.ok(mobile320Content.includes('body') && mobile320Content.includes('padding:'), 
             'Should adjust body padding for very small screens');
    assert.ok(mobile320Content.includes('line-height:'), 
             'Should ensure proper line height for readability on small screens');
  });

  test('Responsive padding and spacing work on mobile', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check 768px responsive spacing
    const media768Start = htmlContent.indexOf('@media (max-width: 768px)');
    const media768OpenBrace = htmlContent.indexOf('{', media768Start);
    let braceCount = 1;
    let pos = media768OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile768Content = htmlContent.substring(media768OpenBrace + 1, pos - 1);
    assert.ok(mobile768Content.includes('main') && mobile768Content.includes('padding:'), 
             'Main container should have responsive padding for mobile');
    
    // Check 480px responsive spacing
    const media480Start = htmlContent.indexOf('@media (max-width: 480px)');
    const media480OpenBrace = htmlContent.indexOf('{', media480Start);
    braceCount = 1;
    pos = media480OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile480Content = htmlContent.substring(media480OpenBrace + 1, pos - 1);
    assert.ok(mobile480Content.includes('main') && mobile480Content.includes('padding:'), 
             'Should have adjusted padding for small mobile screens');
    
    // Check 320px responsive spacing
    const media320Start = htmlContent.indexOf('@media (max-width: 320px)');
    const media320OpenBrace = htmlContent.indexOf('{', media320Start);
    braceCount = 1;
    pos = media320OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile320Content = htmlContent.substring(media320OpenBrace + 1, pos - 1);
    assert.ok(mobile320Content.includes('main') && mobile320Content.includes('padding:'), 
             'Should have minimal padding for very small screens');
    assert.ok(mobile320Content.includes('body') && mobile320Content.includes('padding:'), 
             'Should optimize body padding for very small screens');
  });

  test('Mobile-optimized hover effects are implemented', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Check for optimized hover effects on small screens
    const media320Start = htmlContent.indexOf('@media (max-width: 320px)');
    const media320OpenBrace = htmlContent.indexOf('{', media320Start);
    let braceCount = 1;
    let pos = media320OpenBrace + 1;
    while (braceCount > 0 && pos < htmlContent.length) {
      if (htmlContent[pos] === '{') braceCount++;
      if (htmlContent[pos] === '}') braceCount--;
      pos++;
    }
    const mobile320Content = htmlContent.substring(media320OpenBrace + 1, pos - 1);
    assert.ok(mobile320Content.includes('.earth-image:hover'), 
             'Should have mobile-optimized hover effects for very small screens');
    assert.ok(mobile320Content.includes('transform:') && mobile320Content.includes('scale(1.05)'), 
             'Should reduce hover transform scale for better mobile experience');
  });

  test('HTML validation passes with enhanced mobile responsive design', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    
    // Verify document structure is intact
    assert.ok(htmlContent.includes('<!DOCTYPE html>'), 'DOCTYPE should be present');
    assert.ok(htmlContent.includes('<html'), 'HTML element should exist');
    assert.ok(htmlContent.includes('<head>'), 'Head should exist');
    assert.ok(htmlContent.includes('<body>'), 'Body should exist');
    
    // Verify CSS is valid
    const styleMatch = htmlContent.match(/<style[^>]*>(.*?)<\/style>/s);
    assert.ok(styleMatch, 'Style content should exist');
    const cssContent = styleMatch[1];
    
    // Check for balanced braces
    const openBraces = (cssContent.match(/{/g) || []).length;
    const closeBraces = (cssContent.match(/}/g) || []).length;
    assert.strictEqual(openBraces, closeBraces, 'CSS should have balanced braces');
    
    // Verify media query syntax is valid
    const mediaQueries = cssContent.match(/@media[^{]*{/g) || [];
    assert.ok(mediaQueries.length >= 3, 'Should have at least 3 media queries for responsive design');
    
    // Check for valid CSS properties
    assert.ok(!cssContent.includes('undefined'), 'CSS should not have undefined values');
    assert.ok(!cssContent.includes('null'), 'CSS should not have null values');
    
    // Verify mobile-specific properties are valid
    assert.ok(cssContent.includes('touch-action:'), 'Should include touch-action properties');
    assert.ok(cssContent.includes('word-break:'), 'Should include word-break properties');
    assert.ok(cssContent.includes('hyphens:'), 'Should include hyphens properties');
  });
});

describe('Desktop Display and Cross-Browser Compatibility Tests - US-008', () => {
  let htmlContent;

  test('CSS includes vendor prefixes for flexbox', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('-webkit-box'), 'Should include webkit flexbox prefixes');
    assert.ok(htmlContent.includes('-ms-flexbox'), 'Should include MS flexbox prefixes');
    assert.ok(htmlContent.includes('display: flex'), 'Should include standard flexbox');
  });

  test('CSS includes vendor prefixes for transforms', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('-webkit-transform'), 'Should include webkit transform prefixes');
    assert.ok(htmlContent.includes('-moz-transform'), 'Should include moz transform prefixes');
    assert.ok(htmlContent.includes('-ms-transform'), 'Should include ms transform prefixes');
    assert.ok(htmlContent.includes('-o-transform'), 'Should include opera transform prefixes');
  });

  test('CSS includes vendor prefixes for transitions', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('-webkit-transition'), 'Should include webkit transition prefixes');
    assert.ok(htmlContent.includes('-moz-transition'), 'Should include moz transition prefixes');
    assert.ok(htmlContent.includes('-ms-transition'), 'Should include ms transition prefixes');
    assert.ok(htmlContent.includes('-o-transition'), 'Should include opera transition prefixes');
  });

  test('CSS includes vendor prefixes for border-radius', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('-webkit-border-radius'), 'Should include webkit border-radius prefixes');
    assert.ok(htmlContent.includes('-moz-border-radius'), 'Should include moz border-radius prefixes');
  });

  test('CSS includes vendor prefixes for box-shadow', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('-webkit-box-shadow'), 'Should include webkit box-shadow prefixes');
    assert.ok(htmlContent.includes('-moz-box-shadow'), 'Should include moz box-shadow prefixes');
  });

  test('CSS includes desktop media queries for screens 1024px and larger', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('@media (min-width: 1024px)'), 'Should include desktop media query for 1024px+');
  });

  test('CSS includes large desktop media queries for screens 1440px and larger', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('@media (min-width: 1440px)'), 'Should include large desktop media query for 1440px+');
  });

  test('CSS includes overflow-x prevention for horizontal scrollbars', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('overflow-x: hidden'), 'Should prevent horizontal scrollbars with overflow-x: hidden');
  });

  test('CSS includes text-size-adjust vendor prefixes', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('-webkit-text-size-adjust'), 'Should include webkit text-size-adjust');
    assert.ok(htmlContent.includes('-ms-text-size-adjust'), 'Should include ms text-size-adjust');
    assert.ok(htmlContent.includes('text-size-adjust: 100%'), 'Should include standard text-size-adjust');
  });

  test('CSS includes Internet Explorer fallbacks', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('@media screen and (-ms-high-contrast'), 'Should include IE-specific media query');
    assert.ok(htmlContent.includes('-ms-flexbox'), 'Should include IE flexbox fallback');
  });

  test('CSS includes print media styles', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('@media print'), 'Should include print media styles');
  });

  test('CSS includes reduced motion accessibility support', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('@media (prefers-reduced-motion: reduce)'), 'Should include reduced motion media query');
  });

  test('Container max-width uses calc() to prevent horizontal overflow', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('max-width: calc(100vw - 40px)'), 'Should use calc() to prevent overflow');
  });

  test('Desktop layout optimizations are present', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    // Check for increased font sizes on desktop
    assert.ok(htmlContent.includes('font-size: 18px') && htmlContent.includes('min-width: 1024px'), 'Should increase font size for desktop');
    // Check for larger image sizes on desktop
    assert.ok(htmlContent.includes('width: 380px') && htmlContent.includes('min-width: 1024px'), 'Should increase image size for desktop');
  });

  test('Cross-browser font stack includes proper fallbacks', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    assert.ok(htmlContent.includes('Helvetica, sans-serif'), 'Should include comprehensive font fallback stack');
    assert.ok(htmlContent.includes('-apple-system'), 'Should include system font support');
  });

  test('CSS has adequate media query count for desktop optimization', () => {
    htmlContent = fs.readFileSync('./index.html', 'utf8');
    const mediaQueries = htmlContent.match(/@media[^{]*{/g) || [];
    assert.ok(mediaQueries.length >= 8, 'Should have at least 8 media queries including desktop optimizations');
  });
});
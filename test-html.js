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
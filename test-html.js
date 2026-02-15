// Test for HTML validation - Story US-001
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
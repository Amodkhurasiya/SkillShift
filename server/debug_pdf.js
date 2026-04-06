const pdfParse = require('pdf-parse');
const fs = require('fs');
const path = require('path');

console.log('Testing pdf-parse library...');
console.log('Type of require("pdf-parse"):', typeof pdfParse);
console.log('Value:', pdfParse);

if (typeof pdfParse !== 'function') {
    if (pdfParse.default) {
        console.log('Has default export:', typeof pdfParse.default);
    }
}

// Create a dummy PDF buffer (not a real PDF, might fail parsing but should call function)
try {
    const dummyBuffer = Buffer.from('%PDF-1.4\n%...');
    console.log('Calling pdfParse with dummy buffer...');
    pdfParse(dummyBuffer).then(data => {
        console.log('Parsed successfully (unexpected for dummy data)');
    }).catch(err => {
        console.log('Called successfully, caught error (expected):', err.message);
    });
} catch (e) {
    console.error('Sync Error:', e);
}

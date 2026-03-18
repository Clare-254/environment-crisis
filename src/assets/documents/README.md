# Documents Folder

This folder is for storing document files used in the EcoWeather environmental awareness project.

## Supported Document Formats:
- PDF (recommended)
- DOC/DOCX
- TXT
- PPT/PPTX
- XLS/XLSX

## Usage:

Import documents in your React components like this:

```jsx
import docFile from '../assets/documents/your-document.pdf';

// For download links:
<a href={docFile} download className="text-eco-green hover:text-eco-dark">Download PDF</a>

// Or use with require():
url: require('../assets/documents/your-document.pdf')
```

## Document Optimization Tips:
- Use PDF format for universal compatibility
- Compress PDFs to reduce file size
- Add meaningful file names
- Consider mobile viewing experience

## Current Documents:

Add your document files here and update the imports in your components accordingly.

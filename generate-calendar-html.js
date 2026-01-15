import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the built index.html
const distPath = path.join(__dirname, 'dist');
const indexHtmlPath = path.join(distPath, 'index.html');
const calendarHtmlPath = path.join(distPath, 'widgets', 'calendar.html');

// Create widgets directory if it doesn't exist
const widgetsDir = path.join(distPath, 'widgets');
if (!fs.existsSync(widgetsDir)) {
    fs.mkdirSync(widgetsDir, { recursive: true });
}

// Read the index.html
let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

// Replace the meta tags for calendar widget
const calendarHtml = indexHtml
    .replace('<title>Notion Widgets</title>', '<title>Calendar Widget</title>')
    .replace('<meta name="description" content="Beautiful widgets for your Notion pages" />', 
             '<meta name="description" content="Minimal calendar widget for Notion" />')
    .replace('</head>', `        <meta property="og:title" content="Calendar Widget" />
        <meta property="og:description" content="Minimal calendar widget for Notion" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://widgets.mcraft.dev/widgets/calendar" />
    </head>`);

// Write the calendar.html
fs.writeFileSync(calendarHtmlPath, calendarHtml);

console.log('✅ Generated calendar.html with correct asset references');
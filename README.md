# Notion Widgets

A collection of beautiful widgets that can be embedded into Notion pages.

## Features

- **Calendar Widget**: A clean, interactive calendar for displaying dates
- **Responsive Design**: Works perfectly in Notion embeds
- **Easy to Embed**: Simple URL-based embedding

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Docker Deployment

### Quick Start

1. Build and run with Docker Compose:
```bash
docker-compose up -d
```

2. Access the application at `http://localhost:9080`

### Manual Docker Build

```bash
# Build the image
docker build -t notion-widgets .

# Run the container
docker run -d -p 9080:80 --name notion-widgets notion-widgets
```

### NAS Deployment

For deployment on a NAS (Synology, QNAP, etc.):

1. Copy all files to your NAS
2. SSH into your NAS or use the Docker GUI
3. Run:
```bash
docker-compose up -d
```

The app will be available at `http://your-nas-ip:3001`

### Environment Configuration

- **Port**: Change the port in `docker-compose.yml` (default: 8080)
- **Domain**: Update Traefik labels if using a reverse proxy
- **Timezone**: Set `TZ` environment variable

## Embedding in Notion

1. Navigate to the widget you want to embed (e.g., `/widgets/calendar`)
2. Copy the embed URL
3. In Notion, type `/embed` and paste the URL
4. The widget will appear embedded in your page

### Widget URLs

- Calendar: `/widgets/calendar`

## Health Check

The application includes a health check endpoint at `/health` for monitoring.

## Security

The nginx configuration includes:
- Security headers (X-Frame-Options, X-Content-Type-Options, etc.)
- Gzip compression
- Static asset caching
- Hidden nginx version

# Untitled UI starter kit for Vite

This is an official Untitled UI starter kit for Vite. Kickstart your Untitled UI project with Vite in seconds.

## Untitled UI React

[Untitled UI React](https://www.untitledui.com/react) is the world’s largest collection of open-source React UI components. Everything you need to design and develop modern, beautiful interfaces—fast.

Built with React 19.1, Tailwind CSS v4.1, TypeScript 5.8, and React Aria, Untitled UI React components deliver modern performance, type safety, and maintainability.

[Learn more](https://www.untitledui.com/react) • [Documentation](https://www.untitledui.com/react/docs/introduction) • [Figma](https://www.untitledui.com/figma) • [FAQs](https://www.untitledui.com/faqs)

## Getting started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.

You can start editing the app by modifying the components in `src/` folder. The page auto-updates as you edit the file.

## Resources

Untitled UI React is built on top of [Untitled UI Figma](https://www.untitledui.com/figma), the world's largest and most popular Figma UI kit and design system. Explore more:

**[Untitled UI Figma:](https://www.untitledui.com/react/resources/figma-files)** The world's largest Figma UI kit and design system.
<br/>
**[Untitled UI Icons:](https://www.untitledui.com/react/resources/icons)** A clean, consistent, and neutral icon library crafted specifically for modern UI design.
<br/>
**[Untitled UI file icons:](https://www.untitledui.com/react/resources/file-icons)** Free file format icons, designed specifically for modern web and UI design.
<br/>
**[Untitled UI flag icons:](https://www.untitledui.com/react/resources/flag-icons)** Free country flag icons, designed specifically for modern web and UI design.
<br/>
**[Untitled UI avatars:](https://www.untitledui.com/react/resources/avatars)** Free placeholder user avatars and profile pictures to use in your projects.
<br/>
**[Untitled UI logos:](https://www.untitledui.com/react/resources/logos)** Free fictional company logos to use in your projects.

## License

Untitled UI React open-source components are licensed under the MIT license, which means you can use them for free in unlimited commercial projects.

> [!NOTE]
> This license applies only to the starter kit and to the components included in this open-source repository. [Untitled UI React PRO](https://www.untitledui.com/react) includes hundreds more advanced UI components and page examples and is subject to a separate [license agreement](https://www.untitledui.com/license).

[Untitled UI license agreement →](https://www.untitledui.com/license)

[Frequently asked questions →](https://www.untitledui.com/faqs)

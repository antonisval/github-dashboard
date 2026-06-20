# Github Dashboard Assignment!

A Github dashboard that displays information about a user's repositories and followers.
Github usernames that you can use to test the api: `https://gist.github.com/paulmillr/2657075/a31455729440672467ada20ac10452d74a871e54`

## Technologies used:

- React v19 (Latest version)
- React Router v7 (used for Client-Side Routing)
- TypeScript
- TailwindCSS for styling
- Vite (fast & easy bundler)
- Eslint & Prettier (formatting and linting)
- Vitest & testing-library for tests

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```
# RAG UI Console

This application is a frontend for a [Rails backend](https://github.com/Setoju/similarity_search) that implements Retrieval-Augmented Generation (RAG) with search and optimization features. It lets you ingest documents, run semantic and chunk retrieval, generate grounded RAG answers, and inspect runtime metrics such as latency and token usage.

The UI is built with React and Vite, and uses Material UI for components, layout, and theming. It communicates with the backend through REST API endpoints (default base path: `/api`).

To run locally:

1. Install dependencies with `npm install`.
2. Start the development server with `npm run dev`.

The frontend expects the Rails API to be running and accessible from the configured Base URL.

## Testing

The project uses Vitest with React Testing Library and a JSDOM environment.

- Run tests in watch mode: `npm test`
- Run tests once: `npm run test:run`
- Run coverage report: `npm run test:coverage`
- Run tests with ui: `npm run test:ui`

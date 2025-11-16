# MindVerse - Decentralized AI Network

A global decentralized AI network platform built with Vite+React.

## Features

- 🤖 **AI Workers Management**: Register and manage AI compute nodes
- 📋 **Task Management**: Create and track AI computation tasks
- 🧩 **Module Marketplace**: Discover and use AI modules
- ⚖️ **Arbitration System**: Resolve disputes through human arbiters
- 🔄 **Cross-Chain Migration**: Move assets between blockchains
- 🗳️ **Governance**: Participate in network decision-making
- 📊 **Dashboard**: Monitor network statistics and activity

## Setup

1. **Install dependencies:**

```bash
npm install
```

2. **Run the development server:**

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Building the app

```bash
npm run build
```

The built files will be in the `dist` directory.

## Data Storage

This application uses **localStorage** for data persistence. All data is stored locally in your browser:

- Workers, Tasks, Modules, and other entities are stored in browser localStorage
- Data persists across page refreshes
- To clear all data, clear your browser's localStorage

**Note**: In a production environment, you would replace the mock API (`src/api/mockApi.js`) with a real backend API.

## Project Structure

```
src/
├── api/
│   ├── entities.js       # Entity API exports
│   ├── integrations.js   # Integration functions
│   └── mockApi.js        # Mock API implementation (localStorage-based)
├── components/           # React components
├── pages/                # Page components
└── utils/               # Utility functions
```

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Query** - Data fetching and caching
- **React Router** - Routing
- **Radix UI** - Accessible component primitives

## Development

### Adding a New Entity

To add a new entity type:

1. Add it to `src/api/mockApi.js`:

```javascript
export const NewEntity = createEntityHandler("mindverse_newentity", {
  // default fields
});
```

2. Export it from `src/api/entities.js`:

```javascript
export const NewEntity = MockNewEntity;
```

3. Use it in your components:

```javascript
import { NewEntity } from "@/api/entities";
```

## License

MIT

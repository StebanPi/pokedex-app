# Pokedex

This is a modern Pokedex web application built with React, Vite, and TypeScript. It allows users to browse, search, and view details about different Pokémon. The project is styled with Tailwind CSS and uses components from shadcn/ui and Magic UI for a clean and interactive user experience.

## ✨ Features

- **Browse Pokémon:** View a paginated list of all Pokémon.
- **Search:** Find specific Pokémon by name.
- **Pokémon Details:** Click on a Pokémon to see its detailed information.
- **Responsive Design:** Works on all screen sizes.

## 🚀 Technologies Used

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TanStack Query](https://tanstack.com/query/latest) for data fetching and caching.
- [Axios](https://axios-http.com/) for HTTP requests.
- [React Router](https://reactrouter.com/) for navigation.
- [shadcn/ui](https://ui.shadcn.com/) for UI components.
- [Magic UI](https://magicui.design/) for special UI effects.

## ⚙️ Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/get-npm) or any other package manager.

### Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd pokedex
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root of the project and add the following line. This project uses the public PokéAPI.

    ```
    VITE_API_URL=https://pokeapi.co/api/v2
    ```

### Running the Application

Once the dependencies are installed, you can run the development server:

```bash
npm run dev
```

This will start the application on `http://localhost:5173` (or another port if 5173 is busy).

## 📂 Project Structure

The project follows a standard Vite + React structure, with some key directories:

- `public/`: Contains static assets like images and icons.
- `src/`: Contains all the source code.
  - `components/`: Shared UI components (custom, shadcn/ui, magic-ui).
  - `lib/`: Utility functions.
  - `pokedex/`: Core application logic, pages, hooks, and API calls related to the Pokedex.
  - `router/`: Application routing configuration.
  - `utils/`: General utility components and functions like theme providers.
- `index.html`: The main HTML file.
- `vite.config.ts`: Vite configuration file.
- `tailwind.config.js`: Tailwind CSS configuration.

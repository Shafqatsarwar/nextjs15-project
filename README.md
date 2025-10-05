# NextJS 15 Best Practices

A clean and modular Next.js 15 application demonstrating modern development patterns and best practices.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (recommended)
- npm, yarn, or pnpm
- Python 3.8+ (if using Python tools)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nextjs15-project
```

2. Install dependencies:
```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install
```

3. Run the development server:
```bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🐍 Python Commands (If needed for tooling)

If you need to use Python tools for project management or other tooling:

### Using pip (Python package manager)
```bash
# Install Python dependencies
pip install -r requirements.txt

# Or install specific packages
pip install package-name

# Create a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### Using uv (Fast Python package manager)
```bash
# Install uv (requires Python 3.8+)
pip install uv

# Sync dependencies (like pip install -r requirements.txt but faster)
uv sync

# Install specific package
uv pip install package-name

# Run commands in virtual environment
uv run python script.py

# Create virtual environment
uv venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
```

## 📦 Project Structure

```
src/
├── app/                 # Next.js 15 App Router pages
│   ├── components/      # Reusable components
│   │   └── ui/          # UI primitives
│   ├── features/        # Feature-based components
│   ├── providers/       # React context providers
│   └── globals.css      # Global styles
├── components/          # Shared components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and libraries
├── services/           # API services and data fetching
├── types/              # TypeScript type definitions
├── utils/              # Helper functions
└── constants/          # Application constants
```

## 🛠️ Available Scripts

In the project directory, you can run:

### `npm run dev`
Starts the development server with hot reloading.

### `npm run build`
Builds the application for production. The build artifacts will be stored in the `.next/` directory.

### `npm run start`
Starts the production server. Make sure to build the application first with `npm run build`.

### `npm run lint`
Runs ESLint to check for code quality issues.

## 🚀 Deployment

### Vercel (Recommended)
The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

### Other Platforms
- [Netlify](https://netlify.com)
- [AWS Amplify](https://aws.amazon.com/amplify/)
- [Render](https://render.com)

## 📚 Key Features

- **App Router**: Next.js 15's modern file-based routing system
- **Server Components**: Render components on the server by default for better performance
- **TypeScript Support**: First-class TypeScript integration with type safety
- **Optimized Images**: Built-in image optimization with next/image
- **SEO Optimized**: Server-side rendering for better SEO performance
- **Fast Refresh**: Instant feedback during development with Fast Refresh
- **Clean Architecture**: Organized code with clear separation of concerns
- **Modular Components**: Reusable UI components built with composition in mind
- **Theming**: Light/dark mode support with system preference detection

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.
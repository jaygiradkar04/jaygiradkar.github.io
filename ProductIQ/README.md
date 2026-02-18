# Product IQ Assessment

A gamified assessment tool to measure product management skills across 5 key pillars: Strategy, Execution, Analytics, Leadership, and Innovation.

## Features

- 25 engaging questions covering 5 product management pillars
- Multiple question types: Multiple Choice, Slider, and Drag & Drop
- Real-time progress tracking
- Detailed results with radar chart visualization
- Mobile-responsive design
- Local storage persistence
- Email capture for detailed results

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ProductIQ
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests with Vitest

## Project Structure

```
src/
├── components/
│   ├── charts/        # Chart components (RadarChart)
│   ├── layout/        # Layout components
│   ├── questions/     # Question type components
│   └── ui/           # Reusable UI components
├── data/             # Question bank
├── hooks/            # Custom React hooks
├── pages/            # Page components
├── store/            # Zustand store
├── types/            # TypeScript type definitions
└── utils/            # Utility functions
```

## Assessment Pillars

1. **Strategy** - Product vision, roadmap planning, market analysis
2. **Execution** - Backlog management, sprint planning, delivery
3. **Analytics** - Data analysis, metrics, experimentation
4. **Leadership** - Team collaboration, stakeholder management, influence
5. **Innovation** - Experimentation, creative problem-solving, ambiguity

## Development

### Debug Tools

- **Reset Button**: Red button in bottom-right corner (development mode)
- **Keyboard Shortcut**: `Ctrl+Shift+R` to reset assessment
- **Console Logging**: Current phase logged to browser console

### Testing

Run tests with:
```bash
npm test
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

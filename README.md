# Flower Design AI - React Frontend

Beautiful, modern chatbot interface for the Flower Design Generation AI service.

## Features

- 🎨 Stunning gradient UI with glass morphism effects
- 💬 Real-time chat interface
- 🌸 Multiple artistic styles (realistic, watercolor, sketch, oil-painting, digital-art)
- 📱 Fully responsive design
- ✨ Smooth animations with Framer Motion
- 🖼️ Image preview and display
- ⌨️ Keyboard shortcuts (Enter to send, Shift+Enter for new line)

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Axios** - API calls
- **Lucide React** - Beautiful icons

## Getting Started

### Prerequisites

- Node.js >= 20.9.0
- pnpm >= 9.14.4

### Installation

```bash
# Install dependencies
pnpm install
```

### Development

```bash
# Start the development server
pnpm dev
```

The app will be available at `http://localhost:3000`

### Backend Integration

Make sure the flower-design-generation backend service is running on port 4112:

```bash
cd ../flower-design-generation
pnpm dev
```

The frontend proxies API requests to `http://localhost:4112`

### Building for Production

```bash
# Build the app
pnpm build

# Preview the production build
pnpm preview
```

## Project Structure

```
flower-fe/
├── src/
│   ├── components/         # React components
│   │   ├── Header.tsx      # App header with branding
│   │   ├── ChatContainer.tsx  # Chat messages display
│   │   ├── ChatBubble.tsx  # Individual message bubble
│   │   └── ChatInput.tsx   # Message input with style picker
│   ├── services/           # API integration
│   │   └── api.ts          # Flower design API client
│   ├── types.ts            # TypeScript type definitions
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # React entry point
│   └── index.css           # Global styles
├── index.html              # HTML template
├── tailwind.config.js      # Tailwind configuration
├── vite.config.ts          # Vite configuration
└── package.json            # Dependencies
```

## Usage

1. Type your flower design description in the input field
2. (Optional) Click the "+" button to select an artistic style
3. Press Enter or click the Send button
4. Wait for the AI to generate your beautiful flower design
5. View the generated image in the chat

### Example Prompts

- "A romantic bouquet with red roses and baby's breath"
- "Pastel pink tulips with white lilies in a soft arrangement"
- "Sunflowers with purple accent flowers"
- "Elegant white orchids with green foliage"

## Design System

### Colors

- **Primary**: Purple to Pink gradient
- **Secondary**: Rose tones
- **Background**: Soft gradient blend

### Key Features

- Glass morphism effects for modern UI
- Smooth animations and transitions
- Responsive breakpoints for all devices
- Accessible color contrasts
- Custom scrollbar styling

## API Integration

The frontend communicates with the backend through:

- `POST /api/generate` - Generate flower design

Request:
```json
{
  "prompt": "red roses and white lilies",
  "style": "realistic",
  "conversationId": "optional-id",
  "userId": "optional-user-id"
}
```

Response:
```json
{
  "success": true,
  "originalPrompt": "red roses and white lilies",
  "refinedPrompt": "Enhanced botanical description...",
  "imageUrl": "/path/to/image.png",
  "imageData": "base64-encoded-image",
  "generatedAt": "2025-11-15T10:30:00.000Z",
  "agentResponse": "Success message"
}
```

## Customization

### Changing Colors

Edit `tailwind.config.js` to customize the color palette.

### Modifying Styles

Available styles are defined in `src/components/ChatInput.tsx`:
- realistic
- watercolor
- sketch
- oil-painting
- digital-art

## Performance

- Lazy loading for images
- Optimized re-renders with React.memo
- Efficient state management
- Minimal bundle size with Vite

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

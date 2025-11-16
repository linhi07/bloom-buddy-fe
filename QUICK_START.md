# 🌸 Flower Design AI Chatbot - Quick Start Guide

## ✨ What You've Got

A stunning, production-ready React chatbot interface for your Flower Design Generation AI service!

### Features Implemented:
- ✅ Beautiful gradient UI with glass morphism effects
- ✅ Real-time chat interface with smooth animations
- ✅ 5 artistic styles (realistic, watercolor, sketch, oil-painting, digital-art)
- ✅ Image generation and display
- ✅ Fully responsive design
- ✅ TypeScript for type safety
- ✅ Integration with your flower-design-generation backend

## 🚀 Getting Started

### 1. Start the Backend (Required)

```bash
cd flower-design-generation
pnpm dev
```

The backend runs on **http://localhost:4112**

### 2. Start the Frontend

```bash
cd flower-fe
pnpm dev
```

The frontend runs on **http://localhost:3000**

### 3. Open Your Browser

Navigate to: **http://localhost:3000**

## 💬 How to Use

1. **Type your flower design request** in the input field at the bottom
   - Example: "A romantic bouquet with red roses and baby's breath"

2. **Choose an artistic style** (optional)
   - Click the `+` button to see style options
   - Select from: Realistic 📸, Watercolor 🎨, Sketch ✏️, Oil Painting 🖼️, Digital Art 💻

3. **Send your message**
   - Press `Enter` or click the send button

4. **View your generated design**
   - The AI will refine your prompt and generate a beautiful flower image
   - Images appear in the chat conversation

## 🎨 UI Components

### Header
- App branding with animated flower icon
- "New Chat" button to reset conversation

### Chat Container
- Welcome screen with example prompts
- Animated message bubbles
- Image preview cards with shadows
- Auto-scroll to latest message

### Chat Input
- Multi-line text input (Shift+Enter for new line)
- Style picker dropdown
- Character counter (500 max)
- Voice input button (placeholder)
- Send button with animation

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Vite** for blazing fast builds
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Axios** for API calls
- **Lucide React** for icons

## 📁 Project Structure

```
flower-fe/
├── src/
│   ├── components/
│   │   ├── Header.tsx           # App header
│   │   ├── ChatContainer.tsx    # Messages display
│   │   ├── ChatBubble.tsx       # Individual message
│   │   └── ChatInput.tsx        # Input with style picker
│   ├── services/
│   │   └── api.ts               # Backend API client
│   ├── types.ts                 # TypeScript definitions
│   ├── App.tsx                  # Main component
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── public/
│   └── flower-icon.svg          # App icon
├── vite.config.ts               # Vite config (proxy setup)
├── tailwind.config.js           # Tailwind customization
└── package.json                 # Dependencies
```

## 🎯 API Integration

The frontend communicates with your backend at `http://localhost:4112/api/generate`

**Request Format:**
```typescript
{
  prompt: string;              // User's flower description
  style?: string;              // Artistic style
  conversationId?: string;     // Optional conversation ID
  userId?: string;             // Optional user ID
}
```

**Response Format:**
```typescript
{
  success: boolean;
  originalPrompt: string;
  refinedPrompt: string;
  imageUrl?: string;           // Local file path
  imageData?: string;          // Base64 encoded image
  generatedAt: string;
  agentResponse?: string;
}
```

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: { /* your colors */ },
  rose: { /* your colors */ }
}
```

### Add New Styles
Edit `src/components/ChatInput.tsx`:
```typescript
const styles = [
  { value: 'your-style', label: 'Your Style', emoji: '🎨' },
  // ... more styles
];
```

### Modify API Endpoint
Edit `src/services/api.ts`:
```typescript
const API_BASE_URL = '/your-api-path';
```

## 🐛 Troubleshooting

### Backend Not Running
**Error:** "Failed to generate flower design"
**Solution:** Make sure backend is running on port 4112

### CORS Issues
**Error:** Network error
**Solution:** Vite proxy is configured in `vite.config.ts`

### Dependency Issues
**Error:** Module not found
**Solution:** 
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## 📱 Responsive Design

The app works perfectly on:
- 📱 Mobile phones (portrait & landscape)
- 📱 Tablets
- 💻 Laptops
- 🖥️ Desktop screens

## ⚡ Performance Tips

- Images are lazy loaded
- Components use React.memo for optimization
- Vite provides fast HMR (Hot Module Replacement)
- Tailwind CSS is purged in production

## 🚀 Production Build

```bash
# Build for production
pnpm build

# Preview production build
pnpm preview
```

Output will be in the `dist/` folder.

## 📝 Example Prompts to Try

1. "A romantic bouquet with red roses and baby's breath"
2. "Pastel pink tulips with white lilies in elegant arrangement"
3. "Vibrant sunflowers with purple accent flowers"
4. "Minimalist white orchids with green foliage"
5. "Cheerful daisies and colorful wildflowers"
6. "Elegant calla lilies in modern arrangement"
7. "Soft peach roses with eucalyptus leaves"
8. "Bold tropical flowers with exotic foliage"

## 🎉 You're All Set!

Your beautiful flower design chatbot is ready to use! Enjoy creating stunning floral arrangements with AI! 🌺✨

---

**Need help?** Check the README.md for more detailed documentation.

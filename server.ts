import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API Routes
  app.get('/api/youtube-videos', async (req, res) => {
    const apiKey = process.env.YOUTUBE_API_KEY;
    const channelId = process.env.YOUTUBE_ID || 'UC_x5XG1OV2P6uZZ5FSM9Ttw'; // Default placeholder if not set

    if (!apiKey) {
      // Mock data for demo if API key is missing
      return res.json({
        items: [
          {
            id: { videoId: 'dQw4w9WgXcQ' },
            snippet: {
              title: 'The Future of 4IR in Information Systems',
              description: 'Exploring the intersection of technology and human systems in the 4th Industrial Revolution.',
              thumbnails: { high: { url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800' } },
              publishedAt: new Date().toISOString()
            }
          },
          {
            id: { videoId: 'kJQP7kiw5Fk' },
            snippet: {
              title: 'ICT for NEETs: Bridging the Gap',
              description: 'A deep dive into how digital tools can empower youth not in education, employment, or training.',
              thumbnails: { high: { url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800' } },
              publishedAt: new Date().toISOString()
            }
          },
          {
            id: { videoId: '9bZkp7q19f0' },
            snippet: {
              title: 'Collaborative Research in the Digital Age',
              description: 'Methodologies for international collaboration in tech-driven academic labs.',
              thumbnails: { high: { url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800' } },
              publishedAt: new Date().toISOString()
            }
          }
        ]
      });
    }

    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${channelId}&part=snippet,id&order=date&maxResults=6&type=video`
      );
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error('YouTube API Error:', error);
      res.status(500).json({ error: 'Failed to fetch videos' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

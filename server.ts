import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route to proxy the list of photos
  app.get("/api/photos", async (req, res) => {
    try {
      const response = await fetch("http://160.187.68.177:3005/api/photos");
      if (!response.ok) {
        throw new Error(`External API returned status ${response.status}`);
      }
      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.error("Error proxying API photos:", error);
      res.status(500).json({ error: "Failed to fetch photos from remote server", details: error.message });
    }
  });

  // API route to proxy individual photo files (bypasses CORS & HTTP/HTTPS mixed content blocks)
  app.get("/photos/*", async (req, res) => {
    const relativePath = req.path.substring("/photos/".length);
    try {
      // Split path and encode components to ensure URL safety
      const encodedPath = relativePath.split('/').map(encodeURIComponent).join('/');
      const targetUrl = `http://160.187.68.177:3005/photos/${encodedPath}`;
      
      const response = await fetch(targetUrl);
      if (!response.ok) {
        return res.status(response.status).send('Not found');
      }
      
      const contentType = response.headers.get('content-type');
      if (contentType) {
        res.setHeader('content-type', contentType);
      }
      res.setHeader('Cache-Control', 'public, max-age=86400');
      
      const buffer = await response.arrayBuffer();
      res.send(Buffer.from(buffer));
    } catch (error) {
      console.error("Error proxying image:", error);
      res.status(500).send('Error proxying image');
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

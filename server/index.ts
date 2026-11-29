import 'dotenv/config';
import express from 'express';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isValidTopicId, TOPICS } from '../shared/topics.js';
import { ConnectivityError, NewsService } from './services/newsService.js';

const app = express();
const newsService = new NewsService();
const port = Number(process.env.PORT || 3001);

// Allow cross-origin requests from Capacitor native apps (https://localhost, capacitor://localhost)
app.use('/api', (req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    rssEnabled: process.env.BRIEFLINE_ENABLE_RSS !== 'false',
    newsApiConfigured: Boolean(process.env.NEWSAPI_KEY?.trim()),
    xApiConfigured: Boolean(process.env.X_BEARER_TOKEN?.trim()),
  });
});

app.get('/api/topics', (_req, res) => {
  res.json({ topics: TOPICS });
});

app.get('/api/news', async (req, res) => {
  const rawTopic =
    typeof req.query.topic === 'string' ? req.query.topic : 'finance-markets';
  if (!isValidTopicId(rawTopic)) {
    res.status(400).json({ error: `Unknown topic: ${rawTopic}` });
    return;
  }

  const refresh = req.query.refresh === 'true';
  try {
    const feed = await newsService.getFeed(rawTopic, refresh);
    res.json(feed);
  } catch (err) {
    if (err instanceof ConnectivityError) {
      res.status(503).json({
        errorCode: err.code,
        error: err.message,
      });
      return;
    }
    const message =
      err instanceof Error ? err.message : 'Failed to load news feed';
    res.status(500).json({ error: message });
  }
});

// Serve built frontend in production
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.resolve(__dirname, '../../dist');
app.use(express.static(distPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    next();
    return;
  }
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next();
  });
});

function getLocalNetworkIp(): string | null {
  const nets = os.networkInterfaces();
  for (const entries of Object.values(nets)) {
    for (const net of entries ?? []) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return null;
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Briefline API server listening on http://localhost:${port}`);
  const lanIp = getLocalNetworkIp();
  if (lanIp) {
    console.log(`Mobile / LAN URL: http://${lanIp}:${port}`);
  }
});

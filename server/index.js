import dotenv from 'dotenv';
import express from 'express';
import { algoliasearch } from 'algoliasearch';

dotenv.config({ path: '.env.server' });

const app = express();

const {
  ALGOLIA_APP_ID,
  ALGOLIA_ADMIN_KEY,
  ALGOLIA_INDEX_NAME,
  PORT = 5174,
} = process.env;

if (!ALGOLIA_APP_ID || !ALGOLIA_ADMIN_KEY || !ALGOLIA_INDEX_NAME) {
  console.error('Missing required Algolia environment variables.');
  process.exit(1);
}

const searchClient = algoliasearch(ALGOLIA_APP_ID, ALGOLIA_ADMIN_KEY);

app.use(express.json({ limit: '1mb' }));

app.post('/api/search', async (req, res) => {
  try {
    const { requests } = req.body || {};

    if (!Array.isArray(requests)) {
      return res.status(400).json({ message: 'Invalid requests payload.' });
    }

    const safeRequests = requests.map((request) => ({
      ...request,
      indexName: request.indexName || ALGOLIA_INDEX_NAME,
    }));

    const results = await searchClient.search(safeRequests);
    return res.json(results);
  } catch (error) {
    console.error('Algolia search failed:', error);
    return res.status(500).json({ message: 'Search failed.' });
  }
});

app.post('/api/facet-search', async (req, res) => {
  try {
    const { requests } = req.body || {};

    if (!Array.isArray(requests)) {
      return res.status(400).json({ message: 'Invalid requests payload.' });
    }

    const safeRequests = requests.map((request) => ({
      ...request,
      indexName: request.indexName || ALGOLIA_INDEX_NAME,
    }));

    const results = await searchClient.searchForFacetValues(safeRequests);
    return res.json(results);
  } catch (error) {
    console.error('Algolia facet search failed:', error);
    return res.status(500).json({ message: 'Facet search failed.' });
  }
});

app.listen(Number(PORT), () => {
  console.log(`Algolia proxy listening on http://localhost:${PORT}`);
});

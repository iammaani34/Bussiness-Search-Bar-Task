import express from 'express';
import cors from 'cors';
import axios from 'axios';
import * as cheerio from 'cheerio';

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all origins
app.use(cors());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Business Search API is running!',
    status: 'OK',
    endpoints: {
      health: '/api/health',
      search: '/api/search/:companyName'
    },
    example: '/api/search/hammad'
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'Server is healthy!'
  });
});

// Search endpoint
app.get('/api/search/:companyName', async (req, res) => {
  try {
    const { companyName } = req.params;
    
    console.log('Searching for:', companyName);
    
    if (!companyName || companyName.length < 3) {
      return res.status(400).json({ 
        error: 'Company name must be at least 3 characters' 
      });
    }

    const url = `https://search.sunbiz.org/Inquiry/CorporationSearch/SearchResults/EntityName/${encodeURIComponent(companyName)}/Page1`;
    
    console.log('Fetching from Sunbiz:', url);
    
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      timeout: 15000
    });

    const $ = cheerio.load(response.data);
    const results = [];

    // Parse the search results table
    $('table tbody tr').each((index, element) => {
      const cols = $(element).find('td');
      if (cols.length > 0) {
        results.push({
          name: $(cols[0]).text().trim(),
          documentNumber: $(cols[1]).text().trim(),
          status: $(cols[2]).text().trim(),
          type: $(cols[3]).text().trim(),
          state: 'FL'
        });
      }
    });

    console.log('Found results:', results.length);
    
    res.json({ 
      success: true,
      count: results.length,
      results 
    });
    
  } catch (error) {
    console.error('Search error:', error.message);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch results. Please try again.',
      details: error.message 
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    availableRoutes: [
      '/',
      '/api/health',
      '/api/search/:companyName'
    ]
  });
});

// For Vercel serverless deployment
export default app;

// For local development
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
}
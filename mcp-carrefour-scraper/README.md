# Carrefour Scraper MCP Server

An MCP (Model Context Protocol) server for scraping product information from Carrefour Argentina's website. This server integrates seamlessly with Claude Desktop to provide real-time product search capabilities.

## Features

- 🛒 **Complete Product Information**: Name, prices, ratings, reviews, promotions, availability
- 🔍 **Smart Search**: Searches Carrefour Argentina website with configurable wait times
- 📊 **Rich Data**: Extracts current price, original price, price per liter, images, and more
- ⚡ **Fast & Reliable**: Built with Playwright for robust web scraping
- 🤖 **MCP Integration**: Works seamlessly with Claude Desktop

## Installation

### 1. Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Claude Desktop

### 2. Install Dependencies

```bash
# Navigate to the MCP server directory
cd /home/ramiroalvarez/supermarket-scrapper/mcp-carrefour-scraper

# Install dependencies
npm install

# Install Playwright browser
npx playwright install chromium

# Build the project
npm run build
```

### 3. Configure Claude Desktop

Add the following configuration to your Claude Desktop config file:

**Location:**
- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%/Claude/claude_desktop_config.json`
- **Linux**: `~/.config/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "carrefour-scraper": {
      "command": "node",
      "args": ["/home/ramiroalvarez/supermarket-scrapper/mcp-carrefour-scraper/dist/index.js"],
      "env": {
        "NODE_ENV": "production"
      }
    }
  }
}
```

### 4. Restart Claude Desktop

After updating the configuration, restart Claude Desktop to load the MCP server.

## Usage

Once configured, you can use the Carrefour scraper directly in Claude Desktop:

### Basic Search
```
Search for "Cerveza" products on Carrefour Argentina
```

### Advanced Search with Custom Wait Time
```
Search for "Leche" products on Carrefour with a 30-second wait time
```

### Example Output

The server returns comprehensive product information:

```json
{
  "success": true,
  "productCount": 16,
  "searchQuery": "Cerveza",
  "products": [
    {
      "name": "Cerveza negra Quilmes Stout 473 ml",
      "currentPrice": "$ 1.537,50",
      "originalPrice": "$ 2.050,00",
      "pricePerLiter": "$ 4.334,04 1 L.",
      "imageUrl": "https://carrefourar.vtexassets.com/...",
      "rating": "Promedio 4.84",
      "reviewsCount": "19",
      "promotion": "2do al 50% Max 48 Unidades Iguales",
      "productUrl": "https://www.carrefour.com.ar/...",
      "availability": true
    }
  ],
  "summary": {
    "totalProducts": 16,
    "priceRange": { "min": 999, "max": 3846 },
    "brandsFound": ["Quilmes", "Andes", "Corona", "Stella", "Patagonia"],
    "promotionsAvailable": 12
  }
}
```

## Parameters

### search_carrefour_products

- **productName** (required): Name of the product to search for
- **waitTime** (optional): Wait time in seconds for page loading (default: 25, range: 5-60)

## Performance Tips

- **Wait Time**: Use 25-30 seconds for complete results (Carrefour loads products progressively)
- **Network**: Ensure stable internet connection for reliable scraping
- **Rate Limiting**: The server includes built-in delays to respect the website

## Development

### Scripts

```bash
# Build the project
npm run build

# Start the server
npm start

# Development mode with watch
npm run dev
```

### Project Structure

```
mcp-carrefour-scraper/
├── src/
│   └── index.ts          # Main MCP server implementation
├── dist/                 # Compiled JavaScript output
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── README.md            # This file
```

## Troubleshooting

### Common Issues

1. **"Browser not initialized" error**
   - Ensure Playwright Chromium is installed: `npx playwright install chromium`

2. **No products found**
   - Increase `waitTime` parameter (try 30-40 seconds)
   - Check internet connection
   - Verify Carrefour website is accessible

3. **MCP server not appearing in Claude Desktop**
   - Check configuration file path and syntax
   - Ensure file paths are absolute
   - Restart Claude Desktop after config changes

### Logs

The server outputs detailed logs to stderr for debugging:

```bash
# Run server directly to see logs
node dist/index.js
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Disclaimer

This tool is for educational and personal use only. Please respect Carrefour's terms of service and robots.txt. Use responsibly and avoid overloading their servers.
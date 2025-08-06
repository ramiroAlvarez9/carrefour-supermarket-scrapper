import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import {
  chromium,
  type Browser,
  type Page,
} from "playwright";

interface ProductInfo {
  name: string;
  currentPrice: string;
  originalPrice: string;
  pricePerLiter: string;
  imageUrl: string;
  rating: string;
  reviewsCount: string;
  promotion: string;
  productUrl: string;
  availability: boolean;
}

class SupermarketScraper {
  private browser: Browser | null = null;

  get isInitialized(): boolean {
    return this.browser !== null;
  }

  async init() {
    console.error("🚀 Initializing browser...");
    this.browser = await chromium.launch({
      headless: true, // Always headless for MCP server
      slowMo: 0, // No slowdown needed in headless
    });
    console.error("✅ Browser initialized successfully");
  }

  async searchProduct(
    supermarketUrl: string,
    productName: string,
    waitTime: number = 25000,
  ): Promise<ProductInfo[]> {
    if (!this.browser) {
      throw new Error(
        "Browser not initialized. Call init() first.",
      );
    }
    console.error(
      `🔍 Starting search for "${productName}" on ${supermarketUrl}`,
    );
    console.error("📄 Creating new browser page...");
    const page = await this.browser.newPage();

    try {
      // Set user agent
      console.error("🤖 Setting user agent...");
      await page.setExtraHTTPHeaders({
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      });
      
      // Navigate to supermarket
      console.error(`🌐 Navigating to ${supermarketUrl}`);
      await page.goto(supermarketUrl, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      console.error("✅ Page loaded successfully");

      // Handle cookie banners if present
      console.error("🍪 Checking for cookie banners...");
      try {
        await page.click('button:has-text("Accept")', {
          timeout: 3000,
        });
        console.error("✅ Cookie banner accepted");
      } catch (e) {
        console.error(
          "ℹ No cookie banner found, continuing...",
        );
      }

      // Find and use search functionality (Carrefour specific)
      console.error(
        "🔎 Looking for Carrefour search input...",
      );
      const searchSelector =
        'input[placeholder="¿Qué estás buscando?"]';
      await page.waitForSelector(searchSelector, {
        timeout: 10000,
      });
      console.error("✅ Carrefour search input found");
      console.error(
        `⌨ Typing "${productName}" into search...`,
      );

      await page.fill(searchSelector, productName);

      // Get the typed text using page.inputValue()
      const typedText = await page.inputValue(searchSelector);
      console.error(`📝 Product name argument: "${productName}"`);
      console.error(`✅ Text typed in search input: "${typedText}"`);

      console.error("⏎ Pressing Enter to search...");
      await page.press(searchSelector, "Enter");

      // Wait for search results
      console.error(
        "⏳ Waiting for search results to load...",
      );
      
      // Wait for the specified time for all products to load
      await page.waitForTimeout(waitTime);
      
      // Get the current URL after search
      const currentUrl = page.url();
      console.error(`🌐 Current URL after search: ${currentUrl}`);
      
      // Extract product cards from the page
      console.error("🛒 Extracting product cards...");
      const products = await this.extractProductCards(page);
      console.error(`✅ Found ${products.length} products`);
      
      return products;
    } catch (error) {
      console.error("❌ Error during scraping:", error);
      throw error;
    } finally {
      console.error("🗑 Closing browser page...");
      await page.close();
    }
  }

  private async extractProductCards(page: Page): Promise<ProductInfo[]> {
    return await page.evaluate(() => {
      const products: ProductInfo[] = [];
      
      // Go back to the original working approach
      const productCards = document.querySelectorAll('.valtech-carrefourar-product-summary-status-0-x-container');
      console.log(`Found ${productCards.length} product cards with original selector`);
      
      productCards.forEach((card: Element) => {
        try {
          // Extract product name
          const nameElement = card.querySelector('.vtex-product-summary-2-x-productBrand');
          const name = nameElement?.textContent?.trim() || 'Unknown Product';
          
          // Extract current price (selling price)
          const currentPriceElement = card.querySelector('.valtech-carrefourar-product-price-0-x-sellingPriceValue .valtech-carrefourar-product-price-0-x-currencyContainer');
          const currentPrice = currentPriceElement?.textContent?.trim() || 'Price not found';
          
          // Extract original price (list price)
          const originalPriceElement = card.querySelector('.valtech-carrefourar-product-price-0-x-listPriceValue .valtech-carrefourar-product-price-0-x-currencyContainer');
          const originalPrice = originalPriceElement?.textContent?.trim() || '';
          
          // Extract price per liter
          const pricePerLiterElement = card.querySelector('.valtech-carrefourar-dynamic-weight-price-0-x-currencyContainer');
          const pricePerLiterUnit = card.querySelector('.valtech-carrefourar-dynamic-weight-price-0-x-unit');
          const pricePerLiter = pricePerLiterElement && pricePerLiterUnit 
            ? `${pricePerLiterElement.textContent?.trim()} ${pricePerLiterUnit.textContent?.trim()}`
            : '';
          
          // Extract image URL
          const imageElement = card.querySelector('img.vtex-product-summary-2-x-image');
          const imageUrl = imageElement?.getAttribute('src') || '';
          
          // Extract rating
          const ratingElement = card.querySelector('.valtech-carrefourar-rates-0-x-summaryScore');
          const rating = ratingElement?.textContent?.trim() || '';
          
          // Extract reviews count
          const reviewsElement = card.querySelector('.valtech-carrefourar-rates-0-x-summaryTotal span');
          const reviewsCount = reviewsElement?.textContent?.trim() || '';
          
          // Extract promotion/highlight
          const promotionElement = card.querySelector('.valtech-carrefourar-product-highlights-0-x-productHighlightText .tooltipText');
          const promotion = promotionElement?.textContent?.trim() || '';
          
          // Extract product URL - look for any link in the card
          const linkElement = card.querySelector('a[href]');
          const baseUrl = 'https://www.carrefour.com.ar';
          const productUrl = linkElement 
            ? baseUrl + linkElement.getAttribute('href')
            : window.location.href;
          
          // Check availability - assume available if add to cart button is present
          const addToCartButton = card.querySelector('.valtech-carrefourar-add-to-cart-quantity-0-x-container button');
          const availability = !!addToCartButton;
          
          const product: ProductInfo = {
            name,
            currentPrice,
            originalPrice,
            pricePerLiter,
            imageUrl,
            rating,
            reviewsCount,
            promotion,
            productUrl,
            availability
          };
          
          products.push(product);
        } catch (error) {
          console.error('Error extracting product info:', error);
        }
      });
      
      return products;
    });
  }

  async close() {
    if (this.browser) {
      console.error("🔒 Closing browser...");
      await this.browser.close();
      console.error("✅ Browser closed successfully");
    }
  }
}

const server = new Server(
  {
    name: 'carrefour-scraper',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Define the tool
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'search_carrefour_products',
        description: 'Search for products on Carrefour Argentina website and extract detailed product information including prices, ratings, promotions, and availability',
        inputSchema: {
          type: 'object',
          properties: {
            productName: {
              type: 'string',
              description: 'Name of the product to search for (e.g., "Cerveza", "Leche", "Pan")',
            },
            waitTime: {
              type: 'number',
              description: 'Wait time in seconds for page loading to capture all products (default: 25, recommended: 25-30 for complete results)',
              default: 25,
              minimum: 5,
              maximum: 60,
            },
          },
          required: ['productName'],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (name === 'search_carrefour_products') {
    const { productName, waitTime = 25 } = args as {
      productName: string;
      waitTime?: number;
    };

    const scraper = new SupermarketScraper();
    
    try {
      await scraper.init();
      const products = await scraper.searchProduct(
        'https://www.carrefour.com.ar/',
        productName,
        waitTime * 1000 // Convert to milliseconds
      );
      
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: true,
              productCount: products.length,
              searchQuery: productName,
              waitTimeUsed: waitTime,
              products: products,
              timestamp: new Date().toISOString(),
              summary: {
                totalProducts: products.length,
                priceRange: products.length > 0 ? {
                  min: Math.min(...products.map(p => parseFloat(p.currentPrice.replace(/[^\d,]/g, '').replace(',', '.')) || 0)),
                  max: Math.max(...products.map(p => parseFloat(p.currentPrice.replace(/[^\d,]/g, '').replace(',', '.')) || 0))
                } : null,
                brandsFound: [...new Set(products.map(p => p.name.split(' ')[0]))].slice(0, 5),
                promotionsAvailable: products.filter(p => p.promotion).length
              }
            }, null, 2),
          },
        ],
      };
    } catch (error) {
      console.error('❌ Scraping error:', error);
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: false,
              error: error instanceof Error ? error.message : 'Unknown error',
              searchQuery: productName,
              timestamp: new Date().toISOString(),
            }, null, 2),
          },
        ],
      };
    } finally {
      await scraper.close();
    }
  }

  throw new Error(`Unknown tool: ${name}`);
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('🚀 Carrefour Scraper MCP server running on stdio');
}

main().catch((error) => {
  console.error('❌ Server error:', error);
  process.exit(1);
});
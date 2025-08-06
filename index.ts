import {
  chromium,
  type Browser,
  type Page,
} from "playwright"

interface ProductInfo {
  name: string
  price: string
  availability: boolean
  url: string
}

class SupermarketScraper {
  private browser: Browser | null = null

  get isInitialized(): boolean {
    return this.browser !== null
  }

  async init() {
    console.log("🚀 Initializing browser...")
    this.browser = await chromium.launch({
      headless: false, // Show browser window
      slowMo: Bun.env.NODE_ENV === "development" ? 1000 : 0, // Only slow down in development mode
    })
    console.log("✅ Browser initialized successfully")
  }

  async searchProduct(
    supermarketUrl: string,
    productName: string,
  ): Promise<ProductInfo[]> {
    if (!this.browser) {
      throw new Error(
        "Browser not initialized. Call init() first.",
      )
    }
    console.log(
      `🔍 Starting search for "${productName}" on ${supermarketUrl}`,
    )
    console.log("📄 Creating new browser page...")
    const page = await this.browser.newPage()

    try {
      // Set user agent
      console.log("🤖 Setting user agent...")
      await page.setExtraHTTPHeaders({
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      })
      // Navigate to supermarket
      console.log(`🌐 Navigating to ${supermarketUrl}`)
      await page.goto(supermarketUrl, {
        waitUntil: "networkidle",
      })
      console.log("✅ Page loaded successfully")

      // Handle cookie banners if present
      console.log("🍪 Checking for cookie banners...")
      try {
        await page.click('button:has-text("Accept")', {
          timeout: 3000,
        })
        console.log("✅ Cookie banner accepted")
      } catch (e) {
        console.log(
          "i No cookie banner found, continuing...",
        )
      }

      // Find and use search functionality (Carrefour specific)
      console.log(
        "🔎 Looking for Carrefour search input...",
      )
      const searchSelector =
        'input[placeholder="Buscar en Carrefour"]'
      await page.waitForSelector(searchSelector, {
        timeout: 10000,
      })
      console.log("✅ Carrefour search input found")
      console.log(
        `⌨ Typing "${productName}" into search...`,
      )

      await page.fill(searchSelector, productName)

      // Get the typed text using page.inputValue()
      const typedText =
        await page.inputValue(searchSelector)
      console.log(
        `📝 Product name argument: "${productName}"`,
      )
      console.log(
        `✅ Text typed in search input: "${typedText}"`,
      )

      // Verify the input has "cerveza" text and show the HTML element with text
      const inputWithText = await page.evaluate(
        (selector) => {
          const input = document.querySelector(selector)
          return input ? input.outerHTML : "Input not found"
        },
        searchSelector,
      )
      console.log(
        `✅ Search input with text: ${inputWithText}`,
      )

      console.log("⏎ Pressing Enter to search...")
      await page.press(searchSelector, "Enter")

      // Wait for search results
      console.log(
        "⏳ Waiting for search results to load...",
      )
      // Break execution here as requested - return empty array
      return []
    } catch (error) {
      console.error("❌ Error during scraping:", error)
      throw error
    } finally {
      console.log("🗑 Closing browser page...")
      await page.close()
    }
  }

  private async extractAllProductsFromAllPages(
    page: Page,
  ): Promise<ProductInfo[]> {
    let allProducts: ProductInfo[] = []
    let currentPage = 1

    // First, get the total number of pages
    const totalPages = await this.getTotalPages(page)
    console.log(
      `📄 Found ${totalPages} total pages to scrape`,
    )

    // Extract products from each page
    for (
      let pageNum = 1;
      pageNum <= totalPages;
      pageNum++
    ) {
      console.log(
        `📖 Scraping page ${pageNum} of ${totalPages}...`,
      )

      if (pageNum > 1) {
        // Navigate to the specific page
        await this.goToPage(page, pageNum)
        await page.waitForLoadState("networkidle")
      }

      // Extract products from current page
      const pageProducts =
        await this.extractProductsFromCurrentPage(page)
      console.log(
        `✅ Extracted ${pageProducts.length} products from page ${pageNum}`,
      )

      allProducts = allProducts.concat(pageProducts)

      // Print products to stdout as requested
      console.log(`\n=== PRODUCTS FROM PAGE ${pageNum} ===`)
      pageProducts.forEach((product, index) => {
        console.log(`\n🛒 Product ${index + 1}:`)
        console.log(`   Name: ${product.name}`)
        console.log(`   Price: ${product.price}`)
        console.log(`   Available: ${product.availability}`)
        console.log(`   URL: ${product.url}`)
      })
    }

    return allProducts
  }

  private async getTotalPages(page: Page): Promise<number> {
    console.log("🔢 Detecting total number of pages...")

    return await page.evaluate(() => {
      // Look for pagination - find the last page number
      const paginationSelector =
        ".pagination.justify-content-center"
      const pagination = document.querySelector(
        paginationSelector,
      )

      if (!pagination) {
        console.log("No pagination found, assuming 1 page")
        return 1
      }

      // Find all page link elements
      const pageLinks = pagination.querySelectorAll(
        ".page-item a.page-link, .page-item a.pages-link",
      )
      let maxPage = 1

      pageLinks.forEach((link: Element) => {
        const pageText = link.textContent?.trim()
        if (
          pageText &&
          !pageText.includes("...") &&
          !pageText.includes("Anterior") &&
          !pageText.includes("Siguiente")
        ) {
          const pageNum = parseInt(pageText)
          if (!isNaN(pageNum) && pageNum > maxPage) {
            maxPage = pageNum
          }
        }
      })

      return maxPage
    })
  }

  private async goToPage(
    page: Page,
    pageNumber: number,
  ): Promise<void> {
    console.log(`📄 Navigating to page ${pageNumber}...`)

    await page.evaluate((pageNum) => {
      const paginationSelector =
        ".pagination.justify-content-center"
      const pagination = document.querySelector(
        paginationSelector,
      )

      if (pagination) {
        const pageLinks =
          pagination.querySelectorAll(".page-item a")
        for (let i = 0; i < pageLinks.length; i++) {
          const link = pageLinks[i]
          if (
            link &&
            link.textContent?.trim() === pageNum.toString()
          ) {
            ;(link as HTMLElement).click()
            break
          }
        }
      }
    }, pageNumber)
  }

  private async extractProductsFromCurrentPage(
    page: Page,
  ): Promise<ProductInfo[]> {
    console.log(
      "🔍 Extracting products from current page...",
    )

    return await page.evaluate(() => {
      const products: ProductInfo[] = []

      // Coto Digital specific selector for product cards
      const productCards = document.querySelectorAll(
        ".card-container",
      )

      productCards.forEach((card: Element) => {
        try {
          // Extract product name from h3.nombre-producto
          const nameElement = card.querySelector(
            "h3.nombre-producto",
          )
          const name =
            nameElement?.textContent?.trim() ||
            "Unknown Product"

          // Extract price from h4.card-title
          const priceElement =
            card.querySelector("h4.card-title")
          let price =
            priceElement?.textContent?.trim() ||
            "Price not found"

          // Extract regular price if available
          const regularPriceElement = card.querySelector(
            'small.card-text:contains("Precio Regular")',
          )
          const regularPrice =
            regularPriceElement?.textContent?.trim() || ""

          // Extract price per liter if available
          const pricePerLiterElement = card.querySelector(
            'small.card-text:contains("Precio por 1 Litro")',
          )
          const pricePerLiter =
            pricePerLiterElement?.textContent?.trim() || ""

          // Extract promotions
          const promoElements = card.querySelectorAll(
            ".cucarda-promo",
          )
          const promotions: string[] = []
          promoElements.forEach((promo: Element) => {
            const promoText = promo.textContent?.trim()
            if (promoText) promotions.push(promoText)
          })

          // Extract offer description
          const offerElement = card.querySelector(
            "small.offer-crum",
          )
          const offerDescription =
            offerElement?.textContent?.trim() || ""

          // Check availability (assume available if Add button is present)
          const addButton = card.querySelector(
            "button.btn-primary",
          )
          const availability = !!addButton

          // Get product URL from image link
          const linkElement =
            card.querySelector('a[href*="/"]')
          const baseUrl = "https://www.carrefour.com.ar/"
          const url = linkElement
            ? baseUrl + linkElement.getAttribute("href")
            : window.location.href

          // Create enhanced product info
          const productInfo: ProductInfo = {
            name,
            price,
            availability,
            url,
          }

          // Add extra information as string in name for now (since we can't change the interface)
          let enhancedName = name
          if (promotions.length > 0) {
            enhancedName += ` [PROMOS: ${promotions.join(", ")}]`
          }
          if (offerDescription) {
            enhancedName += ` [${offerDescription}]`
          }
          if (regularPrice) {
            enhancedName += ` [Regular: ${regularPrice}]`
          }
          if (pricePerLiter) {
            enhancedName += ` [${pricePerLiter}]`
          }

          productInfo.name = enhancedName

          products.push(productInfo)
        } catch (error) {
          console.error(
            "Error extracting product info:",
            error,
          )
        }
      })

      return products
    })
  }

  async close() {
    if (this.browser) {
      console.log("🔒 Closing browser...")
      await this.browser.close()
      console.log("✅ Browser closed successfully")
    }
  }
}

// Bun Native HTTP Server
const scraper = new SupermarketScraper()

const server = Bun.serve({
  port: 3000,

  async fetch(req) {
    const url = new URL(req.url)

    // CORS headers
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    }

    // Handle CORS preflight
    if (req.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders })
    }

    // Health check endpoint
    if (
      url.pathname === "/health" &&
      req.method === "GET"
    ) {
      return Response.json(
        {
          status: "ok",
          timestamp: new Date().toISOString(),
        },
        {
          headers: corsHeaders,
        },
      )
    }

    // Main scraping endpoint
    if (
      url.pathname === "/search-product" &&
      req.method === "POST"
    ) {
      try {
        const body = (await req.json()) as {
          supermarketUrl?: string
          productName?: string
        }
        const { supermarketUrl, productName } = body

        // Validate input
        if (!supermarketUrl || !productName) {
          return Response.json(
            {
              error:
                "Missing supermarketUrl or productName",
            },
            { status: 400, headers: corsHeaders },
          )
        }

        // Validate URL format
        try {
          new URL(supermarketUrl)
        } catch {
          return Response.json(
            { error: "Invalid supermarketUrl format" },
            { status: 400, headers: corsHeaders },
          )
        }

        // Initialize scraper if not already done
        if (!scraper.isInitialized) {
          console.log(
            "🔧 Scraper not initialized, initializing now...",
          )
          await scraper.init()
        } else {
          console.log("✅ Scraper already initialized")
        }

        const products = await scraper.searchProduct(
          supermarketUrl,
          productName,
        )

        console.log(
          `🎉 Search completed! Found ${products.length} products`,
        )

        return Response.json(
          {
            products,
            searchQuery: productName,
            searchUrl: supermarketUrl,
            timestamp: new Date().toISOString(),
          },
          {
            headers: corsHeaders,
          },
        )
      } catch (error) {
        console.error("❌ Scraping error:", error)

        return Response.json(
          {
            error: "Scraping failed",
            message:
              error instanceof Error
                ? error.message
                : "Unknown error",
            timestamp: new Date().toISOString(),
          },
          { status: 500, headers: corsHeaders },
        )
      }
    }

    // API documentation endpoint
    if (url.pathname === "/" && req.method === "GET") {
      const docs = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Supermarket Scraper API</title>
          <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
            .endpoint { background: #f5f5f5; padding: 15px; margin: 10px 0; border-radius: 5px; }
            .method { background: #007acc; color: white; padding: 3px 8px; border-radius: 3px; }
            pre { background: #2d3748; color: #e2e8f0; padding: 15px; border-radius: 5px; overflow-x: auto; }
          </style>
        </head>
        <body>
          <h1>🛒 Supermarket Scraper API</h1>
          <p>A high-performance web scraper for supermarket product prices built with Bun and Playwright.</p>
          
          <div class="endpoint">
            <h3><span class="method">POST</span> /search-product</h3>
            <p>Search for products on a supermarket website</p>
            <h4>Request Body:</h4>
            <pre>{
  "supermarketUrl": "https://www.walmart.com",
  "productName": "organic bananas"
}</pre>
            <h4>Response:</h4>
            <pre>{
  "products": [
    {
      "name": "Great Value Organic Bananas",
      "price": "$2.48",
      "availability": true,
      "url": "https://www.walmart.com/ip/..."
    }
  ],
  "searchQuery": "organic bananas",
  "searchUrl": "https://www.walmart.com",
  "timestamp": "2025-08-02T..."
}</pre>
          </div>
          
          <div class="endpoint">
            <h3><span class="method">GET</span> /health</h3>
            <p>Health check endpoint</p>
            <h4>Response:</h4>
            <pre>{ "status": "ok", "timestamp": "2025-08-02T..." }</pre>
          </div>
          
          <h2>Example Usage</h2>
          <pre>curl -X POST http://localhost:3000/search-product \\
  -H "Content-Type: application/json" \\
  -d '{"supermarketUrl": "https://walmart.com", "productName": "milk"}'</pre>
          
          <h2>Performance</h2>
          <ul>
            <li>⚡ Built with Bun for maximum performance</li>
            <li>🎭 Powered by Playwright for reliable scraping</li>
            <li>🛡 Anti-detection measures included</li>
            <li>🔄 CORS enabled for web applications</li>
          </ul>
        </body>
        </html>
      `

      return new Response(docs, {
        headers: {
          "Content-Type": "text/html",
          ...corsHeaders,
        },
      })
    }

    // 404 for unknown routes
    return Response.json(
      {
        error: "Not Found",
        availableEndpoints: [
          "/",
          "/health",
          "/search-product",
        ],
      },
      { status: 404, headers: corsHeaders },
    )
  },

  error(error) {
    console.error("Server error:", error)
    return new Response("Internal Server Error", {
      status: 500,
    })
  },
})

console.log(
  `🚀 Supermarket Scraper API running on http://localhost:${server.port}`,
)
console.log(
  `📚 API Documentation: http://localhost:${server.port}`,
)
console.log(
  `❤ Health Check: http://localhost:${server.port}/health`,
)

// Graceful shutdown
process.on("SIGINT", async () => {
  console.log(
    "\n🛑 Received SIGINT, shutting down gracefully...",
  )
  await scraper.close()
  console.log("🛑 Server stopping...")
  server.stop()
  console.log("👋 Goodbye!")
  process.exit(0)
})

process.on("SIGTERM", async () => {
  console.log("\n🛑 Received SIGTERM, shutting down...")
  await scraper.close()
  console.log("🛑 Server stopping...")
  server.stop()
  console.log("👋 Goodbye!")
  process.exit(0)
})

export { SupermarketScraper }

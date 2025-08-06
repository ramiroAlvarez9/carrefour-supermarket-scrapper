import {
  chromium,
  type Browser,
  type Page,
} from "playwright"

interface ProductInfo {
  name: string
  currentPrice: string
  originalPrice: string
  pricePerLiter: string
  imageUrl: string
  rating: string
  reviewsCount: string
  promotion: string
  productUrl: string
  availability: boolean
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
      slowMo: 1000, // Slow down for visibility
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
        waitUntil: "domcontentloaded",
        timeout: 60000,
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

      // Wait a bit for page to fully load
      await page.waitForTimeout(3000)
      
      console.log("🔍 Page loaded, pausing for manual inspection...")
      console.log("Browser window should be open - you can inspect the page manually")
      console.log("Looking for search input elements...")
      
      // Try to find any input elements on the page
      const allInputs = await page.evaluate(() => {
        const inputs = document.querySelectorAll('input')
        return Array.from(inputs).map(input => ({
          placeholder: input.placeholder,
          type: input.type,
          className: input.className,
          outerHTML: input.outerHTML.substring(0, 200)
        }))
      })
      
      console.log("📋 Found input elements:")
      allInputs.forEach((input, index) => {
        console.log(`${index + 1}. Placeholder: "${input.placeholder}", Type: "${input.type}"`)
        console.log(`   Class: "${input.className}"`)
        console.log(`   HTML: ${input.outerHTML}`)
        console.log("")
      })
      
      // Use the correct search input selector
      const searchSelector = 'input[placeholder="¿Qué estás buscando?"]'
      console.log("✅ Carrefour search input found")
      console.log(
        `⌨ Typing "${productName}" into search...`,
      )

      await page.fill(searchSelector, productName)

      // Get the typed text using page.inputValue()
      const typedText = await page.inputValue(searchSelector)
      console.log(`📝 Product name argument: "${productName}"`)
      console.log(`✅ Text typed in search input: "${typedText}"`)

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
      
      // Wait longer for the page to fully load with all products
      await page.waitForTimeout(25000)
      
      // Get the current URL after search
      const currentUrl = page.url()
      console.log(`🌐 Current URL after search: ${currentUrl}`)
      
      // Extract product cards from the page
      console.log("🛒 Extracting product cards...")
      
      // First, let's debug what's on the page
      const pageInfo = await page.evaluate(() => {
        return {
          url: window.location.href,
          title: document.title,
          galleryContainers: document.querySelectorAll('.vtex-flex-layout-0-x-flexColChild.pb0').length,
          productContainers: document.querySelectorAll('.valtech-carrefourar-product-summary-status-0-x-container').length,
          allProductElements: document.querySelectorAll('[class*="product"]').length,
          bodyText: document.body.textContent?.includes('Cerveza') || false
        }
      })
      
      console.log("📊 Page debug info:", pageInfo)
      
      const products = await this.extractProductCards(page)
      console.log(`✅ Found ${products.length} products`)
      
      // Print each product to stdout
      products.forEach((product, index) => {
        console.log(`\n🍺 Product ${index + 1}:`)
        console.log(`   Name: ${product.name}`)
        console.log(`   Current Price: ${product.currentPrice}`)
        console.log(`   Original Price: ${product.originalPrice}`)
        console.log(`   Price Per Liter: ${product.pricePerLiter}`)
        console.log(`   Image URL: ${product.imageUrl}`)
        console.log(`   Rating: ${product.rating}`)
        console.log(`   Reviews Count: ${product.reviewsCount}`)
        console.log(`   Promotion: ${product.promotion}`)
        console.log(`   Product URL: ${product.productUrl}`)
      })
      
      return products
    } catch (error) {
      console.error("❌ Error during scraping:", error)
      throw error
    } finally {
      console.log("🗑 Closing browser page...")
      await page.close()
    }
  }

  private async extractProductCards(page: Page): Promise<ProductInfo[]> {
    return await page.evaluate(() => {
      const products: ProductInfo[] = []
      
      // Go back to the original working approach
      const productCards = document.querySelectorAll('.valtech-carrefourar-product-summary-status-0-x-container')
      console.log(`Found ${productCards.length} product cards with original selector`)
      
      productCards.forEach((card: Element) => {
        try {
          // Extract product name
          const nameElement = card.querySelector('.vtex-product-summary-2-x-productBrand')
          const name = nameElement?.textContent?.trim() || 'Unknown Product'
          
          // Extract current price (selling price)
          const currentPriceElement = card.querySelector('.valtech-carrefourar-product-price-0-x-sellingPriceValue .valtech-carrefourar-product-price-0-x-currencyContainer')
          const currentPrice = currentPriceElement?.textContent?.trim() || 'Price not found'
          
          // Extract original price (list price)
          const originalPriceElement = card.querySelector('.valtech-carrefourar-product-price-0-x-listPriceValue .valtech-carrefourar-product-price-0-x-currencyContainer')
          const originalPrice = originalPriceElement?.textContent?.trim() || ''
          
          // Extract price per liter
          const pricePerLiterElement = card.querySelector('.valtech-carrefourar-dynamic-weight-price-0-x-currencyContainer')
          const pricePerLiterUnit = card.querySelector('.valtech-carrefourar-dynamic-weight-price-0-x-unit')
          const pricePerLiter = pricePerLiterElement && pricePerLiterUnit 
            ? `${pricePerLiterElement.textContent?.trim()} ${pricePerLiterUnit.textContent?.trim()}`
            : ''
          
          // Extract image URL
          const imageElement = card.querySelector('img.vtex-product-summary-2-x-image')
          const imageUrl = imageElement?.getAttribute('src') || ''
          
          // Extract rating
          const ratingElement = card.querySelector('.valtech-carrefourar-rates-0-x-summaryScore')
          const rating = ratingElement?.textContent?.trim() || ''
          
          // Extract reviews count
          const reviewsElement = card.querySelector('.valtech-carrefourar-rates-0-x-summaryTotal span')
          const reviewsCount = reviewsElement?.textContent?.trim() || ''
          
          // Extract promotion/highlight
          const promotionElement = card.querySelector('.valtech-carrefourar-product-highlights-0-x-productHighlightText .tooltipText')
          const promotion = promotionElement?.textContent?.trim() || ''
          
          // Extract product URL - look for any link in the card
          const linkElement = card.querySelector('a[href]')
          const baseUrl = 'https://www.carrefour.com.ar'
          const productUrl = linkElement 
            ? baseUrl + linkElement.getAttribute('href')
            : window.location.href
          
          // Check availability - assume available if add to cart button is present
          const addToCartButton = card.querySelector('.valtech-carrefourar-add-to-cart-quantity-0-x-container button')
          const availability = !!addToCartButton
          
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
          }
          
          products.push(product)
        } catch (error) {
          console.error('Error extracting product info:', error)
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

async function testScraper() {
  const scraper = new SupermarketScraper();
  
  try {
    await scraper.init();
    
    const products = await scraper.searchProduct(
      'https://www.carrefour.com.ar/',
      'Cerveza'
    );
    
    console.log(`\n🎉 FINAL SUMMARY: Found ${products.length} total products for "Cerveza"`);
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await scraper.close();
  }
}

testScraper();
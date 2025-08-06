# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a supermarket scraper API built with Bun and Playwright. It provides a REST API to search for products on supermarket websites and extract product information including name, price, availability, and URL.

## Architecture

- **Runtime**: Bun (not Node.js)
- **Web scraping**: Playwright with Chromium browser
- **HTTP server**: Bun.serve() (no Express)
- **Main entry point**: `index.ts` (contains both the scraper class and HTTP server)
- **Project structure**: Simple flat structure with main logic in root `index.ts`

## Common Commands

```bash
# Install dependencies
bun install

# Run development server with hot reload
bun --hot index.ts

# Run production server
bun run dev
# or
bun run start

# Run tests (no tests currently exist)
bun test
```

## Key Components

### SupermarketScraper Class (`index.ts:11-130`)
- Manages Playwright browser instance
- `init()`: Launches browser with environment-specific settings
- `searchProduct()`: **Missing implementation** - should navigate to supermarket URL, search for product, and extract results
- `extractProductInfo()`: Extracts product data from search results page using generic selectors
- `close()`: Cleanup browser resources

### HTTP API (`index.ts:135-299`)
- **Port**: 3000
- **Endpoints**:
  - `GET /`: API documentation (HTML)
  - `GET /health`: Health check
  - **`POST /search-product`**: Main scraping endpoint
    - Expects: `{ "supermarketUrl": "...", "productName": "..." }`
    - Returns: `{ "products": [...], "searchQuery": "...", "searchUrl": "...", "timestamp": "..." }`
- **CORS**: Enabled for all origins
- **Error handling**: Comprehensive with proper HTTP status codes

## Implementation Status

✅ **Fixed**: The `searchProduct` method is now fully implemented and optimized for Coto Digital website scraping.

### Recent Updates

- **Coto Digital Integration**: Updated scraper with specific selectors for Coto Digital website
- **Pagination Support**: Added automatic detection and scraping of all result pages  
- **Enhanced Data Extraction**: Extracts detailed product information including promotions, regular prices, and price per liter
- **Real-time Output**: Products are printed to stdout as they are scraped from each page
- **Comprehensive Logging**: Added detailed console logs throughout the scraping process

## Environment Variables

- `NODE_ENV`: Controls headless mode and slowMo settings for Playwright
- Browser runs headless in production, with GUI and 1000ms slowMo in development

## Dependencies

- **playwright**: Web scraping automation
- **bun-types**: TypeScript definitions for Bun APIs
- **@types/bun**: Development types

## Development Notes

- Uses TypeScript with strict settings
- No linting/formatting tools configured
- No test suite currently exists
- Graceful shutdown handlers for SIGINT/SIGTERM
- Anti-detection measures: user agent handling (commented out)

### Target for scrapping supermarket page

- We will use the carrefour digital page as a supermarket : https://www.carrefour.com.ar/
- When we enter to page, we have this search input element: 
```html
<input class="vtex-styleguide-9-x-input ma0 border-box vtex-styleguide-9-x-hideDecorators vtex-styleguide-9-x-noAppearance br2  br-0 br--left  w-100 bn outline-0 bg-base c-on-base b--muted-4 hover-b--muted-3 t-body pl5 " autocomplete="off" placeholder="Buscar en Carrefour" type="text" id="downshift-1-input" value="">
```
- We re going to search the product "Cerveza" . We need all data of this products, present in all pages obtained from the 
query result on input search.

- To know all the number of pages to scrap, we detect the last page in the pagination element. 
This is the stucture of the pagination present after execut the query on search input. 

```html
```
- The card structure, that represents one single product, is this:


```html 
<div class="valtech-carrefourar-product-summary-status-0-x-container valtech-carrefourar-product-summary-status-0-x-productNotAdded flex flex-column h-100"><div class="vtex-flex-layout-0-x-flexRow vtex-flex-layout-0-x-flexRow--rowSponsoredMobile" aria-label="Sección fila"><div class="flex mt0 mb0 pt0 pb0    justify-start vtex-flex-layout-0-x-flexRowContent vtex-flex-layout-0-x-flexRowContent--rowSponsoredMobile items-stretch w-100"><div class="pr0 items-stretch vtex-flex-layout-0-x-stretchChildrenWidth   flex" style="width: 100%;"><div class="vtex-flex-layout-0-x-flexCol  ml0 mr0 pl0 pr0      flex flex-column h-100 w-100"><div class="vtex-flex-layout-0-x-flexColChild pb0" style="height: 100%;"><div class="vtex-product-summary-2-x-spacer flex flex-grow-1"></div></div><div class="vtex-flex-layout-0-x-flexColChild pb0" style="height: 100%;"></div></div></div></div></div><div class="vtex-flex-layout-0-x-flexRow" aria-label="Sección fila"><div class="flex mt0 mb0 pt0 pb0    justify-start vtex-flex-layout-0-x-flexRowContent items-stretch w-100"><div class="pr0 items-stretch vtex-flex-layout-0-x-stretchChildrenWidth   flex" style="width: 40%;"><div class="vtex-flex-layout-0-x-flexCol vtex-flex-layout-0-x-flexCol--productImage  ml0 mr0 pl0 pr0      flex flex-column h-100 w-100"><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--productImage pb0" style="height: 100%;"><div class="vtex-product-summary-2-x-imageContainer vtex-product-summary-2-x-imageWrapper db w-100 center" aria-label="Imagen del productoCerveza negra Quilmes Stout 473 ml"><div class="dib relative vtex-product-summary-2-x-imageContainer vtex-product-summary-2-x-imageStackContainer"><img src="https://carrefourar.vtexassets.com/arquivos/ids/680149-240-240?v=638872392042330000&amp;width=240&amp;height=240&amp;aspect=true" loading="eager" alt="Cerveza negra Quilmes Stout 473 ml" class="vtex-product-summary-2-x-imageNormal vtex-product-summary-2-x-image" fetchpriority="high" crossorigin="anonymous" style="width: 100%; height: 120px; object-fit: contain; max-height: unset; max-width: 120px;"></div></div></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--productImage pb0" style="height: 100%;"><div class="vtex-flex-layout-0-x-flexRow vtex-flex-layout-0-x-flexRow--rowEtiquetas" aria-label="Sección fila"><div class="flex mt0 mb0 pt0 pb0    justify-start vtex-flex-layout-0-x-flexRowContent vtex-flex-layout-0-x-flexRowContent--rowEtiquetas items-stretch w-100"><div class="pr0 items-stretch vtex-flex-layout-0-x-stretchChildrenWidth   flex" style="width: 100%;"><div class="vtex-flex-layout-0-x-flexCol vtex-flex-layout-0-x-flexCol--colEtiquetas  ml0 mr0 pl0 pr0      flex flex-column h-100 w-100"><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--colEtiquetas pb0" style="height: 100%;"><div class="vtex-product-summary-2-x-spacer flex flex-grow-1"></div></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--colEtiquetas pb0" style="height: 100%;"></div></div></div></div></div></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--productImage pb0" style="height: 100%;"></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--productImage pb0" style="height: 100%;"><div class="vtex-flex-layout-0-x-flexRow vtex-flex-layout-0-x-flexRow--rowLeyGondolas" aria-label="Sección fila"><div class="flex mt0 mb0 pt0 pb0    justify-start vtex-flex-layout-0-x-flexRowContent vtex-flex-layout-0-x-flexRowContent--rowLeyGondolas items-stretch w-100"><div class="pr0 items-stretch vtex-flex-layout-0-x-stretchChildrenWidth   flex" style="width: 100%;"><div class="vtex-flex-layout-0-x-flexCol vtex-flex-layout-0-x-flexCol--colLeyGondolas  ml0 mr0 pl0 pr0      flex flex-column h-100 w-100"><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--colLeyGondolas pb0" style="height: 100%;"><span data-specification-group="leyDeGondolas" data-specification-name="pricePerUnit" class="vtex-product-specifications-1-x-specificationName">pricePerUnit</span> </div></div></div></div></div></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--productImage pb0" style="height: 100%;"><div class="vtex-product-summary-2-x-SKUSelectorContainer"></div></div></div></div><div class="pr0 items-stretch vtex-flex-layout-0-x-stretchChildrenWidth   flex" style="width: 60%;"><div class="vtex-flex-layout-0-x-flexCol vtex-flex-layout-0-x-flexCol--infoData  ml0 mr0 pl0 pr0      flex flex-column h-100 w-100"><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--infoData pb0" style="height: auto;"></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--infoData pb0" style="height: auto;"><div class="vtex-flex-layout-0-x-flexRow vtex-flex-layout-0-x-flexRow--rowRibbonsTooltip" aria-label="Sección fila"><div class="flex mt0 mb0 pt0 pb0    justify-start vtex-flex-layout-0-x-flexRowContent vtex-flex-layout-0-x-flexRowContent--rowRibbonsTooltip items-stretch w-100"><div class="pr0 items-stretch vtex-flex-layout-0-x-stretchChildrenWidth   flex" style="width: 100%;"><div class="vtex-flex-layout-0-x-flexCol  ml0 mr0 pl0 pr0      flex flex-column h-100 w-100"><div class="vtex-flex-layout-0-x-flexColChild pb0" style="height: 100%;"></div></div></div></div></div></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--infoData pb0" style="height: auto;"><div class="vtex-flex-layout-0-x-flexRow vtex-flex-layout-0-x-flexRow--rowBadges" aria-label="Sección fila"><div class="flex mt0 mb0 pt0 pb0    justify-start vtex-flex-layout-0-x-flexRowContent vtex-flex-layout-0-x-flexRowContent--rowBadges items-stretch w-100"><div class="pr0 items-stretch vtex-flex-layout-0-x-stretchChildrenWidth   flex" style="width: 100%;"><div class="vtex-flex-layout-0-x-flexCol  ml0 mr0 pl0 pr0      flex flex-column h-100 w-100"><div class="vtex-flex-layout-0-x-flexColChild pb0" style="height: 100%;"><div data-highlight-name="2do al 50% Max 48 Unidades Iguales " data-highlight-id="101" class="valtech-carrefourar-product-highlights-0-x-productHighlightWrapper"><span data-highlight-name="2do al 50% Max 48 Unidades Iguales " data-highlight-id="101" class="valtech-carrefourar-product-highlights-0-x-productHighlightText"><span class="tooltipText">2do al 50% Max 48 Unidades Iguales </span><span></span></span></div></div></div></div></div></div></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--infoData pb0" style="height: auto;"><div class="vtex-flex-layout-0-x-flexRow vtex-flex-layout-0-x-flexRow--rowStars" aria-label="Sección fila"><div class="flex-none flex-ns mt0 mb0 pt0 pb0    justify-start vtex-flex-layout-0-x-flexRowContent vtex-flex-layout-0-x-flexRowContent--rowStars items-stretch w-100"><div class="pr0-ns pb0 pb0-ns items-stretch vtex-flex-layout-0-x-stretchChildrenWidth   flex" style="width: 100%;"><div class="vtex-flex-layout-0-x-flexCol  ml0 mr0 pl0 pr0      flex flex-column h-100 w-100"><div class="vtex-flex-layout-0-x-flexColChild pb0" style="height: 100%;"><a href="#reviews" class="valtech-carrefourar-rates-0-x-summaryWrapper  nav-link mv4 no-underline"><div class="valtech-carrefourar-rates-0-x-summaryContainer"><div class="valtech-carrefourar-rates-0-x-starsWrapper flex items-center mt2 mt0-l relative"><div class="valtech-carrefourar-rates-0-x-starWrapper items-center"><svg xmlns="http://www.w3.org/2000/svg" enable-background="new 0 0 24 24" height="35px" viewBox="0 0 24 24" width="35px" fill="#FED102"><g><path d="M0,0h24v24H0V0z" fill="none"></path><path d="M0,0h24v24H0V0z" fill="none"></path></g><g><path d="M12,17.27L18.18,21l-1.64-7.03L22,9.24l-7.19-0.61L12,2L9.19,8.63L2,9.24l5.46,4.73L5.82,21L12,17.27z"></path></g></svg></div><div class="valtech-carrefourar-rates-0-x-starWrapper items-center"><svg xmlns="http://www.w3.org/2000/svg" enable-background="new 0 0 24 24" height="35px" viewBox="0 0 24 24" width="35px" fill="#FED102"><g><path d="M0,0h24v24H0V0z" fill="none"></path><path d="M0,0h24v24H0V0z" fill="none"></path></g><g><path d="M12,17.27L18.18,21l-1.64-7.03L22,9.24l-7.19-0.61L12,2L9.19,8.63L2,9.24l5.46,4.73L5.82,21L12,17.27z"></path></g></svg></div><div class="valtech-carrefourar-rates-0-x-starWrapper items-center"><svg xmlns="http://www.w3.org/2000/svg" enable-background="new 0 0 24 24" height="35px" viewBox="0 0 24 24" width="35px" fill="#FED102"><g><path d="M0,0h24v24H0V0z" fill="none"></path><path d="M0,0h24v24H0V0z" fill="none"></path></g><g><path d="M12,17.27L18.18,21l-1.64-7.03L22,9.24l-7.19-0.61L12,2L9.19,8.63L2,9.24l5.46,4.73L5.82,21L12,17.27z"></path></g></svg></div><div class="valtech-carrefourar-rates-0-x-starWrapper items-center"><svg xmlns="http://www.w3.org/2000/svg" enable-background="new 0 0 24 24" height="35px" viewBox="0 0 24 24" width="35px" fill="#FED102"><g><path d="M0,0h24v24H0V0z" fill="none"></path><path d="M0,0h24v24H0V0z" fill="none"></path></g><g><path d="M12,17.27L18.18,21l-1.64-7.03L22,9.24l-7.19-0.61L12,2L9.19,8.63L2,9.24l5.46,4.73L5.82,21L12,17.27z"></path></g></svg></div><div class="valtech-carrefourar-rates-0-x-starWrapper items-center"><svg xmlns="http://www.w3.org/2000/svg" height="35px" viewBox="0 0 24 24" width="35px" fill="#FED102"><path d="M0 0h24v24H0z" fill="none"></path><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4V6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></div></div><div class="valtech-carrefourar-rates-0-x-summaryTextWrapper"><p class="valtech-carrefourar-rates-0-x-summaryScore mv2 fw6">Promedio 4.84</p><div class="valtech-carrefourar-rates-0-x-summaryTotal flex ma0"><div class="valtech-carrefourar-rates-0-x-messageIcon"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#2362d6"><path d="M0 0h24v24H0V0z" color="yellow" fill="none"></path><path d="M4 4h16v12H5.17L4 17.17V4m0-2c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2H4zm2 10h8v2H6v-2zm0-3h12v2H6V9zm0-3h12v2H6V6z"></path></svg></div><span class="valtech-carrefourar-rates-0-x-summaryTotal v-mid f4 ml2">19</span></div></div></div></a></div></div></div></div></div></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--infoData pb0" style="height: auto;"><div class="vtex-flex-layout-0-x-flexRow" aria-label="Sección fila"><div class="flex mt0 mb0 pt0 pb0    justify-start vtex-flex-layout-0-x-flexRowContent items-stretch w-100"><div class="pr0 items-stretch vtex-flex-layout-0-x-stretchChildrenWidth   flex" style="width: 100%;"><div class="vtex-flex-layout-0-x-flexCol vtex-flex-layout-0-x-flexCol--wrapPrice  ml0 mr0 pl0 pr0    justify-end  flex flex-column h-100 w-100"><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--wrapPrice pb0" style="height: auto;"><span class="valtech-carrefourar-product-price-0-x-sellingPrice valtech-carrefourar-product-price-0-x-sellingPrice--hasListPrice"><span class="valtech-carrefourar-product-price-0-x-sellingPriceValue" data-highlight-name="2do al 50% Max 48 Unidades Iguales "><span class="valtech-carrefourar-product-price-0-x-currencyContainer"><span class="valtech-carrefourar-product-price-0-x-currencyCode">$</span><span class="valtech-carrefourar-product-price-0-x-currencyLiteral">&nbsp;</span><span class="valtech-carrefourar-product-price-0-x-currencyInteger">1</span><span class="valtech-carrefourar-product-price-0-x-currencyGroup">.</span><span class="valtech-carrefourar-product-price-0-x-currencyInteger">537</span><span class="valtech-carrefourar-product-price-0-x-currencyDecimal">,</span><span class="valtech-carrefourar-product-price-0-x-currencyFraction">50</span></span><span class="valtech-carrefourar-product-price-0-x-cuMarker mh2 f6 lh-copy" style="margin-left: -0.35rem;">c/u</span></span></span></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--wrapPrice pb0" style="height: auto;"><span class="valtech-carrefourar-product-price-0-x-listPrice"><span><span data-highlight-name="2do al 50% Max 48 Unidades Iguales " class="valtech-carrefourar-product-price-0-x-listPriceValue strike"><span class="valtech-carrefourar-product-price-0-x-currencyContainer"><span class="valtech-carrefourar-product-price-0-x-currencyCode">$</span><span class="valtech-carrefourar-product-price-0-x-currencyLiteral">&nbsp;</span><span class="valtech-carrefourar-product-price-0-x-currencyInteger">2</span><span class="valtech-carrefourar-product-price-0-x-currencyGroup">.</span><span class="valtech-carrefourar-product-price-0-x-currencyInteger">050</span><span class="valtech-carrefourar-product-price-0-x-currencyDecimal">,</span><span class="valtech-carrefourar-product-price-0-x-currencyFraction">00</span></span></span></span></span></div></div></div></div></div></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--infoData pb0" style="height: auto;"><div class="carrefourar-transparencia-fiscal-0-x-shelfPriceWithoutTaxes"><span class="carrefourar-transparencia-fiscal-0-x-shelfPriceWithoutTaxesButton" role="button" tabindex="0">Ver Precio sin impuestos nacionales</span></div></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--infoData pb0" style="height: auto;"><div class="vtex-product-summary-2-x-spacer flex flex-grow-1"></div></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--infoData pb0" style="height: auto;"><div class="vtex-product-summary-2-x-nameContainer flex items-start justify-center pv6" aria-label="Nombre del productoCerveza negra Quilmes Stout 473 ml"><h3 class="vtex-product-summary-2-x-productNameContainer mv0 vtex-product-summary-2-x-nameWrapper overflow-hidden c-on-base f5"><span class="vtex-product-summary-2-x-productBrand vtex-product-summary-2-x-brandName t-body">Cerveza negra Quilmes Stout 473 ml </span></h3></div></div><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--infoData pb0" style="height: auto;"><div class="vtex-flex-layout-0-x-flexRow"><div class="flex mt0 mb0 pt0 pb0 justify-start vtex-flex-layout-0-x-flexRowContent items-stretch w-100"><div class="pr0 items-stretch vtex-flex-layout-0-x-stretchChildrenWidth flex valtech-carrefourar-dynamic-weight-price-0-x-container "><span class="valtech-carrefourar-dynamic-weight-price-0-x-currencyContainer"><span class="valtech-carrefourar-dynamic-weight-price-0-x-currencyCode">$</span><span class="valtech-carrefourar-dynamic-weight-price-0-x-currencyLiteral">&nbsp;</span><span class="valtech-carrefourar-dynamic-weight-price-0-x-currencyInteger">4</span><span class="valtech-carrefourar-dynamic-weight-price-0-x-currencyGroup">.</span><span class="valtech-carrefourar-dynamic-weight-price-0-x-currencyInteger">334</span><span class="valtech-carrefourar-dynamic-weight-price-0-x-currencyDecimal">,</span><span class="valtech-carrefourar-dynamic-weight-price-0-x-currencyFraction">04</span></span><span class="valtech-carrefourar-dynamic-weight-price-0-x-unit">1 L.</span></div></div></div></div></div></div></div></div><div class="vtex-flex-layout-0-x-flexRow vtex-flex-layout-0-x-flexRow--rowBtn" aria-label="Sección fila"><div class="flex mt0 mb0 pt0 pb0    justify-start vtex-flex-layout-0-x-flexRowContent vtex-flex-layout-0-x-flexRowContent--rowBtn items-stretch w-100"><div class="pr0 items-stretch vtex-flex-layout-0-x-stretchChildrenWidth   flex" style="width: 50%;"><div class="vtex-wish-list-1-x-wishlistIconContainer" style="bottom: 2.2rem;"><button tabindex="0" class="vtex-button bw1 ba fw5 v-mid relative pa0 lh-solid br2 min-h-regular t-action bg-transparent b--transparent c-action-primary hover-b--transparent hover-bg-action-secondary hover-b--action-secondary pointer " type="button"><div class="vtex-button__label flex items-center justify-center h-100 ph6 " style="padding-top: 0.25em; padding-bottom: 0.32em;"><span class="vtex-wish-list-1-x-wishlistIcon vtex-wish-list-1-x-outline vtex-wish-list-1-x-iconSize"></span></div></button></div></div><div class="pr0 items-stretch vtex-flex-layout-0-x-stretchChildrenWidth   flex" style="width: 50%;"><div class="vtex-flex-layout-0-x-flexCol vtex-flex-layout-0-x-flexCol--colBtn  ml0 mr0 pl0 pr0    justify-end items-end flex flex-column h-100 w-100"><div class="vtex-flex-layout-0-x-flexColChild vtex-flex-layout-0-x-flexColChild--colBtn pb0" style="height: auto;"><div class="valtech-carrefourar-add-to-cart-quantity-0-x-container valtech-carrefourar-add-to-cart-quantity-0-x-container--AddToCartButton valtech-carrefourar-add-to-cart-quantity-0-x-productNotAdded valtech-carrefourar-add-to-cart-quantity-0-x-productNotAdded--AddToCartButton"><div class="valtech-carrefourar-incompatible-cart-8-x-container valtech-carrefourar-incompatible-cart-8-x-isAvailable valtech-carrefourar-incompatible-cart-8-x-iconButton" data-message=""><button tabindex="0" class="vtex-button bw1 ba fw5 v-mid relative pa0 lh-solid br2 min-h-regular t-action bg-action-primary b--action-primary c-on-action-primary hover-bg-action-primary hover-b--action-primary hover-c-on-action-primary pointer " type="button"><div class="vtex-button__label flex items-center justify-center h-100 ph6 " style="padding-top: 0.25em; padding-bottom: 0.32em;"><svg fill="none" width="22" height="22" viewBox="0 0 16 16" class=" valtech-carrefourar-incompatible-cart-8-x-cartIcon" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><use href="#hpa-cart" xlink:href="#hpa-cart"></use></svg></div></button></div></div></div></div></div></div></div></div>

```
### IMPORTANT 
- Check the gallery container, and get all elements from here: (this is the class of the div container) 
```html
class="vtex-flex-layout-0-x-flexColChild pb0"
```

## MCP Server Integration

### Location
The MCP (Model Context Protocol) server for Claude Desktop integration is located at:
```
/home/ramiroalvarez/supermarket-scrapper/mcp-carrefour-scraper/
```

### Configuration
To use with Claude Desktop, add this to your claude_desktop_config.json:

**Config File Location:**
```bash
~/.config/Claude/claude_desktop_config.json
```

**Config Content:**
```json
{
  "mcpServers": {
    "carrefour-scraper": {
      "command": "node",
      "args": ["/home/ramiroalvarez/supermarket-scrapper/mcp-carrefour-scraper/dist/index.js"],
      "env": {
        "NODE_ENV": "production"
      }
    },
    "coto-products-info": {
      "command": "node",
      "args": ["/home/ramiroalvarez/supermarket-scrapper/mcp-coto-products-info/dist/index.js"],
      "env": {
        "NODE_ENV": "production"
      }
    }
  }
}
```

### Usage
Once configured, Claude Desktop can access both MCP servers:

**Carrefour Scraper:**
- "Search for Cerveza products on Carrefour Argentina"
- "Find Leche products with a 30-second wait time"

**Coto Products Info:**
- "Get cerveza products from Coto"
- "Show me Heineken beers from Coto"
- "Compare cerveza prices between Coto and Carrefour"

The Carrefour MCP server returns live scraped data including prices, ratings, promotions, and availability.
The Coto MCP server returns hardcoded cerveza data with over 160 beer products and their prices.



### HARDCODED DATA OF COTO SCRAPPING 


```json 

[
  {
    "name": "Cerveza Lager HEINEKEN   Porron 330 Cc",
    "price": "$1.687,16"
  },
  {
    "name": "Cerveza Lager HEINEKEN   Botella 1 L",
    "price": "$3.672,50"
  },
  {
    "name": "Cerveza Lager HEINEKEN   Lata 473 Cc",
    "price": "$2.054,00"
  },
  {
    "name": "Cerveza  CORONA   Botella 710 Cc",
    "price": "$2.950,00"
  },
  {
    "name": "Cerveza  CORONA   Porron 330 Cc",
    "price": "$1.775,00"
  },
  {
    "name": "Cerveza Lager SCHNEIDER   Botella 1 L",
    "price": "$2.145,00"
  },
  {
    "name": "Cerveza Lager SCHNEIDER   Lata 473 Cc",
    "price": "$1.332,50"
  },
  {
    "name": "Cerveza Amber Lager PATAGONIA   Botella 730 Cc",
    "price": "$3.748,55"
  },
  {
    "name": "Cerveza Session Ipa PATAGONIA   Botella 730 Cc",
    "price": "$3.748,55"
  },
  {
    "name": "Cerveza  Patagonia  Lata 473 CC",
    "price": "$2.577,25"
  },
  {
    "name": "Cerveza  WARSTEINER   Botella 1 L",
    "price": "$2.760,00"
  },
  {
    "name": "Cerveza Pilsener WARSTEINER   Lata 473 Cc",
    "price": "$1.638,00"
  },
  {
    "name": "Cerveza Lager GROLSCH   Lata 473 Cc",
    "price": "$1.896,00"
  },
  {
    "name": "Cerveza  GROLSCH   Botella 925 Cc",
    "price": "$3.390,00"
  },
  {
    "name": "Cerveza  MILLER   Botella 330 Cc",
    "price": "$1.510,00"
  },
  {
    "name": "Cerveza  MILLER   Botella 1 L",
    "price": "$2.990,00"
  },
  {
    "name": "Cerveza Porrón Miller Bot 600 Cmq",
    "price": "$2.250,00"
  },
  {
    "name": "Cerveza  BUDWEISER   Pack Latas 473 Cc 6 Unidades",
    "price": "$8.775,00"
  },
  {
    "name": "Cerveza  BUDWEISER   Botella 1 L",
    "price": "$2.437,50"
  },
  {
    "name": "Cerveza Pilsener BUDWEISER   Lata 473 Cc",
    "price": "$1.462,50"
  },
  {
    "name": "Cerveza  SOL   Porron 330 Cc",
    "price": "$1.336,97"
  },
  {
    "name": "Cerveza Waldbier PEÑON DEL AGUILA   Lata 473 Cc",
    "price": "$1.467,00"
  },
  {
    "name": "Cerveza Oktoberfest PEÑON DEL AGUILA   Lata 473 Cc",
    "price": "$1.408,80"
  },
  {
    "name": "Cerveza Honigbier  PEÑON DEL AGUILA   Lata 473 Cc",
    "price": "$1.408,80"
  },
  {
    "name": "Cerveza Lager HEINEKEN   Porron 330 Cc",
    "price": "$1.687,16"
  },
  {
    "name": "Cerveza Lager HEINEKEN   Botella 1 L",
    "price": "$3.672,50"
  },
  {
    "name": "Cerveza Lager HEINEKEN   Lata 473 Cc",
    "price": "$2.054,00"
  },
  {
    "name": "Cerveza  CORONA   Botella 710 Cc",
    "price": "$2.950,00"
  },
  {
    "name": "Cerveza  CORONA   Porron 330 Cc",
    "price": "$1.775,00"
  },
  {
    "name": "Cerveza Lager SCHNEIDER   Botella 1 L",
    "price": "$2.145,00"
  },
  {
    "name": "Cerveza Lager SCHNEIDER   Lata 473 Cc",
    "price": "$1.332,50"
  },
  {
    "name": "Cerveza Amber Lager PATAGONIA   Botella 730 Cc",
    "price": "$3.748,55"
  },
  {
    "name": "Cerveza Session Ipa PATAGONIA   Botella 730 Cc",
    "price": "$3.748,55"
  },
  {
    "name": "Cerveza  Patagonia  Lata 473 CC",
    "price": "$2.577,25"
  },
  {
    "name": "Cerveza  WARSTEINER   Botella 1 L",
    "price": "$2.760,00"
  },
  {
    "name": "Cerveza Pilsener WARSTEINER   Lata 473 Cc",
    "price": "$1.638,00"
  },
  {
    "name": "Cerveza Lager GROLSCH   Lata 473 Cc",
    "price": "$1.896,00"
  },
  {
    "name": "Cerveza  GROLSCH   Botella 925 Cc",
    "price": "$3.390,00"
  },
  {
    "name": "Cerveza  MILLER   Botella 330 Cc",
    "price": "$1.510,00"
  },
  {
    "name": "Cerveza  MILLER   Botella 1 L",
    "price": "$2.990,00"
  },
  {
    "name": "Cerveza Porrón Miller Bot 600 Cmq",
    "price": "$2.250,00"
  },
  {
    "name": "Cerveza  BUDWEISER   Pack Latas 473 Cc 6 Unidades",
    "price": "$8.775,00"
  },
  {
    "name": "Cerveza  BUDWEISER   Botella 1 L",
    "price": "$2.437,50"
  },
  {
    "name": "Cerveza Pilsener BUDWEISER   Lata 473 Cc",
    "price": "$1.462,50"
  },
  {
    "name": "Cerveza  SOL   Porron 330 Cc",
    "price": "$1.336,97"
  },
  {
    "name": "Cerveza Waldbier PEÑON DEL AGUILA   Lata 473 Cc",
    "price": "$1.467,00"
  },
  {
    "name": "Cerveza Oktoberfest PEÑON DEL AGUILA   Lata 473 Cc",
    "price": "$1.408,80"
  },
  {
    "name": "Cerveza Honigbier  PEÑON DEL AGUILA   Lata 473 Cc",
    "price": "$1.408,80"
  },
  {
    "name": "Cerveza Kolsch PEÑON DEL AGUILA   Lata 473 Cc",
    "price": "$1.408,80"
  },
  {
    "name": "Cerveza  Andes  Botella 1 L",
    "price": "$2.782,00"
  },
  {
    "name": "Cerveza  Andes  Pack Latas 473 CC 6 Unidades",
    "price": "$9.750,00"
  },
  {
    "name": "Cerveza  Andes  Botella 1 L",
    "price": "$2.827,50"
  },
  {
    "name": "Cerveza  Andes  Lata 473 CC",
    "price": "$1.625,00"
  },
  {
    "name": "Cerveza Golden Imperial 330cc",
    "price": "$1.345,00"
  },
  {
    "name": "Cerveza Poker Con Bourbon Ortuzar 473cc",
    "price": "$1.887,60"
  },
  {
    "name": "Cerveza Cautiva Rubia SALTA Retornable 1 L",
    "price": "$2.568,00"
  },
  {
    "name": "Cerveza Vera Ipa Patagonia 473ml",
    "price": "$2.577,25"
  },
  {
    "name": "Cerveza Session Ipa Ortuzar 473cc",
    "price": "$1.887,60"
  },
  {
    "name": "Cerveza Rubia Oro Andes Origen 473ml",
    "price": "$1.625,00"
  },
  {
    "name": "Cerveza Red Honey RABIETA   Lata 473 Cc",
    "price": "$1.950,00"
  },
  {
    "name": "Cerveza Superior Suave Michelob 2838ml",
    "price": "$6.750,00"
  },
  {
    "name": "Cerveza Amber Ale PAMPA BREWING CO   Lata 473 Cc",
    "price": "$1.500,00"
  },
  {
    "name": "Cerveza Jjoo Corona 473ml",
    "price": "$1.950,00"
  },
  {
    "name": "Cerveza Chala Lager Bierhaus 473ml",
    "price": "$2.070,00"
  },
  {
    "name": "Cerveza Honey Ortuzar 473cc",
    "price": "$1.640,40"
  },
  {
    "name": "Cerveza Gose Sandia Limada PEÑON DEL AGUILA   Lata 473 Cc",
    "price": "$1.602,00"
  },
  {
    "name": "Cerveza Honey Siete Cholas 473ml",
    "price": "$1.950,00"
  },
  {
    "name": "Cerveza Porter Ortuzar 473cc",
    "price": "$1.690,80"
  },
  {
    "name": "Cerveza Mexican Lager Bierhaus 473 Ml",
    "price": "$1.470,00"
  },
  {
    "name": "Cerveza Vera Ipa PATAGONIA X6 U. 473ml",
    "price": "$15.463,50"
  },
  {
    "name": "Cerveza Genuine Draft Miller 473ml",
    "price": "$1.774,50"
  },
  {
    "name": "Cerveza Apa RABIETA   Lata 473 Cc",
    "price": "$2.250,00"
  },
  {
    "name": "Cerveza Budweiser 710ml",
    "price": "$2.275,00"
  },
  {
    "name": "Cerveza Lager LIT Light Lata 473 Cc",
    "price": "$1.175,40"
  },
  {
    "name": "Cerveza Vera Ipa Patagonia Bot 730 Cmq",
    "price": "$3.748,55"
  },
  {
    "name": "Cerveza Ipa PAMPA BREWING CO   Lata 473 Cc",
    "price": "$1.680,00"
  },
  {
    "name": "Cerveza Premium Lager Ortuzar 473cc",
    "price": "$1.140,00"
  },
  {
    "name": "Cerveza Sweetheart Honey Bierhaus 473 Ml",
    "price": "$1.620,00"
  },
  {
    "name": "Cerveza  Heineken  Lata 710 CC",
    "price": "$3.243,50"
  },
  {
    "name": "Cerveza Hefeweizen PEÑON DEL AGUILA   Lata 473 Cc",
    "price": "$1.408,80"
  },
  {
    "name": "Cerveza Corona X6 U. 2460 Ml",
    "price": "$10.143,50"
  },
  {
    "name": "Cerveza Piggy Apa Bierhaus 473 Ml",
    "price": "$2.070,00"
  },
  {
    "name": "Cerveza Black Lager ANDES   Pack Latas 473 Cc 6 Unidades",
    "price": "$10.335,00"
  },
  {
    "name": "Cerveza 473ml X6 Lager Patagonia 2838cc",
    "price": "$15.463,50"
  },
  {
    "name": "Cerveza Superior Suave Michelob 473ml",
    "price": "$1.125,00"
  },
  {
    "name": "Cerveza  PATAGONIA   Pack Latas 473 Cc 6 Unidades",
    "price": "$15.463,50"
  },
  {
    "name": "Cerveza Black Lager Andes  Lata 473 CC",
    "price": "$1.722,50"
  },
  {
    "name": "Cerveza Scottish Export Ortuzar 473cc",
    "price": "$1.640,40"
  },
  {
    "name": "Cerveza Lager Del Sur Patagonia 473cc",
    "price": "$2.577,25"
  },
  {
    "name": "Cerveza Extra Stout Guinness Lat 473 Ml",
    "price": "$2.250,00"
  },
  {
    "name": "Cerveza Chalaland Hemp Bierhaus 473 Ml",
    "price": "$2.520,00"
  },
  {
    "name": "Cerveza Red ANDES   Pack Latas 473 Cc 6 Unidades",
    "price": "$10.335,00"
  },
  {
    "name": "Cerveza Belgian White Blue Moon 355cc",
    "price": "$1.875,00"
  },
  {
    "name": "Cerveza Vulcano Red Ipa Bierhaus 473 Ml",
    "price": "$2.070,00"
  },
  {
    "name": "Cerveza BUDWEISER Pack X4 Uni 710cc",
    "price": "$9.100,00"
  },
  {
    "name": "Cerveza Ipa Beta PEÑON DEL AGUILA   Lata 473 Cc",
    "price": "$1.602,00"
  },
  {
    "name": "Cerveza Amber Lager Patagonia  Lata 473 CC",
    "price": "$2.577,25"
  },
  {
    "name": "Cerveza Genuine Draft Miller 330ml",
    "price": "$1.432,00"
  },
  {
    "name": "Cerveza Red Andes  Lata 473 CC",
    "price": "$1.722,50"
  },
  {
    "name": "Cerveza Golden Ale Ortuzar 473cc",
    "price": "$1.640,40"
  },
  {
    "name": "Cerveza Munich Helles Rabieta Lat 473 Cmq",
    "price": "$1.950,00"
  },
  {
    "name": "Cerveza  Miller  Lata 710 CC",
    "price": "$2.762,50"
  },
  {
    "name": "Cerveza Rubia Andes Origen 710ml",
    "price": "$2.600,00"
  },
  {
    "name": "Cerveza Jjoo X6 Corona 2838ml",
    "price": "$11.700,00"
  },
  {
    "name": "Cerveza SIETE CHOLAS Lager Lat 473 Cmq",
    "price": "$1.950,00"
  },
  {
    "name": "Cerveza German Pils Ortuzar 473cc",
    "price": "$1.690,80"
  },
  {
    "name": "Cerveza Scotch Ness Bierhaus 473 Ml",
    "price": "$1.620,00"
  },
  {
    "name": "Cerveza  RABIETA  Wee Heavy Lata 473 Cc",
    "price": "$2.250,00"
  },
  {
    "name": "Cerveza Rubia Intensa 1890 473ml",
    "price": "$1.137,50"
  },
  {
    "name": "Cerveza Dorada PAMPA BREWING CO   Lata 473 Cc",
    "price": "$1.500,00"
  },
  {
    "name": "Cerveza Ipa Grolsch 473ml",
    "price": "$1.896,00"
  },
  {
    "name": "Cerveza Superstar Ipa Bierhaus 473 Ml",
    "price": "$2.070,00"
  },
  {
    "name": "Cerveza Session Ipa Salta 473ml",
    "price": "$1.500,00"
  },
  {
    "name": "Cerveza Cautiva Roja SALTA 473 Cmq",
    "price": "$1.500,00"
  },
  {
    "name": "Cerveza Nitro Cream Stout Pampa Brewing Co Bot 473 Cmq",
    "price": "$1.680,00"
  },
  {
    "name": "Cerveza Golden Ale RABIETA   Lata 473 Cc",
    "price": "$1.950,00"
  },
  {
    "name": "Cerveza Sin Alcohol 0.0% Jjoo Corona 330ml",
    "price": "$1.575,00"
  },
  {
    "name": "Cerveza Ipa TEMPLE   Pack Latas 473 Cc 6 Unidades",
    "price": "$11.148,00"
  },
  {
    "name": "Cerveza SIETE CHOLAS American Ipa Lat 473 Cmq",
    "price": "$2.250,00"
  },
  {
    "name": "Cerveza Red Ipa RABIETA   Lata 473 Cc",
    "price": "$2.250,00"
  },
  {
    "name": "Cerveza Artesanal Honey Ale Pampa Brewing Co Lat 473 Cmq",
    "price": "$1.500,00"
  },
  {
    "name": "Cerveza Golden State Bierhaus 473ml",
    "price": "$1.620,00"
  },
  {
    "name": "Cerveza Amber Lager Patagonia  Pack Latas 473 CC 6 Unidades",
    "price": "$15.463,50"
  },
  {
    "name": "Cerveza Dubbel Ortuzar 473cc",
    "price": "$1.690,80"
  },
  {
    "name": "Cerveza Cautiva Rubia SALTA 473 Cmq",
    "price": "$1.500,00"
  },
  {
    "name": "Cerveza Ipa RABIETA   Lata 473 Cc",
    "price": "$2.250,00"
  },
  {
    "name": "Cerveza Mexican Lager PEÑON DEL AGUILA   Lata 473 Cc",
    "price": "$1.408,80"
  },
  {
    "name": "Cerveza Sin Alcohol Golden Imperial 473 CC",
    "price": "$1.071,00"
  },
  {
    "name": "Cerveza Ipa Andes  Lata 473 CC",
    "price": "$1.722,50"
  },
  {
    "name": "Cerveza Pack 2lat + 1copa Peñon Del Aguila 946 Ml",
    "price": "$12.000,00"
  },
  {
    "name": "Cerveza Ipa ANDES   Pack Latas 473 Cc 6 Unidades",
    "price": "$10.335,00"
  },
  {
    "name": "Cerveza Rubia X4 Andes Origen Pak 2840ml",
    "price": "$10.400,00"
  },
  {
    "name": "Cerveza Rubia Oro X6 Andes Origen 2838ml",
    "price": "$9.750,00"
  },
  {
    "name": "Cerveza Red RABIETA   Lata 473 Cc",
    "price": "$1.950,00"
  },
  {
    "name": "Cerveza Lager Del Sur Patagonia 730cc",
    "price": "$3.748,55"
  },
  {
    "name": "Cerveza Irish Red Ale Lit Lat 473 Cmq",
    "price": "$1.175,40"
  },
  {
    "name": "Cerveza 0.0% Heineken 473cc",
    "price": "$1.810,25"
  },
  {
    "name": "Cerveza Sin Alcohol 0.0 HEINEKEN 330c",
    "price": "$1.592,50"
  },
  {
    "name": "Cerveza Sin Alcohol Heineken 355cmq",
    "price": "$1.358,50"
  },
  {
    "name": "Cerveza Lager STELLA ARTOIS   Botella 975 Cc",
    "price": "$5.650,00"
  },
  {
    "name": "Cerveza  Stella Artois  Pack Latas 473 CC 6 Unidades",
    "price": "$18.960,00"
  },
  {
    "name": "Cerveza Lager STELLA ARTOIS   Lata 473 Cc",
    "price": "$3.160,00"
  },
  {
    "name": "Cerveza  QUILMES   Botella 1 L",
    "price": "$3.610,00"
  },
  {
    "name": "Cerveza Stout QUILMES   Botella 1 L",
    "price": "$3.610,00"
  },
  {
    "name": "Cerveza  QUILMES Cristal Pack Latas 473 Cc 6 Unidades",
    "price": "$12.300,00"
  },
  {
    "name": "Cerveza  QUILMES   Porron 340 Cc",
    "price": "$1.325,00"
  },
  {
    "name": "Cerveza Ipa IMPERIAL   Botella 1 L",
    "price": "$4.350,00"
  },
  {
    "name": "Cerveza Lager IMPERIAL   Botella 1 L",
    "price": "$4.280,00"
  },
  {
    "name": "Cerveza Ipa Imperial  Lata 473 CC",
    "price": "$2.550,00"
  },
  {
    "name": "Cerveza Imperial Cream Stout Lat 473 Ml",
    "price": "$2.550,00"
  },
  {
    "name": "Cerveza Lager IMPERIAL   Lata 473 Cc",
    "price": "$2.500,00"
  },
  {
    "name": "Cerveza  ISENBECK   Lata 473 Cc",
    "price": "$1.790,00"
  },
  {
    "name": "Cerveza Pilsener IGUANA   Botella 1 L",
    "price": "$2.970,00"
  },
  {
    "name": "Cerveza  Brahma  Pack Latas 473 CC 6 Unidades",
    "price": "$12.300,00"
  },
  {
    "name": "Cerveza  BRAHMA Chopp Porron 340 Cc",
    "price": "$1.325,00"
  },
  {
    "name": "Cerveza  BRAHMA   Botella 1 L",
    "price": "$3.690,00"
  },
  {
    "name": "Cerveza  SOL   Lata 473 Cc",
    "price": "$2.535,00"
  },
  {
    "name": "Cerveza Lager ORANJEBOOM Original Lata 500 Cc",
    "price": "$4.669,00"
  },
  {
    "name": "Cerveza  WEIDMANN   Lata 500 Cc",
    "price": "$4.839,00"
  },
  {
    "name": "Cerveza  PALERMO   Botella 1 L",
    "price": "$2.970,00"
  },
  {
    "name": "Cerveza Bitburger Porron 330cc",
    "price": "$4.199,00"
  },
  {
    "name": "Cerveza Lata Konig 500ml",
    "price": "$5.290,00"
  },
  {
    "name": "Cerveza Konig 330ml",
    "price": "$5.590,00"
  },
  {
    "name": "Cerveza Porr Golden Lager Cusqueña Bot 330 Ml",
    "price": "$3.550,00"
  },
  {
    "name": "Cerveza Barril Bitburger 5l",
    "price": "$59.999,00"
  },
  {
    "name": "Cerveza Lata Negra Köstritzer 500ml",
    "price": "$5.499,00"
  },
  {
    "name": "Cerveza Lata Premium Bitburger 500ml",
    "price": "$4.999,00"
  },
  {
    "name": "Cerveza Negra Kostritzer Porron 330cc",
    "price": "$5.899,00"
  },
  {
    "name": "Cerveza Negra Premium Noire X6 Uni STELLA ARTOIS Pak 2838 Ml",
    "price": "$18.960,00"
  },
  {
    "name": "Cerveza Ipa Bristol 473ml",
    "price": "$2.600,00"
  },
  {
    "name": "Cerveza Ipa X6 Uni Quilmes Pak 2838 Ml",
    "price": "$12.300,00"
  },
  {
    "name": "Cerveza Honey ANTARES   Lata 473 Cc",
    "price": "$3.450,00"
  },
  {
    "name": "Cerveza Lager Imperial  Lata 710 CC",
    "price": "$3.800,00"
  },
  {
    "name": "Cerveza Golden Lager Imperial  Lata 473 CC",
    "price": "$2.500,00"
  },
  {
    "name": "Cerveza Ipa Quilmes 473ml",
    "price": "$2.050,00"
  },
  {
    "name": "Cerveza Lager Goose 473ml",
    "price": "$2.950,00"
  },
  {
    "name": "Cerveza Bapa Bieckert 473 Ml",
    "price": "$3.195,00"
  },
  {
    "name": "Cerveza Sin Alcohol Stella Artois 2838cmq",
    "price": "$16.715,00"
  },
  {
    "name": "Cerveza Golden Imperial Lat 710 Cmq",
    "price": "$3.800,00"
  },
  {
    "name": "Cerveza Lager X4 Goose 2840ml",
    "price": "$18.280,00"
  },
  {
    "name": "Cerveza Extra Stout Trio 500ml",
    "price": "$5.429,00"
  },
  {
    "name": "Cerveza Apa IMPERIAL   Lata 473 Cc",
    "price": "$2.550,00"
  },
  {
    "name": "Cerveza Session Ipa Kunstmann Lat 470 Cmq",
    "price": "$3.195,00"
  },
  {
    "name": "Cerveza Kolsch ANTARES   Lata 473 Cc",
    "price": "$3.168,00"
  },
  {
    "name": "Cerveza Lager Starberg 500ml",
    "price": "$2.300,00"
  },
  {
    "name": "Cerveza Lager Goose 710ml",
    "price": "$4.570,00"
  },
  {
    "name": "Cerveza Stella Artois 330cc",
    "price": "$3.049,00"
  },
  {
    "name": "Cerveza Doble Malta Quilmes 473ml",
    "price": "$2.050,00"
  },
  {
    "name": "Cerveza Pale Ale Bristol 473ml",
    "price": "$2.200,00"
  },
  {
    "name": "Cerveza Premium Lager Stella Artois 710ml",
    "price": "$5.210,00"
  },
  {
    "name": "Cerveza Belgian White Blue Moon 473ml",
    "price": "$3.530,00"
  },
  {
    "name": "Cerveza Chopp Brahma 710ml",
    "price": "$3.299,00"
  }
]

```

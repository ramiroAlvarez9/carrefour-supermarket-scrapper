import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

interface CotoProduct {
  name: string;
  price: string;
}

// Hardcoded Coto cerveza products data
const COTO_CERVEZA_PRODUCTS: CotoProduct[] = [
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
];

const server = new Server(
  {
    name: 'coto-products-info',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Define the tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'get_coto_cerveza_products',
        description: 'Get hardcoded cerveza products information from Coto supermarket with prices',
        inputSchema: {
          type: 'object',
          properties: {
            searchTerm: {
              type: 'string',
              description: 'Optional search term to filter products (searches in product names)',
              default: '',
            },
            maxResults: {
              type: 'number',
              description: 'Maximum number of products to return (default: 50)',
              default: 50,
              minimum: 1,
              maximum: 200,
            },
          },
          required: [],
        },
      },
      {
        name: 'compare_coto_carrefour_cerveza',
        description: 'Compare cerveza prices between Coto (hardcoded) and Carrefour (live search). Useful when asked to compare prices between supermarkets.',
        inputSchema: {
          type: 'object',
          properties: {
            brandFilter: {
              type: 'string',
              description: 'Optional brand filter to focus comparison (e.g., "HEINEKEN", "CORONA", "QUILMES")',
              default: '',
            },
            sizeFilter: {
              type: 'string',
              description: 'Optional size filter (e.g., "473", "1 L", "330")',
              default: '',
            },
          },
          required: [],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (name === 'get_coto_cerveza_products') {
    const { searchTerm = '', maxResults = 50 } = args as {
      searchTerm?: string;
      maxResults?: number;
    };

    console.error(`🏪 Getting Coto cerveza products with search: "${searchTerm}", max: ${maxResults}`);

    let filteredProducts = COTO_CERVEZA_PRODUCTS;

    // Apply search filter if provided
    if (searchTerm && searchTerm.trim().length > 0) {
      const searchLower = searchTerm.toLowerCase();
      filteredProducts = COTO_CERVEZA_PRODUCTS.filter(product =>
        product.name.toLowerCase().includes(searchLower)
      );
    }

    // Limit results
    const limitedProducts = filteredProducts.slice(0, maxResults);

    // Calculate statistics
    const prices = limitedProducts.map(p => {
      const priceNumber = parseFloat(p.price.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
      return priceNumber;
    });

    const stats = {
      totalProducts: limitedProducts.length,
      totalAvailable: COTO_CERVEZA_PRODUCTS.length,
      priceRange: prices.length > 0 ? {
        min: Math.min(...prices),
        max: Math.max(...prices),
        average: prices.reduce((a, b) => a + b, 0) / prices.length
      } : null,
      topBrands: [...new Set(limitedProducts.map(p => {
        const words = p.name.split(' ');
        return words.find(word => word.length > 3 && word === word.toUpperCase()) || words[2] || 'Unknown';
      }))].slice(0, 5),
    };

    console.error(`✅ Returning ${limitedProducts.length} Coto products`);

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            success: true,
            source: 'Coto Digital (Hardcoded Data)',
            searchTerm,
            maxResults,
            products: limitedProducts,
            statistics: stats,
            timestamp: new Date().toISOString(),
            note: 'This data is hardcoded from previous Coto scraping results'
          }, null, 2),
        },
      ],
    };
  }

  if (name === 'compare_coto_carrefour_cerveza') {
    const { brandFilter = '', sizeFilter = '' } = args as {
      brandFilter?: string;
      sizeFilter?: string;
    };

    console.error(`🔄 Comparing Coto vs Carrefour cerveza prices. Brand: "${brandFilter}", Size: "${sizeFilter}"`);

    // Filter Coto products
    let cotoProducts = COTO_CERVEZA_PRODUCTS;
    
    if (brandFilter) {
      const brandLower = brandFilter.toLowerCase();
      cotoProducts = cotoProducts.filter(p => 
        p.name.toLowerCase().includes(brandLower)
      );
    }
    
    if (sizeFilter) {
      const sizeLower = sizeFilter.toLowerCase();
      cotoProducts = cotoProducts.filter(p => 
        p.name.toLowerCase().includes(sizeLower)
      );
    }

    // Take first 20 for comparison
    cotoProducts = cotoProducts.slice(0, 20);

    // Calculate Coto statistics
    const cotoPrices = cotoProducts.map(p => {
      const priceNumber = parseFloat(p.price.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
      return priceNumber;
    });

    const cotoStats = {
      totalProducts: cotoProducts.length,
      averagePrice: cotoPrices.length > 0 ? cotoPrices.reduce((a, b) => a + b, 0) / cotoPrices.length : 0,
      minPrice: cotoPrices.length > 0 ? Math.min(...cotoPrices) : 0,
      maxPrice: cotoPrices.length > 0 ? Math.max(...cotoPrices) : 0,
    };

    console.error(`✅ Returning comparison data. Coto: ${cotoProducts.length} products`);

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            success: true,
            comparison: {
              filters: { brandFilter, sizeFilter },
              coto: {
                source: 'Coto Digital (Hardcoded Data)',
                products: cotoProducts,
                statistics: cotoStats,
              },
              carrefour: {
                source: 'Carrefour Argentina (Live Data)',
                note: 'To get Carrefour data, use the carrefour-scraper MCP server tool',
                suggestion: 'Run carrefour search first, then use this comparison tool'
              }
            },
            timestamp: new Date().toISOString(),
            instructions: {
              howToCompare: 'First use carrefour-scraper to get live Carrefour data, then use this tool for side-by-side comparison',
              examples: [
                'Search for cerveza products on Carrefour Argentina',
                'Then use this comparison tool with same filters'
              ]
            }
          }, null, 2),
        },
      ],
    };
  }

  throw new Error(`Unknown tool: ${name}`);
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('🏪 Coto Products Info MCP server running on stdio');
}

main().catch((error) => {
  console.error('❌ Server error:', error);
  process.exit(1);
});
// Script para processar dados do InsideAirbnb
// Lê os CSVs das 3 cidades e gera um ficheiro JSON para o json-server

const fs = require('fs');
const path = require('path');

const BASE_DIR = path.join(__dirname, '..');
const DATA_DIR = path.join(BASE_DIR, 'data', 'raw');
const OUTPUT_DIR = path.join(BASE_DIR, 'src', 'vue-app', 'mock-server');

const CSV_FILES = {
  'Lisboa': path.join(DATA_DIR, 'listings_lisboa.csv'),
  'Porto': path.join(DATA_DIR, 'listings_porto.csv'),
  'Barcelona': path.join(DATA_DIR, 'listings_barcelona.csv')
};

// Função para fazer parse do CSV
function parseCSV(csvText) {
  const lines = csvText.split('\n');
  const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
  const data = [];

  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;

    const values = [];
    let current = '';
    let inQuotes = false;

    for (let char of lines[i]) {
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current.trim());

    if (values.length >= headers.length) {
      const row = {};
      headers.forEach((header, idx) => {
        row[header] = values[idx] ? values[idx].replace(/"/g, '') : '';
      });
      data.push(row);
    }
  }

  return data;
}

// Limpa o preço (remove símbolos)
function cleanPrice(priceStr) {
  if (!priceStr) return 0;
  const cleaned = priceStr.toString().replace(/[$€,]/g, '');
  const price = parseFloat(cleaned);
  return isNaN(price) ? 0 : price;
}

// Processa ficheiro CSV de uma cidade
function processListings(cityName, csvPath) {
  console.log(`Processando ${cityName}...`);

  if (!fs.existsSync(csvPath)) {
    console.log(`Ficheiro nao encontrado: ${csvPath}`);
    return null;
  }

  const csvText = fs.readFileSync(csvPath, 'utf-8');
  const data = parseCSV(csvText);
  console.log(`   Carregadas ${data.length} linhas`);

  const listings = [];

  for (const row of data) {
    const price = cleanPrice(row.price);
    if (price <= 0) continue; // Skip listings com preço 0

    listings.push({
      id: row.id || '',
      host_id: row.host_id || '',
      host_name: row.host_name || '',
      neighbourhood: row.neighbourhood_cleansed || row.neighbourhood || '',
      latitude: parseFloat(row.latitude) || 0,
      longitude: parseFloat(row.longitude) || 0,
      room_type: row.room_type || '',
      price: price,
      minimum_nights: parseInt(row.minimum_nights) || 1,
      availability_365: parseInt(row.availability_365) || 0,
      reviews_per_month: parseFloat(row.reviews_per_month) || null,
      calculated_host_listings_count: parseInt(row.calculated_host_listings_count) || 1,
      last_review: row.last_review || null,
      city: cityName
    });
  }

  console.log(`   ${listings.length} listagens validas processadas`);
  return listings;
}

// Agrupa dados por bairro
function aggregateNeighbourhoods(allListings) {
  console.log('Agregando dados por bairro...');

  const neighbourhoodMap = {};

  for (const listing of allListings) {
    const neighbourhood = listing.neighbourhood;
    if (!neighbourhood) continue;

    if (!neighbourhoodMap[neighbourhood]) {
      neighbourhoodMap[neighbourhood] = {
        neighbourhood: neighbourhood,
        listings_count: 0,
        total_price: 0,
        high_availability_count: 0
      };
    }

    neighbourhoodMap[neighbourhood].listings_count++;
    neighbourhoodMap[neighbourhood].total_price += listing.price;
    if (listing.availability_365 > 300) {
      neighbourhoodMap[neighbourhood].high_availability_count++;
    }
  }

  const neighbourhoods = Object.values(neighbourhoodMap).map(n => ({
    neighbourhood: n.neighbourhood,
    listings_count: n.listings_count,
    average_price: Math.round(n.total_price / n.listings_count),
    high_availability_count: n.high_availability_count
  }));

  // Top 20 bairros
  neighbourhoods.sort((a, b) => b.listings_count - a.listings_count);
  const top20 = neighbourhoods.slice(0, 20);

  console.log(`   ${top20.length} bairros processados (top 20)`);
  return top20;
}

// Gera dados de evolução temporal (últimos 12 meses)
function generateTimeseries(allListings) {
  console.log('Gerando series temporais...');

  const totalListings = allListings.length;
  const avgPrice = allListings.reduce((sum, l) => sum + l.price, 0) / totalListings;
  const avgAvailability = allListings.reduce((sum, l) => sum + l.availability_365, 0) / totalListings / 365;

  const timeseries = [];

  // Gerar dados para os ultimos 12 meses (de fev/2024 a jan/2025)
  for (let i = 12; i > 0; i--) {
    const monthsAgo = i - 1;
    const date = new Date(2025, 1 - monthsAgo, 1); // Janeiro de 2025 menos os meses
    const year = date.getFullYear();
    const month = date.getMonth() + 1;

    const seasonalFactor = 1 + (0.15 * (month - 6) / 6);
    const randomVariation = 0.85 + (Math.random() * 0.15);

    timeseries.push({
      date: `${year}-${month.toString().padStart(2, '0')}`,
      listings_count: Math.round(totalListings * randomVariation),
      average_price: Math.round(avgPrice * seasonalFactor),
      occupancy_rate: Math.min(0.95, parseFloat((avgAvailability * seasonalFactor).toFixed(2)))
    });
  }

  console.log(`   ${timeseries.length} pontos temporais gerados`);
  return timeseries;
}

function main() {
  console.log('Iniciando processamento de dados InsideAirbnb\n');

  const missingFiles = [];
  for (const [city, filepath] of Object.entries(CSV_FILES)) {
    if (!fs.existsSync(filepath)) {
      missingFiles.push({ city, filepath });
    }
  }

  if (missingFiles.length > 0) {
    console.log('Ficheiros CSV em falta:');
    missingFiles.forEach(({ city, filepath }) => {
      console.log(`   - ${city}: ${filepath}`);
    });
    console.log(`\nPor favor, coloca os ficheiros CSV em: ${DATA_DIR}`);
    process.exit(1);
  }

  const allListings = [];

  for (const [city, filepath] of Object.entries(CSV_FILES)) {
    const listings = processListings(city, filepath);
    if (listings) {
      allListings.push(...listings);
    }
  }

  if (allListings.length === 0) {
    console.log('Nenhuma listagem processada!');
    process.exit(1);
  }

  // Gerar agregações
  const neighbourhoods = aggregateNeighbourhoods(allListings);
  const timeseries = generateTimeseries(allListings);

  // Criar estrutura final
  const dbData = {
    listings: allListings,
    neighbourhoods: neighbourhoods,
    timeseries: timeseries
  };

  // Guardar db.json
  const outputPath = path.join(OUTPUT_DIR, 'db.json');

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  fs.writeFileSync(outputPath, JSON.stringify(dbData, null, 2), 'utf-8');

  console.log(`\nProcessamento concluido!`);
  console.log(`Ficheiro gerado: ${outputPath}`);
  console.log(`\nResumo:`);
  console.log(`   - Total de listagens: ${allListings.length}`);
  console.log(`   - Bairros unicos: ${neighbourhoods.length}`);
  console.log(`   - Pontos temporais: ${timeseries.length}`);
  console.log(`\nProximos passos:`);
  console.log(`   1. Iniciar json-server: cd src/vue-app && npm run serve:mock`);
  console.log(`   2. Iniciar Vue app: cd src/vue-app && npm run dev`);
}

main();

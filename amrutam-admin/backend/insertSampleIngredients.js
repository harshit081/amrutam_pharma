const mongoose = require('mongoose');
const Ingredient = require('./models/Ingredient');
require('dotenv').config();

// Sample ingredients data
const sampleIngredients = [
  {
    ingredientName: 'Ashwagandha',
    scientificName: 'Withania somnifera',
    sanskritName: 'अश्वगंधा',
    description: 'Ashwagandha is a powerful adaptogenic herb known for its ability to reduce stress, anxiety, and promote overall vitality. It has been used in Ayurvedic medicine for over 3,000 years.',
    whyToUse: [
      'Reduces stress and anxiety naturally',
      'Improves physical strength and endurance',
      'Enhances cognitive function and memory'
    ],
    prakritiImpact: {
      vata: 'balanced',
      kapha: 'vitally-increasing',
      pitta: 'balanced',
      vataReason: 'Calms nervous system and reduces anxiety',
      kaphaReason: 'Increases strength and builds tissues',
      pittaReason: 'Cooling properties help balance heat'
    },
    emojis: [
      { emoji: '💪', description: 'Increases physical strength and stamina' },
      { emoji: '🧠', description: 'Enhances cognitive function and memory' },
      { emoji: '😌', description: 'Promotes calm and reduces stress' }
    ],
    ayurvedicProperties: {
      rasa: 'Tikta (Bitter), Katu (Pungent)',
      guna: 'Laghu (Light), Snigdha (Unctuous)',
      veerya: 'Ushna (Hot)',
      vipaka: 'Madhura (Sweet)'
    },
    importantFormulations: [
      { description: 'Ashwagandharishta - Traditional fermented preparation' },
      { description: 'Ashwagandha Churna - Powdered form for daily use' },
      { description: 'Ashwagandha Ghrita - Medicated ghee preparation' }
    ],
    therapeuticUses: [
      'Stress and anxiety management',
      'Improving physical performance and endurance',
      'Supporting healthy sleep patterns'
    ],
    plantParts: [
      { part: 'root', description: 'Primary medicinal part containing withanolides' },
      { part: 'leaf', description: 'Used in external applications and some preparations' }
    ],
    bestCombinedWith: 'Brahmi for cognitive enhancement, Shatavari for reproductive health, Guduchi for immunity',
    geographicalLocations: 'Native to India, Pakistan, Sri Lanka. Cultivated in dry regions of India, Middle East, and parts of Africa.'
  },
  {
    ingredientName: 'Turmeric',
    scientificName: 'Curcuma longa',
    sanskritName: 'हरिद्रा',
    description: 'Turmeric is a golden-yellow spice with powerful anti-inflammatory and antioxidant properties. It has been a cornerstone of Ayurvedic medicine for thousands of years.',
    whyToUse: [
      'Natural anti-inflammatory and pain relief',
      'Powerful antioxidant properties',
      'Supports digestive health and liver function'
    ],
    prakritiImpact: {
      vata: 'balanced',
      kapha: 'aggravate',
      pitta: 'vitally-increasing',
      vataReason: 'Warming nature helps balance vata',
      kaphaReason: 'Reduces kapha with its heating and drying properties',
      pittaReason: 'Can increase pitta if used excessively due to heat'
    },
    emojis: [
      { emoji: '🔥', description: 'Anti-inflammatory and healing properties' },
      { emoji: '🛡️', description: 'Boosts immune system naturally' },
      { emoji: '✨', description: 'Enhances skin health and glow' }
    ],
    ayurvedicProperties: {
      rasa: 'Tikta (Bitter), Katu (Pungent)',
      guna: 'Ruksha (Dry), Laghu (Light)',
      veerya: 'Ushna (Hot)',
      vipaka: 'Katu (Pungent)'
    },
    importantFormulations: [
      { description: 'Haridra Khand - Traditional turmeric preparation' },
      { description: 'Curcumin capsules - Standardized extract' },
      { description: 'Golden Milk - Traditional turmeric milk preparation' }
    ],
    therapeuticUses: [
      'Joint pain and arthritis management',
      'Digestive disorders and liver support',
      'Skin conditions and wound healing'
    ],
    plantParts: [
      { part: 'root', description: 'Rhizome containing curcumin and other active compounds' }
    ],
    bestCombinedWith: 'Black pepper for enhanced absorption, Ginger for digestive support, Boswellia for joint health',
    geographicalLocations: 'Native to Southeast Asia. Widely cultivated in India, Thailand, China, Myanmar, and other tropical regions.'
  },
  {
    ingredientName: 'Brahmi',
    scientificName: 'Bacopa monnieri',
    sanskritName: 'ब्राह्मी',
    description: 'Brahmi is a renowned brain tonic in Ayurveda, known for enhancing memory, cognitive function, and mental clarity. It is considered one of the most important herbs for the nervous system.',
    whyToUse: [
      'Enhances memory and cognitive function',
      'Reduces anxiety and mental stress',
      'Supports nervous system health'
    ],
    prakritiImpact: {
      vata: 'balanced',
      kapha: 'vitally-increasing',
      pitta: 'balanced',
      vataReason: 'Calms the nervous system and reduces mental restlessness',
      kaphaReason: 'Nourishes brain tissue and enhances memory',
      pittaReason: 'Cooling properties help balance mental heat'
    },
    emojis: [
      { emoji: '🧠', description: 'Enhances brain function and memory' },
      { emoji: '📚', description: 'Improves learning capacity and focus' },
      { emoji: '🧘', description: 'Promotes mental calm and clarity' }
    ],
    ayurvedicProperties: {
      rasa: 'Tikta (Bitter), Kashaya (Astringent)',
      guna: 'Laghu (Light), Sara (Mobile)',
      veerya: 'Sheeta (Cold)',
      vipaka: 'Madhura (Sweet)'
    },
    importantFormulations: [
      { description: 'Brahmi Ghrita - Medicated ghee for brain health' },
      { description: 'Saraswatarishta - Fermented preparation with Brahmi' },
      { description: 'Brahmi Vati - Tablet form for convenient use' }
    ],
    therapeuticUses: [
      'Memory enhancement and cognitive support',
      'Anxiety and stress management',
      'ADHD and learning difficulties support'
    ],
    plantParts: [
      { part: 'whole-plant', description: 'Entire plant including leaves and stems used medicinally' }
    ],
    bestCombinedWith: 'Mandukaparni for enhanced brain function, Shankhpushpi for memory, Jatamansi for anxiety',
    geographicalLocations: 'Found throughout India in wetlands and marshy areas. Also grows in Nepal, China, Pakistan, Vietnam, and southern United States.'
  },
  {
    ingredientName: 'Triphala',
    scientificName: 'Terminalia chebula, Terminalia bellirica, Emblica officinalis',
    sanskritName: 'त्रिफला',
    description: 'Triphala is a classical Ayurvedic formulation consisting of three fruits: Amalaki, Bibhitaki, and Haritaki. It is renowned for its gentle detoxifying and rejuvenating properties.',
    whyToUse: [
      'Gentle detoxification and cleansing',
      'Supports healthy digestion and elimination',
      'Rich in antioxidants and vitamin C'
    ],
    prakritiImpact: {
      vata: 'balanced',
      kapha: 'aggravate',
      pitta: 'balanced',
      vataReason: 'Nourishing and grounding properties balance vata',
      kaphaReason: 'Reduces excess kapha with its cleansing action',
      pittaReason: 'Cooling amalaki helps balance pitta'
    },
    emojis: [
      { emoji: '🌿', description: 'Natural detoxification and cleansing' },
      { emoji: '💊', description: 'Comprehensive health tonic' },
      { emoji: '⚖️', description: 'Balances all three doshas' }
    ],
    ayurvedicProperties: {
      rasa: 'Pancha Rasa (Five tastes except Lavana)',
      guna: 'Laghu (Light), Ruksha (Dry)',
      veerya: 'Anushna (Neither hot nor cold)',
      vipaka: 'Madhura (Sweet)'
    },
    importantFormulations: [
      { description: 'Triphala Churna - Traditional powder form' },
      { description: 'Triphala Guggulu - Combined with guggulu for enhanced benefits' },
      { description: 'Triphala Ghrita - Medicated ghee preparation' }
    ],
    therapeuticUses: [
      'Digestive disorders and constipation',
      'Eye health and vision support',
      'Immune system strengthening'
    ],
    plantParts: [
      { part: 'fruits', description: 'Dried fruits of three different trees combined equally' }
    ],
    bestCombinedWith: 'Guggulu for weight management, Honey for enhanced absorption, Ghee for nourishing effect',
    geographicalLocations: 'Components found throughout India: Amalaki in northern plains, Bibhitaki in deciduous forests, Haritaki in Himalayas and central India.'
  },
  {
    ingredientName: 'Neem',
    scientificName: 'Azadirachta indica',
    sanskritName: 'निम्ब',
    description: 'Neem is known as the "village pharmacy" in India due to its wide range of therapeutic properties. It is particularly valued for its antimicrobial, antifungal, and skin-healing properties.',
    whyToUse: [
      'Natural antimicrobial and antifungal properties',
      'Excellent for skin health and healing',
      'Supports immune system function'
    ],
    prakritiImpact: {
      vata: 'unbalanced',
      kapha: 'aggravate',
      pitta: 'balanced',
      vataReason: 'Bitter and drying qualities can increase vata',
      kaphaReason: 'Reduces excess kapha with bitter and heating properties',
      pittaReason: 'Cooling effect helps balance excess pitta'
    },
    emojis: [
      { emoji: '🦠', description: 'Natural antimicrobial and antifungal' },
      { emoji: '✨', description: 'Purifies skin and promotes healing' },
      { emoji: '🛡️', description: 'Strengthens natural immunity' }
    ],
    ayurvedicProperties: {
      rasa: 'Tikta (Bitter), Kashaya (Astringent)',
      guna: 'Laghu (Light), Ruksha (Dry)',
      veerya: 'Sheeta (Cold)',
      vipaka: 'Katu (Pungent)'
    },
    importantFormulations: [
      { description: 'Neem oil - External application for skin conditions' },
      { description: 'Neem Churna - Powder for internal use' },
      { description: 'Nimbarishta - Fermented neem preparation' }
    ],
    therapeuticUses: [
      'Skin conditions like acne, eczema, and psoriasis',
      'Wound healing and infection prevention',
      'Blood purification and detoxification'
    ],
    plantParts: [
      { part: 'leaf', description: 'Most commonly used part for medicinal purposes' },
      { part: 'bark', description: 'Used for stronger therapeutic effects' },
      { part: 'seeds', description: 'Source of neem oil for external applications' }
    ],
    bestCombinedWith: 'Turmeric for enhanced antimicrobial effect, Manjistha for skin purification, Tulsi for immune support',
    geographicalLocations: 'Native to Indian subcontinent. Widely cultivated throughout India, Pakistan, Bangladesh, Nepal, and introduced to tropical regions worldwide.'
  }
];

// Connect to MongoDB and insert data
async function insertSampleData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to MongoDB');
    
    // Clear existing ingredients (optional)
    await Ingredient.deleteMany({});
    console.log('Cleared existing ingredients');
    
    // Insert sample ingredients
    const result = await Ingredient.insertMany(sampleIngredients);
    console.log(`Successfully inserted ${result.length} sample ingredients`);
    
    // Display inserted ingredients
    result.forEach((ingredient, index) => {
      console.log(`${index + 1}. ${ingredient.ingredientName} (${ingredient.scientificName})`);
    });
    
  } catch (error) {
    console.error('Error inserting sample data:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the script
insertSampleData();

const mongoose = require('mongoose');
const Ingredient = require('./models/Ingredient');
require('dotenv').config();

// Sample ingredients data
const sampleIngredients = [
  {
    ingredientName: 'Ashwagandha',
    scientificName: 'Withania somnifera',
    sanskritName: 'अश्वगंधा',
    description: 'Ashwagandha is a powerful adaptogenic herb that helps reduce stress and anxiety. It is known to improve strength, stamina, and overall vitality. This ancient herb supports the nervous system and helps maintain healthy cortisol levels.',
    whyToUse: [
      'Reduces stress and anxiety naturally',
      'Improves physical strength and endurance',
      'Supports healthy sleep patterns'
    ],
    prakritiImpact: {
      vata: 'balanced',
      kapha: 'vitally-increasing',
      pitta: 'balanced',
      vataReason: 'Calms the nervous system and reduces anxiety',
      kaphaReason: 'Increases strength and builds tissues',
      pittaReason: 'Helps manage stress without aggravating heat'
    },
    emojis: [
      { emoji: '🌿', description: 'Natural stress relief and adaptogenic properties' },
      { emoji: '💪', description: 'Enhances physical strength and muscle mass' },
      { emoji: '😴', description: 'Promotes restful sleep and relaxation' }
    ],
    ayurvedicProperties: {
      rasa: 'Madhura (Sweet), Tikta (Bitter), Kashaya (Astringent)',
      guna: 'Laghu (Light), Snigdha (Unctuous)',
      veerya: 'Ushna (Hot)',
      vipaka: 'Madhura (Sweet)'
    },
    importantFormulations: [
      { description: 'Ashwagandharishta - For general weakness and debility' },
      { description: 'Saraswatarishta - For nervous system support' },
      { description: 'Ashwagandha Churna - Pure powder for daily use' }
    ],
    therapeuticUses: [
      'Stress management and anxiety relief',
      'Improving physical strength and endurance',
      'Supporting healthy sleep patterns and nervous system function'
    ],
    plantParts: [
      { part: 'root', description: 'Primary medicinal part used for stress relief and strength' },
      { part: 'leaf', description: 'Used in external applications for wounds and inflammation' }
    ],
    bestCombinedWith: 'Brahmi for mental clarity, Shatavari for reproductive health, Arjuna for heart health',
    geographicalLocations: 'Native to India, found in dry regions of Rajasthan, Gujarat, Madhya Pradesh, and parts of Africa'
  },
  {
    ingredientName: 'Turmeric',
    scientificName: 'Curcuma longa',
    sanskritName: 'हरिद्रा',
    description: 'Turmeric is a golden-colored spice with powerful anti-inflammatory and antioxidant properties. Known as the "Golden Goddess" in Ayurveda, it purifies blood, supports liver function, and promotes healthy skin.',
    whyToUse: [
      'Powerful natural anti-inflammatory agent',
      'Supports immune system and liver health',
      'Promotes healthy skin and wound healing'
    ],
    prakritiImpact: {
      vata: 'balanced',
      kapha: 'vitally-increasing',
      pitta: 'aggravate',
      vataReason: 'Nourishes tissues and supports circulation',
      kaphaReason: 'Reduces excess mucus and supports metabolism',
      pittaReason: 'Can increase heat in the body due to its warming nature'
    },
    emojis: [
      { emoji: '✨', description: 'Natural anti-inflammatory and antioxidant powerhouse' },
      { emoji: '🌅', description: 'Supports liver detoxification and purification' },
      { emoji: '🎯', description: 'Enhances immune system function and response' }
    ],
    ayurvedicProperties: {
      rasa: 'Tikta (Bitter), Katu (Pungent)',
      guna: 'Ruksha (Dry), Laghu (Light)',
      veerya: 'Ushna (Hot)',
      vipaka: 'Katu (Pungent)'
    },
    importantFormulations: [
      { description: 'Haridra Khand - For skin disorders and blood purification' },
      { description: 'Arogyavardhini Vati - For liver and digestive health' },
      { description: 'Turmeric Milk - Traditional home remedy for immunity' }
    ],
    therapeuticUses: [
      'Managing inflammation and joint pain',
      'Supporting liver function and detoxification',
      'Promoting healthy skin and wound healing'
    ],
    plantParts: [
      { part: 'root', description: 'Rhizome is the main medicinal part containing curcumin' },
      { part: 'leaf', description: 'Used for external applications and food wrapping' }
    ],
    bestCombinedWith: 'Black pepper for enhanced absorption, Ginger for digestive health, Neem for skin conditions',
    geographicalLocations: 'Native to Southeast Asia, widely cultivated in India, Thailand, China, and tropical regions worldwide'
  },
  {
    ingredientName: 'Brahmi',
    scientificName: 'Bacopa monnieri',
    sanskritName: 'ब्राह्मी',
    description: 'Brahmi is a renowned brain tonic in Ayurveda, known for enhancing memory, concentration, and cognitive function. This aquatic herb supports mental clarity and is considered one of the most important herbs for the nervous system.',
    whyToUse: [
      'Enhances memory and cognitive function',
      'Reduces mental fatigue and stress',
      'Supports nervous system health and mental clarity'
    ],
    prakritiImpact: {
      vata: 'balanced',
      kapha: 'balanced',
      pitta: 'vitally-increasing',
      vataReason: 'Calms the mind and nervous system',
      kaphaReason: 'Clears mental fog and enhances alertness',
      pittaReason: 'Cooling nature helps balance mental heat and stress'
    },
    emojis: [
      { emoji: '🧠', description: 'Enhances brain function and memory power' },
      { emoji: '🎓', description: 'Improves learning ability and concentration' },
      { emoji: '🧘', description: 'Promotes mental peace and clarity' }
    ],
    ayurvedicProperties: {
      rasa: 'Tikta (Bitter), Kashaya (Astringent), Madhura (Sweet)',
      guna: 'Laghu (Light), Sara (Mobile)',
      veerya: 'Sheeta (Cold)',
      vipaka: 'Madhura (Sweet)'
    },
    importantFormulations: [
      { description: 'Brahmi Ghrita - For enhanced memory and intelligence' },
      { description: 'Saraswatarishta - Classical brain tonic formulation' },
      { description: 'Brahmi Vati - Tablet form for convenient daily use' }
    ],
    therapeuticUses: [
      'Improving memory and cognitive function',
      'Managing stress and anxiety',
      'Supporting overall nervous system health'
    ],
    plantParts: [
      { part: 'whole-plant', description: 'Entire herb is used for maximum therapeutic benefit' },
      { part: 'leaf', description: 'Fresh leaves can be consumed directly or juiced' }
    ],
    bestCombinedWith: 'Shankhpushpi for memory enhancement, Mandukaparni for brain health, Ashwagandha for stress management',
    geographicalLocations: 'Found in wetlands across India, Australia, Europe, Africa, Asia, and North and South America'
  },
  {
    ingredientName: 'Giloy',
    scientificName: 'Tinospora cordifolia',
    sanskritName: 'गुडूची',
    description: 'Giloy is called "Amrita" (nectar of immortality) in Ayurveda due to its incredible healing properties. This climbing shrub is a powerful immunomodulator that enhances the body\'s natural defense mechanisms.',
    whyToUse: [
      'Boosts immune system naturally',
      'Helps manage fever and infections',
      'Supports liver health and detoxification'
    ],
    prakritiImpact: {
      vata: 'balanced',
      kapha: 'vitally-increasing',
      pitta: 'balanced',
      vataReason: 'Nourishes and strengthens the body tissues',
      kaphaReason: 'Enhances immunity without increasing heaviness',
      pittaReason: 'Bitter taste helps balance pitta without aggravation'
    },
    emojis: [
      { emoji: '🛡️', description: 'Natural immune system booster and protector' },
      { emoji: '🌡️', description: 'Effective in managing fever and infections' },
      { emoji: '🔄', description: 'Supports detoxification and cellular regeneration' }
    ],
    ayurvedicProperties: {
      rasa: 'Tikta (Bitter), Kashaya (Astringent)',
      guna: 'Laghu (Light), Snigdha (Unctuous)',
      veerya: 'Ushna (Hot)',
      vipaka: 'Madhura (Sweet)'
    },
    importantFormulations: [
      { description: 'Guduchyadi Kwath - Classical decoction for fever' },
      { description: 'Amritarishta - Fermented preparation for immunity' },
      { description: 'Giloy Satva - Pure extract for enhanced potency' }
    ],
    therapeuticUses: [
      'Enhancing immune system function',
      'Managing chronic fever and infections',
      'Supporting liver health and detoxification processes'
    ],
    plantParts: [
      { part: 'stems', description: 'Main therapeutic part used for immunity and fever' },
      { part: 'root', description: 'Used in specific formulations for chronic conditions' },
      { part: 'leaf', description: 'Fresh leaves used for external applications' }
    ],
    bestCombinedWith: 'Tulsi for respiratory health, Neem for blood purification, Amla for enhanced immunity',
    geographicalLocations: 'Native to India, found throughout tropical regions including Myanmar, Sri Lanka, and other Southeast Asian countries'
  },
  {
    ingredientName: 'Triphala',
    scientificName: 'Terminalia chebula, Terminalia bellirica, Emblica officinalis',
    sanskritName: 'त्रिफला',
    description: 'Triphala is a classical Ayurvedic formulation consisting of three fruits: Haritaki, Bibhitaki, and Amalaki. This powerful combination supports digestive health, detoxification, and overall rejuvenation.',
    whyToUse: [
      'Gentle natural detoxification and cleansing',
      'Supports healthy digestion and elimination',
      'Rich source of antioxidants and vitamin C'
    ],
    prakritiImpact: {
      vata: 'balanced',
      kapha: 'vitally-increasing',
      pitta: 'balanced',
      vataReason: 'Amalaki component nourishes and moistens tissues',
      kaphaReason: 'Bibhitaki helps reduce excess mucus and toxins',
      pittaReason: 'Haritaki supports gentle detoxification without heat'
    },
    emojis: [
      { emoji: '🌿', description: 'Natural digestive aid and bowel regulator' },
      { emoji: '🔄', description: 'Gentle detoxification and cellular cleansing' },
      { emoji: '⚖️', description: 'Balances all three doshas harmoniously' }
    ],
    ayurvedicProperties: {
      rasa: 'Pancharasa (All tastes except Lavana/Salty)',
      guna: 'Laghu (Light), Ruksha (Dry)',
      veerya: 'Anushna (Neither hot nor cold)',
      vipaka: 'Madhura (Sweet)'
    },
    importantFormulations: [
      { description: 'Triphala Churna - Classic powder form for daily use' },
      { description: 'Triphala Ghrita - Medicated ghee for eye disorders' },
      { description: 'Triphala Guggulu - Combined with guggulu for enhanced effects' }
    ],
    therapeuticUses: [
      'Supporting healthy digestion and elimination',
      'Gentle detoxification and cleansing',
      'Eye health and vision support'
    ],
    plantParts: [
      { part: 'fruits', description: 'Three fruits combined in equal proportions' },
      { part: 'seeds', description: 'Sometimes included for specific therapeutic purposes' }
    ],
    bestCombinedWith: 'Ghee for eye health, Honey for weight management, Guggulu for enhanced detoxification',
    geographicalLocations: 'Components found across India - Haritaki in Northern India, Bibhitaki in Central India, Amalaki throughout the subcontinent'
  }
];

// Function to connect to MongoDB and insert ingredients
async function seedIngredients() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing ingredients (optional)
    // await Ingredient.deleteMany({});
    // console.log('Cleared existing ingredients');

    // Insert sample ingredients
    const insertedIngredients = await Ingredient.insertMany(sampleIngredients);
    console.log(`Successfully inserted ${insertedIngredients.length} ingredients:`);
    
    insertedIngredients.forEach((ingredient, index) => {
      console.log(`${index + 1}. ${ingredient.ingredientName} (${ingredient.scientificName})`);
    });

    // Close the connection
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);

  } catch (error) {
    console.error('Error seeding ingredients:', error);
    process.exit(1);
  }
}

// Run the seeding function
seedIngredients();

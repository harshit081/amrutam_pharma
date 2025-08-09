const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema({
  // General Information
  ingredientName: {
    type: String,
    required: [true, 'Ingredient name is required'],
    trim: true
  },
  scientificName: {
    type: String,
    required: [true, 'Scientific name is required'],
    trim: true
  },
  sanskritName: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  image: {
    type: String, // Store file path or URL
    default: null
  },

  // Benefits
  whyToUse: [{
    type: String,
    trim: true
  }],
  
  prakritiImpact: {
    vata: {
      type: String,
      enum: ['', 'balanced', 'vitally-increasing', 'unbalanced', 'aggravate']
    },
    kapha: {
      type: String,
      enum: ['', 'balanced', 'vitally-increasing', 'unbalanced', 'aggravate']
    },
    pitta: {
      type: String,
      enum: ['', 'balanced', 'vitally-increasing', 'unbalanced', 'aggravate']
    },
    vataReason: String,
    kaphaReason: String,
    pittaReason: String
  },

  emojis: [{
    emoji: String,
    description: String
  }],

  // Properties
  ayurvedicProperties: {
    rasa: String,
    guna: String,
    veerya: String,
    vipaka: String
  },

  importantFormulations: [{
    icon: String, // Store file path or URL
    description: String
  }],

  therapeuticUses: [{
    type: String,
    trim: true
  }],

  // Other Information
  plantParts: [{
    part: {
      type: String,
      enum: ['leaf', 'root', 'root-bark', 'bark', 'fruits', 'juice-extract', 'pulp', 'flowers', 'seeds', 'stems', 'whole-plant']
    },
    description: String
  }],

  bestCombinedWith: String,
  geographicalLocations: String,

  // Metadata
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Indexes for better performance
ingredientSchema.index({ ingredientName: 1 });
ingredientSchema.index({ scientificName: 1 });
ingredientSchema.index({ status: 1 });
ingredientSchema.index({ createdAt: -1 });

// Virtual for full name
ingredientSchema.virtual('fullName').get(function() {
  return `${this.ingredientName} (${this.scientificName})`;
});

// Transform function to control JSON output
ingredientSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Ingredient', ingredientSchema);

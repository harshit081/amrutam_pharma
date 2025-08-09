const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const Ingredient = require('../models/Ingredient');
const auth = require('../middleware/auth');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = 'uploads/ingredients';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5000000 // 5MB default
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// Validation rules
const ingredientValidation = [
  body('ingredientName').notEmpty().trim().withMessage('Ingredient name is required'),
  body('scientificName').notEmpty().trim().withMessage('Scientific name is required'),
  body('description').notEmpty().trim().withMessage('Description is required')
];

// @route   GET /api/ingredients
// @desc    Get all ingredients with pagination and filtering
// @access  Public (can be changed to Private with auth middleware)
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const filter = {};
    
    // Add search functionality
    if (req.query.search) {
      filter.$or = [
        { ingredientName: { $regex: req.query.search, $options: 'i' } },
        { scientificName: { $regex: req.query.search, $options: 'i' } },
        { sanskritName: { $regex: req.query.search, $options: 'i' } }
      ];
    }
    
    // Filter by status
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const ingredients = await Ingredient.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('createdBy', 'name email')
      .populate('updatedBy', 'name email');

    const total = await Ingredient.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: ingredients,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems: total,
        itemsPerPage: limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    console.error('Error fetching ingredients:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching ingredients',
      error: error.message
    });
  }
});

// @route   GET /api/ingredients/:id
// @desc    Get single ingredient by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const ingredient = await Ingredient.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('updatedBy', 'name email');

    if (!ingredient) {
      return res.status(404).json({
        success: false,
        message: 'Ingredient not found'
      });
    }

    res.json({
      success: true,
      data: ingredient
    });
  } catch (error) {
    console.error('Error fetching ingredient:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid ingredient ID'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error fetching ingredient',
      error: error.message
    });
  }
});

// @route   POST /api/ingredients
// @desc    Create new ingredient
// @access  Private (requires authentication)
router.post('/', 
  auth, // Authentication middleware
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'formulation_icons', maxCount: 10 }
  ]),
  ingredientValidation,
  async (req, res) => {
    try {
      // Check validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const ingredientData = JSON.parse(req.body.data || '{}');

      // Handle main image upload
      if (req.files && req.files.image) {
        ingredientData.image = req.files.image[0].path.replace(/\\/g, '/');
      }

      // Handle formulation icons
      if (req.files && req.files.formulation_icons && ingredientData.importantFormulations) {
        req.files.formulation_icons.forEach((file, index) => {
          if (ingredientData.importantFormulations[index]) {
            ingredientData.importantFormulations[index].icon = file.path.replace(/\\/g, '/');
          }
        });
      }

      // Add user info
      ingredientData.createdBy = req.user.id;
      ingredientData.updatedBy = req.user.id;

      const ingredient = new Ingredient(ingredientData);
      await ingredient.save();

      // Populate user data for response
      await ingredient.populate('createdBy', 'name email');
      await ingredient.populate('updatedBy', 'name email');

      res.status(201).json({
        success: true,
        message: 'Ingredient created successfully',
        data: ingredient
      });
    } catch (error) {
      console.error('Error creating ingredient:', error);

      // Clean up uploaded files if error occurs
      if (req.files) {
        Object.values(req.files).flat().forEach(file => {
          fs.unlink(file.path, (err) => {
            if (err) console.error('Error deleting file:', err);
          });
        });
      }

      if (error.name === 'ValidationError') {
        const validationErrors = Object.values(error.errors).map(err => ({
          field: err.path,
          message: err.message
        }));

        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: validationErrors
        });
      }

      res.status(500).json({
        success: false,
        message: 'Error creating ingredient',
        error: error.message
      });
    }
  }
);

// @route   PUT /api/ingredients/:id
// @desc    Update ingredient
// @access  Private
router.put('/:id', 
  auth,
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'formulation_icons', maxCount: 10 }
  ]),
  ingredientValidation,
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const ingredient = await Ingredient.findById(req.params.id);
      if (!ingredient) {
        return res.status(404).json({
          success: false,
          message: 'Ingredient not found'
        });
      }

      const updateData = JSON.parse(req.body.data || '{}');

      // Handle image updates
      if (req.files && req.files.image) {
        // Delete old image if exists
        if (ingredient.image && fs.existsSync(ingredient.image)) {
          fs.unlinkSync(ingredient.image);
        }
        updateData.image = req.files.image[0].path.replace(/\\/g, '/');
      }

      // Handle formulation icon updates
      if (req.files && req.files.formulation_icons && updateData.importantFormulations) {
        req.files.formulation_icons.forEach((file, index) => {
          if (updateData.importantFormulations[index]) {
            // Delete old icon if exists
            const oldIcon = ingredient.importantFormulations[index]?.icon;
            if (oldIcon && fs.existsSync(oldIcon)) {
              fs.unlinkSync(oldIcon);
            }
            updateData.importantFormulations[index].icon = file.path.replace(/\\/g, '/');
          }
        });
      }

      updateData.updatedBy = req.user.id;

      const updatedIngredient = await Ingredient.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true, runValidators: true }
      ).populate('createdBy', 'name email').populate('updatedBy', 'name email');

      res.json({
        success: true,
        message: 'Ingredient updated successfully',
        data: updatedIngredient
      });
    } catch (error) {
      console.error('Error updating ingredient:', error);

      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'Invalid ingredient ID'
        });
      }

      if (error.name === 'ValidationError') {
        const validationErrors = Object.values(error.errors).map(err => ({
          field: err.path,
          message: err.message
        }));

        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: validationErrors
        });
      }

      res.status(500).json({
        success: false,
        message: 'Error updating ingredient',
        error: error.message
      });
    }
  }
);

// @route   DELETE /api/ingredients/:id
// @desc    Delete ingredient
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const ingredient = await Ingredient.findById(req.params.id);
    
    if (!ingredient) {
      return res.status(404).json({
        success: false,
        message: 'Ingredient not found'
      });
    }

    // Delete associated files
    if (ingredient.image && fs.existsSync(ingredient.image)) {
      fs.unlinkSync(ingredient.image);
    }

    ingredient.importantFormulations.forEach(formulation => {
      if (formulation.icon && fs.existsSync(formulation.icon)) {
        fs.unlinkSync(formulation.icon);
      }
    });

    await Ingredient.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Ingredient deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting ingredient:', error);

    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid ingredient ID'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error deleting ingredient',
      error: error.message
    });
  }
});

module.exports = router;

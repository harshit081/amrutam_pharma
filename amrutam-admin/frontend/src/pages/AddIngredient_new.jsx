import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { MdCloudUpload, MdClose, MdAdd, MdImage } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

const AddIngredient = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [emojiPickerOpen, setEmojiPickerOpen] = useState(false);
  const [selectedEmojiIndex, setSelectedEmojiIndex] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    ingredientName: '',
    scientificName: '',
    sanskritName: '',
    description: '',
    image: null,
    // Benefits step data
    whyToUse: ['', '', ''],
    prakritiImpact: {
      vata: '',
      kapha: '',
      pitta: '',
      vataReason: '',
      kaphaReason: '',
      pittaReason: ''
    },
    emojis: [
      { emoji: '', description: '' },
      { emoji: '', description: '' },
      { emoji: '', description: '' }
    ],
    // Properties step data
    ayurvedicProperties: {
      rasa: '',
      guna: '',
      veerya: '',
      vipaka: ''
    },
    importantFormulations: [
      { icon: null, description: '' },
      { icon: null, description: '' },
      { icon: null, description: '' },
      { icon: null, description: '' }
    ],
    therapeuticUses: [
      '',
      '',
      ''
    ],
    // Other step data
    plantParts: [],
    currentPlantPart: { part: '', description: '' },
    bestCombinedWith: '',
    geographicalLocations: ''
  });

  const steps = [
    { number: 1, title: 'General Information' },
    { number: 2, title: 'Benefits' },
    { number: 3, title: 'Properties' },
    { number: 4, title: 'Other' },
    { number: 5, title: 'Overview' }
  ];

  const breadcrumbItems = ['Ingredients', 'Add Ingredient'];

  // Emoji list for the picker
  const emojiList = [
    '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃',
    '😉', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😙',
    '😋', '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔',
    '🤐', '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '🤥',
    '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮',
    '🤧', '🥵', '🥶', '🥴', '😵', '🤯', '🤠', '🥳', '😎', '🤓',
    '🧐', '😕', '😟', '🙁', '☹️', '😮', '😯', '😲', '😳', '🥺',
    '😦', '😧', '😨', '😰', '😥', '😢', '😭', '😱', '😖', '😣',
    '😞', '😓', '😩', '😫', '🥱', '😤', '😡', '😠', '🤬', '😈',
    '👿', '💀', '☠️', '💩', '🤡', '👹', '👺', '👻', '👽', '👾',
    '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔',
    '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '♥️'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleArrayChange = (field, index, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const handleNestedChange = (parentField, field, value) => {
    setFormData(prev => ({
      ...prev,
      [parentField]: {
        ...prev[parentField],
        [field]: value
      }
    }));
  };

  const handleEmojiChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      emojis: prev.emojis.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const handleFormulationChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      importantFormulations: prev.importantFormulations.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const handleFormulationIconUpload = (index, file) => {
    setFormData(prev => ({
      ...prev,
      importantFormulations: prev.importantFormulations.map((item, i) => 
        i === index ? { ...item, icon: file } : item
      )
    }));
  };

  const openEmojiPicker = (index) => {
    setSelectedEmojiIndex(index);
    setEmojiPickerOpen(true);
  };

  const selectEmoji = (emoji) => {
    if (selectedEmojiIndex !== null) {
      handleEmojiChange(selectedEmojiIndex, 'emoji', emoji);
    }
    setEmojiPickerOpen(false);
    setSelectedEmojiIndex(null);
  };

  const addArrayItem = (fieldName) => {
    setFormData(prev => {
      if (fieldName === 'emojis') {
        return {
          ...prev,
          [fieldName]: [...prev[fieldName], { emoji: '', description: '' }]
        };
      } else if (fieldName === 'importantFormulations') {
        return {
          ...prev,
          [fieldName]: [...prev[fieldName], { icon: null, description: '' }]
        };
      } else {
        return {
          ...prev,
          [fieldName]: [...prev[fieldName], '']
        };
      }
    });
  };

  const removeArrayItem = (fieldName, index) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: prev[fieldName].filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    // Save current step data and stay on the same step
    console.log('Saving current step data:', formData);
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      // Create FormData for file upload
      const submitData = new FormData();
      
      // Add the image file if exists
      if (formData.image) {
        submitData.append('image', formData.image);
      }

      // Add formulation icons
      formData.importantFormulations.forEach((formulation, index) => {
        if (formulation.icon) {
          submitData.append(`formulationIcon_${index}`, formulation.icon);
        }
      });

      // Prepare ingredient data (without files)
      const ingredientData = {
        ingredientName: formData.ingredientName,
        scientificName: formData.scientificName,
        sanskritName: formData.sanskritName,
        description: formData.description,
        whyToUse: formData.whyToUse.filter(item => item.trim() !== ''),
        prakritiImpact: formData.prakritiImpact,
        emojis: formData.emojis.filter(item => item.emoji && item.description),
        ayurvedicProperties: formData.ayurvedicProperties,
        importantFormulations: formData.importantFormulations.map((formulation, index) => ({
          description: formulation.description,
          iconIndex: formulation.icon ? index : null
        })).filter(item => item.description.trim() !== ''),
        therapeuticUses: formData.therapeuticUses.filter(item => item.trim() !== ''),
        plantParts: formData.plantParts,
        bestCombinedWith: formData.bestCombinedWith,
        geographicalLocations: formData.geographicalLocations
      };

      // Add JSON data to FormData
      submitData.append('ingredientData', JSON.stringify(ingredientData));

      const response = await fetch('http://localhost:5000/api/ingredients', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: submitData
      });

      const result = await response.json();

      if (response.ok) {
        alert('Ingredient added successfully!');
        // Reset form
        setFormData({
          ingredientName: '',
          scientificName: '',
          sanskritName: '',
          description: '',
          image: null,
          whyToUse: ['', '', ''],
          prakritiImpact: {
            vata: '',
            kapha: '',
            pitta: '',
            vataReason: '',
            kaphaReason: '',
            pittaReason: ''
          },
          emojis: [
            { emoji: '', description: '' },
            { emoji: '', description: '' },
            { emoji: '', description: '' }
          ],
          ayurvedicProperties: {
            rasa: '',
            guna: '',
            veerya: '',
            vipaka: ''
          },
          importantFormulations: [
            { icon: null, description: '' },
            { icon: null, description: '' },
            { icon: null, description: '' },
            { icon: null, description: '' }
          ],
          therapeuticUses: ['', '', ''],
          plantParts: [],
          currentPlantPart: { part: '', description: '' },
          bestCombinedWith: '',
          geographicalLocations: ''
        });
        setCurrentStep(1);
        navigate('/ingredients');
      } else {
        setSubmitError(result.message || 'Failed to add ingredient');
      }
    } catch (error) {
      console.error('Submit error:', error);
      setSubmitError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mb-8">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-paynes-gray">Add Ingredient</h1>
        <p className="text-light-gray mt-2">Add a new Ayurvedic ingredient to the database</p>
      </div>

      {/* Step Navigation */}
      <div className="flex items-center space-x-4 mb-12 overflow-x-auto">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center min-w-max">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              currentStep === step.number 
                ? 'bg-hunter-green text-white' 
                : currentStep > step.number
                ? 'bg-green-100 text-hunter-green'
                : 'bg-pale-gray text-light-gray'
            }`}>
              {step.number}
            </div>
            <span className={`ml-2 text-sm font-medium ${
              currentStep === step.number 
                ? 'text-hunter-green' 
                : 'text-light-gray'
            }`}>
              {step.title}
            </span>
            {index < steps.length - 1 && (
              <div className={`w-8 h-px mx-4 ${
                currentStep > step.number ? 'bg-hunter-green' : 'bg-pale-gray'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: General Information */}
      {currentStep === 1 && (
        <div className="bg-white rounded-lg shadow-sm border border-pale-gray p-8">
          <h2 className="text-2xl font-bold text-paynes-gray mb-8">General Information</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Form Fields */}
            <div className="space-y-6">
              {/* Ingredient Name */}
              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">
                  Ingredient Name *
                </label>
                <input
                  type="text"
                  name="ingredientName"
                  value={formData.ingredientName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                  placeholder="Enter ingredient name"
                />
              </div>

              {/* Scientific Name */}
              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">
                  Scientific Name
                </label>
                <input
                  type="text"
                  name="scientificName"
                  value={formData.scientificName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                  placeholder="Enter scientific name"
                />
              </div>

              {/* Sanskrit Name */}
              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">
                  Sanskrit Name
                </label>
                <input
                  type="text"
                  name="sanskritName"
                  value={formData.sanskritName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                  placeholder="Enter Sanskrit name"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                  placeholder="Enter ingredient description"
                />
              </div>
            </div>

            {/* Right Column - Image Upload */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">
                  Ingredient Image
                </label>
                <div className="border-2 border-dashed border-pale-gray rounded-lg p-8 text-center">
                  {formData.image ? (
                    <div className="relative">
                      <img
                        src={URL.createObjectURL(formData.image)}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <button
                        onClick={() => setFormData(prev => ({ ...prev, image: null }))}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      >
                        <MdClose size={16} />
                      </button>
                      <div className="mt-4">
                        <label className="cursor-pointer inline-flex items-center px-4 py-2 bg-hunter-green text-white rounded-lg hover:bg-hunter-green/90">
                          <MdImage className="mr-2" />
                          Change Image
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <MdCloudUpload size={48} className="mx-auto text-light-gray mb-4" />
                      <div className="text-light-gray mb-2">Upload ingredient image</div>
                      <div className="text-sm text-light-gray">PNG, JPG up to 5MB</div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handleSave}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Save Draft
            </button>
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-hunter-green hover:bg-hunter-green/90 text-white font-medium rounded-lg transition-colors duration-200"
            >
              Next Step
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Benefits */}
      {currentStep === 2 && (
        <div className="bg-white rounded-lg shadow-sm border border-pale-gray p-8">
          <h2 className="text-2xl font-bold text-paynes-gray mb-8">Benefits</h2>
          
          {/* Why to Use Section */}
          <div className="mb-8">
            <label className="block text-lg font-medium text-paynes-gray mb-4">
              Why to Use This Ingredient
            </label>
            <div className="space-y-4">
              {formData.whyToUse.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <input
                    type="text"
                    value={benefit}
                    onChange={(e) => handleArrayChange('whyToUse', index, e.target.value)}
                    className="flex-1 px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                    placeholder={`Benefit ${index + 1}`}
                  />
                  {formData.whyToUse.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('whyToUse', index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      <MdClose size={20} />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('whyToUse')}
                className="flex items-center px-4 py-2 text-hunter-green border border-hunter-green rounded-lg hover:bg-green-50"
              >
                <MdAdd className="mr-2" />
                Add Benefit
              </button>
            </div>
          </div>

          {/* Prakriti Impact Section */}
          <div className="mb-8">
            <label className="block text-lg font-medium text-paynes-gray mb-4">
              Prakriti Impact
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Vata */}
              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">Vata</label>
                <select
                  value={formData.prakritiImpact.vata}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'vata', e.target.value)}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                >
                  <option value="">Select impact</option>
                  <option value="increase">Increase</option>
                  <option value="decrease">Decrease</option>
                  <option value="balance">Balance</option>
                </select>
                <input
                  type="text"
                  value={formData.prakritiImpact.vataReason}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'vataReason', e.target.value)}
                  className="w-full px-4 py-2 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green mt-2"
                  placeholder="Reason for Vata impact"
                />
              </div>

              {/* Kapha */}
              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">Kapha</label>
                <select
                  value={formData.prakritiImpact.kapha}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'kapha', e.target.value)}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                >
                  <option value="">Select impact</option>
                  <option value="increase">Increase</option>
                  <option value="decrease">Decrease</option>
                  <option value="balance">Balance</option>
                </select>
                <input
                  type="text"
                  value={formData.prakritiImpact.kaphaReason}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'kaphaReason', e.target.value)}
                  className="w-full px-4 py-2 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green mt-2"
                  placeholder="Reason for Kapha impact"
                />
              </div>

              {/* Pitta */}
              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">Pitta</label>
                <select
                  value={formData.prakritiImpact.pitta}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'pitta', e.target.value)}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                >
                  <option value="">Select impact</option>
                  <option value="increase">Increase</option>
                  <option value="decrease">Decrease</option>
                  <option value="balance">Balance</option>
                </select>
                <input
                  type="text"
                  value={formData.prakritiImpact.pittaReason}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'pittaReason', e.target.value)}
                  className="w-full px-4 py-2 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green mt-2"
                  placeholder="Reason for Pitta impact"
                />
              </div>
            </div>
          </div>

          {/* Emojis Section */}
          <div className="mb-8">
            <label className="block text-lg font-medium text-paynes-gray mb-4">
              Benefits Emojis & Descriptions
            </label>
            <div className="space-y-4">
              {formData.emojis.map((emojiItem, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <button
                    onClick={() => openEmojiPicker(index)}
                    className="w-12 h-12 border-2 border-pale-gray rounded-lg flex items-center justify-center text-2xl hover:border-hunter-green"
                  >
                    {emojiItem.emoji || '😀'}
                  </button>
                  <input
                    type="text"
                    value={emojiItem.description}
                    onChange={(e) => handleEmojiChange(index, 'description', e.target.value)}
                    className="flex-1 px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                    placeholder="Description for this emoji"
                  />
                  {formData.emojis.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('emojis', index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      <MdClose size={20} />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('emojis')}
                className="flex items-center px-4 py-2 text-hunter-green border border-hunter-green rounded-lg hover:bg-green-50"
              >
                <MdAdd className="mr-2" />
                Add Emoji
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Previous
            </button>
            <div className="space-x-4">
              <button
                onClick={handleSave}
                className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
              >
                Save Draft
              </button>
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-hunter-green hover:bg-hunter-green/90 text-white font-medium rounded-lg transition-colors duration-200"
              >
                Next Step
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Properties */}
      {currentStep === 3 && (
        <div className="bg-white rounded-lg shadow-sm border border-pale-gray p-8">
          <h2 className="text-2xl font-bold text-paynes-gray mb-8">Properties</h2>
          
          {/* Ayurvedic Properties */}
          <div className="mb-8">
            <label className="block text-lg font-medium text-paynes-gray mb-4">
              Ayurvedic Properties
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">Rasa (Taste)</label>
                <select
                  value={formData.ayurvedicProperties.rasa}
                  onChange={(e) => handleNestedChange('ayurvedicProperties', 'rasa', e.target.value)}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                >
                  <option value="">Select Rasa</option>
                  <option value="sweet">Madhura (Sweet)</option>
                  <option value="sour">Amla (Sour)</option>
                  <option value="salty">Lavana (Salty)</option>
                  <option value="pungent">Katu (Pungent)</option>
                  <option value="bitter">Tikta (Bitter)</option>
                  <option value="astringent">Kashaya (Astringent)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">Guna (Quality)</label>
                <select
                  value={formData.ayurvedicProperties.guna}
                  onChange={(e) => handleNestedChange('ayurvedicProperties', 'guna', e.target.value)}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                >
                  <option value="">Select Guna</option>
                  <option value="light">Laghu (Light)</option>
                  <option value="heavy">Guru (Heavy)</option>
                  <option value="dry">Ruksha (Dry)</option>
                  <option value="oily">Snigdha (Oily)</option>
                  <option value="hot">Ushna (Hot)</option>
                  <option value="cold">Shita (Cold)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">Veerya (Potency)</label>
                <select
                  value={formData.ayurvedicProperties.veerya}
                  onChange={(e) => handleNestedChange('ayurvedicProperties', 'veerya', e.target.value)}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                >
                  <option value="">Select Veerya</option>
                  <option value="hot">Ushna (Hot)</option>
                  <option value="cold">Shita (Cold)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-paynes-gray mb-2">Vipaka (Post-digestive effect)</label>
                <select
                  value={formData.ayurvedicProperties.vipaka}
                  onChange={(e) => handleNestedChange('ayurvedicProperties', 'vipaka', e.target.value)}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                >
                  <option value="">Select Vipaka</option>
                  <option value="sweet">Madhura (Sweet)</option>
                  <option value="sour">Amla (Sour)</option>
                  <option value="pungent">Katu (Pungent)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Important Formulations */}
          <div className="mb-8">
            <label className="block text-lg font-medium text-paynes-gray mb-4">
              Important Formulations
            </label>
            <div className="space-y-4">
              {formData.importantFormulations.map((formulation, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-16 h-16 border-2 border-dashed border-pale-gray rounded-lg flex items-center justify-center">
                    {formulation.icon ? (
                      <img
                        src={URL.createObjectURL(formulation.icon)}
                        alt="Formulation icon"
                        className="w-full h-full object-cover rounded"
                      />
                    ) : (
                      <label className="cursor-pointer">
                        <MdCloudUpload size={24} className="text-light-gray" />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFormulationIconUpload(index, e.target.files[0])}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                  <input
                    type="text"
                    value={formulation.description}
                    onChange={(e) => handleFormulationChange(index, 'description', e.target.value)}
                    className="flex-1 px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                    placeholder={`Formulation ${index + 1} description`}
                  />
                  {formData.importantFormulations.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('importantFormulations', index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      <MdClose size={20} />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('importantFormulations')}
                className="flex items-center px-4 py-2 text-hunter-green border border-hunter-green rounded-lg hover:bg-green-50"
              >
                <MdAdd className="mr-2" />
                Add Formulation
              </button>
            </div>
          </div>

          {/* Therapeutic Uses */}
          <div className="mb-8">
            <label className="block text-lg font-medium text-paynes-gray mb-4">
              Therapeutic Uses
            </label>
            <div className="space-y-4">
              {formData.therapeuticUses.map((use, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <input
                    type="text"
                    value={use}
                    onChange={(e) => handleArrayChange('therapeuticUses', index, e.target.value)}
                    className="flex-1 px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                    placeholder={`Therapeutic use ${index + 1}`}
                  />
                  {formData.therapeuticUses.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('therapeuticUses', index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      <MdClose size={20} />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('therapeuticUses')}
                className="flex items-center px-4 py-2 text-hunter-green border border-hunter-green rounded-lg hover:bg-green-50"
              >
                <MdAdd className="mr-2" />
                Add Therapeutic Use
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Previous
            </button>
            <div className="space-x-4">
              <button
                onClick={handleSave}
                className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
              >
                Save Draft
              </button>
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-hunter-green hover:bg-hunter-green/90 text-white font-medium rounded-lg transition-colors duration-200"
              >
                Next Step
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Other */}
      {currentStep === 4 && (
        <div className="bg-white rounded-lg shadow-sm border border-pale-gray p-8">
          <h2 className="text-2xl font-bold text-paynes-gray mb-8">Other Information</h2>
          
          {/* Plant Parts */}
          <div className="mb-8">
            <label className="block text-lg font-medium text-paynes-gray mb-4">
              Plant Parts Used
            </label>
            
            {/* Add New Plant Part */}
            <div className="bg-white-smoke p-6 rounded-lg mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-paynes-gray mb-2">Part Name</label>
                  <input
                    type="text"
                    value={formData.currentPlantPart.part}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      currentPlantPart: { ...prev.currentPlantPart, part: e.target.value }
                    }))}
                    className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                    placeholder="e.g., Leaves, Roots, Bark"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-paynes-gray mb-2">Description</label>
                  <input
                    type="text"
                    value={formData.currentPlantPart.description}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      currentPlantPart: { ...prev.currentPlantPart, description: e.target.value }
                    }))}
                    className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
                    placeholder="Description of uses"
                  />
                </div>
              </div>
              <button
                onClick={() => {
                  if (formData.currentPlantPart.part && formData.currentPlantPart.description) {
                    setFormData(prev => ({
                      ...prev,
                      plantParts: [...prev.plantParts, prev.currentPlantPart],
                      currentPlantPart: { part: '', description: '' }
                    }));
                  }
                }}
                className="mt-4 px-6 py-2 bg-hunter-green text-white rounded-lg hover:bg-hunter-green/90"
              >
                Add Plant Part
              </button>
            </div>

            {/* Added Plant Parts */}
            {formData.plantParts.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium text-paynes-gray">Added Plant Parts:</h4>
                {formData.plantParts.map((plantPart, index) => (
                  <div key={index} className="flex items-center justify-between bg-green-50 p-4 rounded-lg">
                    <div>
                      <span className="font-medium text-hunter-green">{plantPart.part}</span>
                      <span className="text-paynes-gray ml-2">- {plantPart.description}</span>
                    </div>
                    <button
                      onClick={() => removeArrayItem('plantParts', index)}
                      className="p-1 text-red-500 hover:bg-red-100 rounded"
                    >
                      <MdClose size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Best Combined With */}
          <div className="mb-8">
            <label className="block text-lg font-medium text-paynes-gray mb-4">
              Best Combined With
            </label>
            <textarea
              name="bestCombinedWith"
              value={formData.bestCombinedWith}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
              placeholder="List ingredients this works best when combined with"
            />
          </div>

          {/* Geographical Locations */}
          <div className="mb-8">
            <label className="block text-lg font-medium text-paynes-gray mb-4">
              Geographical Locations
            </label>
            <textarea
              name="geographicalLocations"
              value={formData.geographicalLocations}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
              placeholder="Where is this ingredient commonly found?"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Previous
            </button>
            <div className="space-x-4">
              <button
                onClick={handleSave}
                className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
              >
                Save Draft
              </button>
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-hunter-green hover:bg-hunter-green/90 text-white font-medium rounded-lg transition-colors duration-200"
              >
                Next Step
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Overview */}
      {currentStep === 5 && (
        <div className="bg-white rounded-lg shadow-sm border border-pale-gray p-8">
          <h2 className="text-2xl font-bold text-paynes-gray mb-8">Overview</h2>
          
          {/* Submit Error */}
          {submitError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700">{submitError}</p>
            </div>
          )}

          {/* General Information */}
          <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-paynes-gray mb-4">General Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Ingredient Name:</p>
                <p className="text-black font-medium">{formData.ingredientName || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Scientific Name:</p>
                <p className="text-black">{formData.scientificName || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Sanskrit Name:</p>
                <p className="text-black">{formData.sanskritName || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Image:</p>
                <p className="text-black">{formData.image ? 'Uploaded' : 'Not uploaded'}</p>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-1">Description:</p>
              <p className="text-black">{formData.description || 'No description provided'}</p>
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-paynes-gray mb-4">Benefits</h3>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Why to Use:</p>
              <ul className="list-disc list-inside space-y-1">
                {formData.whyToUse.filter(item => item.trim()).map((benefit, index) => (
                  <li key={index} className="text-black">{benefit}</li>
                ))}
              </ul>
            </div>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Prakriti Impact:</p>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium">Vata: </span>
                  <span className="text-black">{formData.prakritiImpact.vata || 'Not specified'}</span>
                </div>
                <div>
                  <span className="font-medium">Kapha: </span>
                  <span className="text-black">{formData.prakritiImpact.kapha || 'Not specified'}</span>
                </div>
                <div>
                  <span className="font-medium">Pitta: </span>
                  <span className="text-black">{formData.prakritiImpact.pitta || 'Not specified'}</span>
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Benefit Emojis:</p>
              <div className="flex flex-wrap gap-2">
                {formData.emojis.filter(item => item.emoji && item.description).map((emojiItem, index) => (
                  <span key={index} className="inline-flex items-center bg-white px-3 py-1 rounded-full border">
                    <span className="mr-2">{emojiItem.emoji}</span>
                    <span className="text-sm text-black">{emojiItem.description}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Properties */}
          <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-paynes-gray mb-4">Properties</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Rasa:</p>
                <p className="text-black">{formData.ayurvedicProperties.rasa || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Guna:</p>
                <p className="text-black">{formData.ayurvedicProperties.guna || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Veerya:</p>
                <p className="text-black">{formData.ayurvedicProperties.veerya || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Vipaka:</p>
                <p className="text-black">{formData.ayurvedicProperties.vipaka || 'Not specified'}</p>
              </div>
            </div>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Important Formulations:</p>
              <ul className="list-disc list-inside space-y-1">
                {formData.importantFormulations.filter(item => item.description.trim()).map((formulation, index) => (
                  <li key={index} className="text-black">{formulation.description}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Therapeutic Uses:</p>
              <ul className="list-disc list-inside space-y-1">
                {formData.therapeuticUses.filter(item => item.trim()).map((use, index) => (
                  <li key={index} className="text-black">{use}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Other Information */}
          <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-paynes-gray mb-4">Other Information</h3>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Plant Parts Used:</p>
              {formData.plantParts.length > 0 ? (
                <ul className="list-disc list-inside space-y-1">
                  {formData.plantParts.map((part, index) => (
                    <li key={index} className="text-black">
                      <span className="font-medium">{part.part}:</span> {part.description}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-black">No plant parts specified</p>
              )}
            </div>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-1">Best Combined With:</p>
              <p className="text-black">
                {formData.bestCombinedWith || 'No combinations specified'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Geographical Locations:</p>
              <p className="text-black">
                {formData.geographicalLocations || 'No geographical locations provided'}
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center mb-8">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-16 py-4 bg-hunter-green hover:bg-hunter-green/90 text-amrutam-white font-medium rounded-lg transition-colors duration-200 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Previous
            </button>
          </div>
        </div>
      )}

      {/* Emoji Picker Modal */}
      {emojiPickerOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-96 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Select Emoji</h3>
              <button
                onClick={() => setEmojiPickerOpen(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <MdClose size={20} />
              </button>
            </div>
            <div className="grid grid-cols-8 gap-2">
              {emojiList.map((emoji, index) => (
                <button
                  key={index}
                  onClick={() => selectEmoji(emoji)}
                  className="text-2xl p-2 hover:bg-gray-100 rounded"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddIngredient;

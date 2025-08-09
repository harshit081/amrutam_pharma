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

  // const handlePlantPartChange = (index, field, value) => {
  //   setFormData(prev => ({
  //     ...prev,
  //     plantParts: prev.plantParts.map((item, i) => 
  //       i === index ? { ...item, [field]: value } : item
  //     )
  //   }));
  // };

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

  const closeEmojiPicker = () => {
    setEmojiPickerOpen(false);
    setSelectedEmojiIndex(null);
  };

  const removeArrayItem = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const addArrayItem = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: field === 'emojis' 
        ? [...prev[field], { emoji: '', description: '' }]
        : field === 'importantFormulations'
        ? [...prev[field], { icon: null, description: '' }]
        : field === 'plantParts'
        ? [...prev[field], { part: '', description: '' }]
        : [...prev[field], '']
    }));
  };

  const handleSave = () => {
    // TODO: Implement API call to save/update ingredient data
    console.log('Form data to save:', formData);
  };

  const handleNext = () => {
    // TODO: Implement API call to save/update ingredient data
    console.log('Form data to save and proceed:', formData);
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
      <Breadcrumb items={breadcrumbItems} />

      {/* Step Progress */}
      <div className="flex items-center justify-center mb-8">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium ${
                  step.number <= currentStep
                    ? 'bg-hunter-green text-amrutam-white'
                    : 'bg-pale-gray text-paynes-gray'
                }`}
              >
                {step.number.toString().padStart(2, '0')}
              </div>
              <span
                className={`mt-2 text-sm font-medium ${
                  step.number <= currentStep ? 'text-hunter-green' : 'text-light-gray'
                }`}
              >
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-24 h-0.5 mx-4 ${
                  step.number < currentStep ? 'bg-hunter-green' : 'bg-pale-gray'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form Content */}
      {currentStep === 1 && (
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-paynes-gray mb-8">General Information</h2>
          
          {/* Three Input Fields Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-paynes-gray mb-2">
                Ingredient Name*
              </label>
              <input
                type="text"
                name="ingredientName"
                value={formData.ingredientName}
                onChange={handleInputChange}
                placeholder="Label"
                className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-paynes-gray mb-2">
                Scientific Name*
              </label>
              <input
                type="text"
                name="scientificName"
                value={formData.scientificName}
                onChange={handleInputChange}
                placeholder="Label"
                className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-paynes-gray mb-2">
                Sanskrit Name*
              </label>
              <input
                type="text"
                name="sanskritName"
                value={formData.sanskritName}
                onChange={handleInputChange}
                placeholder="Label"
                className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
              />
            </div>
          </div>

          {/* Description Field */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-paynes-gray mb-2">
              Ingredient Name*
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="description. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been."
              rows={4}
              className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent resize-none"
            />
          </div>

          {/* Image Upload */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-paynes-gray mb-4">
              Upload Image
            </label>
            {formData.image ? (
              <div className="border-2 border-dashed border-pale-gray rounded-lg p-4 bg-white-smoke">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-hunter-green">
                    Selected: {formData.image.name}
                  </p>
                  <button
                    onClick={() => setFormData(prev => ({ ...prev, image: null }))}
                    className="p-2 text-light-gray hover:text-red-500 transition-colors"
                  >
                    <MdClose size={20} />
                  </button>
                </div>
                <div className="flex justify-center">
                  <img
                    src={URL.createObjectURL(formData.image)}
                    alt="Preview"
                    className="max-w-full max-h-64 object-contain rounded-lg shadow-md"
                  />
                </div>
                <div className="mt-4 text-center">
                  <input
                    type="file"
                    id="imageUpload"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="imageUpload"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-hunter-green hover:bg-hunter-green/90 text-amrutam-white font-medium rounded-lg cursor-pointer transition-colors duration-200"
                  >
                    <MdCloudUpload size={16} />
                    Change Image
                  </label>
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-pale-gray rounded-lg p-12 text-center bg-white-smoke">
                <input
                  type="file"
                  id="imageUpload"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <label htmlFor="imageUpload" className="cursor-pointer">
                  <MdCloudUpload className="w-16 h-16 text-light-gray mx-auto mb-4" />
                  <p className="text-lg font-medium text-paynes-gray">Upload Image</p>
                </label>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={handleSave}
              className="px-8 py-3 bg-hunter-green hover:bg-hunter-green/90 text-amrutam-white font-medium rounded-lg transition-colors duration-200"
            >
              Save
            </button>
            <button
              onClick={handleNext}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Benefits Step */}
      {currentStep === 2 && (
        <div className="max-w-4xl mx-auto">
          
          {/* Why To Use Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-paynes-gray mb-4">Why To Use?</h3>
            {formData.whyToUse.map((item, index) => (
              <div key={index} className="flex items-center gap-3 mb-3">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleArrayChange('whyToUse', index, e.target.value)}
                  placeholder="Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been."
                  className="flex-1 px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
                />
                <button
                  onClick={() => removeArrayItem('whyToUse', index)}
                  className="p-2 text-light-gray hover:text-red-500 transition-colors"
                >
                  <MdClose size={20} />
                </button>
              </div>
            ))}
            <button
              onClick={() => addArrayItem('whyToUse')}
              className="text-hunter-green hover:text-hunter-green/80 font-medium text-sm flex items-center gap-1"
            >
              <MdAdd size={16} />
              Add Another Items
            </button>
          </div>

          {/* Prakriti Impact Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-paynes-gray mb-4">Prakriti Impact</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Vata */}
              <div>
                <label className="block text-sm font-semibold text-paynes-gray mb-2">
                  Vata*
                </label>
                <select
                  value={formData.prakritiImpact.vata}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'vata', e.target.value)}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
                >
                  <option value="">Select</option>
                  <option value="balanced">Balanced</option>
                  <option value="vitally-increasing">Vitally Increasing</option>
                  <option value="unbalanced">Unbalanced</option>
                  <option value="aggravate">Aggravate</option>
                </select>
              </div>

              {/* Kapha */}
              <div>
                <label className="block text-sm font-semibold text-paynes-gray mb-2">
                  Kapha*
                </label>
                <select
                  value={formData.prakritiImpact.kapha}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'kapha', e.target.value)}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
                >
                  <option value="">Select</option>
                  <option value="balanced">Balanced</option>
                  <option value="vitally-increasing">Vitally Increasing</option>
                  <option value="unbalanced">Unbalanced</option>
                  <option value="aggravate">Aggravate</option>
                </select>
              </div>

              {/* Pitta */}
              <div>
                <label className="block text-sm font-semibold text-paynes-gray mb-2">
                  Pitta*
                </label>
                <select
                  value={formData.prakritiImpact.pitta}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'pitta', e.target.value)}
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
                >
                  <option value="">Select</option>
                  <option value="balanced">Balanced</option>
                  <option value="vitally-increasing">Vitally Increasing</option>
                  <option value="unbalanced">Unbalanced</option>
                  <option value="aggravate">Aggravate</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Vata Reason */}
              <div>
                <label className="block text-sm font-semibold text-paynes-gray mb-2">
                  Vata Reason
                </label>
                <textarea
                  value={formData.prakritiImpact.vataReason}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'vataReason', e.target.value)}
                  placeholder="Type here..."
                  rows={1}
                  className="w-full h-auto px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent resize-none"
                />
              </div>

              {/* Kapha Reason */}
              <div>
                <label className="block text-sm font-semibold text-paynes-gray mb-2">
                  Kapha Reason
                </label>
                <textarea
                  value={formData.prakritiImpact.kaphaReason}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'kaphaReason', e.target.value)}
                  placeholder="Type here..."
                  rows={1}
                  className="w-full h-auto px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent resize-none"
                />
              </div>

              {/* Pitta Reason */}
              <div>
                <label className="block text-sm font-semibold text-paynes-gray mb-2">
                  Pitta Reason
                </label>
                <textarea
                  value={formData.prakritiImpact.pittaReason}
                  onChange={(e) => handleNestedChange('prakritiImpact', 'pittaReason', e.target.value)}
                  placeholder="Type here..."
                  rows={1}
                  className="w-full h-auto px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent resize-none"
                />
              </div>
            </div>
          </div>

          {/* Emoji Benefits Section */}
          <div className="mb-8">
            {formData.emojis.map((emojiItem, index) => (
              <div key={index} className="flex items-center gap-3 mb-3">
                <div 
                  className="w-32 h-12 rounded-lg flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity border-2 border-dashed"
                  style={{ backgroundColor: 'rgba(157, 178, 157, 0.8)', borderColor: 'rgba(157, 178, 157, 0.8)' }}
                  onClick={() => openEmojiPicker(index)}
                >
                  {emojiItem.emoji ? (
                    <span className="text-lg text-black">{emojiItem.emoji}</span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-lg text-black">☺</span>
                      <span className="text-sm font-medium text-black whitespace-nowrap">Add Emoji</span>
                    </div>
                  )}
                </div>
                <input
                  type="text"
                  value={emojiItem.description}
                  onChange={(e) => handleEmojiChange(index, 'description', e.target.value)}
                  placeholder="Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been."
                  className="flex-1 px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
                />
                <button
                  onClick={() => removeArrayItem('emojis', index)}
                  className="p-2 text-light-gray hover:text-red-500 transition-colors"
                >
                  <MdClose size={20} />
                </button>
              </div>
            ))}
            <button
              onClick={() => addArrayItem('emojis')}
              className="text-hunter-green hover:text-hunter-green/80 font-medium text-sm flex items-center gap-1"
            >
              <MdAdd size={16} />
              Add Another Items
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
            <button
              onClick={handleSave}
              className="px-8 py-3 bg-hunter-green hover:bg-hunter-green/90 text-amrutam-white font-medium rounded-lg transition-colors duration-200"
            >
              Save
            </button>
            <button
              onClick={handleNext}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Properties Step */}
      {currentStep === 3 && (
        <div className="max-w-4xl mx-auto">
          
          {/* Ayurvedic Properties Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-black mb-4">Ayurvedic Properties</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-6">
              {/* Rasa */}
              <div>
                <label className="block text-sm font-semibold text-paynes-gray mb-2">
                  Rasa*
                </label>
                <input
                  type="text"
                  value={formData.ayurvedicProperties.rasa}
                  onChange={(e) => handleNestedChange('ayurvedicProperties', 'rasa', e.target.value)}
                  placeholder="Type here..."
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
                />
              </div>

              {/* Guna */}
              <div>
                <label className="block text-sm font-semibold text-paynes-gray mb-2">
                  Guna*
                </label>
                <input
                  type="text"
                  value={formData.ayurvedicProperties.guna}
                  onChange={(e) => handleNestedChange('ayurvedicProperties', 'guna', e.target.value)}
                  placeholder="Type here..."
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
                />
              </div>

              {/* Veerya */}
              <div>
                <label className="block text-sm font-semibold text-paynes-gray mb-2">
                  Veerya*
                </label>
                <input
                  type="text"
                  value={formData.ayurvedicProperties.veerya}
                  onChange={(e) => handleNestedChange('ayurvedicProperties', 'veerya', e.target.value)}
                  placeholder="Type here..."
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
                />
              </div>

              {/* Vipaka */}
              <div>
                <label className="block text-sm font-semibold text-paynes-gray mb-2">
                  Vipaka*
                </label>
                <input
                  type="text"
                  value={formData.ayurvedicProperties.vipaka}
                  onChange={(e) => handleNestedChange('ayurvedicProperties', 'vipaka', e.target.value)}
                  placeholder="Type here..."
                  className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Important Formulations Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-black mb-4">Important Formulations</h3>
            {formData.importantFormulations.map((formulation, index) => (
              <div key={index} className="flex items-center gap-3 mb-3">
                <div className="flex items-center">
                  <input
                    type="file"
                    id={`formulationIcon-${index}`}
                    accept="image/*"
                    onChange={(e) => handleFormulationIconUpload(index, e.target.files[0])}
                    className="hidden"
                  />
                  <label
                    htmlFor={`formulationIcon-${index}`}
                    className="w-32 h-12 rounded-lg flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity border-2 border-dashed"
                    style={{ backgroundColor: 'rgba(157, 178, 157, 0.8)', borderColor: 'rgba(157, 178, 157, 0.8)' }}
                  >
                    {formulation.icon ? (
                      <img
                        src={URL.createObjectURL(formulation.icon)}
                        alt="Formulation"
                        className="w-8 h-8 object-cover rounded"
                      />
                    ) : (
                      <div className="flex items-center gap-2">
                        <MdImage className="w-5 h-5 text-black" />
                        <span className="text-sm font-medium text-black whitespace-nowrap">Upload Icon</span>
                      </div>
                    )}
                  </label>
                </div>
                <input
                  type="text"
                  value={formulation.description}
                  onChange={(e) => handleFormulationChange(index, 'description', e.target.value)}
                  placeholder="Lorem Ipsum"
                  className="flex-1 px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent"
                />
                <button
                  onClick={() => removeArrayItem('importantFormulations', index)}
                  className="p-2 text-light-gray hover:text-red-500 transition-colors"
                >
                  <MdClose size={20} />
                </button>
              </div>
            ))}
            <button
              onClick={() => addArrayItem('importantFormulations')}
              className="text-hunter-green hover:text-hunter-green/80 font-medium text-sm flex items-center gap-1"
            >
              <MdAdd size={16} />
              Add Another Items
            </button>
          </div>

          {/* Therapeutic Uses Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-black mb-4">Therapeutic Uses</h3>
            {formData.therapeuticUses.map((use, index) => (
              <div key={index} className="flex items-start gap-3 mb-3">
                <textarea
                  value={use}
                  onChange={(e) => handleArrayChange('therapeuticUses', index, e.target.value)}
                  placeholder="Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been."
                  rows={2}
                  className="flex-1 px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent resize-none"
                />
                <button
                  onClick={() => removeArrayItem('therapeuticUses', index)}
                  className="p-2 text-light-gray hover:text-red-500 transition-colors mt-1"
                >
                  <MdClose size={20} />
                </button>
              </div>
            ))}
            <button
              onClick={() => addArrayItem('therapeuticUses')}
              className="text-hunter-green hover:text-hunter-green/80 font-medium text-sm flex items-center gap-1"
            >
              <MdAdd size={16} />
              Add Another Items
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
            <button
              onClick={handleSave}
              className="px-8 py-3 bg-hunter-green hover:bg-hunter-green/90 text-amrutam-white font-medium rounded-lg transition-colors duration-200"
            >
              Save
            </button>
            <button
              onClick={handleNext}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Other Step */}
      {currentStep === 4 && (
        <div className="max-w-4xl mx-auto">
          
          {/* Plant Parts And Its Purpose Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-black mb-4">Plant Parts And Its Purpose</h3>
            
            {/* Input Form */}
            <div className="border border-pale-gray rounded-lg p-4 mb-4">
              <div className="grid grid-cols-12 gap-3 mb-4">
                <div className="col-span-3">
                  <label className="block text-sm font-semibold text-paynes-gray mb-2">
                    Plant Part*
                  </label>
                  <select
                    value={formData.currentPlantPart?.part || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      currentPlantPart: { ...prev.currentPlantPart, part: e.target.value }
                    }))}
                    className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent bg-white appearance-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                      backgroundPosition: 'right 0.75rem center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '1.5em 1.5em'
                    }}
                  >
                    <option value="">Select</option>
                    <option value="leaf">Leaf</option>
                    <option value="root">Root</option>
                    <option value="root-bark">Root Bark</option>
                    <option value="bark">Bark</option>
                    <option value="fruits">Fruits</option>
                    <option value="juice-extract">Juice/Extract</option>
                    <option value="pulp">Pulp</option>
                    <option value="flowers">Flowers</option>
                    <option value="seeds">Seeds</option>
                    <option value="stems">Stems</option>
                    <option value="whole-plant">Whole Plant</option>
                  </select>
                </div>
                <div className="col-span-9">
                  <label className="block text-sm font-semibold text-paynes-gray mb-2">
                    Description*
                  </label>
                  <textarea
                    value={formData.currentPlantPart?.description || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      currentPlantPart: { ...prev.currentPlantPart, description: e.target.value }
                    }))}
                    placeholder="Type here..."
                    rows={1}
                    className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent resize-none"
                  />
                </div>
              </div>

              {/* Add Button Row */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    if (formData.currentPlantPart?.part && formData.currentPlantPart?.description) {
                      setFormData(prev => ({
                        ...prev,
                        plantParts: [...prev.plantParts, { 
                          part: prev.currentPlantPart.part, 
                          description: prev.currentPlantPart.description 
                        }],
                        currentPlantPart: { part: '', description: '' }
                      }));
                    }
                  }}
                  disabled={!formData.currentPlantPart?.part || !formData.currentPlantPart?.description}
                  className="px-6 py-2 bg-hunter-green hover:bg-hunter-green/90 disabled:bg-gray-300 disabled:cursor-not-allowed text-amrutam-white font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
                >
                  <MdAdd size={16} />
                  Add
                </button>
                <button
                  onClick={() => setFormData(prev => ({
                    ...prev,
                    currentPlantPart: { part: '', description: '' }
                  }))}
                  className="p-2 text-light-gray hover:text-red-500 transition-colors"
                >
                  <MdClose size={20} />
                </button>
              </div>
            </div>

            {/* Added Plant Parts List */}
            {formData.plantParts.length > 0 && (
              <div className="border border-pale-gray rounded-lg overflow-hidden">
                <div className="grid grid-cols-12 gap-3 p-4 bg-gray-50 border-b border-pale-gray text-base font-semibold text-black">
                  <div className="col-span-3">Type</div>
                  <div className="col-span-9">Description</div>
                </div>
                {formData.plantParts.map((plantPart, index) => (
                  <div key={index} className="grid grid-cols-12 gap-3 p-4 border-b border-pale-gray last:border-b-0 hover:bg-gray-25 transition-colors">
                    <div className="col-span-3 font-medium text-black capitalize text-base">
                      {plantPart.part.replace('-', ' ')}
                    </div>
                    <div className="col-span-8 text-black text-base">
                      {plantPart.description}
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button
                        onClick={() => removeArrayItem('plantParts', index)}
                        className="p-1 text-light-gray hover:text-red-500 transition-colors"
                      >
                        <MdClose size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Best Combined With Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-black mb-4">Best Combined With</h3>
            <textarea
              value={formData.bestCombinedWith}
              onChange={(e) => handleInputChange(e)}
              name="bestCombinedWith"
              placeholder="Type here..."
              rows={4}
              className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent resize-none"
            />
          </div>

          {/* Geographical Locations Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-black mb-4">Geographical Locations</h3>
            <textarea
              value={formData.geographicalLocations}
              onChange={(e) => handleInputChange(e)}
              name="geographicalLocations"
              placeholder="Type here..."
              rows={4}
              className="w-full px-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-hunter-green focus:border-transparent resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Previous
            </button>
            <button
              onClick={handleSave}
              className="px-8 py-3 bg-hunter-green hover:bg-hunter-green/90 text-amrutam-white font-medium rounded-lg transition-colors duration-200"
            >
              Save
            </button>
            <button
              onClick={handleNext}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Overview Step */}
      {currentStep === 5 && (
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-paynes-gray mb-8">Overview</h2>

          {/* General Information Section */}
          <div className="bg-white border border-pale-gray rounded-lg p-6 mb-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">General Information</h3>
            
            {/* Image Display */}
            {formData.image && (
              <div className="flex justify-center mb-6">
                <img
                  src={URL.createObjectURL(formData.image)}
                  alt="Ingredient"
                  className="w-64 h-48 object-cover rounded-lg border border-pale-gray"
                />
              </div>
            )}

            {/* Ingredient Details */}
            <div className="text-center mb-4">
              <h4 className="text-xl font-bold text-black mb-2">
                {formData.ingredientName || 'Ingredient Name'} - {formData.scientificName || 'Scientific Name'} 
                {formData.sanskritName && (
                  <span className="text-base font-normal text-gray-600"> (Sanskrit - {formData.sanskritName})</span>
                )}
              </h4>
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-white border border-pale-gray rounded-lg p-6 mb-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Description</h3>
            <p className="text-black text-justify leading-relaxed">
              {formData.description || 'No description provided'}
            </p>
          </div>

          {/* Why Ingredient Section */}
          <div className="bg-white border border-pale-gray rounded-lg p-6 mb-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Why {formData.ingredientName || 'Ingredient'} ?</h3>
            {formData.whyToUse.some(item => item.trim()) ? (
              <ul className="space-y-2">
                {formData.whyToUse.filter(item => item.trim()).map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-black mr-2">•</span>
                    <span className="text-black">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-black">No reasons provided</p>
            )}
          </div>

          {/* Prakriti Impact Section */}
          <div className="bg-white border border-pale-gray rounded-lg p-6 mb-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Prakriti Impact</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="text-black mr-2">•</span>
                <span className="text-black">
                  <strong>Vata</strong> - {formData.prakritiImpact.vata || 'Not selected'} - {formData.prakritiImpact.vataReason || 'none'}
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-black mr-2">•</span>
                <span className="text-black">
                  <strong>Kapha</strong> - {formData.prakritiImpact.kapha || 'Not selected'} - {formData.prakritiImpact.kaphaReason || 'none'}
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-black mr-2">•</span>
                <span className="text-black">
                  <strong>Pitta</strong> - {formData.prakritiImpact.pitta || 'Not selected'} - {formData.prakritiImpact.pittaReason || 'none'}
                </span>
              </li>
            </ul>
          </div>

          {/* Benefits Section */}
          <div className="bg-white border border-pale-gray rounded-lg p-6 mb-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Benefits</h3>
            {formData.emojis.some(item => item.emoji && item.description) ? (
              <div className="space-y-3">
                {formData.emojis.filter(item => item.emoji && item.description).map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="text-black">{item.description}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-black">No benefits provided</p>
            )}
          </div>

          {/* Ayurvedic Properties Section */}
          <div className="bg-white border border-pale-gray rounded-lg p-6 mb-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Ayurvedic Properties</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="text-black mr-2">•</span>
                <span className="text-black"><strong>Rasa</strong> - {formData.ayurvedicProperties.rasa || 'Not provided'}</span>
              </li>
              <li className="flex items-start">
                <span className="text-black mr-2">•</span>
                <span className="text-black"><strong>Veerya</strong> - {formData.ayurvedicProperties.veerya || 'Not provided'}</span>
              </li>
              <li className="flex items-start">
                <span className="text-black mr-2">•</span>
                <span className="text-black"><strong>Guna</strong> - {formData.ayurvedicProperties.guna || 'Not provided'}</span>
              </li>
              <li className="flex items-start">
                <span className="text-black mr-2">•</span>
                <span className="text-black"><strong>Vipaka</strong> - {formData.ayurvedicProperties.vipaka || 'Not provided'}</span>
              </li>
            </ul>
          </div>

          {/* Important Formulations Section */}
          <div className="bg-white border border-pale-gray rounded-lg p-6 mb-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Important Formulations</h3>
            {formData.importantFormulations.some(item => item.description) ? (
              <div className="space-y-3">
                {formData.importantFormulations.filter(item => item.description).map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    {item.icon ? (
                      <img
                        src={URL.createObjectURL(item.icon)}
                        alt="Formulation"
                        className="w-8 h-8 object-cover rounded"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                        <span className="text-xs">📋</span>
                      </div>
                    )}
                    <span className="text-black">{item.description}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-black">No formulations provided</p>
            )}
          </div>

          {/* Therapeutic Uses Section */}
          <div className="bg-white border border-pale-gray rounded-lg p-6 mb-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Therapeutic Uses</h3>
            {formData.therapeuticUses.some(item => item.trim()) ? (
              <ul className="space-y-2">
                {formData.therapeuticUses.filter(item => item.trim()).map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-black mr-2">•</span>
                    <span className="text-black">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-black">No therapeutic uses provided</p>
            )}
          </div>

          {/* Plant Parts Section */}
          <div className="bg-white border border-pale-gray rounded-lg p-6 mb-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Plant Parts and Its Purpose</h3>
            {formData.plantParts.length > 0 ? (
              <ul className="space-y-2">
                {formData.plantParts.map((part, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-black mr-2">•</span>
                    <span className="text-black">
                      <strong className="capitalize">{part.part.replace('-', ' ')}</strong> - {part.description}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-black">No plant parts provided</p>
            )}
          </div>

          {/* Best Combined With Section */}
          <div className="bg-white border border-pale-gray rounded-lg p-6 mb-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Best Combined With</h3>
            <p className="text-black">
              {formData.bestCombinedWith || 'No combinations provided'}
            </p>
          </div>

          {/* Geographical Locations Section */}
          <div className="bg-white border border-pale-gray rounded-lg p-6 mb-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Geographical Locations</h3>
            <p className="text-black">
              {formData.geographicalLocations || 'No geographical locations provided'}
            </p>
          </div>

          {/* Error Message */}
          {submitError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-600 text-sm">{submitError}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Previous
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-8 py-3 bg-hunter-green hover:bg-hunter-green/90 disabled:bg-gray-400 disabled:cursor-not-allowed text-amrutam-white font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-amrutam-white border-t-transparent rounded-full animate-spin"></div>
                  Submitting...
                </>
              ) : (
                'Submit Ingredient'
              )}
            </button>
          </div>
        </div>
      )}

      {/* Placeholder for step > 5 */}
      {currentStep > 5 && (
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-paynes-gray mb-8">
            {steps[currentStep - 1]?.title || 'Unknown Step'}
          </h2>
          <p className="text-light-gray mb-8">
            This step is not yet implemented. Please go back to step 1 to see the complete form.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-8 py-3 border border-pale-gray hover:bg-white-smoke text-paynes-gray font-medium rounded-lg transition-colors duration-200"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentStep(1)}
              className="px-8 py-3 bg-hunter-green hover:bg-hunter-green/90 text-amrutam-white font-medium rounded-lg transition-colors duration-200"
            >
              Go Back to Step 1
            </button>
          </div>
        </div>
      )}
      
      {/* Emoji Picker Popup */}
      {emojiPickerOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-96 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-paynes-gray">Choose an Emoji</h3>
              <button
                onClick={closeEmojiPicker}
                className="text-light-gray hover:text-paynes-gray transition-colors"
              >
                <MdClose size={24} />
              </button>
            </div>
            <div className="grid grid-cols-8 gap-2">
              {emojiList.map((emoji, index) => (
                <button
                  key={index}
                  onClick={() => selectEmoji(emoji)}
                  className="p-2 text-2xl hover:bg-pale-gray rounded-lg transition-colors flex items-center justify-center aspect-square"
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

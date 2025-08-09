import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { MdAdd, MdEdit, MdDelete, MdSearch } from 'react-icons/md';

const IngredientsList = () => {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const breadcrumbItems = ['Ingredients'];

  useEffect(() => {
    fetchIngredients();
  }, []);

  const fetchIngredients = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await fetch('http://localhost:5000/api/ingredients', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const result = await response.json();
        console.log('API Response:', result); // Debug log
        
        // Handle both direct array and nested data structure
        let ingredientsData = [];
        if (Array.isArray(result)) {
          ingredientsData = result;
        } else if (result.success && Array.isArray(result.data)) {
          ingredientsData = result.data;
        } else if (result.data && Array.isArray(result.data)) {
          ingredientsData = result.data;
        }
        
        console.log('Processed ingredients:', ingredientsData); // Debug log
        setIngredients(ingredientsData);
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to fetch ingredients');
        setIngredients([]); // Set empty array on error
      }
    } catch (error) {
      console.error('Fetch error:', error);
      setError('Network error. Please try again.');
      setIngredients([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this ingredient?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/ingredients/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setIngredients(ingredients.filter(ingredient => ingredient._id !== id));
        alert('Ingredient deleted successfully');
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Failed to delete ingredient');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Network error. Please try again.');
    }
  };

  const filteredIngredients = Array.isArray(ingredients) ? ingredients.filter(ingredient =>
    ingredient.ingredientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ingredient.scientificName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ingredient.sanskritName?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  console.log('Component state:', { 
    loading, 
    error, 
    ingredientsCount: ingredients.length, 
    filteredCount: filteredIngredients.length,
    ingredients: ingredients.slice(0, 2) // First 2 ingredients for debugging
  });

  if (loading) {
    return (
      <div>
        <div className="mb-8">
          <Breadcrumb items={breadcrumbItems} />
        </div>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-hunter-green mx-auto"></div>
          <p className="text-light-gray mt-4">Loading ingredients...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mb-8">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-paynes-gray">Ingredients</h1>
          <p className="text-light-gray mt-2">Manage Ayurvedic ingredients in the database</p>
        </div>
        <button
          onClick={() => navigate('/ingredients/add')}
          className="flex items-center px-6 py-3 bg-hunter-green text-white rounded-lg hover:bg-hunter-green/90 transition-colors duration-200"
        >
          <MdAdd className="mr-2" size={20} />
          Add Ingredient
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-pale-gray p-6 mb-8">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <MdSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-light-gray" size={20} />
            <input
              type="text"
              placeholder="Search by ingredient name, scientific name, or Sanskrit name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-pale-gray rounded-lg focus:outline-none focus:border-hunter-green"
            />
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Debug Info - Remove this after fixing */}
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-blue-700 text-sm">
          Debug: {ingredients.length} ingredients loaded, {filteredIngredients.length} after filtering
        </p>
      </div>

      {/* Ingredients List */}
      <div className="bg-white rounded-lg shadow-sm border border-pale-gray">
        {filteredIngredients.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-light-gray">
              {searchTerm ? 'No ingredients found matching your search.' : 'No ingredients found. Add your first ingredient!'}
            </p>
            {!searchTerm && (
              <button
                onClick={() => navigate('/ingredients/add')}
                className="mt-4 px-6 py-3 bg-hunter-green text-white rounded-lg hover:bg-hunter-green/90 transition-colors duration-200"
              >
                Add First Ingredient
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white-smoke">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-paynes-gray">Image</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-paynes-gray">Ingredient Name</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-paynes-gray">Scientific Name</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-paynes-gray">Sanskrit Name</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-paynes-gray">Properties</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-paynes-gray">Created</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-paynes-gray">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredIngredients.map((ingredient, index) => (
                  <tr key={ingredient._id} className={index % 2 === 0 ? 'bg-white' : 'bg-white-smoke'}>
                    <td className="px-6 py-4">
                      {ingredient.image ? (
                        <img
                          src={`http://localhost:5000${ingredient.image}`}
                          alt={ingredient.ingredientName}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-pale-gray rounded-lg flex items-center justify-center">
                          <span className="text-xs text-light-gray">No Image</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-paynes-gray">{ingredient.ingredientName}</div>
                      {ingredient.description && (
                        <div className="text-sm text-light-gray mt-1 truncate max-w-xs">
                          {ingredient.description}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-light-gray">
                      {ingredient.scientificName || '-'}
                    </td>
                    <td className="px-6 py-4 text-light-gray">
                      {ingredient.sanskritName || '-'}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        {ingredient.ayurvedicProperties?.rasa && (
                          <div><span className="font-medium">Rasa:</span> {ingredient.ayurvedicProperties.rasa}</div>
                        )}
                        {ingredient.ayurvedicProperties?.veerya && (
                          <div><span className="font-medium">Veerya:</span> {ingredient.ayurvedicProperties.veerya}</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-light-gray text-sm">
                      {new Date(ingredient.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => navigate(`/ingredients/edit/${ingredient._id}`)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                          title="Edit"
                        >
                          <MdEdit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(ingredient._id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                          title="Delete"
                        >
                          <MdDelete size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Results Count */}
      {filteredIngredients.length > 0 && (
        <div className="mt-6 text-center text-light-gray">
          Showing {filteredIngredients.length} of {ingredients.length} ingredients
        </div>
      )}
    </div>
  );
};

export default IngredientsList;

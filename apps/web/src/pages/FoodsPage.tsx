import { useAppState } from '../context/AppStateContext';
import { parseNumber } from '../lib/core';

export default function FoodsPage() {
  const { eventData, foods, setFoods } = useAppState();

  const updateFood = (id: number, field: 'name' | 'quantityPerPerson' | 'unit' | 'unitPrice', value: string | number) => {
    setFoods(prev => prev.map(food => 
      food.id === id ? { ...food, [field]: value } : food
    ));
  };

  const removeFood = (id: number) => {
    setFoods(prev => prev.filter(food => food.id !== id));
  };

  const addNewFood = () => {
    const newId = Math.max(...foods.map(f => f.id), 0) + 1;
    setFoods(prev => [...prev, { 
      id: newId, 
      name: '', 
      quantityPerPerson: 0, 
      unit: 'kg', 
      unitPrice: 0, 
      total: '' 
    }]);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const calculateTotal = (food: any) => {
    const quantity = parseNumber(food.quantityPerPerson) * eventData.guests;
    const total = quantity * parseNumber(food.unitPrice);
    return { quantity, total };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-400 mb-1">🍽️ Alimentos</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">Configure os alimentos necessários para o evento</p>
      </div>

      {/* Informações do Evento */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 p-4 rounded-lg border border-emerald-200 dark:border-gray-600">
        <h3 className="text-lg font-semibold text-emerald-800 dark:text-emerald-400 mb-3 flex items-center">
          <span className="text-lg mr-2">📊</span>
          Informações do Evento
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-white dark:bg-gray-600 p-3 rounded-md">
            <div className="text-xs text-gray-600 dark:text-gray-300">Quantidade de Convidados</div>
            <div className="font-semibold text-sm text-gray-900 dark:text-white">{eventData.guests} pessoas</div>
          </div>
          <div className="bg-white dark:bg-gray-600 p-3 rounded-md">
            <div className="text-xs text-gray-600 dark:text-gray-300">Duração do Evento</div>
            <div className="font-semibold text-sm text-gray-900 dark:text-white">{eventData.duration} horas</div>
          </div>
        </div>
      </div>

      {/* Botão Adicionar */}
      <div className="flex justify-end">
        <button 
          onClick={addNewFood}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md flex items-center text-sm font-medium transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Adicionar Alimento
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {foods.map((food) => {
          const { quantity, total } = calculateTotal(food);
          return (
            <div key={food.id} className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg border border-gray-200 dark:border-gray-600 relative">
              <button 
                onClick={() => removeFood(food.id)}
                className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors"
                title="Remover alimento"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Nome do Alimento</label>
                  <input
                    type="text"
                    value={food.name}
                    onChange={(e) => updateFood(food.id, 'name', e.target.value)}
                    className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="Nome do alimento"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Quantidade por Pessoa</label>
                    <input
                      type="number"
                      step="0.001"
                      value={food.quantityPerPerson}
                      onChange={(e) => updateFood(food.id, 'quantityPerPerson', Number(e.target.value))}
                      className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                      min="0"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Unidade</label>
                    <select
                      value={food.unit}
                      onChange={(e) => updateFood(food.id, 'unit', e.target.value)}
                      className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="kg">kg</option>
                      <option value="g">g</option>
                      <option value="L">L</option>
                      <option value="ml">ml</option>
                      <option value="unidade">unidade</option>
                      <option value="pacote">pacote</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Preço por Unidade (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={food.unitPrice}
                    onChange={(e) => updateFood(food.id, 'unitPrice', Number(e.target.value))}
                    className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                    min="0"
                  />
                </div>
                
                <div className="bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded-md space-y-1">
                  <div className="text-xs text-emerald-700 dark:text-emerald-300">
                    Quantidade Total: {quantity.toFixed(3)} {food.unit}
                  </div>
                  <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                    Total: {formatCurrency(total)}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
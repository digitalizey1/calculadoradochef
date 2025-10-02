import { useAppState } from '../context/AppStateContext';
import { parseNumber } from '../lib/core';

export default function OperationalPage() {
  const { eventData, confectionery, setConfectionery, fixedCosts, setFixedCosts, profitMargin, setProfitMargin, contingency, setContingency } = useAppState();

  const updateConfectionery = (id: number, field: 'name' | 'quantity' | 'unit' | 'unitPrice', value: string | number) => {
    setConfectionery(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const removeConfectionery = (id: number) => {
    setConfectionery(prev => prev.filter(item => item.id !== id));
  };

  const addNewConfectionery = () => {
    const newId = Math.max(...confectionery.map(c => c.id), 0) + 1;
    setConfectionery(prev => [...prev, { 
      id: newId, 
      name: '', 
      quantity: 0, 
      unit: 'unidade', 
      unitPrice: 0, 
      total: '' 
    }]);
  };

  const onFixedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFixedCosts(prev => ({ ...prev, [name]: value === '' ? '' : Number(value) }));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const calculateConfectioneryTotal = (item: any) => {
    const quantity = parseNumber(item.quantity);
    const total = quantity * parseNumber(item.unitPrice);
    return { quantity, total };
  };

  const totalConfectionery = confectionery.reduce((sum, item) => {
    const { total } = calculateConfectioneryTotal(item);
    return sum + total;
  }, 0);

  const totalFixedCosts = Object.values(fixedCosts).reduce((sum, cost) => sum + parseNumber(cost), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-400 mb-1">🍰 Itens Operacionais</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">Configure itens operacionais e custos fixos</p>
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

      {/* Confeitaria */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center">
            <span className="text-lg mr-2">🍰</span>
            Confeitaria
          </h3>
          <button 
            onClick={addNewConfectionery}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded-md flex items-center text-xs font-medium transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Adicionar
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {confectionery.map((item) => {
            const { quantity, total } = calculateConfectioneryTotal(item);
            return (
              <div key={item.id} className="bg-gray-50 dark:bg-gray-700 p-3 rounded-md border border-gray-200 dark:border-gray-600 relative">
                <button 
                  onClick={() => removeConfectionery(item.id)}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors"
                  title="Remover item"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                
                <div className="space-y-2 pr-6">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Nome do Item</label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updateConfectionery(item.id, 'name', e.target.value)}
                      className="w-full p-2 text-xs border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="Nome do item"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Quantidade</label>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateConfectionery(item.id, 'quantity', Number(e.target.value))}
                        className="w-full p-2 text-xs border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                        min="0"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Unidade</label>
                      <select
                        value={item.unit}
                        onChange={(e) => updateConfectionery(item.id, 'unit', e.target.value)}
                        className="w-full p-2 text-xs border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                      >
                        <option value="unidade">unidade</option>
                        <option value="kg">kg</option>
                        <option value="g">g</option>
                        <option value="L">L</option>
                        <option value="ml">ml</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Preço por Unidade (R$)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={item.unitPrice}
                      onChange={(e) => updateConfectionery(item.id, 'unitPrice', Number(e.target.value))}
                      className="w-full p-2 text-xs border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                      min="0"
                    />
                  </div>
                  
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded-md">
                    <div className="text-xs text-emerald-700 dark:text-emerald-300">
                      Total: {formatCurrency(total)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {confectionery.length > 0 && (
          <div className="mt-4 bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-md">
            <div className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">
              Total Confeitaria: {formatCurrency(totalConfectionery)}
            </div>
          </div>
        )}
      </div>

      {/* Custos Fixos */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
          <span className="text-lg mr-2">💰</span>
          Custos Fixos
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Aluguel da Cozinha</label>
            <input
              type="number"
              name="kitchenRent"
              value={fixedCosts.kitchenRent}
              onChange={onFixedChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
              placeholder="0,00"
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Seguro</label>
            <input
              type="number"
              name="insurance"
              value={fixedCosts.insurance}
              onChange={onFixedChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
              placeholder="0,00"
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Marketing</label>
            <input
              type="number"
              name="marketing"
              value={fixedCosts.marketing}
              onChange={onFixedChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
              placeholder="0,00"
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Visita Técnica</label>
            <input
              type="number"
              name="technicalVisit"
              value={fixedCosts.technicalVisit}
              onChange={onFixedChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
              placeholder="0,00"
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Transporte de Carga</label>
            <input
              type="number"
              name="transportLoading"
              value={fixedCosts.transportLoading}
              onChange={onFixedChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
              placeholder="0,00"
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Fretes</label>
            <input
              type="number"
              name="freights"
              value={fixedCosts.freights}
              onChange={onFixedChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
              placeholder="0,00"
            />
          </div>
        </div>
        
        <div className="mt-4 bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-md">
          <div className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">
            Total Custos Fixos: {formatCurrency(totalFixedCosts)}
          </div>
        </div>
      </div>

      {/* Margens */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
          <span className="text-lg mr-2">📈</span>
          Margens
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Margem de Lucro (%)</label>
            <input
              type="number"
              step="1"
              value={profitMargin * 100}
              onChange={(e) => setProfitMargin(parseNumber(e.target.value || 0) / 100)}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
              placeholder="30"
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Contingência (%)</label>
            <input
              type="number"
              step="1"
              value={contingency * 100}
              onChange={(e) => setContingency(parseNumber(e.target.value || 0) / 100)}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
              placeholder="10"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
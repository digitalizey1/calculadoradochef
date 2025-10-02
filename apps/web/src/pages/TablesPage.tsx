import { useAppState } from '../context/AppStateContext';
import { parseNumber } from '../lib/core';

export default function TablesPage() {
  const { eventData, thematicTables, setThematicTables } = useAppState();

  const updateTable = (tableId: number, field: 'name', value: string) => {
    setThematicTables(prev => prev.map(table => 
      table.id === tableId ? { ...table, [field]: value } : table
    ));
  };

  const updateTableItem = (tableId: number, itemId: number, field: 'name' | 'quantity' | 'unit' | 'unitPrice', value: string | number) => {
    setThematicTables(prev => prev.map(table => 
      table.id === tableId 
        ? {
            ...table,
            items: table.items.map(item => 
              item.id === itemId ? { ...item, [field]: value } : item
            )
          }
        : table
    ));
  };

  const removeTable = (id: number) => {
    setThematicTables(prev => prev.filter(table => table.id !== id));
  };

  const removeTableItem = (tableId: number, itemId: number) => {
    setThematicTables(prev => prev.map(table => 
      table.id === tableId 
        ? { ...table, items: table.items.filter(item => item.id !== itemId) }
        : table
    ));
  };

  const addNewTable = () => {
    const newId = Math.max(...thematicTables.map(t => t.id), 0) + 1;
    setThematicTables(prev => [...prev, { 
      id: newId, 
      name: '', 
      items: [] 
    }]);
  };

  const addNewTableItem = (tableId: number) => {
    setThematicTables(prev => prev.map(table => 
      table.id === tableId 
        ? {
            ...table,
            items: [
              ...table.items,
              { 
                id: Math.max(...table.items.map(i => i.id), 0) + 1, 
                name: '', 
                quantity: 0, 
                unit: 'kg', 
                unitPrice: 0, 
                total: '' 
              }
            ]
          }
        : table
    ));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const calculateItemTotal = (item: any) => {
    const quantity = parseNumber(item.quantity);
    const total = quantity * parseNumber(item.unitPrice);
    return { quantity, total };
  };

  const calculateTableTotal = (table: any) => {
    return table.items.reduce((sum: number, item: any) => {
      const { total } = calculateItemTotal(item);
      return sum + total;
    }, 0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-400 mb-1">🎨 Mesas Temáticas</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">Configure as mesas temáticas para o evento</p>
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

      {/* Botão Adicionar Mesa */}
      <div className="flex justify-end">
        <button 
          onClick={addNewTable}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md flex items-center text-sm font-medium transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Adicionar Mesa
        </button>
      </div>
      
      <div className="space-y-4">
        {thematicTables.map((table) => (
          <div key={table.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome da Mesa</label>
                <input
                  type="text"
                  value={table.name}
                  onChange={(e) => updateTable(table.id, 'name', e.target.value)}
                  className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="Nome da mesa temática"
                />
              </div>
              <button 
                onClick={() => removeTable(table.id)}
                className="ml-3 text-red-500 hover:text-red-700 transition-colors"
                title="Remover mesa"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Itens da Mesa</h4>
                <button 
                  onClick={() => addNewTableItem(table.id)}
                  className="text-emerald-600 hover:text-emerald-700 text-xs font-medium flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Adicionar Item
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {table.items.map((item) => {
                  const { quantity, total } = calculateItemTotal(item);
                  return (
                    <div key={item.id} className="bg-gray-50 dark:bg-gray-700 p-3 rounded-md border border-gray-200 dark:border-gray-600 relative">
                      <button 
                        onClick={() => removeTableItem(table.id, item.id)}
                        className="absolute top-1 right-1 text-red-500 hover:text-red-700 transition-colors"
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
                            onChange={(e) => updateTableItem(table.id, item.id, 'name', e.target.value)}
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
                              onChange={(e) => updateTableItem(table.id, item.id, 'quantity', Number(e.target.value))}
                              className="w-full p-2 text-xs border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                              min="0"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Unidade</label>
                            <select
                              value={item.unit}
                              onChange={(e) => updateTableItem(table.id, item.id, 'unit', e.target.value)}
                              className="w-full p-2 text-xs border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                            >
                              <option value="kg">kg</option>
                              <option value="g">g</option>
                              <option value="L">L</option>
                              <option value="ml">ml</option>
                              <option value="unidade">unidade</option>
                            </select>
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Preço por Unidade (R$)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={item.unitPrice}
                            onChange={(e) => updateTableItem(table.id, item.id, 'unitPrice', Number(e.target.value))}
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

              {table.items.length > 0 && (
                <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-md">
                  <div className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">
                    Total da Mesa: {formatCurrency(calculateTableTotal(table))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
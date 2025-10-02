import { useAppState } from '../context/AppStateContext';

export default function TeamPage() {
  const { eventData, team, setTeam } = useAppState();

  const updateMember = (id: number, field: 'name' | 'quantity' | 'cost', value: string | number) => {
    setTeam(prev => prev.map(member => 
      member.id === id ? { ...member, [field]: value } : member
    ));
  };

  const removeMember = (id: number) => {
    setTeam(prev => prev.filter(member => member.id !== id));
  };

  const addNewMember = () => {
    const newId = Math.max(...team.map(m => m.id), 0) + 1;
    setTeam(prev => [...prev, { id: newId, role: 'custom', name: '', quantity: 0, cost: 0 }]);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-400 mb-1">👥 Equipe Sugerida</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">Configure a equipe necessária para o evento</p>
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
            <div className="text-xs text-gray-600 dark:text-gray-300">Convidados por Garçom</div>
            <div className="font-semibold text-sm text-gray-900 dark:text-white">{eventData.guestsPerWaiter} pessoas</div>
          </div>
        </div>
      </div>

      {/* Botão Adicionar */}
      <div className="flex justify-end">
        <button 
          onClick={addNewMember}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md flex items-center text-sm font-medium transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Adicionar Membro
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {team.map((member) => (
          <div key={member.id} className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg border border-gray-200 dark:border-gray-600 relative">
            <button 
              onClick={() => removeMember(member.id)}
              className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors"
              title="Remover membro"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Função</label>
                <input
                  type="text"
                  value={member.name}
                  onChange={(e) => updateMember(member.id, 'name', e.target.value)}
                  className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="Nome da função"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Quantidade</label>
                  <input
                    type="number"
                    value={member.quantity}
                    onChange={(e) => updateMember(member.id, 'quantity', Number(e.target.value))}
                    className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                    min="0"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Custo por Pessoa</label>
                  <input
                    type="number"
                    step="0.01"
                    value={member.cost}
                    onChange={(e) => updateMember(member.id, 'cost', Number(e.target.value))}
                    className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-600 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
                    min="0"
                  />
                </div>
              </div>
              
              <div className="bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded-md">
                <div className="text-xs text-emerald-700 dark:text-emerald-300">Total: {formatCurrency(member.quantity * member.cost)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
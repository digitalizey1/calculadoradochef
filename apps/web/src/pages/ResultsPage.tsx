import { useAppState } from '../context/AppStateContext';
import { parseNumber } from '../lib/core';

export default function ResultsPage() {
  const { 
    eventData, 
    team, 
    foods, 
    drinks, 
    garnishes, 
    confectionery, 
    thematicTables, 
    fixedCosts, 
    profitMargin, 
    contingency 
  } = useAppState();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const calculateTeamCost = () => {
    return team.reduce((sum, member) => sum + (member.quantity * member.cost), 0);
  };

  const calculateFoodsCost = () => {
    return foods.reduce((sum, food) => {
      const quantity = parseNumber(food.quantityPerPerson) * eventData.guests;
      return sum + (quantity * parseNumber(food.unitPrice));
    }, 0);
  };

  const calculateDrinksCost = () => {
    return drinks.reduce((sum, drink) => {
      const quantity = parseNumber(drink.quantityPerPerson) * eventData.guests;
      return sum + (quantity * parseNumber(drink.unitPrice));
    }, 0);
  };

  const calculateGarnishesCost = () => {
    return garnishes.reduce((sum, garnish) => {
      const quantity = parseNumber(garnish.quantityPerPerson) * eventData.guests;
      return sum + (quantity * parseNumber(garnish.unitPrice));
    }, 0);
  };

  const calculateConfectioneryCost = () => {
    return confectionery.reduce((sum, item) => {
      const quantity = parseNumber(item.quantity);
      return sum + (quantity * parseNumber(item.unitPrice));
    }, 0);
  };

  const calculateThematicTablesCost = () => {
    return thematicTables.reduce((sum, table) => {
      return sum + table.items.reduce((tableSum, item) => {
        const quantity = parseNumber(item.quantity);
        return tableSum + (quantity * parseNumber(item.unitPrice));
      }, 0);
    }, 0);
  };

  const calculateFixedCosts = () => {
    return Object.values(fixedCosts).reduce((sum, cost) => sum + parseNumber(cost), 0);
  };

  const teamCost = calculateTeamCost();
  const foodsCost = calculateFoodsCost();
  const drinksCost = calculateDrinksCost();
  const garnishesCost = calculateGarnishesCost();
  const confectioneryCost = calculateConfectioneryCost();
  const thematicTablesCost = calculateThematicTablesCost();
  const fixedCostsTotal = calculateFixedCosts();

  const subtotal = teamCost + foodsCost + drinksCost + garnishesCost + confectioneryCost + thematicTablesCost + fixedCostsTotal;
  const profit = subtotal * profitMargin;
  const contingencyValue = subtotal * contingency;
  const total = subtotal + profit + contingencyValue;

  const costPerPerson = eventData.guests > 0 ? total / eventData.guests : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-400 mb-1">📊 Resultados do Orçamento</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">Visualize o resumo completo do seu orçamento</p>
      </div>

      {/* Informações do Evento */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 p-4 rounded-lg border border-emerald-200 dark:border-gray-600">
        <h3 className="text-lg font-semibold text-emerald-800 dark:text-emerald-400 mb-3 flex items-center">
          <span className="text-lg mr-2">🎉</span>
          Informações do Evento
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-white dark:bg-gray-600 p-3 rounded-md">
            <div className="text-xs text-gray-600 dark:text-gray-300">Tipo de Evento</div>
            <div className="font-semibold text-sm text-gray-900 dark:text-white">{eventData.eventType}</div>
          </div>
          <div className="bg-white dark:bg-gray-600 p-3 rounded-md">
            <div className="text-xs text-gray-600 dark:text-gray-300">Convidados</div>
            <div className="font-semibold text-sm text-gray-900 dark:text-white">{eventData.guests} pessoas</div>
          </div>
          <div className="bg-white dark:bg-gray-600 p-3 rounded-md">
            <div className="text-xs text-gray-600 dark:text-gray-300">Duração</div>
            <div className="font-semibold text-sm text-gray-900 dark:text-white">{eventData.duration} horas</div>
          </div>
          <div className="bg-white dark:bg-gray-600 p-3 rounded-md">
            <div className="text-xs text-gray-600 dark:text-gray-300">Custo por Pessoa</div>
            <div className="font-semibold text-sm text-gray-900 dark:text-white">{formatCurrency(costPerPerson)}</div>
          </div>
        </div>
      </div>

      {/* Resumo de Custos */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
          <span className="text-lg mr-2">💰</span>
          Resumo de Custos
        </h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
            <span className="text-sm text-gray-700 dark:text-gray-300">👥 Equipe</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(teamCost)}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
            <span className="text-sm text-gray-700 dark:text-gray-300">🍽️ Alimentos</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(foodsCost)}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
            <span className="text-sm text-gray-700 dark:text-gray-300">🍷 Bebidas</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(drinksCost)}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
            <span className="text-sm text-gray-700 dark:text-gray-300">🥗 Guarnições</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(garnishesCost)}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
            <span className="text-sm text-gray-700 dark:text-gray-300">🍰 Confeitaria</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(confectioneryCost)}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
            <span className="text-sm text-gray-700 dark:text-gray-300">🎨 Mesas Temáticas</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(thematicTablesCost)}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
            <span className="text-sm text-gray-700 dark:text-gray-300">🏢 Custos Fixos</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(fixedCostsTotal)}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Subtotal</span>
            <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(subtotal)}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
            <span className="text-sm text-gray-700 dark:text-gray-300">📈 Margem de Lucro ({(profitMargin * 100).toFixed(0)}%)</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(profit)}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
            <span className="text-sm text-gray-700 dark:text-gray-300">⚠️ Contingência ({(contingency * 100).toFixed(0)}%)</span>
            <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(contingencyValue)}</span>
          </div>
          
          <div className="flex justify-between items-center py-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-md px-4">
            <span className="text-lg font-bold text-emerald-800 dark:text-emerald-200">TOTAL FINAL</span>
            <span className="text-2xl font-bold text-emerald-800 dark:text-emerald-200">{formatCurrency(total)}</span>
          </div>
        </div>
      </div>

      {/* Detalhamento por Categoria */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Equipe */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
          <h4 className="text-md font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
            <span className="text-md mr-2">👥</span>
            Equipe ({team.length} membros)
          </h4>
          <div className="space-y-2">
            {team.map((member) => (
              <div key={member.id} className="flex justify-between items-center text-sm">
                <span className="text-gray-600 dark:text-gray-400">{member.name}</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatCurrency(member.quantity * member.cost)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Alimentos */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
          <h4 className="text-md font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
            <span className="text-md mr-2">🍽️</span>
            Alimentos ({foods.length} itens)
          </h4>
          <div className="space-y-2">
            {foods.map((food) => {
              const quantity = parseNumber(food.quantityPerPerson) * eventData.guests;
              const total = quantity * parseNumber(food.unitPrice);
              return (
                <div key={food.id} className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{food.name}</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatCurrency(total)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
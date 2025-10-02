import { useAppState } from '../context/AppStateContext';
import { parseNumber } from '../lib/core';

export default function EventPage() {
  const { eventData, setEventData, fixedCosts, setFixedCosts, profitMargin, setProfitMargin, contingency, setContingency } = useAppState();

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEventData(prev => ({ ...prev, [name]: name === 'guests' || name === 'duration' || name === 'guestsPerWaiter' ? Number(value || 0) : value }));
  };

  const onFixedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFixedCosts(prev => ({ ...prev, [name]: value === '' ? '' : Number(value) }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-400 mb-1">🎉 Informações do Evento</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">Configure os dados básicos do seu evento</p>
      </div>

      {/* Informações do Cliente */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
          <span className="text-lg mr-2">👤</span>
          Informações do Cliente
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Nome do Cliente</label>
            <input
              type="text"
              name="groomName"
              value={eventData.groomName}
              onChange={onChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
              placeholder="Nome do Cliente"
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Cidade</label>
            <input
              type="text"
              name="city"
              value={eventData.city}
              onChange={onChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
              placeholder="Cidade"
            />
          </div>
        </div>
      </div>
      
      {/* Data e Hora do Evento */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
          <span className="text-lg mr-2">📅</span>
          Data e Hora do Evento
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Data do Evento</label>
            <input
              type="date"
              name="eventDate"
              value={eventData.eventDate}
              onChange={onChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Hora do Evento</label>
            <input
              type="time"
              name="eventTime"
              value={eventData.eventTime}
              onChange={onChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
      
      {/* Informações Básicas */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
          <span className="text-lg mr-2">📋</span>
          Informações Básicas
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Tipo de Evento</label>
            <select
              name="eventType"
              value={eventData.eventType}
              onChange={onChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="Almoço ou Jantar Empresarial">Almoço ou Jantar Empresarial</option>
              <option value="Aniversário Adulto">Aniversário Adulto</option>
              <option value="Aniversário de Empresa">Aniversário de Empresa</option>
              <option value="Aniversário Infantil">Aniversário Infantil</option>
              <option value="Bodas de Casamento">Bodas de Casamento</option>
              <option value="Brunch">Brunch (Brush)</option>
              <option value="Buffet Funcional / Fitness">Buffet Funcional / Fitness</option>
              <option value="Casamento">Casamento</option>
              <option value="Chá de Bebê / Chá Revelação">Chá de Bebê / Chá Revelação</option>
              <option value="Chá de Panela / Chá Bar">Chá de Panela / Chá Bar</option>
              <option value="Coffee Break">Coffee Break</option>
              <option value="Coquetel">Coquetel</option>
              <option value="Confraternização Empresarial">Confraternização Empresarial</option>
              <option value="Evento Corporativo Formal">Evento Corporativo Formal</option>
              <option value="Evento Cultural / Exposição">Evento Cultural / Exposição</option>
              <option value="Evento Escolar / Formatura">Evento Escolar / Formatura</option>
              <option value="Evento Religioso / Retiro">Evento Religioso / Retiro</option>
              <option value="Feira / Mostra / Expo">Feira / Mostra / Expo</option>
              <option value="Festa de Debutante">Festa de Debutante (15 anos)</option>
              <option value="Festa Junina / Típica">Festa Junina / Típica</option>
              <option value="Finger Food Gourmet">Finger Food Gourmet</option>
              <option value="Happy Hour">Happy Hour</option>
              <option value="Lançamento de Produto">Lançamento de Produto</option>
              <option value="Mini Wedding">Mini Wedding</option>
              <option value="Noivado">Noivado</option>
              <option value="Open Bar Premium">Open Bar Premium</option>
              <option value="Open House / Inauguração Residencial">Open House / Inauguração Residencial</option>
              <option value="Palestra ou Seminário">Palestra ou Seminário</option>
              <option value="Reunião Executiva">Reunião Executiva</option>
              <option value="Treinamento / Workshop">Treinamento / Workshop</option>
              <option value="outros">outros</option>
            </select>
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Número de Convidados</label>
            <input
              type="number"
              name="guests"
              value={eventData.guests}
              onChange={onChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Duração (horas)</label>
            <input
              type="number"
              name="duration"
              value={eventData.duration}
              onChange={onChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">Convidados por Garçom</label>
            <input
              type="number"
              name="guestsPerWaiter"
              value={eventData.guestsPerWaiter}
              onChange={onChange}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white input-field focus:ring-1 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
      
      {/* Custos Fixos */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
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
      </div>
      
      {/* Margens */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-600 shadow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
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
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { EventData, FixedCosts, TeamMember, FoodItem, DrinkItem, GarnishItem, ConfectioneryItem, ThematicTable, ThematicTableItem } from '../types';
import { parseNumber } from '../lib/core';

type AppState = {
  eventData: EventData;
  setEventData: (updater: (prev: EventData) => EventData) => void;
  fixedCosts: FixedCosts;
  setFixedCosts: (updater: (prev: FixedCosts) => FixedCosts) => void;
  profitMargin: number;
  setProfitMargin: (value: number) => void;
  contingency: number;
  setContingency: (value: number) => void;
  team: TeamMember[];
  setTeam: (updater: (prev: TeamMember[]) => TeamMember[]) => void;
  foods: FoodItem[];
  setFoods: (updater: (prev: FoodItem[]) => FoodItem[]) => void;
  drinks: DrinkItem[];
  setDrinks: (updater: (prev: DrinkItem[]) => DrinkItem[]) => void;
  garnishes: GarnishItem[];
  setGarnishes: (updater: (prev: GarnishItem[]) => GarnishItem[]) => void;
  confectionery: ConfectioneryItem[];
  setConfectionery: (updater: (prev: ConfectioneryItem[]) => ConfectioneryItem[]) => void;
  thematicTables: ThematicTable[];
  setThematicTables: (updater: (prev: ThematicTable[]) => ThematicTable[]) => void;
  loadSnapshot: (snapshot: {
    eventData?: EventData;
    fixedCosts?: FixedCosts;
    profitMargin?: number;
    contingency?: number;
    team?: TeamMember[];
    foods?: FoodItem[];
    drinks?: DrinkItem[];
    garnishes?: GarnishItem[];
    confectionery?: ConfectioneryItem[];
    thematicTables?: ThematicTable[];
  }) => void;
  resetAll: () => void;
  startNewBudget: () => void;
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
};

const AppStateCtx = createContext<AppState | null>(null);

function initialEventData(): EventData {
  return {
    eventType: 'Casamento',
    groomName: '',
    brideName: '',
    city: '',
    eventDate: '',
    eventTime: '',
    guests: 100,
    duration: 6,
    guestsPerWaiter: 15,
    country: 'Brasil',
  };
}

function initialFixedCosts(): FixedCosts {
  return {
    kitchenRent: '',
    insurance: '',
    marketing: '',
    other: '',
  };
}

function initialTeam(): TeamMember[] { 
  return [
    { id: 1, role: 'garcom', name: 'Garçom', quantity: 0, cost: 0 },
    { id: 2, role: 'maitre', name: 'Maitre', quantity: 0, cost: 0 },
    { id: 3, role: 'cozinheiro', name: 'Cozinheiro', quantity: 0, cost: 0 },
    { id: 4, role: 'fritadeira', name: 'Fritadeira', quantity: 0, cost: 0 },
    { id: 5, role: 'chef', name: 'Chef de Cozinha', quantity: 0, cost: 0 },
    { id: 6, role: 'aux_cozinha', name: 'Auxiliar de Cozinha', quantity: 0, cost: 0 },
    { id: 7, role: 'copeiro', name: 'Copeiro', quantity: 0, cost: 0 },
    { id: 8, role: 'churrasqueiro', name: 'Churrasqueiro', quantity: 0, cost: 0 },
    { id: 9, role: 'aux_salao', name: 'Auxiliar de Salão', quantity: 0, cost: 0 },
    { id: 10, role: 'recepcionista', name: 'Recepcionista', quantity: 0, cost: 0 },
    { id: 11, role: 'confeiteiro', name: 'Confeiteiro', quantity: 0, cost: 0 },
    { id: 12, role: 'lavador', name: 'Lavador de Louça', quantity: 0, cost: 0 },
    { id: 13, role: 'faxineiro', name: 'Faxineiro', quantity: 0, cost: 0 }
  ]; 
}
function initialFoods(): FoodItem[] { 
  return [
    { id: 1, name: 'Arroz', quantityPerPerson: 0.15, unit: 'kg', unitPrice: 0, total: '' },
    { id: 2, name: 'Feijão', quantityPerPerson: 0.1, unit: 'kg', unitPrice: 0, total: '' },
    { id: 3, name: 'Carne Bovina', quantityPerPerson: 0.3, unit: 'kg', unitPrice: 0, total: '' },
    { id: 4, name: 'Frango', quantityPerPerson: 0.2, unit: 'kg', unitPrice: 0, total: '' },
    { id: 5, name: 'Peixe', quantityPerPerson: 0.15, unit: 'kg', unitPrice: 0, total: '' },
    { id: 6, name: 'Salada Verde', quantityPerPerson: 0.05, unit: 'kg', unitPrice: 0, total: '' },
    { id: 7, name: 'Batata', quantityPerPerson: 0.1, unit: 'kg', unitPrice: 0, total: '' },
    { id: 8, name: 'Cenoura', quantityPerPerson: 0.05, unit: 'kg', unitPrice: 0, total: '' },
    { id: 9, name: 'Cebola', quantityPerPerson: 0.02, unit: 'kg', unitPrice: 0, total: '' },
    { id: 10, name: 'Alho', quantityPerPerson: 0.005, unit: 'kg', unitPrice: 0, total: '' },
    { id: 11, name: 'Azeite', quantityPerPerson: 0.01, unit: 'L', unitPrice: 0, total: '' },
    { id: 12, name: 'Sal', quantityPerPerson: 0.002, unit: 'kg', unitPrice: 0, total: '' },
    { id: 13, name: 'Pimenta', quantityPerPerson: 0.001, unit: 'kg', unitPrice: 0, total: '' },
    { id: 14, name: 'Temperos', quantityPerPerson: 0.005, unit: 'kg', unitPrice: 0, total: '' },
    { id: 15, name: 'Farinha de Trigo', quantityPerPerson: 0.05, unit: 'kg', unitPrice: 0, total: '' }
  ]; 
}
function initialDrinks(): DrinkItem[] { 
  return [
    { id: 1, name: 'Água', quantityPerPerson: 0.5, unit: 'L', unitPrice: 0, total: '' },
    { id: 2, name: 'Refrigerante', quantityPerPerson: 0.3, unit: 'L', unitPrice: 0, total: '' },
    { id: 3, name: 'Suco Natural', quantityPerPerson: 0.2, unit: 'L', unitPrice: 0, total: '' },
    { id: 4, name: 'Cerveja', quantityPerPerson: 0.4, unit: 'L', unitPrice: 0, total: '' },
    { id: 5, name: 'Vinho Tinto', quantityPerPerson: 0.15, unit: 'L', unitPrice: 0, total: '' },
    { id: 6, name: 'Vinho Branco', quantityPerPerson: 0.1, unit: 'L', unitPrice: 0, total: '' },
    { id: 7, name: 'Espumante', quantityPerPerson: 0.1, unit: 'L', unitPrice: 0, total: '' },
    { id: 8, name: 'Whisky', quantityPerPerson: 0.05, unit: 'L', unitPrice: 0, total: '' },
    { id: 9, name: 'Vodka', quantityPerPerson: 0.05, unit: 'L', unitPrice: 0, total: '' },
    { id: 10, name: 'Gin', quantityPerPerson: 0.03, unit: 'L', unitPrice: 0, total: '' },
    { id: 11, name: 'Rum', quantityPerPerson: 0.03, unit: 'L', unitPrice: 0, total: '' },
    { id: 12, name: 'Cachaça', quantityPerPerson: 0.1, unit: 'L', unitPrice: 0, total: '' },
    { id: 13, name: 'Licor', quantityPerPerson: 0.02, unit: 'L', unitPrice: 0, total: '' },
    { id: 14, name: 'Café', quantityPerPerson: 0.1, unit: 'L', unitPrice: 0, total: '' },
    { id: 15, name: 'Chá', quantityPerPerson: 0.05, unit: 'L', unitPrice: 0, total: '' }
  ]; 
}
function initialGarnishes(): GarnishItem[] { 
  return [
    { id: 1, name: 'Molho de Tomate', quantityPerPerson: 0.05, unit: 'L', unitPrice: 0, total: '' },
    { id: 2, name: 'Molho Branco', quantityPerPerson: 0.03, unit: 'L', unitPrice: 0, total: '' },
    { id: 3, name: 'Molho Barbecue', quantityPerPerson: 0.02, unit: 'L', unitPrice: 0, total: '' },
    { id: 4, name: 'Mostarda', quantityPerPerson: 0.01, unit: 'L', unitPrice: 0, total: '' },
    { id: 5, name: 'Ketchup', quantityPerPerson: 0.01, unit: 'L', unitPrice: 0, total: '' },
    { id: 6, name: 'Maionese', quantityPerPerson: 0.02, unit: 'L', unitPrice: 0, total: '' },
    { id: 7, name: 'Azeitonas', quantityPerPerson: 0.01, unit: 'kg', unitPrice: 0, total: '' },
    { id: 8, name: 'Picles', quantityPerPerson: 0.01, unit: 'kg', unitPrice: 0, total: '' },
    { id: 9, name: 'Cebola Roxa', quantityPerPerson: 0.01, unit: 'kg', unitPrice: 0, total: '' },
    { id: 10, name: 'Tomate Cereja', quantityPerPerson: 0.02, unit: 'kg', unitPrice: 0, total: '' },
    { id: 11, name: 'Rúcula', quantityPerPerson: 0.01, unit: 'kg', unitPrice: 0, total: '' },
    { id: 12, name: 'Manjericão', quantityPerPerson: 0.005, unit: 'kg', unitPrice: 0, total: '' },
    { id: 13, name: 'Salsa', quantityPerPerson: 0.005, unit: 'kg', unitPrice: 0, total: '' },
    { id: 14, name: 'Cebolinha', quantityPerPerson: 0.005, unit: 'kg', unitPrice: 0, total: '' },
    { id: 15, name: 'Coentro', quantityPerPerson: 0.005, unit: 'kg', unitPrice: 0, total: '' }
  ]; 
}
function initialConfectionery(): ConfectioneryItem[] { 
  return [
    { id: 1, name: 'Bolo de Casamento', quantity: 1, unit: 'unidade', unitPrice: 0, total: '' },
    { id: 2, name: 'Doces Finos', quantity: 0, unit: 'kg', unitPrice: 0, total: '' },
    { id: 3, name: 'Brigadeiro', quantity: 0, unit: 'unidade', unitPrice: 0, total: '' },
    { id: 4, name: 'Beijinho', quantity: 0, unit: 'unidade', unitPrice: 0, total: '' },
    { id: 5, name: 'Cajuzinho', quantity: 0, unit: 'unidade', unitPrice: 0, total: '' },
    { id: 6, name: 'Torta', quantity: 0, unit: 'unidade', unitPrice: 0, total: '' },
    { id: 7, name: 'Pudim', quantity: 0, unit: 'unidade', unitPrice: 0, total: '' },
    { id: 8, name: 'Mousse', quantity: 0, unit: 'unidade', unitPrice: 0, total: '' }
  ]; 
}
function initialThematicTables(): ThematicTable[] { 
  return [
    { 
      id: 1, 
      name: 'Mesa de Frios', 
      items: [
        { id: 1, name: 'Queijo Brie', quantity: 0, unit: 'kg', unitPrice: 0, total: '' },
        { id: 2, name: 'Queijo Gorgonzola', quantity: 0, unit: 'kg', unitPrice: 0, total: '' },
        { id: 3, name: 'Presunto Parma', quantity: 0, unit: 'kg', unitPrice: 0, total: '' },
        { id: 4, name: 'Salame', quantity: 0, unit: 'kg', unitPrice: 0, total: '' },
        { id: 5, name: 'Azeitonas', quantity: 0, unit: 'kg', unitPrice: 0, total: '' }
      ]
    },
    { 
      id: 2, 
      name: 'Mesa de Frutas', 
      items: [
        { id: 1, name: 'Morango', quantity: 0, unit: 'kg', unitPrice: 0, total: '' },
        { id: 2, name: 'Uva', quantity: 0, unit: 'kg', unitPrice: 0, total: '' },
        { id: 3, name: 'Kiwi', quantity: 0, unit: 'kg', unitPrice: 0, total: '' },
        { id: 4, name: 'Manga', quantity: 0, unit: 'kg', unitPrice: 0, total: '' },
        { id: 5, name: 'Melão', quantity: 0, unit: 'kg', unitPrice: 0, total: '' }
      ]
    },
    { 
      id: 3, 
      name: 'Mesa de Doces', 
      items: [
        { id: 1, name: 'Brigadeiro', quantity: 0, unit: 'unidade', unitPrice: 0, total: '' },
        { id: 2, name: 'Beijinho', quantity: 0, unit: 'unidade', unitPrice: 0, total: '' },
        { id: 3, name: 'Cajuzinho', quantity: 0, unit: 'unidade', unitPrice: 0, total: '' },
        { id: 4, name: 'Trufa', quantity: 0, unit: 'unidade', unitPrice: 0, total: '' },
        { id: 5, name: 'Bombom', quantity: 0, unit: 'unidade', unitPrice: 0, total: '' }
      ]
    }
  ]; 
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [eventData, _setEventData] = useState<EventData>(initialEventData());
  const [fixedCosts, _setFixedCosts] = useState<FixedCosts>(initialFixedCosts());
  const [profitMargin, setProfitMargin] = useState<number>(0.3);
  const [contingency, setContingency] = useState<number>(0.1);
  const [team, _setTeam] = useState<TeamMember[]>(initialTeam());
  const [foods, _setFoods] = useState<FoodItem[]>(initialFoods());
  const [drinks, _setDrinks] = useState<DrinkItem[]>(initialDrinks());
  const [garnishes, _setGarnishes] = useState<GarnishItem[]>(initialGarnishes());
  const [confectionery, _setConfectionery] = useState<ConfectioneryItem[]>(initialConfectionery());
  const [thematicTables, _setThematicTables] = useState<ThematicTable[]>(initialThematicTables());

  const setEventData = (updater: (prev: EventData) => EventData) => _setEventData(prev => updater(prev));
  const setFixedCosts = (updater: (prev: FixedCosts) => FixedCosts) => _setFixedCosts(prev => updater(prev));
  const setTeam = (updater: (prev: TeamMember[]) => TeamMember[]) => _setTeam(prev => updater(prev));
  const setFoods = (updater: (prev: FoodItem[]) => FoodItem[]) => _setFoods(prev => updater(prev));
  const setDrinks = (updater: (prev: DrinkItem[]) => DrinkItem[]) => _setDrinks(prev => updater(prev));
  const setGarnishes = (updater: (prev: GarnishItem[]) => GarnishItem[]) => _setGarnishes(prev => updater(prev));
  const setConfectionery = (updater: (prev: ConfectioneryItem[]) => ConfectioneryItem[]) =>
    _setConfectionery(prev => updater(prev));
  const setThematicTables = (updater: (prev: ThematicTable[]) => ThematicTable[]) =>
    _setThematicTables(prev => updater(prev));

  // Função para salvar no localStorage
  const saveToLocalStorage = () => {
    const snapshot = {
      eventData,
      fixedCosts,
      profitMargin,
      contingency,
      team,
      foods,
      drinks,
      garnishes,
      confectionery,
      thematicTables,
    };
    localStorage.setItem('currentBudget', JSON.stringify(snapshot));
  };

  // Função para carregar do localStorage
  const loadFromLocalStorage = () => {
    const savedBudget = localStorage.getItem('currentBudget');
    if (savedBudget) {
      try {
        const snapshot = JSON.parse(savedBudget);
        if (snapshot.eventData) _setEventData(snapshot.eventData);
        if (snapshot.fixedCosts) _setFixedCosts(snapshot.fixedCosts);
        if (typeof snapshot.profitMargin === 'number') setProfitMargin(snapshot.profitMargin);
        if (typeof snapshot.contingency === 'number') setContingency(snapshot.contingency);
        if (snapshot.team) _setTeam(snapshot.team);
        if (snapshot.foods) _setFoods(snapshot.foods);
        if (snapshot.drinks) _setDrinks(snapshot.drinks);
        if (snapshot.garnishes) _setGarnishes(snapshot.garnishes);
        if (snapshot.confectionery) _setConfectionery(snapshot.confectionery);
        if (snapshot.thematicTables) _setThematicTables(snapshot.thematicTables);
      } catch (error) {
        console.error('Erro ao carregar orçamento do localStorage:', error);
        localStorage.removeItem('currentBudget');
      }
    }
  };

  // Carregar dados do localStorage na inicialização
  useEffect(() => {
    loadFromLocalStorage();
  }, []);

  // Calcular equipe automaticamente quando o número de convidados mudar
  useEffect(() => {
    if (eventData.guests && eventData.guests > 0) {
      const guests = parseNumber(eventData.guests);
      _setTeam(prevTeam => prevTeam.map(member => {
        let quantity = member.quantity;
        switch (member.role) {
          case 'garcom': 
            quantity = Math.ceil(guests / eventData.guestsPerWaiter);
            break;
          case 'maitre': 
            quantity = Math.ceil(guests / 150);
            break;
          case 'cozinheiro': 
            quantity = Math.ceil(guests / 150);
            break;
          case 'fritadeira': 
            quantity = guests > 0 ? 1 : 0;
            break;
          case 'chef': 
            quantity = 0;
            break;
          case 'aux_cozinha': 
            quantity = Math.ceil(guests / 40);
            break;
          case 'copeiro': 
            quantity = Math.ceil(guests / 80);
            break;
          case 'churrasqueiro': 
            quantity = Math.ceil(guests / 150);
            break;
          case 'aux_salao': 
            quantity = Math.ceil(guests / 100);
            break;
          case 'recepcionista': 
            quantity = Math.ceil(guests / 130);
            break;
          case 'confeiteiro': 
            quantity = 0;
            break;
          case 'lavador': 
            quantity = Math.ceil(guests / 100);
            break;
          case 'faxineiro': 
            quantity = Math.ceil(guests / 150);
            break;
          default:
            break;
        }
        return { ...member, quantity };
      }));
    }
  }, [eventData.guests, eventData.guestsPerWaiter]);

  // Salvar automaticamente no localStorage sempre que os dados mudarem
  useEffect(() => {
    saveToLocalStorage();
  }, [eventData, fixedCosts, profitMargin, contingency, team, foods, drinks, garnishes, confectionery, thematicTables]);

  const loadSnapshot: AppState["loadSnapshot"] = (snapshot) => {
    if (snapshot.eventData) _setEventData(snapshot.eventData);
    if (snapshot.fixedCosts) _setFixedCosts(snapshot.fixedCosts);
    if (typeof snapshot.profitMargin === 'number') setProfitMargin(snapshot.profitMargin);
    if (typeof snapshot.contingency === 'number') setContingency(snapshot.contingency);
    if (snapshot.team) _setTeam(snapshot.team);
    if (snapshot.foods) _setFoods(snapshot.foods);
    if (snapshot.drinks) _setDrinks(snapshot.drinks);
    if (snapshot.garnishes) _setGarnishes(snapshot.garnishes);
    if (snapshot.confectionery) _setConfectionery(snapshot.confectionery);
    if (snapshot.thematicTables) _setThematicTables(snapshot.thematicTables);
  };

  const resetAll = () => {
    _setEventData(initialEventData());
    _setFixedCosts(initialFixedCosts());
    setProfitMargin(0.3);
    setContingency(0.1);
    _setTeam(initialTeam());
    _setFoods(initialFoods());
    _setDrinks(initialDrinks());
    _setGarnishes(initialGarnishes());
    _setConfectionery(initialConfectionery());
    _setThematicTables(initialThematicTables());
    
    // Limpar localStorage quando resetar
    localStorage.removeItem('currentBudget');
  };

  const startNewBudget = () => {
    resetAll();
  };

  const value = useMemo<AppState>(() => ({
    eventData,
    setEventData,
    fixedCosts,
    setFixedCosts,
    profitMargin,
    setProfitMargin,
    contingency,
    setContingency,
    team,
    setTeam,
    foods,
    setFoods,
    drinks,
    setDrinks,
    garnishes,
    setGarnishes,
    confectionery,
    setConfectionery,
    thematicTables,
    setThematicTables,
    loadSnapshot,
    resetAll,
    startNewBudget,
    saveToLocalStorage,
    loadFromLocalStorage,
  }), [eventData, fixedCosts, profitMargin, contingency, team, foods, drinks, garnishes, confectionery, thematicTables]);

  return <AppStateCtx.Provider value={value}>{children}</AppStateCtx.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateCtx);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return context;
}
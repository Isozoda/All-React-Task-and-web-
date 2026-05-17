import React, { createContext, useContext, useEffect, useReducer } from 'react';

const BudgetStateContext = createContext();
const BudgetDispatchContext = createContext();

const LOCAL_KEY = 'smartbudget_transactions_v1';

function reducer(state, action) {
  switch (action.type) {
    case 'hydrate':
      return action.payload;
    case 'add':
      return [action.payload, ...state];
    case 'delete':
      return state.filter((t) => t.id !== action.payload);
    default:
      return state;
  }
}

export function BudgetProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (raw) dispatch({ type: 'hydrate', payload: JSON.parse(raw) });
    } catch (e) {
      console.warn('Failed to load transactions', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save transactions', e);
    }
  }, [state]);

  return (
    <BudgetStateContext.Provider value={state}>
      <BudgetDispatchContext.Provider value={dispatch}>{children}</BudgetDispatchContext.Provider>
    </BudgetStateContext.Provider>
  );
}

export function useBudgetState() {
  return useContext(BudgetStateContext);
}

export function useBudgetDispatch() {
  return useContext(BudgetDispatchContext);
}

export default BudgetProvider;

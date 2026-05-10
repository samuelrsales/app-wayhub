
import { useState } from 'react';

/**
 * Hook para gerenciar estado persistente no LocalStorage
 * @param key - Chave de armazenamento
 * @param initialValue - Valor inicial se não houver armazenamento
 * @returns [value, setValue]
 */
export const useLocalStorage = <T>(key: string, initialValue: T): [T, (value: T) => void] => {
  // Estado
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Erro ao ler ${key} do localStorage:`, error);
      return initialValue;
    }
  });

  // Função para atualizar o valor e localStorage
  const setValue = (value: T) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Erro ao salvar ${key} no localStorage:`, error);
    }
  };

  return [storedValue, setValue];
};


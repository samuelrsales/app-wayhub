

export const useLocalStorage = (key: string, initialValue: any) => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : initialValue;
};


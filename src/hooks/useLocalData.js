import { useEffect, useState } from 'react';
import { Storage } from '../services/storage';

export function useLocalData(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const data = await Storage.get(key, initialValue);
      setValue(data);
      setIsLoading(false);
    })();
  }, [initialValue, key]);

  const update = async (nextValue) => {
    setValue(nextValue);
    await Storage.set(key, nextValue);
  };

  return { value, setValue: update, isLoading };
}

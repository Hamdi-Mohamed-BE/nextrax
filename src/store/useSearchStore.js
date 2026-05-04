import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { KEYS, Storage } from '../services/storage';
import { searchSongs } from '../services/youtube';

const initialState = {
  recentSearches: [],
  results: [],
  isLoading: false,
  error: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'BOOTSTRAP':
      return { ...state, recentSearches: action.payload };
    case 'SEARCH_START':
      return { ...state, isLoading: true, error: '' };
    case 'SEARCH_SUCCESS':
      return {
        ...state,
        isLoading: false,
        results: action.payload.results,
        recentSearches: action.payload.recentSearches,
      };
    case 'SEARCH_ERROR':
      return { ...state, isLoading: false, error: action.payload };
    case 'CLEAR_SEARCH':
      return { ...state, results: [], error: '' };
    case 'REMOVE_RECENT':
      return { ...state, recentSearches: state.recentSearches.filter((q) => q !== action.payload) };
    default:
      return state;
  }
}

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    (async () => {
      const recentSearches = (await Storage.get(KEYS.RECENT_SEARCHES, [])) || [];
      dispatch({ type: 'BOOTSTRAP', payload: recentSearches });
    })();
  }, []);

  useEffect(() => {
    Storage.set(KEYS.RECENT_SEARCHES, state.recentSearches);
  }, [state.recentSearches]);

  const value = useMemo(
    () => ({
      state,
      search: async (query) => {
        if (!query?.trim()) return;
        dispatch({ type: 'SEARCH_START' });
        try {
          const results = await searchSongs(query.trim(), 15);
          const recentSearches = [query.trim(), ...state.recentSearches.filter((q) => q !== query.trim())].slice(0, 10);
          dispatch({ type: 'SEARCH_SUCCESS', payload: { results, recentSearches } });
        } catch (error) {
          dispatch({ type: 'SEARCH_ERROR', payload: error.message || 'Search failed' });
        }
      },
      clearSearch: () => dispatch({ type: 'CLEAR_SEARCH' }),
      removeRecentSearch: (query) => dispatch({ type: 'REMOVE_RECENT', payload: query }),
    }),
    [state.recentSearches]
  );

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

export function useSearchStore() {
  const context = useContext(SearchContext);
  if (!context) throw new Error('useSearchStore must be used inside SearchProvider');
  return context;
}

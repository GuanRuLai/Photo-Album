import React, { createContext, useState, useContext, useCallback, useEffect } from 'react';
import { loadAlbums } from './db';

const AppContext = createContext();

export function useApp() {
  return useContext(AppContext);
}

export function AppProvider({ children }) {
  // --- Navigation state ---
  const [screenStack, setScreenStack] = useState([{ name: 'tabs', params: {} }]);
  const [currentTab, setCurrentTab] = useState('home');

  // --- Shared app state ---
  const [albums, setAlbums] = useState([]);

  const refreshAlbums = useCallback(async () => {
    const data = await loadAlbums();
    setAlbums(data);
  }, []);

  useEffect(() => {
    refreshAlbums();
  }, [refreshAlbums]);

  // Navigate to a modal screen
  const navigate = useCallback((name, params = {}) => {
    setScreenStack(prev => [...prev, { name, params }]);
  }, []);

  // Go back one screen in the modal stack
  const goBack = useCallback(() => {
    setScreenStack(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  // Switch bottom tab (and collapse any modal stack)
  const switchTab = useCallback((tab) => {
    setCurrentTab(tab);
    setScreenStack([{ name: 'tabs', params: {} }]);
  }, []);

  const currentScreen = screenStack[screenStack.length - 1];

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        currentTab,
        navigate,
        goBack,
        switchTab,
        albums,
        refreshAlbums,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

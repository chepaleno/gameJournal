import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { Game } from "../../types";

// 1. Описываем, что лежит в контексте
interface CollectionContextType {
  savedGames: Game[];
  addGame: (game: Game) => void;
  removeGame: (id: number) => void;
}

// 2. Создаем контекст
export const CollectionContext = createContext<CollectionContextType | undefined>(undefined);

// 3. Кастомный хук для удобного использования
export const useCollection = () => {
  const context = useContext(CollectionContext);
  if (!context) {
    throw new Error("Ошибка: useCollection используется вне CollectionProvider!");
  }
  return context;
};

// 4. Провайдер
export const CollectionProvider = ({ children }: { children: ReactNode }) => {
  // Типизируем useState как массив Game[]
  const [savedGames, setSavedGames] = useState<Game[]>(() => {
    try {
      const saved = localStorage.getItem("gameSave");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Ошибка чтения коллекции");
      return [];
    }
  });

  // Синхронизация с localStorage (ключ везде "gameSave")
  useEffect(() => {
    localStorage.setItem("gameSave", JSON.stringify(savedGames));
  }, [savedGames]);

  // Функция добавления
  const addGame = (game: Game) => {
    setSavedGames((prev) => {
      // Проверяем, нет ли уже этой игры в коллекции (по id)
      if (prev.some((g) => g.id === game.id)) return prev;
      return [...prev, game];
    });
  };

  // Функция удаления
  const removeGame = (id: number) => {
    setSavedGames((prev) => prev.filter((g) => g.id !== id));
  };

  return (
    <CollectionContext.Provider value={{ savedGames, addGame, removeGame }}>
      {children}
    </CollectionContext.Provider>
  );
};
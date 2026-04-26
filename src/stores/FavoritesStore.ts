import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { GameItem } from "../types";

interface GameState {
	games: GameItem[];
	addGame: (game: GameItem) => void;
	removeGame: (id: number) => void;
	hasGame: (id: number) => boolean;
}

export const useFavoritesStore = create<GameState>()(
	persist(
		(set, get) => ({
			games: [],
			addGame: (game) => {
				set({ games: [...get().games, game] });
			},

			removeGame: (id) => {
				set({ games: get().games.filter((g) => g.id !== id) });
			},

			hasGame: (id) => {
				return get().games.some((g) => g.id === id);
			},
		}),
		{
			name: "game-storage", // chave única no AsyncStorage
			storage: createJSONStorage(() => AsyncStorage),
		},
	),
);

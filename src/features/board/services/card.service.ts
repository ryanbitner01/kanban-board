import type { CardData } from "../types/board.types";

export interface CardService {
	getCards(): Promise<CardData[]>;
}

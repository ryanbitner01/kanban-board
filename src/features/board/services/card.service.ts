import type { CardData } from "../types/board.types";

export interface CardService {
	getCards(): Promise<CardData[]>;
	saveCard(title: string, boardID: string): Promise<CardData>;
}

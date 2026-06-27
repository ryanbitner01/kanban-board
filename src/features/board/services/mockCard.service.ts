import type { CardData } from "../types/board.types";
import type { CardService } from "./card.service";

let cards: CardData[] = [
	{
		boardId: "1",
		id: "1",
		title: "Test Card 1",
	},

	{
		boardId: "1",
		id: "2",
		title: "Test Card 2",
	},

	{
		boardId: "2",
		id: "3",
		title: "Test Card 3",
	},
	{
		boardId: "2",
		id: "4",
		title: "Test Card 4",
	},
];

export const mockCardService: CardService = {
	async getCards(): Promise<CardData[]> {
		return [...cards];
	},
	async saveCard(title: string, boardID: string): Promise<CardData> {
		const newCard: CardData = {
			boardId: boardID,
			id: crypto.randomUUID(),
			title: title,
		};

		cards = [newCard, ...cards];

		return newCard;
	},
};

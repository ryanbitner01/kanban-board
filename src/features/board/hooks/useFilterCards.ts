import { useEffect, useState } from "react";
import type { CardData } from "../types/board.types";

export function useFilterCards(initialCards: CardData[], boardID: string) {
	const [filteredCards, setFilteredCards] = useState<CardData[]>(initialCards);

	useEffect(() => {
		let cards = initialCards.filter((card) => card.boardId === boardID);
		setFilteredCards(cards);
	}, [initialCards, boardID]);

	return filteredCards;
}

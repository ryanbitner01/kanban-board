import { useEffect, useState } from "react";
import type { CardData } from "../types/board.types";
import { cardService } from "../services";

export function useCards() {
	const [cards, setCards] = useState<CardData[]>([]);

	useEffect(() => {
		cardService.getCards().then((cards) => setCards(cards));
	}, []);

	const saveCard = async (title: string, boardID: string) => {
		const newCard = await cardService.saveCard(title, boardID);
		setCards((prev) => [...prev, newCard]);
	};

	return { cards, saveCard };
}

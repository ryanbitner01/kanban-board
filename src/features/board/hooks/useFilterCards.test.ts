import { renderHook, waitFor } from "@testing-library/react";
import { useFilterCards } from "./useFilterCards";
import type { CardData } from "../types/board.types";

describe("useFilterCards", () => {
	it("should initialize with initial cards list", () => {
		const cards: CardData[] = [
			{
				boardId: "1",
				id: "1",
				title: "Cards",
			},
		];
		const { result } = renderHook(() => useFilterCards(cards, "1"));
		expect(result.current).toEqual(cards);
	});

	it("should filter cards out by board id", async () => {
		const cards: CardData[] = [
			{
				boardId: "1",
				id: "1",
				title: "Do things 1",
			},
			{
				boardId: "1",
				id: "2",
				title: "Do things 2",
			},
			{
				boardId: "2",
				id: "3",
				title: "Do things 3",
			},
			{
				boardId: "2",
				id: "4",
				title: "Do things 4",
			},
		];

		const { result } = renderHook(() => useFilterCards(cards, "1"));

		await waitFor(() => {
			let cardIds = result.current.map((card) => card.id);
			expect(cardIds).toEqual(["1", "2"]);
		});
	});
});

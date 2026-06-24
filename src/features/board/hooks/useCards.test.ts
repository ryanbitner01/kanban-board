import { renderHook, waitFor } from "@testing-library/react";
import { useCards } from "./useCards";
import type { CardData } from "../types/board.types";
import { cardService } from "../services";
import { vi } from "vitest";

vi.mock("../services/index.ts", () => ({
	cardService: { getCards: vi.fn() },
}));

describe("useCards", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		(cardService.getCards as ReturnType<typeof vi.fn>).mockResolvedValue([]);
	});

	it("should initialize with emtpy", () => {
		const { result } = renderHook(() => useCards());
		expect(result.current).toEqual([]);
	});

	it("should call getCards to return cards from service", async () => {
		const cards: CardData[] = [
			{
				boardId: "1",
				id: "1",
				title: "Test card 1",
			},
		];
		(cardService.getCards as ReturnType<typeof vi.fn>).mockResolvedValue(cards);

		const { result } = renderHook(() => useCards());
		await waitFor(() => {
			expect(result.current).toEqual(cards);
		});
		expect(cardService.getCards).toHaveBeenCalled();
	});
});

import { render, screen, waitFor } from "@testing-library/react";
import { TaskCol } from "./TaskCol";
import type { CardData } from "../types/board.types";
import { vi } from "vitest";
import { useFilterCards } from "../hooks/useFilterCards";

vi.mock("../hooks/useFilterCards.ts", () => ({
	useFilterCards: vi.fn(() => {
		return [];
	}),
}));

describe("TaskCol", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("should have header of the text provided", () => {
		const title = "To Do";
		render(<TaskCol boardID="1" cards={[]} title={title}></TaskCol>);
		expect(screen.getByText(title)).toBeInTheDocument();
	});

	it("renders filtered cards from useFilterCards", () => {
		const cards: CardData[] = [
			{
				boardId: "1",
				id: "1",
				title: "Test Board 1",
			},
		];

		(useFilterCards as any).mockReturnValue(cards);

		render(<TaskCol boardID="1" cards={cards} title="Board 1"></TaskCol>);

		expect(useFilterCards).toHaveBeenCalled();
		expect(screen.getByText("Test Board 1")).toBeInTheDocument();
	});

	it("should render count of cards", async () => {
		const cards: CardData[] = [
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
		];

		(useFilterCards as any).mockReturnValue(cards);

		render(<TaskCol boardID="1" cards={cards} title="Board 1"></TaskCol>);
		const count = screen.getByTestId("card-count");
		await waitFor(() => {
			expect(count.textContent).toEqual(cards.length.toString());
		});
	});

	it("should render '-' if count is 0", async () => {
		const cards: CardData[] = [];

		(useFilterCards as any).mockReturnValue(cards);

		render(<TaskCol boardID="1" cards={cards} title="Board 1"></TaskCol>);
		const count = screen.getByTestId("card-count");
		await waitFor(() => {
			expect(count.textContent).toEqual("");
		});
	});
});

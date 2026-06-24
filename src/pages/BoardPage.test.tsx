import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { BoardPage } from "./BoardPage";
import type { CardData } from "../features/board/types/board.types";
import { useCards } from "../features/board/hooks/useCards";

vi.mock("../features/board/hooks/useCards", () => ({
	useCards: vi.fn(() => {
		return [];
	}),
}));

describe("Board Page", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("should have a header of 'My Board' ", () => {
		render(<BoardPage></BoardPage>);
		expect(screen.getByText("My Board")).toBeInTheDocument();
	});

	it("should have 3 columns Todo, In Progress, and Done", () => {
		render(<BoardPage></BoardPage>);
		expect(screen.getByText("Todo")).toBeInTheDocument();
		expect(screen.getByText("In Progress")).toBeInTheDocument();
		expect(screen.getByText("Done")).toBeInTheDocument();
	});

	it("should columns have tasks filtered by board id", () => {
		let cards: CardData[] = [
			{
				boardId: "1",
				id: "1",
				title: "Test board 1",
			},
		];

		(useCards as any).mockReturnValue(cards);
		render(<BoardPage></BoardPage>);
		expect(screen.getByText("Test board 1")).toBeInTheDocument();
	});
});

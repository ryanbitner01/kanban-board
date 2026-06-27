import {
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from "@testing-library/react";
import { vi } from "vitest";
import { BoardPage } from "./BoardPage";
import type { CardData } from "../features/board/types/board.types";
import { useCards } from "../features/board/hooks/useCards";

vi.mock("../features/board/hooks/useCards", () => ({
	useCards: vi.fn(),
}));

describe("Board Page", () => {
	const mockUseCards = vi.mocked(useCards);

	beforeEach(() => {
		vi.clearAllMocks();
		mockUseCards.mockReturnValue({
			cards: [],
			saveCard: vi.fn(),
		});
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

		(useCards as any).mockReturnValue({ cards: cards, saveCard: vi.fn() });
		render(<BoardPage></BoardPage>);
		expect(screen.getByText("Test board 1")).toBeInTheDocument();
	});

	it("should call saveCard from useCardsHook after AddCard submitted", async () => {
		let cards: CardData[] = [
			{
				boardId: "1",
				id: "1",
				title: "Test board 1",
			},
		];

		const saveCard = vi.fn();

		(useCards as any).mockReturnValue({ cards: cards, saveCard: saveCard });
		render(<BoardPage />);

		// Find the Todo column (board 1)
		const todoHeader = screen.getByText("Todo").closest("header");
		const todoColumn = todoHeader?.parentElement as HTMLElement;

		// Query only inside board 1 column
		const addCardBtn = within(todoColumn).getByTestId("add-card-btn");
		fireEvent.click(addCardBtn);

		const textarea = within(todoColumn).getByRole("textbox");
		fireEvent.change(textarea, { target: { value: "New Task" } });

		const form = within(todoColumn).getByTestId("add-card-form");
		fireEvent.submit(form);

		await waitFor(() => {
			expect(saveCard).toHaveBeenCalledWith("New Task", "1");
		});

		const inProgressHeader = screen.getByText("In Progress").closest("header");
		const inProgressCol = inProgressHeader?.parentElement as HTMLElement;

		// Query only inside board 1 column
		const addCardBtnInProgress =
			within(inProgressCol).getByTestId("add-card-btn");
		fireEvent.click(addCardBtnInProgress);

		const textareaInProgress = within(inProgressCol).getByRole("textbox");
		fireEvent.change(textareaInProgress, { target: { value: "New Task" } });

		const formInProgress = within(inProgressCol).getByTestId("add-card-form");
		fireEvent.submit(formInProgress);

		await waitFor(() => {
			expect(saveCard).toHaveBeenCalledWith("New Task", "2");
		});

		const doneHeader = screen.getByText("Done").closest("header");
		const doneCol = doneHeader?.parentElement as HTMLElement;

		// Query only inside board 1 column
		const addCardBtnDone = within(doneCol).getByTestId("add-card-btn");
		fireEvent.click(addCardBtnDone);

		const textareaDone = within(doneCol).getByRole("textbox");
		fireEvent.change(textareaDone, { target: { value: "New Task" } });

		const formDone = within(doneCol).getByTestId("add-card-form");
		fireEvent.submit(formDone);

		await waitFor(() => {
			expect(saveCard).toHaveBeenCalledWith("New Task", "3");
		});
	});
});

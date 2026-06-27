import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { TaskCol } from "./TaskCol";
import type { CardData } from "../types/board.types";
import { vi } from "vitest";

describe("TaskCol", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("should have header of the text provided", () => {
		const title = "To Do";
		render(
			<TaskCol boardID="1" cards={[]} title={title} onSave={vi.fn()}></TaskCol>,
		);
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

		render(
			<TaskCol
				boardID="1"
				cards={cards}
				title="Board 1"
				onSave={vi.fn()}></TaskCol>,
		);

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

		render(
			<TaskCol
				boardID="1"
				cards={cards}
				title="Board 1"
				onSave={vi.fn()}></TaskCol>,
		);
		const count = screen.getByTestId("card-count");
		await waitFor(() => {
			expect(count.textContent).toEqual(cards.length.toString());
		});
	});

	it("should render '-' if count is 0", async () => {
		const cards: CardData[] = [];

		render(
			<TaskCol
				boardID="1"
				cards={cards}
				title="Board 1"
				onSave={vi.fn()}></TaskCol>,
		);
		const count = screen.getByTestId("card-count");
		await waitFor(() => {
			expect(count.textContent).toEqual("");
		});
	});

	it("should render AddCardButton", () => {
		render(
			<TaskCol
				boardID="1"
				cards={[]}
				title="Board 1"
				onSave={vi.fn()}></TaskCol>,
		);
		const addCardButton = screen.getByTestId("add-card-btn");
		expect(addCardButton).toBeInTheDocument();
	});

	it("should call onSave when AddCard saves a card", async () => {
		const mockOnSave = vi.fn();
		const cards: CardData[] = [];

		render(
			<TaskCol title="Todo" cards={cards} boardID="1" onSave={mockOnSave} />,
		);

		// Open AddCard
		fireEvent.click(screen.getByTestId("add-card-btn"));

		// Fill in the textarea
		const textarea = screen.getByRole("textbox");
		fireEvent.change(textarea, { target: { value: "New Task" } });

		// Submit the form
		fireEvent.submit(screen.getByTestId("add-card-form"));

		// Assert onSave was called
		await waitFor(() => {
			expect(mockOnSave).toHaveBeenCalledWith("New Task", "1");
		});
	});
});

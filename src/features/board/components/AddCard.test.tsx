import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { AddCard } from "./AddCard";
import { vi } from "vitest";

describe("Add Card", () => {
	async function renderAndOpenAddCard() {
		const handleSaveCard = vi.fn();

		render(<AddCard onSave={handleSaveCard} />);
		const addCardButton = screen.getByTestId("add-card-btn");
		fireEvent.click(addCardButton);
		return {
			addCardButton: addCardButton,
			handleSaveCard: handleSaveCard,
		};
	}

	it("should render 'Add Card' button", async () => {
		render(<AddCard onSave={vi.fn()} />);
		const button = await screen.findByRole("button");
		expect(button).toBeInTheDocument();
		expect(button.textContent).toEqual("Add Card");
	});

	it("should text field be rendered button should be not rendered", async () => {
		const { addCardButton } = await renderAndOpenAddCard();
		const textField = await screen.findByRole("textbox");
		expect(textField).toBeInTheDocument();
		expect(addCardButton).not.toBeInTheDocument();
	});

	it("should text field be shown save button will be rendered and disabled ", async () => {
		await renderAndOpenAddCard();

		const saveButton = screen.getByTestId("save-card-btn");
		expect(saveButton).toBeInTheDocument();
		expect(saveButton).toBeDisabled();
		expect(saveButton.textContent).toEqual("Save card");
	});

	//should text not be empty for save button to be enabled
	it("should text box not be empty for save button to be enabled", async () => {
		await renderAndOpenAddCard();
		const textBox = screen.getByRole("textbox");
		const saveButton = screen.getByTestId("save-card-btn");
		expect(saveButton).toBeDisabled();
		fireEvent.change(textBox, {
			target: { value: "Create navigation" },
		});
		expect(saveButton).toBeEnabled();
	});

	it("should save card be pressed onSave should be called with 'Title' and should go back to initial render ", async () => {
		const testTitle = "Create navigation";
		const { handleSaveCard } = await renderAndOpenAddCard();
		const saveButton = screen.getByTestId("save-card-btn");
		const textBox = screen.getByRole("textbox");
		fireEvent.change(textBox, { target: { value: testTitle } });
		fireEvent.click(saveButton);

		await waitFor(() => {
			expect(handleSaveCard).toHaveBeenCalledWith(testTitle);
		});

		// Query the DOM again after the state update
		expect(screen.getByTestId("add-card-btn")).toBeInTheDocument();
		expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
		expect(screen.queryByTestId("save-card-btn")).not.toBeInTheDocument();
	});
});

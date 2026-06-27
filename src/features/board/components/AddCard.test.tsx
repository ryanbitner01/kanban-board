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
		const button = await screen.findByText("Add Card");
		expect(button).toBeInTheDocument();
	});

	it("should text field be rendered button should be not rendered", async () => {
		const { addCardButton } = await renderAndOpenAddCard();
		const textField = await screen.findByRole("textbox");
		expect(textField).toBeInTheDocument();
		expect(addCardButton).not.toBeInTheDocument();
	});

	it("should text field be shown save button will be rendered and disabled ", async () => {
		await renderAndOpenAddCard();

		const saveButton = screen.getByText("Save card");
		expect(saveButton).toBeInTheDocument();
		expect(saveButton).toBeDisabled();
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

	it("submits on Enter and calls onSave", async () => {
		const testTitle = "Create navigation";
		const handleSaveCard = vi.fn();
		render(<AddCard onSave={handleSaveCard} />);
		fireEvent.click(screen.getByTestId("add-card-btn"));
		const textBox = screen.getByRole("textbox");
		const form = screen.getByTestId("add-card-form");
		fireEvent.change(textBox, { target: { value: testTitle } });
		fireEvent.submit(form);
		await waitFor(() => {
			expect(handleSaveCard).toHaveBeenCalledWith(testTitle);
		});
		expect(screen.getByTestId("add-card-btn")).toBeInTheDocument();
		expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
		expect(screen.queryByTestId("save-card-btn")).not.toBeInTheDocument();
		fireEvent.click(screen.getByTestId("add-card-btn"));

		const reopenedTextBox = screen.getByRole("textbox");
		expect(reopenedTextBox).toHaveValue("");
	});

	it("should close be pressed go back to add card button", async () => {
		await renderAndOpenAddCard();

		const textBox = screen.getByRole("textbox");
		fireEvent.change(textBox, { target: { value: "Temp value" } });

		const closeButton = screen.getByTestId("close-btn");
		fireEvent.click(closeButton);

		expect(screen.queryByTestId("add-card-form")).not.toBeInTheDocument();
		expect(screen.getByTestId("add-card-btn")).toBeInTheDocument();

		fireEvent.click(screen.getByTestId("add-card-btn"));
		expect(screen.getByRole("textbox")).toHaveValue("");
	});

	it("adjusts the textarea height when the description changes", () => {
		render(<AddCard onSave={vi.fn()} />);

		fireEvent.click(screen.getByTestId("add-card-btn"));

		const textarea = screen.getByRole("textbox") as HTMLTextAreaElement;

		Object.defineProperty(textarea, "scrollHeight", {
			configurable: true,
			value: 120,
		});

		fireEvent.change(textarea, {
			target: { value: "A very long description" },
		});

		expect(textarea.style.height).toBe("120px");
	});

	it("should not call onSave if description is only whitespace", async () => {
		const handleSaveCard = vi.fn();

		render(<AddCard onSave={handleSaveCard} />);
		fireEvent.click(screen.getByTestId("add-card-btn"));

		const textarea = screen.getByRole("textbox");
		fireEvent.change(textarea, { target: { value: "   " } });

		const saveButton = screen.getByTestId("save-card-btn");
		expect(saveButton).toBeDisabled();

		// If the button is somehow bypassed, onSave should not be called
		fireEvent.submit(screen.getByTestId("add-card-form"));

		expect(handleSaveCard).not.toHaveBeenCalled();
	});
});

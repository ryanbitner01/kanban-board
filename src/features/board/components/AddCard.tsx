import { useState } from "react";

interface AddCardProps {
	onSave(title: string): void;
}

export function AddCard({ onSave }: AddCardProps) {
	const [shouldShowTextField, setShouldShowTextField] = useState(false);
	const [description, setDescription] = useState("");

	const handleSaveClicked = () => {
		onSave(description);
		setShouldShowTextField(false);
	};

	if (shouldShowTextField) {
		return (
			<>
				<input
					type="text"
					value={description}
					onChange={(e) => setDescription(e.target.value)}></input>
				<button
					disabled={description.trim() === ""}
					data-testid="save-card-btn"
					onClick={() => handleSaveClicked()}>
					Save card
				</button>
			</>
		);
	} else {
		return (
			<>
				<button
					data-testid="add-card-btn"
					onClick={() => setShouldShowTextField(true)}>
					Add Card
				</button>
			</>
		);
	}
}

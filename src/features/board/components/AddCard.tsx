import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose, faPlus } from "@fortawesome/free-solid-svg-icons";
interface AddCardProps {
	onSave(title: string): void;
}

export function AddCard({ onSave }: AddCardProps) {
	const [shouldShowTextField, setShouldShowTextField] = useState(false);
	const [description, setDescription] = useState("");
	const textareaRef = useRef<HTMLTextAreaElement>(null);

	useEffect(() => {
		const textarea = textareaRef.current;
		if (textarea) {
			textarea.style.height = "auto";
			textarea.style.height = `${textarea.scrollHeight}px`;
		}
	}, [description]);

	const handleSubmit = (event: any) => {
		event.preventDefault();
		if (description.trim() !== "") {
			setDescription("");
			onSave(description);
		}
	};

	const handleClose = () => {
		setShouldShowTextField(false);
		setDescription("");
	};

	if (shouldShowTextField) {
		return (
			<form
				className="pt-2"
				data-testid="add-card-form"
				onSubmit={handleSubmit}>
				<textarea
					ref={textareaRef}
					rows={1}
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					className="bg-gray-50 w-full  rounded-sm resize-none overflow-hidden break-words p-2 outline-0"
				/>
				<div className="flex gap-2 items-center">
					<button
						type="submit"
						className="bg-gray-50 p-2 disabled:text-gray-500 rounded-sm flex justify-start items-center gap-1 hover:bg-gray-100"
						disabled={description.trim() === ""}
						data-testid="save-card-btn">
						<FontAwesomeIcon className="text-sm" icon={faPlus} /> Save card
					</button>
					<button
						className="hover:opacity-75 hover:bg-sky-300 p-2 rounded-sm"
						type="button"
						data-testid="close-btn"
						onClick={handleClose}>
						<FontAwesomeIcon icon={faClose} />
					</button>
				</div>
			</form>
		);
	} else {
		return (
			<>
				<button
					data-testid="add-card-btn"
					className="hover:bg-sky-300 rounded-sm p-2 hover:opacity-75 flex justify-start items-center gap-1 transition-transform"
					onClick={() => setShouldShowTextField(true)}>
					<FontAwesomeIcon className="text-sm" icon={faPlus} />{" "}
					<div>Add Card</div>
				</button>
			</>
		);
	}
}

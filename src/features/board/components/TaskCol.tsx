import type { CardData } from "../types/board.types";
import { AddCard } from "./AddCard";
import { Card } from "./Card";

interface TaskColProps {
	title: string;
	cards: CardData[];
	boardID: string;
	onSave: (title: string, boardID: string) => void;
}

export function TaskCol({ title, cards, boardID, onSave }: TaskColProps) {
	const filteredCards = cards.filter((card) => card.boardId === boardID);

	const handleOnSave = (title: string) => {
		onSave(title, boardID);
	};

	return (
		<div className="flex flex-col item-center gap-1 bg-sky-200 min-w-3xs rounded-lg grow-0">
			<header className=" text-2xl p-2 flex justify-between items-center ">
				<div className="p-2">{title}</div>
				<div className="text-1x" data-testid="card-count">
					{filteredCards.length > 0 ? filteredCards.length : ""}
				</div>
			</header>
			<ul className="flex flex-col gap-2 px-2 pb-2 ">
				{filteredCards.map((card) => {
					return <Card key={card.id} title={card.title}></Card>;
				})}
				<AddCard onSave={handleOnSave}></AddCard>
			</ul>
		</div>
	);
}

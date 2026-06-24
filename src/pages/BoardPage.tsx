import { TaskCol } from "../features/board/components/TaskCol";
import { useCards } from "../features/board/hooks/useCards";

export function BoardPage() {
	const cards = useCards();

	return (
		<div className="flex flex-col gap-4 h-dvh pt-2">
			<header className="text-center text-3xl ">My Board</header>
			<section className="flex gap-4 items-center grow-1 px-4 pb-4">
				<TaskCol boardID="1" cards={cards} title={"Todo"}></TaskCol>
				<TaskCol boardID="2" cards={cards} title={"In Progress"}></TaskCol>
				<TaskCol boardID="3 " cards={cards} title={"Done"}></TaskCol>
			</section>
		</div>
	);
}

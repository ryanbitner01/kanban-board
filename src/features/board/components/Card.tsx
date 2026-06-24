interface CardProps {
	title: string;
}

export function Card({ title }: CardProps) {
	return (
		<div
			className="p-2 bg-gray-50 rounded cursor-pointer
">
			<p>{title}</p>
		</div>
	);
}

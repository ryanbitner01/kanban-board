import { render, screen } from "@testing-library/react";
import { Card } from "./Card";

describe("Card", () => {
	it("should render title text", () => {
		let title = "Do it";
		render(<Card title={title}></Card>);
		expect(screen.getByText(title)).toBeInTheDocument();
	});
});

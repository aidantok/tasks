import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function MultipleChoiceQuestion({
    options,
    expectedAnswer,
}: {
    options: string[];
    expectedAnswer: string;
}): React.JSX.Element {
    const [chosenOption, setChosenOption] = useState<string>(options[0]);

    function updateChosenOption(event: React.ChangeEvent<HTMLSelectElement>) {
        setChosenOption(event.target.value);
    }

    return (
        <div>
            <h3>Multiple Choice Question</h3>

            <div>
                <Form.Group controlId="multipleChoiceQuestion">
                    <Form.Label>
                        <Form.Select
                            value={chosenOption}
                            onChange={updateChosenOption}
                        >
                            {options.map((option: string) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Label>
                </Form.Group>
            </div>

            <div>{chosenOption == expectedAnswer ? "✔️" : "❌"}</div>
        </div>
    );
}

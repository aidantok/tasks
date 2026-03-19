import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function CheckAnswer({
    expectedAnswer,
}: {
    expectedAnswer: string;
}): React.JSX.Element {
    const [userAnswer, setUserAnswer] = useState<string>("");

    function updateAnswer(event: React.ChangeEvent<HTMLInputElement>) {
        setUserAnswer(event.target.value);
    }

    return (
        <div>
            <h3>Check Answer</h3>

            <div>
                <Form.Group controlId="formUserAnswer">
                    <Form.Label>Answer:</Form.Label>
                    <Form.Control value={userAnswer} onChange={updateAnswer} />
                </Form.Group>
            </div>

            <div>{userAnswer == expectedAnswer ? "✔️" : "❌"}</div>
        </div>
    );
}

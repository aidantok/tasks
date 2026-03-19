import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";

export function GiveAttempts(): React.JSX.Element {
    const [atpsLeft, setLeft] = useState<number>(3);
    const [atpsRequested, setRequested] = useState<number>(0);

    function useAttempt() {
        setLeft(atpsLeft - 1);
    }

    function updateRequested(event: React.ChangeEvent<HTMLInputElement>) {
        setRequested(parseInt(event.target.value));
    }

    function acceptRequested() {
        // Handles empty number box submission
        setLeft(atpsLeft + (isNaN(atpsRequested) ? 0 : atpsRequested));

        setRequested(0);
    }

    return (
        <div>
            <h3>Give Attempts</h3>

            <div>
                <Button
                    onClick={useAttempt}
                    disabled={atpsLeft <= 0 ? true : false}
                >
                    use
                </Button>
                <Button onClick={acceptRequested}>gain</Button>
                <Form.Group controlId="formAtpsRequested">
                    <Form.Label>Request attempts:</Form.Label>
                    <Form.Control
                        type="number"
                        value={atpsRequested}
                        onChange={updateRequested}
                    ></Form.Control>
                </Form.Group>
            </div>

            <div>Attempts left: {atpsLeft}</div>
        </div>
    );
}

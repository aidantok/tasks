import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function EditMode(): React.JSX.Element {
    const [editMode, setEditMode] = useState<boolean>(false);
    const [username, setUserName] = useState<string>("Your Name");
    const [isStudent, setStudent] = useState<boolean>(true);

    function updateEditMode(event: React.ChangeEvent<HTMLInputElement>) {
        setEditMode(event.target.checked);
    }

    function updateUsername(event: React.ChangeEvent<HTMLInputElement>) {
        setUserName(event.target.value);
    }

    function updateStudent(event: React.ChangeEvent<HTMLInputElement>) {
        setStudent(event.target.checked);
    }

    return (
        <div>
            <h3>Edit Mode</h3>

            <div>
                <Form.Check
                    type="switch"
                    id="in-edit-mode"
                    label={`Edit mode: ${editMode}`}
                    checked={editMode}
                    onChange={updateEditMode}
                ></Form.Check>

                {editMode && (
                    <div>
                        <Form.Group controlId="changeUsername">
                            <Form.Label>Username:</Form.Label>
                            <Form.Control
                                value={username}
                                onChange={updateUsername}
                            ></Form.Control>
                        </Form.Group>

                        <Form.Check
                            type="checkbox"
                            id="is-student"
                            label={`Student: ${isStudent}`}
                            checked={isStudent}
                            onChange={updateStudent}
                        ></Form.Check>
                    </div>
                )}
            </div>

            <div>
                {username} {isStudent ? "is a student." : "is not a student."}
            </div>
        </div>
    );
}

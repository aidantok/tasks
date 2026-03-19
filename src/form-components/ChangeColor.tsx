import React, { useState } from "react";
import { Form } from "react-bootstrap";

const COLORS = [
    "red",
    "orange",
    "yellow",
    "green",
    "cyan",
    "blue",
    "purple",
    "magenta",
    "white",
    "black",
];

export function ChangeColor(): React.JSX.Element {
    const [chosenColor, setColor] = useState<string>("no color");

    function updateColor(event: React.ChangeEvent<HTMLInputElement>) {
        setColor(event.target.value);
    }

    return (
        <div>
            <h3>Change Color</h3>

            <div>
                {COLORS.map((color: string) => (
                    <Form.Check
                        key={color}
                        inline
                        type="radio"
                        name="colors"
                        onChange={updateColor}
                        id={`radio-${color}`}
                        label={color}
                        value={color}
                        checked={chosenColor === color}
                        style={{ backgroundColor: `${color}` }}
                    />
                ))}
            </div>

            <div>
                {`You have chosen `}
                <span
                    id="colorDisplay"
                    data-testid="colored-box"
                    style={{ backgroundColor: `${chosenColor}` }}
                >
                    {chosenColor}
                </span>
                .
            </div>
        </div>
    );
}

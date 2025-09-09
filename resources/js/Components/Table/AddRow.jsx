import React, { useRef } from "react";
import AddRowCell from "./AddRowCell";

/**
 * A reusable component for adding a new row
 *
 * @param {Object} props - Component props
 * @param {Array} props.schema - The schema defining the fields
 * @param {Function} props.onToggleRow - Callback for toggling the row visibility
 * @param {Function} props.onSave - Callback for saving the row
 */
const AddRow = ({ schema, onToggleRow, onSave }) => {
    const inputRef = useRef({});

    const handleKeyDown = (event) => {
        if (event.key === "Escape") {
            onToggleRow();
        }
    };

    const handleSave = () => {
        const values = {};
        Object.keys(inputRef.current).forEach((key) => {
            if (inputRef.current[key]) {
                values[key] = inputRef.current[key].value;
            }
        });

        if (onSave) {
            onSave(values);
        }
    };

    return (
        <tr className="new-row">
            {schema.map((field, index) => {
                if (field.type === "index") {
                    return <td key={index} className={field.className || ""}>0</td>;
                }

                if (field.type === "actions") {
                    return (
                        <td key={index}>
                            <button
                                onClick={handleSave}
                                className="btn btn-success btn-sm"
                                type="button">
                                Save
                            </button>
                        </td>
                    );
                }

                if (field.fieldPath) {
                    return (
                        <AddRowCell
                            key={index}
                            fieldPath={field.fieldPath}
                            autofocus={index === 1} // Autofocus the first editable field
                            onKeyDown={handleKeyDown}
                            inputRef={inputRef}
                        />
                    );
                }

                return <td key={index}></td>;
            })}
        </tr>
    );
};

export default AddRow;

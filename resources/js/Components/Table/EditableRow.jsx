import React, { useState, useCallback } from "react";
import EditableCell from "./EditableCell";
import { getNestedValue, setNestedValue } from "@/utils/tableHelpers";

/**
 * A reusable component for displaying and editing a data row
 *
 * @param {Object} props - Component props
 * @param {Object} props.data - The data for this row
 * @param {number} props.index - The row index
 * @param {Array} props.schema - The schema defining the fields
 * @param {Function} props.onUpdateData - Callback for when data is updated
 */
const EditableRow = ({ data, index, schema, onUpdateData }) => {
    const [rowValue, setRowValue] = useState(data);
    const [editingCell, setEditingCell] = useState(null);
    const [editableRow, setEditableRow] = useState();

    const handleEntireRowEdit = (index) => {
        if (confirm("Do you want to edit the entire row?")) {
            setEditableRow(index);
        }
    };

    const handleCellDoubleClick = useCallback((fieldPath) => {
        setEditingCell(fieldPath);
    }, []);

    const handleInputChange = useCallback((e, fieldPath) => {
        const value = e.target.value;
        setRowValue((prev) => {
            const updated = { ...prev };
            setNestedValue(updated, fieldPath, value);
            return updated;
        });
    }, []);

    const handleSave = useCallback(
        (fieldPath) => {
            setEditingCell(null);
            if (onUpdateData) {
                onUpdateData(index, rowValue);
            }
        },
        [index, rowValue, onUpdateData]
    );

    const handleKeyPress = useCallback(
        (e, fieldPath) => {
            if (e.key === "Enter" || e.key === "Tab") {
                handleSave(fieldPath);
            } else if (e.key === "Escape") {
                setEditingCell(null);
                setRowValue(data);
                setEditableRow("");
            }
        },
        [data, handleSave]
    );

    return (
        <tr className="editable-row">
            {schema.map((field, cellIndex) => {
                if (field.type === "index") {
                    return (
                        <td key={cellIndex} className={field.className || ""}>
                            {index + 1}
                        </td>
                    );
                }

                if (field.type === "actions") {
                    return (
                        <td key={cellIndex}>
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => handleEntireRowEdit(index)}
                            >
                                Edit
                            </button>
                        </td>
                    );
                }

                if (field.fieldPath) {
                    return (
                        <EditableCell
                            key={cellIndex}
                            fieldPath={field.fieldPath}
                            value={getNestedValue(rowValue, field.fieldPath)}
                            className={field.className || ""}
                            isEditing={editingCell === field.fieldPath || index === editableRow}
                            onDoubleClick={handleCellDoubleClick}
                            onChange={handleInputChange}
                            onBlur={handleSave}
                            onKeyDown={handleKeyPress}
                        />
                    );
                }

                return <td key={cellIndex}></td>;
            })}
        </tr>
    );
};

export default EditableRow;

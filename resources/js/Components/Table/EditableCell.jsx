import React from "react";

/**
 * A reusable editable cell component
 *
 * @param {Object} props - Component props
 * @param {string} props.fieldPath - Path to the field in the data object
 * @param {any} props.value - Current value of the cell
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.isEditing - Whether the cell is in edit mode
 * @param {Function} props.onDoubleClick - Handler for double click
 * @param {Function} props.onChange - Handler for value change
 * @param {Function} props.onBlur - Handler for blur event
 * @param {Function} props.onKeyDown - Handler for key down event
 */
const EditableCell = ({
    fieldPath,
    value,
    className = "",
    isEditing = false,
    onDoubleClick,
    onChange,
    onBlur,
    onKeyDown
}) => {
    if (isEditing) {
        return (
            <td className={className}>
                <input
                    className="form-control form-control-sm"
                    value={value || ""}
                    onChange={(e) => onChange(e, fieldPath)}
                    onBlur={() => onBlur(fieldPath)}
                    onKeyDown={(e) => onKeyDown(e, fieldPath)}
                    autoFocus
                />
            </td>
        );
    }

    return (
        <td
            className={`editable-cell ${className}`}
            onDoubleClick={() => onDoubleClick(fieldPath)}
            style={{ cursor: "pointer" }}
            title="Double-click to edit"
        >
            {value || ""}
        </td>
    );
};

export default EditableCell;

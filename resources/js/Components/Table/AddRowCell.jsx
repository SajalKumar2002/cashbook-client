import React from "react";

/**
 * A reusable cell component for add row functionality
 *
 * @param {Object} props - Component props
 * @param {string} props.fieldPath - Path to the field in the data object
 * @param {string} props.value - Default value for the input
 * @param {boolean} props.autofocus - Whether to autofocus this input
 * @param {Function} props.onKeyDown - Handler for key down event
 * @param {Function} props.inputRef - Ref for the input element
 */
const AddRowCell = ({
    fieldPath,
    value = "",
    autofocus = false,
    onKeyDown,
    inputRef
}) => {
    return (
        <td>
            <input
                className="form-control form-control-sm"
                type="text"
                defaultValue={value}
                autoFocus={autofocus}
                name={fieldPath}
                onKeyDown={onKeyDown}
                ref={(el) => inputRef && (inputRef.current[fieldPath] = el)}
            />
        </td>
    );
};

export default AddRowCell;

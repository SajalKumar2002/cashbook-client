import React from "react";

/**
 * A reusable component for generating table headers from a schema
 *
 * @param {Object} props - Component props
 * @param {Array} props.schema - The schema defining the table structure
 * @param {string} props.className - Additional CSS classes for the thead element
 */
const SchemaHeader = ({ schema, className = "table-secondary text-center align-middle sticky-top" }) => {
    // Extract unique groups
    const groups = [...new Set(schema
        .filter(field => field.group)
        .map(field => field.group))];

    // Create a mapping of groups to their fields
    const groupFields = {};
    groups.forEach(group => {
        groupFields[group] = schema.filter(field => field.group === group);
    });

    // Get standalone fields (not part of any group)
    const standaloneFields = schema.filter(field => !field.group && field.label);

    // Function to render label with line breaks
    const renderLabel = (label) => {
        if (!label) return null;

        if (label.includes('\n')) {
            return label.split('\n').map((part, i) => (
                <React.Fragment key={i}>
                    {i > 0 && <br />}
                    {part}
                </React.Fragment>
            ));
        }

        return label;
    };

    return (
        <thead className={className}>
            <tr className="fs-7">
                {/* Render standalone fields */}
                {standaloneFields.map((field, index) => (
                    <th
                        key={index}
                        className={`py-1 px-2 ${field.className || ""}`}
                        rowSpan={groups.length > 0 ? 2 : 1}
                    >
                        {renderLabel(field.label)}
                    </th>
                ))}

                {/* Render group headers */}
                {groups.map((group, index) => (
                    <th
                        key={`group-${index}`}
                        colSpan={groupFields[group].length}
                        className="py-1 px-2"
                    >
                        {renderLabel(group)}
                    </th>
                ))}
            </tr>

            {groups.length > 0 && (
                <tr className="fs-7">
                    {/* Render fields within each group */}
                    {groups.flatMap((group) =>
                        groupFields[group].map((field, fieldIndex) => (
                            <th
                                key={`${group}-${fieldIndex}`}
                                className="py-1 px-2"
                            >
                                {renderLabel(field.label)}
                            </th>
                        ))
                    )}
                </tr>
            )}
        </thead>
    );
};

export default SchemaHeader;

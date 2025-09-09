/**
 * Sets a nested value in an object based on a path string
 *
 * @param {Object} obj - The object to modify
 * @param {string} path - Dot-notation path to the property
 * @param {any} value - The value to set
 */
export const setNestedValue = (obj, path, value) => {
    const keys = path.split(".");
    let current = obj;

    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (!current[key] || typeof current[key] !== "object") {
            current[key] = {};
        }
        current = current[key];
    }

    current[keys[keys.length - 1]] = value;
};

/**
 * Gets a nested value from an object based on a path string
 *
 * @param {Object} obj - The object to get the value from
 * @param {string} path - Dot-notation path to the property
 * @returns {any} The value at the path or undefined
 */
export const getNestedValue = (obj, path) => {
    if (!obj || !path) return "";
    return path.split(".").reduce((current, key) => current?.[key], obj);
};

/**
 * Creates an empty object with the same structure as the schema
 *
 * @param {Array} schema - The schema definition
 * @returns {Object} An empty object with the structure defined by the schema
 */
export const createEmptyRecord = (schema) => {
    const record = {};

    schema.forEach(field => {
        if (field.fieldPath) {
            setNestedValue(record, field.fieldPath, "");
        }
    });

    return record;
};

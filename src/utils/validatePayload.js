const isMissing = (value) =>
  value === undefined || value === null || String(value).trim() === '';

const validatePayload = (payload, rules) => {
  const errors = [];

  Object.entries(rules).forEach(([field, fieldRules]) => {
    const value = payload[field];

    const label = fieldRules.label || field;

    const isRequired = Boolean(fieldRules.required);

    // REQUIRED CHECK
    if (isRequired && isMissing(value)) {
      errors.push(`${label} is required`);

      return;
    }

    // SKIP OPTIONAL EMPTY
    if (isMissing(value)) {
      return;
    }

    // MULTIPLE TYPE VALIDATION
    if (Array.isArray(fieldRules.type)) {
      const actualType = typeof value;

      const isValidType = fieldRules.type.includes(actualType);

      if (!isValidType) {
        errors.push(
          `${label} must be one of types: ${fieldRules.type.join(', ')}`,
        );

        return;
      }
    }

    // NUMBER VALIDATION
    if (!Array.isArray(fieldRules.type) && fieldRules.type === 'number') {
      const numericValue = Number(value);

      if (Number.isNaN(numericValue)) {
        errors.push(`${label} must be a number`);

        return;
      }

      // MIN VALUE
      if (fieldRules.min !== undefined && numericValue < fieldRules.min) {
        errors.push(
          `${label} must be greater than or equal to ${fieldRules.min}`,
        );
      }

      // GREATER THAN
      if (
        fieldRules.greaterThan !== undefined &&
        numericValue <= fieldRules.greaterThan
      ) {
        errors.push(`${label} must be greater than ${fieldRules.greaterThan}`);
      }
    }

    // STRING VALIDATION
    if (!Array.isArray(fieldRules.type) && fieldRules.type === 'string') {
      if (typeof value !== 'string') {
        errors.push(`${label} must be a string`);

        return;
      }

      // MIN LENGTH
      if (fieldRules.minLength && value.length < fieldRules.minLength) {
        errors.push(
          `${label} must be at least ${fieldRules.minLength} characters`,
        );
      }

      // MAX LENGTH
      if (fieldRules.maxLength && value.length > fieldRules.maxLength) {
        errors.push(
          `${label} must not exceed ${fieldRules.maxLength} characters`,
        );
      }

      // REGEX VALIDATION
      if (fieldRules.regex && !fieldRules.regex.test(value)) {
        errors.push(fieldRules.regexMessage || `${label} format is invalid`);
      }
    }
  });

  return errors;
};

module.exports = {
  isMissing,
  validatePayload,
};

const normalizeRoleCode = (roleCode) => {
  if (roleCode === undefined || roleCode === null) {
    return roleCode;
  }

  if (typeof roleCode === 'number') {
    return roleCode;
  }

  const trimmed = String(roleCode).trim();
  const numericValue = Number(trimmed);

  if (!Number.isNaN(numericValue) && String(numericValue) === trimmed) {
    return numericValue;
  }

  return trimmed;
};

const getRoleCodeVariants = (roleCode) => {
  const normalized = normalizeRoleCode(roleCode);

  const variants = new Set([roleCode, normalized]);

  if (typeof normalized === 'number') {
    variants.add(String(normalized));
  }

  if (typeof normalized === 'string' && !Number.isNaN(Number(normalized))) {
    variants.add(Number(normalized));
  }

  return [...variants];
};

module.exports = {
  normalizeRoleCode,
  getRoleCodeVariants,
};

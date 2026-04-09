const formatWithSuffix = (
  value: number,
  divisor: number,
  suffix: string,
): string => {
  const formattedValue = value / divisor;

  if (formattedValue >= 999) {
    if (suffix === 'M') return `1B`;
    if (suffix === 'K') return `1M`;
  }

  if (Math.abs(formattedValue - Math.round(formattedValue)) < 0.01) {
    return `${Math.round(formattedValue)}${suffix}`;
  }

  if (formattedValue >= Math.floor(formattedValue)) {
    return `${Math.floor(formattedValue)}${suffix}+`;
  }

  return formattedValue % 1 === 0
    ? `${formattedValue}${suffix}`
    : `${formattedValue.toFixed(1)}${suffix}`;
};

export const formatYAxis = (value: number): string => {
  const numericValue = typeof value === 'string' ? parseFloat(value) : value;

  if (numericValue >= 1_000_000_000) {
    return formatWithSuffix(numericValue, 1_000_000_000, 'B');
  } else if (numericValue >= 1_000_000) {
    return formatWithSuffix(numericValue, 1_000_000, 'M');
  } else if (numericValue >= 1_000) {
    return formatWithSuffix(numericValue, 1_000, 'K');
  } else if (numericValue >= 999) {
    return '1K';
  }
  return numericValue.toString();
};

export const timeFormatter = (granularity?: string) => {
  switch (granularity) {
    case 'daily':
      return 'MMM dd HH:mm';
    case 'weekly':
      return 'MMM dd HH:mm';
    default:
      return 'MMM dd';
  }
};

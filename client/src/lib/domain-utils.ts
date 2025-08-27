export function calculateDomainPrice(name: string): number {
  const length = name.length;
  
  if (length >= 5) {
    return 5;
  } else if (length === 4) {
    return 160;
  } else if (length === 3) {
    return 640;
  } else {
    return 2560; // 1-2 characters
  }
}

export function formatDomainPrice(price: number): string {
  return `${price} TRUST`;
}

export function validateDomainName(name: string): boolean {
  // Only allow alphanumeric characters and hyphens
  const regex = /^[a-z0-9-]+$/;
  return regex.test(name) && name.length >= 1 && name.length <= 63;
}

export function normalizeDomainName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9-]/g, '');
}

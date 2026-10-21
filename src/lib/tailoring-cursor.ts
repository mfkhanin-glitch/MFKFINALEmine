/** Collection routes and product category IDs share these garment names. */
export function isEthnicWear(value: string): boolean {
  return /(?:^|[\/\s_-])(?:ethnic|sherwani|indo-western|pattu-dhoti|jodhpuri|bandhgala)(?:$|[\/\s_-])/i.test(value);
}

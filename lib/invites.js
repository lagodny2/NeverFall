const baseInvites = [
  'NF-7H3K-9L2M-5Q8R',
  'NF-2A4B-6C8D-0E1F',
  'NF-9X2Y-4Z6W-8V0U',
  'NF-1Q3T-5R7Y-9U1I',
  'NF-8O2P-4L6K-0J9H',
  'NF-3M5N-7B8V-2C4X'
];

function chunkFromNumber(num) {
  return (num % 0x10000).toString(36).toUpperCase().padStart(4, '0').slice(-4);
}

function generateInvites(total = 1000) {
  const set = new Set(baseInvites);
  let seed = 0xC0FFEE;

  while (set.size < total) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const a = chunkFromNumber(seed);
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const b = chunkFromNumber(seed);
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const c = chunkFromNumber(seed);
    set.add(`NF-${a}-${b}-${c}`);
  }

  return Array.from(set);
}

export const validInvites = generateInvites(1000);

// Minimal pure-JS QR Code generator (Byte mode, Error Correction Level L,
// Versions 2–4) for embedding crisp, scannable vector links into printed sheets.

const VERSIONS = [
  { version: 2, size: 25, dataBytes: 34, ecBytes: 10, align: [6, 18] },
  { version: 3, size: 29, dataBytes: 55, ecBytes: 15, align: [6, 22] },
  { version: 4, size: 33, dataBytes: 80, ecBytes: 20, align: [6, 26] },
];

// GF(256) with primitive polynomial x^8 + x^4 + x^3 + x^2 + 1 (0x11d).
const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
for (let i = 0, v = 1; i < 255; i++) {
  EXP[i] = v;
  EXP[i + 255] = v;
  LOG[v] = i;
  v = (v << 1) ^ (v & 0x80 ? 0x11d : 0);
}

const gfMul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

const makeGenerator = (degree) => {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const root = EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
};

const computeEc = (data, ecBytes) => {
  const gen = makeGenerator(ecBytes);
  const rem = new Uint8Array(ecBytes);
  for (const byte of data) {
    const factor = byte ^ rem[0];
    rem.copyWithin(0, 1);
    rem[ecBytes - 1] = 0;
    if (factor) {
      for (let i = 0; i < ecBytes; i++) rem[i] ^= gfMul(gen[i + 1], factor);
    }
  }
  return rem;
};

const encodeData = (bytes, dataBytes) => {
  const bits = [];
  const push = (value, count) => {
    for (let i = count - 1; i >= 0; i--) bits.push((value >>> i) & 1);
  };
  // Mode 0100 (Byte), 8-bit length (versions 1–9).
  push(0b0100, 4);
  push(bytes.length, 8);
  for (const byte of bytes) push(byte, 8);
  const capacity = dataBytes * 8;
  push(0, Math.min(4, capacity - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);
  const out = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    out.push(byte);
  }
  for (let i = 0; out.length < dataBytes; i++) {
    out.push(i % 2 === 0 ? 0xec : 0x11);
  }
  return out;
};

// 15-bit format string for Error Correction Level L (01) and mask 0..7.
const formatBits = (mask) => {
  const data = (0b01 << 3) | mask;
  let rem = data << 10;
  for (let bit = 14; bit >= 10; bit--) {
    if ((rem >>> bit) & 1) rem ^= 0x537 << (bit - 10);
  }
  return ((data << 10) | rem) ^ 0x5412;
};

const MASKS = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

const placeFormat = (grid, size, bits) => {
  const get = (index) => (bits >>> index) & 1;
  // Top-left around finder.
  const tl = [
    [8, 0],
    [8, 1],
    [8, 2],
    [8, 3],
    [8, 4],
    [8, 5],
    [8, 7],
    [8, 8],
    [7, 8],
    [5, 8],
    [4, 8],
    [3, 8],
    [2, 8],
    [1, 8],
    [0, 8],
  ];
  tl.forEach(([r, c], i) => {
    grid[r][c] = get(14 - i);
  });
  // Bottom-left & top-right copies.
  for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = get(14 - i);
  for (let i = 0; i < 8; i++) grid[8][size - 8 + i] = get(7 - i);
};

const penalty = (grid, size) => {
  let score = 0;
  for (let r = 0; r < size; r++) {
    let run = 1;
    for (let c = 1; c < size; c++) {
      if (grid[r][c] === grid[r][c - 1]) run++;
      else {
        if (run >= 5) score += run - 2;
        run = 1;
      }
    }
    if (run >= 5) score += run - 2;
  }
  for (let c = 0; c < size; c++) {
    let run = 1;
    for (let r = 1; r < size; r++) {
      if (grid[r][c] === grid[r - 1][c]) run++;
      else {
        if (run >= 5) score += run - 2;
        run = 1;
      }
    }
    if (run >= 5) score += run - 2;
  }
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = grid[r][c];
      if (
        v === grid[r][c + 1] &&
        v === grid[r + 1][c] &&
        v === grid[r + 1][c + 1]
      ) {
        score += 3;
      }
    }
  }
  return score;
};

const buildMatrix = (text) => {
  const bytes = new TextEncoder().encode(text);
  const spec = VERSIONS.find(({ dataBytes }) => bytes.length + 2 <= dataBytes);
  if (!spec) throw new Error(`QR payload too long: ${bytes.length} bytes`);
  const { version, size, dataBytes, ecBytes, align } = spec;
  const data = encodeData(bytes, dataBytes);
  const codewords = [...data, ...computeEc(data, ecBytes)];

  const grid = Array.from({ length: size }, () => new Uint8Array(size));
  const reserved = Array.from({ length: size }, () => new Uint8Array(size));
  const set = (r, c, value) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    grid[r][c] = value;
    reserved[r][c] = 1;
  };

  // Three finder patterns + 1-module quiet separators.
  const placeFinder = (top, left) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const inside = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark =
          inside &&
          (dr === 0 ||
            dr === 6 ||
            dc === 0 ||
            dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        set(top + dr, left + dc, dark ? 1 : 0);
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Alignment pattern(s).
  for (const r of align) {
    for (const c of align) {
      if (reserved[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc));
          set(r + dr, c + dc, dist !== 1 ? 1 : 0);
        }
      }
    }
  }

  // Timing patterns + dark module.
  for (let i = 8; i < size - 8; i++) {
    set(6, i, i % 2 === 0 ? 1 : 0);
    set(i, 6, i % 2 === 0 ? 1 : 0);
  }
  set(4 * version + 9, 8, 1);

  // Reserve format info strips before placing data.
  for (let i = 0; i < 9; i++) {
    reserved[8][i] = 1;
    reserved[i][8] = 1;
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][size - 1 - i] = 1;
    reserved[size - 1 - i][8] = 1;
  }

  // Place data + EC bits in two-column zigzag right-to-left.
  let bitIndex = 0;
  let upward = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < size; step++) {
      const row = upward ? size - 1 - step : step;
      for (const dc of [0, -1]) {
        const c = col + dc;
        if (reserved[row][c]) continue;
        const byte = codewords[bitIndex >>> 3] ?? 0;
        const bit = (byte >>> (7 - (bitIndex & 7))) & 1;
        grid[row][c] = bit;
        bitIndex++;
      }
    }
    upward = !upward;
  }

  // Pick lowest-penalty mask.
  let best = null;
  let bestScore = Infinity;
  for (let mask = 0; mask < MASKS.length; mask++) {
    const candidate = grid.map((row) => row.slice());
    const flip = MASKS[mask];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!reserved[r][c] && flip(r, c)) candidate[r][c] ^= 1;
      }
    }
    placeFormat(candidate, size, formatBits(mask));
    const score = penalty(candidate, size);
    if (score < bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  return { size, matrix: best };
};

// Returns an SVG path for all dark modules inside a `size x size` viewBox.
export const makeQrCode = (text) => {
  const { size, matrix } = buildMatrix(text);
  const segments = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (matrix[r][c]) segments.push(`M${c},${r}h1v1h-1z`);
    }
  }
  return { size, path: segments.join(""), matrix };
};

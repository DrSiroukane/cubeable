// Where the five stickers of a side are drawn: a square that stands on a corner, and a
// triangle in each corner around it.
export const SKEWB_SIDE_SIZE = 3;

const HALF = SKEWB_SIDE_SIZE / 2;

const toPoints = (points) =>
  points
    .map((point) => point.map((value) => value.toFixed(3)).join())
    .join(" ");

// gap: between two stickers.
export const drawSkewbSide = (gap) => {
  // Along the slanting line, half of the gap is longer than straight across.
  const inside = gap / 2;
  const slant = inside * Math.SQRT2;
  const middle = [
    [HALF, slant],
    [SKEWB_SIDE_SIZE - slant, HALF],
    [HALF, SKEWB_SIDE_SIZE - slant],
    [slant, HALF],
  ];
  const leg = HALF - inside - slant;
  const makeCorner = (isRight, isBelow) => {
    const place = ([across, down]) => [
      isRight ? SKEWB_SIDE_SIZE - across : across,
      isBelow ? SKEWB_SIDE_SIZE - down : down,
    ];
    return {
      middle: place([inside + leg / 3, inside + leg / 3]),
      points: toPoints(
        [
          [inside, inside],
          [inside + leg, inside],
          [inside, inside + leg],
        ].map(place)
      ),
    };
  };
  return {
    whole: toPoints([
      [0, 0],
      [SKEWB_SIDE_SIZE, 0],
      [SKEWB_SIDE_SIZE, SKEWB_SIDE_SIZE],
      [0, SKEWB_SIDE_SIZE],
    ]),
    stickers: [
      makeCorner(false, false),
      makeCorner(true, false),
      { middle: [HALF, HALF], points: toPoints(middle) },
      makeCorner(false, true),
      makeCorner(true, true),
    ],
  };
};

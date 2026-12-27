const DARK = "#16202c";

// As a style, which is stronger than those for all the lines in the pictures of a cube.
export const Line = ({ path, stroke = DARK, width }) => (
  <path
    d={path}
    style={{ fill: "none", stroke, strokeWidth: width, strokeLinecap: "round" }}
  />
);

// An arrow in a drawn picture, between two points. gap: it stops a bit before both ends, as
// two arrows can meet there.
const Arrow = ({ from, to, gap = 0, head = 0.24 }) => {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]) - 2 * gap;
  const angle = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  const path = [
    `M0,0 H${length}`,
    `M${length - head},${-0.8 * head} L${length},0 L${length - head},${0.8 * head}`,
  ].join(" ");
  return (
    <g
      data-arrow
      transform={`translate(${from}) rotate(${angle}) translate(${gap} 0)`}
    >
      <Line path={path} width={0.2} />
      <Line path={path} stroke="#ffffff" width={0.09} />
    </g>
  );
};

export default Arrow;

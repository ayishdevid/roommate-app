// Compares two people and returns how well they match, from 0 to 100.
function matchPercent(me, other) {
  let score = 0;

  if (me.clean === other.clean) {
    score = score + 1;
  }
  if (me.sleep === other.sleep) {
    score = score + 1;
  }
  if (me.smoking === other.smoking) {
    score = score + 1;
  }

  return Math.round(score / 3 * 100);
}

module.exports = { matchPercent };

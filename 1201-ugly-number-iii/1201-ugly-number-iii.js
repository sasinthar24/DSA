/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function(n, a, b, c) {
     const gcd = (x, y) => {
        while (y !== 0) {
            [x, y] = [y, x % y];
        }
        return x;
    };

    const lcm = (x, y) => (x / gcd(x, y)) * y;

    const ab = lcm(a, b);
    const ac = lcm(a, c);
    const bc = lcm(b, c);
    const abc = lcm(ab, c);

    let left = 1;
    let right = 2 * 1e9;

    while (left < right) {
        const mid = Math.floor((left + right) / 2);

        const count =
            Math.floor(mid / a) +
            Math.floor(mid / b) +
            Math.floor(mid / c) -
            Math.floor(mid / ab) -
            Math.floor(mid / ac) -
            Math.floor(mid / bc) +
            Math.floor(mid / abc);

        if (count >= n) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
};
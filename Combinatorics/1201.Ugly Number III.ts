// inclusion - exclusion principle used here

function nthUglyNumber(n: number, a: number, b: number, c: number): number {
    let low = 1;
    let high = 2 * (10 ** 9);


    function gcd(x: number, y: number): number {
        return y == 0 ? x : gcd(y, x % y);
    }

    let lcmab = (a * b) / gcd(a, b);
    let lcmac = (a * c) / gcd(a, c);
    let lcmbc = (b * c) / gcd(b, c);
    let lcmabc = (a * lcmbc) / gcd(a, lcmbc);

    function countUglyNumbers(num: number) { // inclusion-exclusion formula here 
        let aCount = Math.floor(num / a);
        let bCount = Math.floor(num / b);
        let cCount = Math.floor(num / c);

        let abCount = Math.floor(num / lcmab);
        let bcCount = Math.floor(num / lcmbc);
        let acCount = Math.floor(num / lcmac);

        let abcCount = Math.floor(num / lcmabc);

        return aCount + bCount + cCount - abCount - bcCount - acCount + abcCount;
    }


    while (low <= high) {
        let mid = Math.floor((low + high) / 2);

        if (countUglyNumbers(mid) >= n) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return low;
};   
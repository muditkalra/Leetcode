#include <bits/stdc++.h>
using namespace std;

class Solution
{
public:
    using ll = long long;
    int gcd(int x, int y) { return y == 0 ? x : gcd(y, x % y); }

    int nthUglyNumber(int n, int a, int b, int c)
    {
        ll lcmab = lcm((ll)a, (ll)b);
        ll lcmac = lcm((ll)a, (ll)c);
        ll lcmbc = lcm((ll)b, (ll)c);
        ll lcmabc = lcm((ll)a, lcmbc);

        ll low = 1;
        ll high = 2 * 1e9 * 1LL;

        auto countUglyNumbers = [&](ll num)
        {
            ll aCount = num / a;
            ll bCount = num / b;
            ll cCount = num / c;

            ll abCount = num / lcmab;
            ll bcCount = num / lcmbc;
            ll acCount = num / lcmac;

            ll abcCount = num / lcmabc;

            return aCount + bCount + cCount - abCount - bcCount - acCount +
                   abcCount;
        };

        while (low <= high)
        {
            ll mid = (low + high) / 2;

            if (countUglyNumbers(mid) >= n)
            {
                high = mid - 1;
            }
            else
            {
                low = mid + 1;
            }
        }
        return (int)low;
    }
};
#include <bits/stdc++.h>
using namespace std;

class Solution
{
public:
    int n;
    vector<int> parent;
    vector<int> rank;

    int find(int x)
    {
        if (parent[x] != x)
        {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    void _union(int x, int y)
    {
        int xParent = find(x);
        int yParent = find(y);

        if (xParent == yParent)
            return;

        if (rank[xParent] > rank[yParent])
        {
            parent[yParent] = xParent;
        }
        else if (rank[yParent] > rank[xParent])
        {
            parent[xParent] = yParent;
        }
        else
        {
            parent[yParent] = xParent;
            rank[xParent]++;
        }
    }

    string smallestStringWithSwaps(string s, vector<vector<int>> &pairs)
    {
        n = s.size();
        parent.assign(n, 0);
        rank.assign(n, 1);

        for (int i = 0; i < n; i++)
        {
            parent[i] = i;
        }

        for (const auto &p : pairs)
        {
            _union(p[0], p[1]);
        }

        vector<vector<char>> compChar(n);

        for (int i = 0; i < n; i++)
        {
            int parent = find(i);
            compChar[parent].push_back(s[i]);
        }

        for (auto &row : compChar)
        {
            sort(begin(row), end(row), greater<char>());
        }

        string str = "";

        for (int i = 0; i < n; i++)
        {
            int parent = find(i);
            char ch = compChar[parent][compChar[parent].size() - 1];
            str += ch;
            compChar[parent].pop_back();
        }
        return str;
    }
};
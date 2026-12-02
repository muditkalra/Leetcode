class DSU {
    private parent: number[];
    private rank: number[];
    constructor(n: number) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.rank = Array.from({ length: n }, (_, i) => 1);
    }

    find(x: number): number {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]);
        }
        return this.parent[x];
    }


    union(x: number, y: number) {
        let xParent = this.find(x);
        let yParent = this.find(y);

        if (xParent == yParent) return;

        if (this.rank[xParent] > this.rank[yParent]) {
            this.parent[yParent] = xParent;
        } else if (this.rank[yParent] > this.rank[xParent]) {
            this.parent[xParent] = yParent;
        } else {
            this.parent[yParent] = xParent;
            this.rank[xParent]++;
        }
    }

}


function smallestStringWithSwaps(s: string, pairs: number[][]): string {
    let n = s.length;
    let compChar: string[][] = Array.from({ length: n }, () => []);

    let dsu = new DSU(n);

    for (let [x, y] of pairs) {
        dsu.union(x, y);
    }


    for (let i = 0; i < n; i++) {
        let parent = dsu.find(i);
        compChar[parent].push(s[i]);
    }

    for (let comp of compChar) {
        comp.sort((a, b) => b.charCodeAt(0) - a.charCodeAt(0));
    }


    let str = "";

    for (let i = 0; i < n; i++) {
        let parent = dsu.find(i);
        let char = compChar[parent][compChar[parent].length - 1];
        str += char;
        compChar[parent].pop();
    }

    return str;

};
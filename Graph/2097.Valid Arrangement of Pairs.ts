function validArrangement(pairs: number[][]): number[][] {
    let adj = new Map<number, number[]>();
    let indegree = new Map<number, number>();
    let outdegree = new Map<number, number>();

    for (let [u, v] of pairs) {
        indegree.set(v, (indegree.get(v) || 0) + 1);
        outdegree.set(u, (outdegree.get(u) || 0) + 1);

        let nodes = adj.get(u) || [];
        nodes.push(v);
        adj.set(u, nodes);
    }

    let startNode = pairs[0][0];
    for (let edge of adj.keys()) {
        let oDCount = outdegree.get(edge) || 0;
        let iDCount = indegree.get(edge) || 0;

        if (oDCount - iDCount == 1) {
            startNode = edge;
            break;
        }
    }

    // dfs; 
    let eulerPath = [];
    let st = [];

    st.push(startNode);

    while (st.length) {
        let cur: number = st[st.length - 1];
        let childrens: number[] = adj.get(cur) || [];
        if (childrens.length > 0) {
            let ngbr: number = childrens.pop()!;
            adj.set(cur, childrens);
            st.push(ngbr);
        } else {
            eulerPath.push(cur);
            st.pop();
        }
    }
    eulerPath.reverse();
    let result = [];

    for (let i = 0; i < eulerPath.length - 1; i++) {
        result.push([eulerPath[i], eulerPath[i + 1]]);
    }
    return result;
}
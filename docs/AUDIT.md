# Auditing the KaleKit dependency graph

Edit [graph.js](graph.js) only. [index.html](index.html) derives color, shape, position, and the detail panel from that file. Do not hard-code a color, a coordinate, or a description in the renderer. Do not add a second copy of the hierarchy.

`window.KALEKIT_GRAPH` must stay JSON-compatible: no functions, no `undefined`, no comments, and no trailing commas inside the object. A comment above the assignment is fine.

## Edge contract

An arrow points from parent to child. Roots are on the left. Horizontal position is the longest path from a root, recomputed from `parents`. A rank with many nodes wraps into several visual columns so the labels stay readable. Order inside a rank is the barycenter of its parents. Nothing in `graph.js` stores an x or a y.

A parent is an optimal implementation. Its correctness tests pass, and its benchmarks meet the baseline named on that node. A child is not started until every parent has both.

The page banner prints `edgeContract`. Change the sentence there if the contract itself changes.

## Baseline rule

Each node carries its own `baseline`, so a bad comparison can be corrected without editing the page.

- If CPython or the standard library implements the thing in C (`list`, `dict`, `set`, `deque`, `heapq`, `sorted`, `bisect`, `math.gcd`, `pow`), that implementation is the known-good baseline. KaleKit is optimal when the complexity matches and the benchmark records the constant-factor gap. Pure Python is not required to beat C.
- If vanilla Python has no equivalent, the baseline is the textbook complexity plus a named slower reference: a sorted list, a brute-force graph search, or the sibling algorithm that solves the same problem.

## Schema

`edgeContract` is a string.

`nodes` is an array. Each node has exactly these fields:

- `id` — unique, stable, lowercase, words separated by underscores.
- `name` — the label drawn on the node.
- `kind` — `structure` or `algorithm`. Structures get a dark square border. Algorithms get a thicker violet border and rounded corners.
- `tier` — `1`, `2`, or `3`. Tier is curriculum difficulty, not build depth. Tier 1 is blue, tier 2 is yellow, tier 3 is red. A Fenwick tree stays tier 2 even though its only parent is the dynamic array.
- `summary` — one sentence for the hover tooltip, along with the name, tier, and kind.
- `description` — the click-panel paragraph. Say what the node is and why those parents are the ones it waits on.
- `python` — `built-in`, `stdlib`, `partial`, or `absent`.
- `pythonDetail` — the concrete Python name, or why the nearby tool is not this node.
- `baseline` — the known-good comparison and the complexity bar.
- `parents` — an array of ids. The renderer builds children from this array. Do not store children, colors, or positions.

Hash functions are `algorithm`. Graphs, trees, heaps, and caches are `structure`. Sorts, search, graph search, flow, dynamic programming, numeric routines, and geometry routines are `algorithm`.

## Spine choices already made

Change these only when common practice says the library should import a different implementation:

- The hash map later nodes import is open addressing (`hash_map`). Chaining is the sibling `chaining_hash_map`.
- The balanced tree later nodes import is `red_black_tree`. AVL, the treap, and the splay tree are siblings.
- Dijkstra, Prim, and A* import `indexed_heap` once decrease-key exists. The first Dijkstra and Prim (`dijkstra_lazy`, `prim_lazy`) may use the plain binary heap. Binomial and Fibonacci heaps must not become that import.
- The suffix tree is built from the LCP array, which already depends on the prefix-doubling suffix array. Ukkonen and SA-IS are siblings and are not on that path.
- `integer_graph` uses vertices `0..n-1`. `labeled_graph` is a hash map onto those vertices. Shortest paths, flow, and search stay on the integer graph.
- `deque` is the linked teaching deque. `block_deque` is the circular-block representation behind `collections.deque`.
- One syllabus bullet that names two different algorithms is two nodes (0/1 knapsack and unbounded knapsack, KMP and the naive matcher). Kosaraju and Tarjan stay one node because they return the same partition. Andrew's monotone chain is the one convex hull; Graham scan is not a second node.

## Checklist

The page refuses to draw a broken graph. It reports duplicate ids, missing fields, unknown parents, a self-parent, a bad `kind` or `tier` or `python`, and any cycle.

Before finishing an audit, also check by hand:

- Every entry you believe belongs in an undergraduate or graduate curriculum appears once.
- Tier matches difficulty, not how early the node can be built.
- Kind matches structure versus algorithm.
- A parent list is the implementations this node actually needs, not a topic that is merely related.
- A node that common practice would not teach is deleted. Leaving it disconnected is worse.
- A second copy of a structure is not added when a parent link would do.
- `baseline` names a real oracle. It does not say "as fast as possible" with no comparison.
- Opening `index.html` from disk still shows the banner, the legend, a fitted graph, a hover summary, and a click panel. The page loads `graph.js` with a script tag because `fetch` of a JSON file fails on `file://`.

## How to change the graph

Add a node by appending one object and listing its parents. Reparent by editing `parents` only. Retier by changing `tier` only. Rename the visible label with `name`; keep `id` stable unless you also update every parent that cites it.

After the edit, reload `index.html`. Roots should sit on the left, arrows should point at children, and the click panel should show the new description and baseline.

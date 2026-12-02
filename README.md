# KaleKit

KaleKit is a teaching library of data structures and algorithms. The first artifact is the dependency graph: which pieces have to be optimal before the next one is built.

Open [docs/index.html](docs/index.html) in a browser. The page loads [docs/graph.js](docs/graph.js) directly, so it works from disk.

An arrow points from parent to child. A parent is an optimal implementation: its correctness tests pass, and its benchmarks meet the baseline named on that node.

Blue, yellow, and red are the elementary, algorithms-course, and advanced tiers. A dark square border is a structure. A rounded violet border is an algorithm. Hovering a node shows a one-line summary. Clicking it keeps the description, the Python status, and the benchmark baseline.

Auditors change the hierarchy in `docs/graph.js` only. The schema, the edge contract, and the checklist are in [docs/AUDIT.md](docs/AUDIT.md).

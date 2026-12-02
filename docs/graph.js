/* KaleKit dependency hierarchy.
   Auditors edit the object assigned to window.KALEKIT_GRAPH.
   Schema, edge contract, and checklist: docs/AUDIT.md.
   The object is JSON-compatible. Do not add functions, undefined, or trailing commas.
   Colors and positions are derived by docs/index.html. Do not store them here. */
window.KALEKIT_GRAPH = {
  "edgeContract": "A parent is an optimal implementation. Its correctness tests pass, and its benchmarks meet the baseline named on that node. A child is not started until every parent has both.",
  "nodes": [
    {
      "id": "dynamic_array",
      "name": "Dynamic array",
      "kind": "structure",
      "tier": 1,
      "summary": "Growable random-access array with amortized constant append.",
      "description": "The first KaleKit container. It hides a Python list and uses that list only as a raw slot buffer, because pure Python has no realloc. Later modules call this type instead of reaching for the buffer. Indexing is O(1) and append is amortized O(1).",
      "python": "built-in",
      "pythonDetail": "list. array.array and bytearray are packed alternatives.",
      "baseline": "CPython list. Amortized O(1) append and O(1) index. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": []
    },
    {
      "id": "singly_linked_list",
      "name": "Singly linked list",
      "kind": "structure",
      "tier": 1,
      "summary": "Nodes linked by one forward reference, with head insert and traversal.",
      "description": "A pointer structure built from ordinary object references. Head insertion and deletion are O(1). It is the parent of the queue, the doubly linked list, the skip list, and hash chaining.",
      "python": "absent",
      "pythonDetail": "No node-level linked list in the language or the standard library.",
      "baseline": "O(1) head insert and O(n) index. Compare against a Python list used only as an oracle for the sequence of values.",
      "parents": []
    },
    {
      "id": "binary_tree",
      "name": "Binary tree",
      "kind": "structure",
      "tier": 1,
      "summary": "Linked binary tree plus inorder, preorder, postorder, and level-order walks.",
      "description": "The pointer skeleton for later search trees. The walks are part of this node because they only need the node shape. The binary search tree is the child that adds the search invariant.",
      "python": "absent",
      "pythonDetail": "No binary-tree type in vanilla Python.",
      "baseline": "Each traversal visits every node once. Compare against a recursive reference walk checked against a stored parent map.",
      "parents": []
    },
    {
      "id": "hash_functions",
      "name": "Hash functions",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Polynomial rolling hash and a small family of integer hashes.",
      "description": "Pure functions, with no KaleKit parent. They feed the open-addressed hash map, chaining, Rabin-Karp, and the probabilistic filters. Python's built-in hash is randomized per process and is not these teaching functions. Universal hashing is a later refinement and is not a parent of the spine map.",
      "python": "partial",
      "pythonDetail": "hash exists and is randomized. The classic teaching functions are not exposed.",
      "baseline": "A deterministic rolling hash matches an independent recomputation. Compare against a second implementation of the same polynomial hash.",
      "parents": []
    },
    {
      "id": "gcd",
      "name": "Euclid GCD",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Greatest common divisor by Euclid's algorithm.",
      "description": "A numeric root with no KaleKit parent. Extended Euclid is the child that also returns Bezout coefficients.",
      "python": "stdlib",
      "pythonDetail": "math.gcd.",
      "baseline": "math.gcd. O(log min(a, b)) arithmetic steps. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": []
    },
    {
      "id": "modular_exponentiation",
      "name": "Modular exponentiation",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Fast exponentiation by squaring modulo m.",
      "description": "A numeric root. Miller-Rabin is the child that uses it. The teaching code should match binary exponentiation, including the modular reduction at each square.",
      "python": "built-in",
      "pythonDetail": "pow(base, exp, mod).",
      "baseline": "pow(base, exp, mod). O(log exponent) multiplications. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": []
    },
    {
      "id": "karatsuba",
      "name": "Karatsuba multiplication",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Recursive multiplication of large integers in three half-size products.",
      "description": "A terminal numeric algorithm with no KaleKit parent. Nothing else imports it. It exists so the three-product recurrence is visible. Python's int already multiplies in C.",
      "python": "absent",
      "pythonDetail": "Visible Karatsuba is absent. Python int already uses an efficient multiplication algorithm in C.",
      "baseline": "Python int multiplication. O(n^log2(3)) digit multiplications for the teaching code. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": []
    },
    {
      "id": "reservoir_sampling",
      "name": "Reservoir sampling",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Uniform sample of k items from a stream of unknown length.",
      "description": "A terminal streaming algorithm with no KaleKit parent. Nothing else imports it. Algorithm R keeps a reservoir of size k and replaces items with probability k/i.",
      "python": "partial",
      "pythonDetail": "random.sample draws from a known finite population, which is a different problem.",
      "baseline": "Each subset of size k is equally likely. Compare against a chi-squared check of inclusion frequencies over many streams, plus random.sample on a fully materialized list as a finite-population check.",
      "parents": []
    },
    {
      "id": "stack",
      "name": "Stack",
      "kind": "structure",
      "tier": 1,
      "summary": "LIFO container with O(1) push and pop.",
      "description": "Built on the dynamic array. Depth-first search, Hierholzer's Eulerian walk, the convex hull, and the persistent stack all wait on this stack rather than on a raw list.",
      "python": "partial",
      "pythonDetail": "The usual idiom is list.append and list.pop. queue.LifoQueue is the thread-safe version.",
      "baseline": "list.append and list.pop. O(1) push and pop. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "circular_buffer",
      "name": "Circular buffer",
      "kind": "structure",
      "tier": 1,
      "summary": "Fixed-capacity ring with head and tail indexes.",
      "description": "Built on the dynamic array. It is the parent of the block deque, which is the representation CPython uses for collections.deque. The teaching deque itself is the linked child of the doubly linked list.",
      "python": "absent",
      "pythonDetail": "No fixed ring buffer in the standard library.",
      "baseline": "O(1) insert and remove at both ends while the buffer is not full. Compare against a collections.deque of the same capacity used as an oracle.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "binary_heap",
      "name": "Binary heap",
      "kind": "structure",
      "tier": 1,
      "summary": "Array-backed min-heap with heapify, push, and pop.",
      "description": "Built on the dynamic array by the usual index arithmetic: children of i live at 2i+1 and 2i+2. This is the heap that lazy Dijkstra, lazy Prim, heapsort, and Huffman call. Decrease-key waits for the indexed heap. Binomial and Fibonacci heaps are siblings and must not become that import.",
      "python": "stdlib",
      "pythonDetail": "heapq: functions over a list, min-heap only, no decrease-key and no delete-arbitrary.",
      "baseline": "heapq. O(n) heapify and O(log n) push and pop. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "union_find",
      "name": "Union-find",
      "kind": "structure",
      "tier": 1,
      "summary": "Disjoint sets with union by rank and path compression.",
      "description": "Parent and rank live in dynamic arrays indexed by element. Kruskal is the child that imports it. Component size is part of the structure.",
      "python": "absent",
      "pythonDetail": "No disjoint-set type in vanilla Python.",
      "baseline": "Nearly O(1) per operation under the inverse Ackermann bound. Compare against a parent-pointer oracle that uses union by rank without compression and checks the same connectivity.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "integer_graph",
      "name": "Integer graph",
      "kind": "structure",
      "tier": 1,
      "summary": "Directed and undirected graphs on vertices 0..n-1, as lists and as a matrix.",
      "description": "Adjacency lists and the adjacency matrix are dynamic arrays. Weighted and unweighted edges both live here. Search, shortest paths, and flow stay on this graph. Arbitrary labels are a separate later node and are not a parent of those algorithms.",
      "python": "partial",
      "pythonDetail": "graphlib.TopologicalSorter consumes predecessor lists and only produces a topological order.",
      "baseline": "Edge insertion and neighbor iteration match the stored pairs. Compare against a dict of sets used only as an oracle.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "fenwick_tree",
      "name": "Fenwick tree",
      "kind": "structure",
      "tier": 2,
      "summary": "Binary indexed tree for prefix sums, including range update and point query.",
      "description": "Curriculum tier 2, with no parent beyond the dynamic array, so it can be built as soon as the array is optimal. The index trick i += i & -i is the whole structure.",
      "python": "absent",
      "pythonDetail": "No Fenwick tree in vanilla Python.",
      "baseline": "O(log n) point update and prefix query. Compare against a plain array with a scanned prefix, on the same updates.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "segment_tree",
      "name": "Segment tree",
      "kind": "structure",
      "tier": 2,
      "summary": "Range tree with point update, then lazy range update.",
      "description": "Stored in a dynamic array, the same way a heap is. Tier 2 even though the array is the only parent. The lazy variant is the second half of this node, not a separate structure.",
      "python": "absent",
      "pythonDetail": "No segment tree in vanilla Python.",
      "baseline": "O(log n) range query and update. Compare against a plain array scanned on each query, on the same updates.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "sparse_table",
      "name": "Sparse table",
      "kind": "structure",
      "tier": 2,
      "summary": "Static range-minimum table with O(1) queries after O(n log n) build.",
      "description": "A dynamic array of dyadic ranges. Binary-lifting lowest common ancestors reuse this idea and are the child. The table does not support updates.",
      "python": "absent",
      "pythonDetail": "No sparse table in vanilla Python.",
      "baseline": "O(1) idempotent range queries after O(n log n) preprocessing. Compare against a linear scan of each query range.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "hash_map",
      "name": "Hash map",
      "kind": "structure",
      "tier": 1,
      "summary": "Open-addressed map. This is the map later code imports.",
      "description": "Slots live in a dynamic array and hashes come from the hash-function node. Separate chaining is a sibling and also needs the singly linked list. The hash set, the LRU cache, the LFU cache, and the labeled graph import this map. Universal hashing refines the hash family later and is not a parent.",
      "python": "built-in",
      "pythonDetail": "dict: compact open addressing, insertion-ordered since Python 3.7.",
      "baseline": "CPython dict. Expected O(1) insert, lookup, and delete at a load factor below 1. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array",
        "hash_functions"
      ]
    },
    {
      "id": "hash_set",
      "name": "Hash set",
      "kind": "structure",
      "tier": 1,
      "summary": "Set of keys built on the open-addressed map.",
      "description": "A thin structure over the spine hash map. It does not grow a second table implementation. Chaining is not its parent.",
      "python": "built-in",
      "pythonDetail": "set and frozenset.",
      "baseline": "CPython set. Expected O(1) insert, membership, and delete. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "hash_map"
      ]
    },
    {
      "id": "trie",
      "name": "Trie",
      "kind": "structure",
      "tier": 1,
      "summary": "Prefix tree whose children are slots in a small array.",
      "description": "A fixed-alphabet trie, so the child table is a dynamic array rather than a hash map. Aho-Corasick is the child that adds failure links. A map-backed trie would wait on the hash map; this node does not.",
      "python": "absent",
      "pythonDetail": "No trie in vanilla Python.",
      "baseline": "Insert and lookup are O(length). Compare against a set of strings checked with startswith for the same prefixes.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "b_tree",
      "name": "B-tree",
      "kind": "structure",
      "tier": 2,
      "summary": "Balanced search tree whose nodes hold sorted arrays of keys.",
      "description": "Depends on the dynamic array inside each node, not on the binary search tree. The B+ tree and the rope are the children. Algorithms that need an ordered dictionary import the red-black tree, not this one.",
      "python": "absent",
      "pythonDetail": "No B-tree type in vanilla Python.",
      "baseline": "Search, insert, and delete are O(log n). Compare against a sorted dynamic array, or the red-black tree, on the same keys.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "queue",
      "name": "Queue",
      "kind": "structure",
      "tier": 1,
      "summary": "FIFO queue with O(1) enqueue and dequeue.",
      "description": "Built on the singly linked list so dequeue does not slide an array. Breadth-first search, Kahn's half of topological sort, and Gale-Shapley wait on this queue.",
      "python": "partial",
      "pythonDetail": "collections.deque is the usual FIFO. queue.Queue adds locks.",
      "baseline": "collections.deque append and popleft. O(1) enqueue and dequeue. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "singly_linked_list"
      ]
    },
    {
      "id": "doubly_linked_list",
      "name": "Doubly linked list",
      "kind": "structure",
      "tier": 1,
      "summary": "Nodes with predecessor and successor, including splice.",
      "description": "The two-link version of the singly linked list. The teaching deque, the LRU cache, and the LFU cache splice these nodes. It does not pretend to be collections.deque, which is a block deque.",
      "python": "absent",
      "pythonDetail": "collections.deque is a block-linked deque and does not expose nodes.",
      "baseline": "O(1) splice given a node handle. Compare against a Python list used as an oracle for the resulting order.",
      "parents": [
        "singly_linked_list"
      ]
    },
    {
      "id": "skip_list",
      "name": "Skip list",
      "kind": "structure",
      "tier": 2,
      "summary": "Randomized tower of linked lists with expected logarithmic search.",
      "description": "A direct child of the singly linked list. Nothing else imports it. Promotion of a node is a coin flip, so tests check the search invariant and the expected height rather than a fixed shape.",
      "python": "absent",
      "pythonDetail": "No skip list in vanilla Python.",
      "baseline": "Expected O(log n) search, insert, and delete. Compare against a sorted list, or the red-black tree, on the same keys.",
      "parents": [
        "singly_linked_list"
      ]
    },
    {
      "id": "deque",
      "name": "Deque",
      "kind": "structure",
      "tier": 1,
      "summary": "Double-ended queue as a teaching wrapper over linked nodes.",
      "description": "The chart builds this from the doubly linked list so both ends and splices are visible. CPython's collections.deque is the block deque, which is a separate node on the circular buffer. Callers who only need both ends can use either once it is optimal.",
      "python": "partial",
      "pythonDetail": "collections.deque is the production deque. This node is the linked teaching version and does not expose CPython's blocks.",
      "baseline": "collections.deque. O(1) insert and pop at either end. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "doubly_linked_list"
      ]
    },
    {
      "id": "lru_cache",
      "name": "LRU cache",
      "kind": "structure",
      "tier": 3,
      "summary": "Map that evicts the least recently used key.",
      "description": "The hash map finds the node and the doubly linked list keeps access order. Curriculum tier 3, even though both parents are elementary, because the point of the node is the combination. It is a mutable map, not a function decorator.",
      "python": "partial",
      "pythonDetail": "functools.lru_cache decorates a function. OrderedDict.move_to_end is the usual hand-rolled substrate.",
      "baseline": "Get and put are O(1), and the eviction order matches a recency list. Compare against an OrderedDict oracle that moves keys to the end on access.",
      "parents": [
        "hash_map",
        "doubly_linked_list"
      ]
    },
    {
      "id": "bst",
      "name": "Binary search tree",
      "kind": "structure",
      "tier": 1,
      "summary": "Unbalanced search tree with insert, delete, successor, min, and max.",
      "description": "Adds the search invariant to the binary tree. Rotations are not here. Red-black, AVL, the treap, the splay tree, and the scapegoat tree are the children that add balance. The kd-tree reuses the partition idea.",
      "python": "absent",
      "pythonDetail": "No binary search tree in vanilla Python.",
      "baseline": "Inorder is sorted. Search is O(height). Compare against a sorted list of the same keys.",
      "parents": [
        "binary_tree"
      ]
    },
    {
      "id": "red_black_tree",
      "name": "Red-black tree",
      "kind": "structure",
      "tier": 2,
      "summary": "Balanced search tree. This is the ordered tree later code imports.",
      "description": "Built by coloring and rotating the binary search tree. Order-statistic trees, interval trees, and the persistent red-black tree import this one. AVL is the sibling and is not their parent. CPython's dict is a hash table, not this tree.",
      "python": "absent",
      "pythonDetail": "dict is a hash table, not a red-black tree.",
      "baseline": "O(log n) search, insert, and delete, with equal black height on every path. Compare against a sorted list, and a black-height checker.",
      "parents": [
        "bst"
      ]
    },
    {
      "id": "order_statistic_tree",
      "name": "Order-statistic tree",
      "kind": "structure",
      "tier": 2,
      "summary": "Red-black tree with subtree sizes, so rank and select are logarithmic.",
      "description": "Each node stores the size of its subtree on top of the red-black tree. Select and rank are the new operations. AVL could host the same sizes; this spine uses red-black.",
      "python": "absent",
      "pythonDetail": "No order-statistic tree in vanilla Python.",
      "baseline": "Rank and select are O(log n). Compare against a sorted list, where select is indexing and rank is a binary search.",
      "parents": [
        "red_black_tree"
      ]
    },
    {
      "id": "interval_tree",
      "name": "Interval tree",
      "kind": "structure",
      "tier": 2,
      "summary": "Red-black tree that stores intervals and the maximum endpoint in each subtree.",
      "description": "Stabbing queries and overlap queries sit on the red-black tree. Bentley-Ottmann keeps its sweep status in this tree.",
      "python": "absent",
      "pythonDetail": "No interval tree in vanilla Python.",
      "baseline": "O(log n) stabbing queries. Compare against a scan of every stored interval.",
      "parents": [
        "red_black_tree"
      ]
    },
    {
      "id": "persistent_red_black",
      "name": "Persistent red-black tree",
      "kind": "structure",
      "tier": 3,
      "summary": "Path-copying red-black tree. Updates return a new root and keep the old one.",
      "description": "A terminal child of the ephemeral red-black tree. Nodes on the updated path are copied; the rest are shared. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No persistent tree in vanilla Python.",
      "baseline": "Each version supports O(log n) search, and old roots still see their original keys. Compare against one sorted list per version.",
      "parents": [
        "red_black_tree"
      ]
    },
    {
      "id": "splay_tree",
      "name": "Splay tree",
      "kind": "structure",
      "tier": 3,
      "summary": "Binary search tree that splays the accessed node to the root.",
      "description": "Amortized balance by rotation, with no stored colors or heights. The link-cut tree is the child. AVL and red-black are the other balance siblings and do not import this tree.",
      "python": "absent",
      "pythonDetail": "No splay tree in vanilla Python.",
      "baseline": "Amortized O(log n) access. Compare against a sorted list of the same keys.",
      "parents": [
        "bst"
      ]
    },
    {
      "id": "link_cut_tree",
      "name": "Link-cut tree",
      "kind": "structure",
      "tier": 3,
      "summary": "Dynamic tree that represents a forest of preferred paths as splay trees.",
      "description": "A terminal graduate structure. Link, cut, and path aggregate wait on a correct splay tree. Nothing else imports it, and the implementation is easy to get subtly wrong.",
      "python": "absent",
      "pythonDetail": "No link-cut tree in vanilla Python.",
      "baseline": "Link, cut, and path queries match a forest stored as parent pointers. Compare against an explicit parent-pointer forest on small cases.",
      "parents": [
        "splay_tree"
      ]
    },
    {
      "id": "b_plus_tree",
      "name": "B+ tree",
      "kind": "structure",
      "tier": 2,
      "summary": "B-tree whose keys live in a linked sequence of leaves.",
      "description": "Internal nodes only route. Leaves hold every key and point at the next leaf, which is what range scans want. The parent is the B-tree, not the binary search tree.",
      "python": "absent",
      "pythonDetail": "No B+ tree in vanilla Python.",
      "baseline": "Search is O(log n), and a leaf walk yields the sorted keys. Compare against a sorted list of the same keys.",
      "parents": [
        "b_tree"
      ]
    },
    {
      "id": "rope",
      "name": "Rope",
      "kind": "structure",
      "tier": 3,
      "summary": "Balanced tree of string chunks for large editable text.",
      "description": "A B-tree whose leaves are string pieces, so concatenation and slice are logarithmic in the number of chunks. Python str is immutable and is not a rope. The gap buffer is the small-text sibling, not a parent.",
      "python": "absent",
      "pythonDetail": "str is an immutable array of characters, not a rope.",
      "baseline": "Concatenation and index match a contiguous string. Compare against Python str on the same edits, which is the oracle and will often be faster for small texts.",
      "parents": [
        "b_tree"
      ]
    },
    {
      "id": "indexed_heap",
      "name": "Indexed heap",
      "kind": "structure",
      "tier": 2,
      "summary": "Binary heap with handles, so decrease-key and delete are logarithmic.",
      "description": "The spine heap keeps an array of positions. Decrease-key Dijkstra, decrease-key Prim, and A* import this heap. Fibonacci and binomial heaps also offer decrease-key and must not replace this import.",
      "python": "absent",
      "pythonDetail": "heapq has no decrease-key and no delete-arbitrary.",
      "baseline": "O(log n) decrease-key and delete. Compare against heapq with duplicate entries, checking that the best key for each handle matches.",
      "parents": [
        "binary_heap"
      ]
    },
    {
      "id": "binary_max_heap",
      "name": "Binary max-heap",
      "kind": "structure",
      "tier": 1,
      "summary": "Array-backed max-heap, the mirror of the min-heap.",
      "description": "The same shape as the binary heap with the comparison reversed. It is a sibling, not a parent of Dijkstra. Negating keys in heapq is the practical stand-in and is not a separate type.",
      "python": "partial",
      "pythonDetail": "heapq is a min-heap. A max-heap is usually simulated by negating keys.",
      "baseline": "heapq on negated keys. O(log n) push and pop. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "binary_heap"
      ]
    },
    {
      "id": "priority_queue",
      "name": "Priority queue",
      "kind": "structure",
      "tier": 1,
      "summary": "Queue ADT that pops the minimum key, implemented by the binary heap.",
      "description": "The ADT in front of the min-heap: push a key and pop the minimum. It does not add decrease-key. That stays on the indexed heap.",
      "python": "partial",
      "pythonDetail": "queue.PriorityQueue is a locked wrapper around heapq and has the same algorithmic limits.",
      "baseline": "heapq. O(log n) push and pop-min. Do not treat lock overhead as part of the algorithm. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "binary_heap"
      ]
    },
    {
      "id": "circular_linked_list",
      "name": "Circular linked list",
      "kind": "structure",
      "tier": 1,
      "summary": "Singly linked list whose tail points back at the head.",
      "description": "A terminal sibling of the linear linked list. Nothing else imports it. The last node holds a reference to the first, so a walk needs an explicit stop.",
      "python": "absent",
      "pythonDetail": "No circular list in vanilla Python.",
      "baseline": "A full cycle visits each node once and returns to the head. Compare against a Python list of the same values, walked with modular indexes.",
      "parents": [
        "singly_linked_list"
      ]
    },
    {
      "id": "chaining_hash_map",
      "name": "Chaining hash map",
      "kind": "structure",
      "tier": 1,
      "summary": "Hash map whose buckets are singly linked lists.",
      "description": "The sibling of open addressing. Buckets are a dynamic array, each collision chain is a singly linked list, and the hash comes from the hash-function node. The hash set and the caches import the open-addressed map, not this one.",
      "python": "partial",
      "pythonDetail": "dict is open addressing, not a visible chaining table.",
      "baseline": "CPython dict. Expected O(1) operations. Chaining may use more memory and should still match dict's results. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array",
        "singly_linked_list",
        "hash_functions"
      ]
    },
    {
      "id": "block_deque",
      "name": "Block deque",
      "kind": "structure",
      "tier": 1,
      "summary": "Deque stored as a linked sequence of fixed circular blocks.",
      "description": "This is the representation behind collections.deque. Each block is a circular buffer. The linked teaching deque is the other node. Nothing else is required to import this one.",
      "python": "stdlib",
      "pythonDetail": "collections.deque is a doubly linked series of fixed blocks.",
      "baseline": "collections.deque. O(1) operations at either end. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "circular_buffer"
      ]
    },
    {
      "id": "avl_tree",
      "name": "AVL tree",
      "kind": "structure",
      "tier": 2,
      "summary": "Binary search tree kept balanced by subtree height.",
      "description": "A sibling of the red-black tree, also built from the unbalanced BST. Balance factors differ by at most one. Order-statistic and interval trees on this spine use red-black instead, so nothing else imports AVL.",
      "python": "absent",
      "pythonDetail": "No AVL tree in vanilla Python.",
      "baseline": "O(log n) operations and a height balance within 1. Compare against a sorted list of the same keys.",
      "parents": [
        "bst"
      ]
    },
    {
      "id": "treap",
      "name": "Treap",
      "kind": "structure",
      "tier": 2,
      "summary": "Binary search tree whose random priorities also form a heap.",
      "description": "A sibling of red-black and AVL. The heap order is on the random priorities, not on the indexed heap structure. Expected height is logarithmic. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No treap in vanilla Python.",
      "baseline": "Expected O(log n) search, and the heap property holds on priorities. Compare against a sorted list of the same keys.",
      "parents": [
        "bst"
      ]
    },
    {
      "id": "scapegoat_tree",
      "name": "Scapegoat tree",
      "kind": "structure",
      "tier": 3,
      "summary": "Search tree that rebuilds a subtree into an array when it gets unbalanced.",
      "description": "A terminal sibling of the other balanced trees. The search structure is the BST. The rebuild flattens a subtree into a dynamic array and folds it back into a perfect tree. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No scapegoat tree in vanilla Python.",
      "baseline": "Amortized O(log n) insert and delete. Compare against a sorted list of the same keys.",
      "parents": [
        "bst",
        "dynamic_array"
      ]
    },
    {
      "id": "binomial_heap",
      "name": "Binomial heap",
      "kind": "structure",
      "tier": 2,
      "summary": "Heap of heap-ordered binomial trees, with logarithmic merge.",
      "description": "A sibling of the indexed binary heap, taught after the array heap exists. Decrease-key Dijkstra imports the indexed heap, not this one. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No binomial heap in vanilla Python.",
      "baseline": "O(log n) insert, merge, and delete-min. Compare against heapq, checking that successive minima match.",
      "parents": [
        "binary_heap"
      ]
    },
    {
      "id": "fibonacci_heap",
      "name": "Fibonacci heap",
      "kind": "structure",
      "tier": 2,
      "summary": "Heap with amortized constant decrease-key, as used in the CLRS proofs.",
      "description": "A sibling of the indexed binary heap. CLRS proves Dijkstra and Prim with this heap. KaleKit's Dijkstra and Prim still import the indexed binary heap so the practical path stays one implementation. Nothing else imports this node.",
      "python": "absent",
      "pythonDetail": "No Fibonacci heap in vanilla Python.",
      "baseline": "Amortized O(1) decrease-key and amortized O(log n) delete-min. Compare against an indexed binary heap on the same handle updates.",
      "parents": [
        "binary_heap"
      ]
    },
    {
      "id": "d_ary_heap",
      "name": "D-ary heap",
      "kind": "structure",
      "tier": 2,
      "summary": "Heap with d children per node instead of two.",
      "description": "A small variant of the binary heap. Wider nodes mean shallower trees and more work per sift. Nothing else imports it. Dijkstra stays on the binary and indexed heaps.",
      "python": "absent",
      "pythonDetail": "heapq is binary.",
      "baseline": "O(d log_d n) push and pop for a fixed d. Compare against heapq, checking that successive minima match.",
      "parents": [
        "binary_heap"
      ]
    },
    {
      "id": "van_emde_boas",
      "name": "Van Emde Boas tree",
      "kind": "structure",
      "tier": 3,
      "summary": "Integer set with O(log log U) insert, delete, and successor.",
      "description": "The CLRS integer-universe tree, laid out as recursive clusters over a dynamic array of the universe. A y-fast trie is the alternative mentioned with this bullet and is not a second node. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No van Emde Boas tree in vanilla Python.",
      "baseline": "Successor and insert are O(log log U). Compare against a sorted set of integers over a small universe.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "labeled_graph",
      "name": "Labeled graph",
      "kind": "structure",
      "tier": 2,
      "summary": "Hash map from an arbitrary vertex label to an integer graph index.",
      "description": "A wrapper, not a second graph algorithm surface. Shortest paths, flow, and search stay on the integer graph. This node exists so labels have one place to live.",
      "python": "absent",
      "pythonDetail": "No general graph type. graphlib.TopologicalSorter only orders prerequisites.",
      "baseline": "Label lookup is expected O(1), and the underlying edges match the integer graph. Compare against a dict of neighbor sets.",
      "parents": [
        "integer_graph",
        "hash_map"
      ]
    },
    {
      "id": "universal_hashing",
      "name": "Universal hashing",
      "kind": "algorithm",
      "tier": 3,
      "summary": "A hash family where each pair of keys collides with probability 1/m.",
      "description": "A later refinement of the teaching hash functions. The spine hash map does not wait on it. Tests should check the pairwise collision bound on a drawn family, not only that one function looks random.",
      "python": "absent",
      "pythonDetail": "Python hash is a single salted function, not a selectable universal family.",
      "baseline": "Pairwise collisions stay near 1/m across a drawn family. Compare against an exact collision count over a small key set.",
      "parents": [
        "hash_functions"
      ]
    },
    {
      "id": "persistent_stack",
      "name": "Persistent stack",
      "kind": "structure",
      "tier": 3,
      "summary": "Path-copying stack. Push and pop return a new version and keep the old one.",
      "description": "A terminal child of the ephemeral stack. Sharing the unchanged tail is the whole trick. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No persistent stack in vanilla Python.",
      "baseline": "Each version's pop sequence matches the pushes that created it. Compare against one list per version.",
      "parents": [
        "stack"
      ]
    },
    {
      "id": "persistent_queue",
      "name": "Persistent queue",
      "kind": "structure",
      "tier": 3,
      "summary": "Path-copying queue. Enqueue and dequeue return a new version.",
      "description": "A terminal child of the ephemeral queue. A real persistent queue is more than a copied linked list; the node is here so that cost is visible. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No persistent queue in vanilla Python.",
      "baseline": "Each version dequeues the same sequence as an ordinary queue. Compare against one list per version.",
      "parents": [
        "queue"
      ]
    },
    {
      "id": "gap_buffer",
      "name": "Gap buffer",
      "kind": "structure",
      "tier": 3,
      "summary": "Editable text stored as an array with a gap at the cursor.",
      "description": "A dynamic array with the unused capacity kept at the cursor, so local inserts are moves into the gap. It is elementary to build and listed as tier 3 because it sits with the other text structures. The rope is the large-text sibling. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "str is immutable. No gap buffer in the standard library.",
      "baseline": "Edits match a contiguous string. Compare against Python str, or a list of characters, on the same cursor edits.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "bloom_filter",
      "name": "Bloom filter",
      "kind": "structure",
      "tier": 3,
      "summary": "Bit array that answers membership with no false negatives.",
      "description": "Bits live in a dynamic array and positions come from the hash functions. Tests must include the false-positive analysis, not only round-trip inserts. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No Bloom filter in vanilla Python.",
      "baseline": "No false negatives, and the measured false-positive rate tracks (1 - e^(-kn/m))^k. Compare against a set, which is the exact membership oracle.",
      "parents": [
        "dynamic_array",
        "hash_functions"
      ]
    },
    {
      "id": "count_min_sketch",
      "name": "Count-Min sketch",
      "kind": "structure",
      "tier": 3,
      "summary": "Small table of counters that estimates frequencies with a one-sided error.",
      "description": "Rows are dynamic arrays and columns are selected by the hash functions. The estimate is at least the true count. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No Count-Min sketch in vanilla Python.",
      "baseline": "Estimates are at least the true counts, and the error stays inside the sketch bound. Compare against a Counter, which is the exact frequency oracle.",
      "parents": [
        "dynamic_array",
        "hash_functions"
      ]
    },
    {
      "id": "hyperloglog",
      "name": "HyperLogLog",
      "kind": "structure",
      "tier": 3,
      "summary": "Register array that estimates the number of distinct values.",
      "description": "Registers live in a dynamic array and the leading-zero count comes from the hash functions. The result is an estimate, so the baseline is a relative error against an exact set, not bitwise equality.",
      "python": "absent",
      "pythonDetail": "No HyperLogLog in vanilla Python.",
      "baseline": "Relative error near 1.04 / sqrt(m) against the true cardinality. Compare against a set of the streamed values.",
      "parents": [
        "dynamic_array",
        "hash_functions"
      ]
    },
    {
      "id": "cuckoo_hashing",
      "name": "Cuckoo hashing",
      "kind": "structure",
      "tier": 3,
      "summary": "Two tables and a kick-out rule, for worst-case constant lookup.",
      "description": "Each key has two candidate slots from the hash functions, stored in dynamic arrays. Insert may relocate a chain of keys and rebuilds on a cycle. It is not the map other code imports.",
      "python": "absent",
      "pythonDetail": "dict is open addressing with a different probe strategy.",
      "baseline": "CPython dict. Worst-case O(1) lookup. Insert may rebuild. Results must match dict. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array",
        "hash_functions"
      ]
    },
    {
      "id": "lfu_cache",
      "name": "LFU cache",
      "kind": "structure",
      "tier": 3,
      "summary": "Map that evicts the least frequently used key.",
      "description": "The hash map finds the key and doubly linked lists group keys by frequency, the same pair of parents as the LRU cache. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No LFU map in the standard library.",
      "baseline": "O(1) get and put, and the eviction order matches frequency then recency. Compare against a Counter plus an ordered bucket list.",
      "parents": [
        "hash_map",
        "doubly_linked_list"
      ]
    },
    {
      "id": "kd_tree",
      "name": "kd-tree",
      "kind": "structure",
      "tier": 3,
      "summary": "Binary partition of points, cycling through axes, for range and nearest-neighbor search.",
      "description": "The partition is the binary search tree idea applied to coordinates. Quadtrees can wait. Orthogonal range and nearest neighbor are the operations this node owes.",
      "python": "absent",
      "pythonDetail": "No kd-tree in vanilla Python.",
      "baseline": "Nearest neighbor matches a linear scan. Compare against a scan of all points.",
      "parents": [
        "bst"
      ]
    },
    {
      "id": "insertion_sort",
      "name": "Insertion sort",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Stable sort that inserts each item into the sorted prefix.",
      "description": "The elementary sort Timsort uses on short runs. It only needs the dynamic array. It is teaching code, not the sort other algorithms should call. Merge sort is that sort.",
      "python": "absent",
      "pythonDetail": "No insertion-sort function. Production code uses sorted.",
      "baseline": "sorted. O(n^2) comparisons, stable, and identical to sorted on the same keys. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "selection_sort",
      "name": "Selection sort",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Sort that repeatedly swaps the minimum of the unsorted suffix into place.",
      "description": "A teaching sort on the dynamic array. Nothing else imports it. It is not stable.",
      "python": "absent",
      "pythonDetail": "No selection-sort function. Production code uses sorted.",
      "baseline": "sorted. O(n^2) comparisons, and the result equals sorted. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "bubble_sort",
      "name": "Bubble sort",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Sort that swaps adjacent inversions until the array is ordered.",
      "description": "A teaching sort on the dynamic array. Nothing else imports it. An early-exit when a pass makes no swap is part of the usual writeup.",
      "python": "absent",
      "pythonDetail": "No bubble-sort function. Production code uses sorted.",
      "baseline": "sorted. O(n^2) comparisons, and the result equals sorted. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "merge_sort",
      "name": "Merge sort",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Stable divide-and-conquer sort. This is the sort later algorithms call.",
      "description": "The spine sort. Kruskal, the suffix array, the convex hull, closest pair, Bentley-Ottmann, activity selection, and fractional knapsack all import this rather than Timsort, so their dependency stays on a sort KaleKit owns. Timsort is the child that adds runs.",
      "python": "absent",
      "pythonDetail": "CPython's sorted is Timsort, a merge-sort hybrid, not this textbook merge sort.",
      "baseline": "sorted. O(n log n) comparisons, stable, and identical to sorted. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "quicksort",
      "name": "Quicksort",
      "kind": "algorithm",
      "tier": 1,
      "summary": "In-place sort by partition. Hoare and Lomuto are both specified.",
      "description": "The teaching quicksort on the dynamic array. The implementation should name which partition it uses. Quickselect is the child that stops at one side of the partition. Average time is O(n log n) and the worst case is quadratic.",
      "python": "absent",
      "pythonDetail": "No quicksort function. sorted is Timsort.",
      "baseline": "sorted. Average O(n log n). The multiset of outputs equals sorted. Stability is not required. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "heapsort",
      "name": "Heapsort",
      "kind": "algorithm",
      "tier": 1,
      "summary": "In-place sort that repeatedly pops a binary heap.",
      "description": "Built on the binary heap rather than on a fresh heapify hidden inside the sort. Worst case O(n log n) and not stable. Timsort does not depend on it.",
      "python": "absent",
      "pythonDetail": "No heapsort function. heapq can pop a list into order, and sorted is Timsort.",
      "baseline": "sorted. O(n log n) worst case, and the multiset of outputs equals sorted. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "binary_heap"
      ]
    },
    {
      "id": "timsort",
      "name": "Timsort",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Stable adaptive mergesort over natural runs, with insertion sort on short runs.",
      "description": "The capstone of the elementary sorts. It waits on insertion sort and merge sort even though list.sort already is Timsort. Other KaleKit algorithms call merge sort, not this node, so a student implementation of Timsort is not on their critical path.",
      "python": "built-in",
      "pythonDetail": "list.sort and sorted.",
      "baseline": "list.sort and sorted. Stable, O(n log n), and identical to sorted, including on inputs that are already partly ordered. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "insertion_sort",
        "merge_sort"
      ]
    },
    {
      "id": "counting_sort",
      "name": "Counting sort",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Stable sort of small integers by counting occurrences.",
      "description": "A dynamic-array histogram, then a prefix sum, then a stable placement. It does not depend on comparison sorts. Radix sort is listed beside it and does not import it on this chart, so each can be read alone.",
      "python": "absent",
      "pythonDetail": "No counting sort in vanilla Python.",
      "baseline": "sorted. O(n + k) for keys in a range of size k, stable, and identical to sorted. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "radix_sort",
      "name": "Radix sort",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Least-significant-digit sort of integers or fixed strings.",
      "description": "Ready as soon as the dynamic array exists. Each digit pass has to be stable. The chart does not make counting sort a parent, so this node may include its own stable digit pass.",
      "python": "absent",
      "pythonDetail": "No radix sort in vanilla Python.",
      "baseline": "sorted. O(d(n + k)) for d digits, and identical to sorted on integers. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "bucket_sort",
      "name": "Bucket sort",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Distribution sort that scatters keys into buckets and sorts each bucket.",
      "description": "A dynamic array of buckets. Expected linear time requires a distribution assumption, which the baseline should state. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No bucket sort in vanilla Python.",
      "baseline": "sorted. Expected O(n) under the stated distribution, and identical to sorted. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "quickselect",
      "name": "Quickselect",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Selection of the kth smallest by the quicksort partition, with median-of-medians as the linear-time pivot.",
      "description": "Stops after partitioning one side, so the parent is quicksort rather than a full sort. Median-of-medians is the pivot strategy that makes the worst case linear, and it lives in this node rather than as a second algorithm. Practical code often uses sorted(xs)[k].",
      "python": "partial",
      "pythonDetail": "statistics.median and statistics.quantiles summarize data. They do not expose selection. sorted(xs)[k] is the practical one-liner.",
      "baseline": "sorted(xs)[k]. Average O(n). Worst-case O(n) when the pivot is median-of-medians. The returned value equals sorted(xs)[k]. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "quicksort"
      ]
    },
    {
      "id": "linear_search",
      "name": "Linear search",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Scan a sequence until the key appears or the sequence ends.",
      "description": "The teaching loop over a dynamic array. Binary search is the sibling that requires sorted input. Nothing else imports this node.",
      "python": "absent",
      "pythonDetail": "Membership for a list is a scan. There is no separate teaching function.",
      "baseline": "O(n) comparisons, and the index matches list.index when the key exists. Compare against list.index, with a documented result when the key is missing.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "binary_search",
      "name": "Binary search",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Lower and upper bound on a sorted dynamic array.",
      "description": "Assumes the array is already sorted. It does not import a sort. Consistent hashing uses the lower bound to walk a sorted ring.",
      "python": "stdlib",
      "pythonDetail": "bisect.bisect_left, bisect.bisect_right, and bisect.insort. The key argument exists since Python 3.10.",
      "baseline": "bisect. O(log n) lower and upper bound, matching bisect_left and bisect_right. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "bfs",
      "name": "Breadth-first search",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Layered search from a source, using the queue.",
      "description": "Parents are the integer graph and the queue. Connected components, bipartite checking, tree diameter, Edmonds-Karp, and Aho-Corasick's failure links wait on this search. Parent and depth outputs are part of the result.",
      "python": "absent",
      "pythonDetail": "No graph search in the standard library.",
      "baseline": "O(n + m), and distances equal the unweighted shortest paths. Compare against a slower scan that relaxes every edge on each round.",
      "parents": [
        "integer_graph",
        "queue"
      ]
    },
    {
      "id": "dfs",
      "name": "Depth-first search",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Search that follows an edge as far as it goes, using the stack.",
      "description": "Parents are the integer graph and the stack. Iterative and recursive forms should agree. Topological sort, strong components, bridges, cycle detection, Ford-Fulkerson, Hopcroft-Karp, and binary-lifting LCA wait on it.",
      "python": "absent",
      "pythonDetail": "No graph search in the standard library.",
      "baseline": "O(n + m), and discovery times match a reference depth-first traversal. Compare against a recursive reference on an explicit adjacency list.",
      "parents": [
        "integer_graph",
        "stack"
      ]
    },
    {
      "id": "connected_components",
      "name": "Connected components",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Undirected components, plus flood fill on the same traversal.",
      "description": "A child of breadth-first search. Flood fill is the same walk on a grid graph and stays in this node. Union-find can label components too, and this node does not import it.",
      "python": "absent",
      "pythonDetail": "No component algorithm in the standard library.",
      "baseline": "O(n + m), and two vertices share a label exactly when a path exists. Compare against a depth-first labeling of the same graph.",
      "parents": [
        "bfs"
      ]
    },
    {
      "id": "bipartite",
      "name": "Bipartite check",
      "kind": "algorithm",
      "tier": 2,
      "summary": "2-coloring of an undirected graph, which fails when an odd cycle exists.",
      "description": "A child of breadth-first search: color each layer with the opposite color of its parent. The tier is 2 because the syllabus places it with the rest of the graph course, even though the parent is the elementary search.",
      "python": "absent",
      "pythonDetail": "No bipartite test in the standard library.",
      "baseline": "O(n + m). A graph is bipartite exactly when the 2-coloring succeeds. Compare against a depth-first coloring of the same graph.",
      "parents": [
        "bfs"
      ]
    },
    {
      "id": "cycle_detection",
      "name": "Cycle detection",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Reports a directed cycle or an undirected cycle.",
      "description": "A child of depth-first search, using colors for directed graphs and parent checks for undirected graphs. Topological sort's cycle error is a special case and is not this node.",
      "python": "partial",
      "pythonDetail": "graphlib.TopologicalSorter.prepare raises CycleError for a prerequisite cycle. That is not a general detector.",
      "baseline": "O(n + m), and the reported vertices form a cycle when one exists. Compare against a search from each vertex on small graphs.",
      "parents": [
        "dfs"
      ]
    },
    {
      "id": "topological_sort",
      "name": "Topological sort",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Linear order of a directed acyclic graph, by depth-first finish times or by Kahn's queue.",
      "description": "The chart draws the depth-first parent. Kahn's algorithm is the same node and also needs the queue, so both are parents. DAG shortest paths are the child. A cycle is an error, which is narrower than the general cycle detector.",
      "python": "partial",
      "pythonDetail": "graphlib.TopologicalSorter.",
      "baseline": "graphlib.TopologicalSorter. O(n + m), and every edge goes forward in the order. The order need not be unique. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dfs",
        "queue"
      ]
    },
    {
      "id": "strongly_connected_components",
      "name": "Strongly connected components",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Kosaraju and Tarjan, two ways to partition a directed graph into mutual-reachability classes.",
      "description": "Both algorithms are this one node, and the chart's parent is depth-first search. Kosaraju uses the finish stack that the search already produces. Tarjan uses one pass with low-link values. They must return the same partition.",
      "python": "absent",
      "pythonDetail": "No strong-component algorithm in the standard library.",
      "baseline": "O(n + m), and both algorithms agree on the partition. Compare against the other of the two algorithms, plus a reachability check on small graphs.",
      "parents": [
        "dfs"
      ]
    },
    {
      "id": "bridges_and_articulation_points",
      "name": "Bridges and articulation points",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Edges and vertices whose removal increases the number of undirected components.",
      "description": "A child of depth-first search, using discovery times and low-link values. Bridges and articulation points share the pass and stay one node.",
      "python": "absent",
      "pythonDetail": "No bridge or articulation algorithm in the standard library.",
      "baseline": "O(n + m). Compare against deleting each edge or vertex and recounting components on small graphs.",
      "parents": [
        "dfs"
      ]
    },
    {
      "id": "dijkstra_lazy",
      "name": "Dijkstra (lazy)",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Non-negative shortest paths that push a new heap entry when a distance improves.",
      "description": "Uses the plain binary heap and the integer graph. Stale entries are skipped when they are popped. The decrease-key version is the child, once the indexed heap exists. Negative weights are out of scope for this node.",
      "python": "absent",
      "pythonDetail": "No shortest-path algorithm in the standard library.",
      "baseline": "O((n + m) log n) with duplicate entries. Compare against Bellman-Ford on the same non-negative instance.",
      "parents": [
        "binary_heap",
        "integer_graph"
      ]
    },
    {
      "id": "prim_lazy",
      "name": "Prim (lazy)",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Growing a minimum spanning tree by the cheapest edge into a new vertex, with duplicate heap entries.",
      "description": "The same lazy-heap pattern as Dijkstra, on the integer graph. Kruskal is the other MST and does not import Prim. Decrease-key Prim can replace the heap later without a separate syllabus node; the indexed heap is what makes that legal.",
      "python": "absent",
      "pythonDetail": "No minimum-spanning-tree algorithm in the standard library.",
      "baseline": "O((n + m) log n) with duplicate entries. The total weight equals Kruskal. Compare against Kruskal on the same undirected weighted graph.",
      "parents": [
        "binary_heap",
        "integer_graph"
      ]
    },
    {
      "id": "bellman_ford",
      "name": "Bellman-Ford",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Single-source shortest paths that also report a negative cycle.",
      "description": "Relaxes every edge once per vertex, using the integer graph and no heap. Johnson's reweighting is the child. On non-negative graphs the distances must match lazy Dijkstra.",
      "python": "absent",
      "pythonDetail": "No shortest-path algorithm in the standard library.",
      "baseline": "O(nm), including a correct negative-cycle report. Compare against a slower enumeration of simple paths on small graphs.",
      "parents": [
        "integer_graph"
      ]
    },
    {
      "id": "kruskal",
      "name": "Kruskal",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Minimum spanning tree by sorting edges and skipping those that close a cycle.",
      "description": "Parents are union-find and merge sort. The sort is KaleKit's merge sort, not Timsort. The total weight must match lazy Prim on undirected graphs.",
      "python": "absent",
      "pythonDetail": "No minimum-spanning-tree algorithm in the standard library.",
      "baseline": "O(m log n) from the sort. The tree is acyclic, connects the component, and has minimum total weight. Compare against lazy Prim on the same graph.",
      "parents": [
        "union_find",
        "merge_sort"
      ]
    },
    {
      "id": "edmonds_karp",
      "name": "Edmonds-Karp",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Maximum flow by breadth-first augmenting paths, plus the min cut from the residual graph.",
      "description": "The spine max-flow. The parent is breadth-first search on the residual graph. Dinic, push-relabel, and the min-cut reading of the residual source side wait on this node. Ford-Fulkerson is the depth-first sibling.",
      "python": "absent",
      "pythonDetail": "No max-flow algorithm in the standard library.",
      "baseline": "O(n m^2), and the flow value equals the min cut. Compare against Ford-Fulkerson on the same small network, and an exhaustive check on tiny graphs.",
      "parents": [
        "bfs"
      ]
    },
    {
      "id": "huffman",
      "name": "Huffman coding",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Prefix code built by repeatedly merging the two lightest trees.",
      "description": "The binary heap picks the two lightest nodes and the binary tree stores the code. zlib compresses and does not expose this tree. Nothing else imports it.",
      "python": "partial",
      "pythonDetail": "zlib compresses. It does not expose Huffman trees.",
      "baseline": "The weighted path length is minimum among prefix codes, and the codes are prefix-free. Compare against a dynamic-programming optimal prefix code on a small alphabet.",
      "parents": [
        "binary_heap",
        "binary_tree"
      ]
    },
    {
      "id": "gale_shapley",
      "name": "Gale-Shapley",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Stable matching by deferred acceptance.",
      "description": "Proposers wait in the queue, and rankings live in dynamic arrays. The result is a stable perfect matching when the two sides have equal size. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No stable-matching algorithm in the standard library.",
      "baseline": "O(n^2) proposals, and no blocking pair remains. Compare against a scan of every possible blocking pair.",
      "parents": [
        "queue",
        "dynamic_array"
      ]
    },
    {
      "id": "floyd_warshall",
      "name": "Floyd-Warshall",
      "kind": "algorithm",
      "tier": 2,
      "summary": "All-pairs shortest paths by dynamic programming on the adjacency matrix.",
      "description": "Needs only the matrix form of the integer graph. Negative edges are allowed. A negative cycle is visible on the diagonal. Johnson is the sparse alternative and does not import this node.",
      "python": "absent",
      "pythonDetail": "No all-pairs shortest paths in the standard library.",
      "baseline": "O(n^3). Compare against Bellman-Ford from every source.",
      "parents": [
        "integer_graph"
      ]
    },
    {
      "id": "dag_shortest_paths",
      "name": "DAG shortest paths",
      "kind": "algorithm",
      "tier": 2,
      "summary": "One linear pass that relaxes edges in topological order.",
      "description": "The parent is topological sort, so the graph must be acyclic. Negative weights are allowed because the order replaces the priority queue.",
      "python": "absent",
      "pythonDetail": "No DAG shortest-path function in the standard library.",
      "baseline": "O(n + m). Compare against Bellman-Ford on the same DAG.",
      "parents": [
        "topological_sort"
      ]
    },
    {
      "id": "dijkstra_decrease_key",
      "name": "Dijkstra (decrease-key)",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Non-negative shortest paths that lower a heap handle in place.",
      "description": "Parents are the indexed heap and the lazy Dijkstra, so the results have a sibling to match and the heap can decrease keys. Johnson and any later decrease-key caller import this node, not the Fibonacci heap.",
      "python": "absent",
      "pythonDetail": "No shortest-path algorithm in the standard library.",
      "baseline": "O((n + m) log n) with one heap entry per vertex. Compare against lazy Dijkstra on the same graph.",
      "parents": [
        "indexed_heap",
        "dijkstra_lazy"
      ]
    },
    {
      "id": "a_star",
      "name": "A*",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Shortest paths guided by a caller-supplied heuristic.",
      "description": "The parent is the indexed heap. With a consistent heuristic the first time a vertex is settled is optimal. A zero heuristic must match decrease-key Dijkstra, but that algorithm is not a parent on this chart.",
      "python": "absent",
      "pythonDetail": "No A* implementation in the standard library.",
      "baseline": "Optimal when the heuristic is consistent. Compare against decrease-key Dijkstra, using a zero heuristic and again using a consistent one.",
      "parents": [
        "indexed_heap"
      ]
    },
    {
      "id": "johnson",
      "name": "Johnson",
      "kind": "algorithm",
      "tier": 2,
      "summary": "All-pairs shortest paths on a sparse graph, by reweighting and then Dijkstra.",
      "description": "Bellman-Ford from a new source produces potentials, or reports a negative cycle. Decrease-key Dijkstra then runs from each vertex on the reweighted non-negative graph. Minimum-cost flow is the child.",
      "python": "absent",
      "pythonDetail": "No Johnson implementation in the standard library.",
      "baseline": "O(nm log n) with the indexed heap. Compare against Floyd-Warshall on the same graph.",
      "parents": [
        "bellman_ford",
        "dijkstra_decrease_key"
      ]
    },
    {
      "id": "dinic",
      "name": "Dinic",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Maximum flow by blocking flows in a level graph.",
      "description": "A child of Edmonds-Karp. Each phase builds levels by breadth-first search and then pushes a blocking flow. The flow value must match Edmonds-Karp. Push-relabel is the other advanced max-flow and does not import Dinic.",
      "python": "absent",
      "pythonDetail": "No Dinic implementation in the standard library.",
      "baseline": "O(n^2 m) on general graphs, and the value matches Edmonds-Karp. Compare against Edmonds-Karp on the same network.",
      "parents": [
        "edmonds_karp"
      ]
    },
    {
      "id": "min_cost_flow",
      "name": "Minimum-cost flow",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Successive shortest paths with reduced costs from Johnson-style potentials.",
      "description": "A child of Johnson's reweighting idea: potentials keep the residual costs non-negative so Dijkstra applies. The cost must be optimal for the requested flow value.",
      "python": "absent",
      "pythonDetail": "No minimum-cost flow in the standard library.",
      "baseline": "Optimal cost for a given value on small networks. Compare against a cycle-canceling reference, or an enumeration on tiny graphs.",
      "parents": [
        "johnson"
      ]
    },
    {
      "id": "hopcroft_karp",
      "name": "Hopcroft-Karp",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Maximum cardinality matching in a bipartite graph, in phases of shortest augmenting paths.",
      "description": "Parents are breadth-first search, which builds the layers, and depth-first search, which augments. The matching size must equal a slower augmenting-path matcher.",
      "python": "absent",
      "pythonDetail": "No bipartite matching in the standard library.",
      "baseline": "O(m sqrt(n)). Compare against repeated depth-first augmenting paths on the same graph.",
      "parents": [
        "bfs",
        "dfs"
      ]
    },
    {
      "id": "suffix_array",
      "name": "Suffix array",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Sorted order of all suffixes, by prefix doubling.",
      "description": "The parent is merge sort, which orders the ranks. The LCP array is the child. SA-IS is a linear-time sibling and is not this node's parent or child.",
      "python": "absent",
      "pythonDetail": "No suffix array in vanilla Python.",
      "baseline": "O(n log^2 n) with comparison sorts of the ranks. Compare against a sort of the explicit suffix strings.",
      "parents": [
        "merge_sort"
      ]
    },
    {
      "id": "lcp_array",
      "name": "LCP array",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Kasai's longest-common-prefix lengths between adjacent suffixes.",
      "description": "A linear pass over the suffix array. The spine suffix tree is the child. The array is useless without that parent, so the suffix array is the only parent.",
      "python": "absent",
      "pythonDetail": "No LCP array in vanilla Python.",
      "baseline": "O(n) after the suffix array exists. Compare against a character-by-character comparison of adjacent suffixes.",
      "parents": [
        "suffix_array"
      ]
    },
    {
      "id": "suffix_tree",
      "name": "Suffix tree",
      "kind": "structure",
      "tier": 3,
      "summary": "Compressed trie of all suffixes, built from the suffix array and the LCP array.",
      "description": "This is the suffix tree other readers should trust. The parent is the LCP array, which already implies the suffix array. Ukkonen's algorithm is a sibling construction and does not feed this node.",
      "python": "absent",
      "pythonDetail": "No suffix tree in vanilla Python.",
      "baseline": "Every suffix is a path from the root, and edge labels match the text. Compare against the suffix array plus the LCP intervals.",
      "parents": [
        "lcp_array"
      ]
    },
    {
      "id": "aho_corasick",
      "name": "Aho-Corasick",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Multi-pattern search by a trie of failure links built with breadth-first search.",
      "description": "The trie holds the patterns and breadth-first search assigns failure links level by level. A match must agree with running every pattern separately.",
      "python": "absent",
      "pythonDetail": "The re module is a regex engine, not Aho-Corasick.",
      "baseline": "O(total pattern length + text length + matches). Compare against a scan of each pattern with the naive matcher.",
      "parents": [
        "trie",
        "bfs"
      ]
    },
    {
      "id": "rabin_karp",
      "name": "Rabin-Karp",
      "kind": "algorithm",
      "tier": 2,
      "summary": "String search by a rolling hash, with a character check on a hash hit.",
      "description": "The hash functions supply the rolling hash, and the text is a dynamic array. A hash hit still compares characters, so a collision cannot become a false match.",
      "python": "absent",
      "pythonDetail": "No Rabin-Karp function. str.find is a different implementation.",
      "baseline": "str.find. Expected linear time. Match indexes agree with str.find. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "hash_functions",
        "dynamic_array"
      ]
    },
    {
      "id": "naive_matcher",
      "name": "Naive matcher",
      "kind": "algorithm",
      "tier": 2,
      "summary": "String search that tries the pattern at every alignment.",
      "description": "The direct double loop on a dynamic array of characters. It is the slow reference the faster matchers should beat on correctness, and it is a syllabus entry of its own.",
      "python": "absent",
      "pythonDetail": "str.find exists and is not this teaching loop.",
      "baseline": "str.find. O((n - m + 1) m) character comparisons. Indexes agree with str.find. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "kmp",
      "name": "Knuth-Morris-Pratt",
      "kind": "algorithm",
      "tier": 2,
      "summary": "String search that reuses the pattern prefix table after a mismatch.",
      "description": "The prefix table and the scan both run over dynamic arrays. The failure links are not the Aho-Corasick links. Match indexes must agree with the naive matcher.",
      "python": "absent",
      "pythonDetail": "No KMP function in vanilla Python.",
      "baseline": "O(n + m). Compare against the naive matcher, or str.find.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "boyer_moore_horspool",
      "name": "Boyer-Moore-Horspool",
      "kind": "algorithm",
      "tier": 2,
      "summary": "String search that shifts by the last character's bad-character rule.",
      "description": "The simplified Boyer-Moore. Full Boyer-Moore, with its good-suffix rule, is not a separate node. The shift table is a dynamic array.",
      "python": "absent",
      "pythonDetail": "No Horspool function in vanilla Python.",
      "baseline": "O(n + m) worst case for this shift rule, often sublinear on typical text. Compare against the naive matcher, or str.find.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "z_algorithm",
      "name": "Z-algorithm",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Linear-time Z-box of the longest substring at each position that matches the prefix.",
      "description": "One left-to-right pass over a dynamic array, maintaining the current Z-box window. Pattern search is the application that concatenates pattern, separator, and text.",
      "python": "absent",
      "pythonDetail": "No Z-algorithm in vanilla Python.",
      "baseline": "O(n). Compare against a direct comparison of the prefix at each position.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "binary_lifting_lca",
      "name": "Binary lifting LCA",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Lowest common ancestor by ancestor jumps of length 2^k, including the Euler-tour plus sparse-table form.",
      "description": "Depth-first search numbers the tree and records parents. The sparse table, or the same binary lifting table, answers queries. The Euler-tour reduction to a range minimum is the other formulation inside this node.",
      "python": "absent",
      "pythonDetail": "No lowest-common-ancestor function in the standard library.",
      "baseline": "O(n log n) preprocess and O(1) or O(log n) queries. Compare against a parent walk from both query nodes on small trees.",
      "parents": [
        "sparse_table",
        "dfs"
      ]
    },
    {
      "id": "tree_diameter",
      "name": "Tree diameter",
      "kind": "algorithm",
      "tier": 2,
      "summary": "The longest path in an unweighted tree, by two breadth-first searches.",
      "description": "A child of breadth-first search. Search from any node, then search again from a farthest node. The second distance is the diameter on a tree.",
      "python": "absent",
      "pythonDetail": "No tree-diameter function in the standard library.",
      "baseline": "O(n). Compare against the maximum breadth-first distance over every start node, on small trees.",
      "parents": [
        "bfs"
      ]
    },
    {
      "id": "convex_hull",
      "name": "Convex hull",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Andrew's monotone chain. Graham's scan is the same hull problem and is not a second node.",
      "description": "Merge sort orders the points and the stack builds the lower and upper chains. The plan keeps one hull algorithm. Monotone chain is the one this node implements.",
      "python": "absent",
      "pythonDetail": "No convex hull in the standard library.",
      "baseline": "O(n log n). Compare against a hull computed by checking every edge against the remaining points, on small sets.",
      "parents": [
        "merge_sort",
        "stack"
      ]
    },
    {
      "id": "bentley_ottmann",
      "name": "Bentley-Ottmann",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Line-segment intersections by a sweep line whose status is an interval tree.",
      "description": "Merge sort orders the endpoints. The interval tree is the sweep status. The reported crossings must match a check of every pair on small inputs.",
      "python": "absent",
      "pythonDetail": "No segment-intersection algorithm in the standard library.",
      "baseline": "O((n + k) log n) for k intersections. Compare against an all-pairs segment test on small inputs.",
      "parents": [
        "interval_tree",
        "merge_sort"
      ]
    },
    {
      "id": "closest_pair",
      "name": "Closest pair",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Closest pair of points by divide and conquer after sorting.",
      "description": "Merge sort provides the x-order and the y-order. The strip check is the linear combine step. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No closest-pair algorithm in the standard library.",
      "baseline": "O(n log n). Compare against the minimum distance over all pairs, on small sets.",
      "parents": [
        "merge_sort"
      ]
    },
    {
      "id": "fft",
      "name": "FFT",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Cooley-Tukey fast Fourier transform.",
      "description": "A dynamic array of complex values, halved each time. The number-theoretic transform is the child. NumPy is the production FFT and is not in the standard library, so the baseline is a direct DFT.",
      "python": "absent",
      "pythonDetail": "No FFT in the standard library. NumPy provides one and is not vanilla Python.",
      "baseline": "O(n log n) for power-of-two lengths. Compare against the direct O(n^2) discrete Fourier transform.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "ntt",
      "name": "Number-theoretic transform",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Cooley-Tukey transform over a modular root of unity.",
      "description": "The child of the FFT, with modular arithmetic in place of complex numbers. Convolution results must match a direct modular polynomial product.",
      "python": "absent",
      "pythonDetail": "No number-theoretic transform in the standard library.",
      "baseline": "O(n log n) modular arithmetic. Compare against a direct modular convolution.",
      "parents": [
        "fft"
      ]
    },
    {
      "id": "consistent_hashing",
      "name": "Consistent hashing",
      "kind": "algorithm",
      "tier": 3,
      "summary": "A sorted ring of virtual nodes. A key belongs to the next node clockwise.",
      "description": "The ring is a sorted dynamic array, and binary search finds the successor. Adding a node moves only the keys in its arc. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No consistent-hashing ring in the standard library.",
      "baseline": "Lookup is O(log n), and a new node takes only its own arc. Compare against a linear scan for the clockwise successor.",
      "parents": [
        "dynamic_array",
        "binary_search"
      ]
    },
    {
      "id": "ford_fulkerson",
      "name": "Ford-Fulkerson",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Maximum flow by any augmenting path, here found by depth-first search.",
      "description": "The sibling of Edmonds-Karp. The parent is depth-first search on the residual graph. It is not the flow Dinic or push-relabel import. With irrational capacities it may not terminate; tests should use integers.",
      "python": "absent",
      "pythonDetail": "No max-flow algorithm in the standard library.",
      "baseline": "The integer flow value matches Edmonds-Karp. Compare against Edmonds-Karp on the same network.",
      "parents": [
        "dfs"
      ]
    },
    {
      "id": "push_relabel",
      "name": "Push-relabel",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Maximum flow by preflow pushes and vertex relabeling.",
      "description": "A terminal alternative once a max-flow exists. The parent on this chart is Edmonds-Karp, which supplies the value to match. One advanced max-flow is enough if this node is dropped later. Dinic does not import it.",
      "python": "absent",
      "pythonDetail": "No push-relabel implementation in the standard library.",
      "baseline": "The flow value matches Edmonds-Karp. Compare against Edmonds-Karp on the same network.",
      "parents": [
        "edmonds_karp"
      ]
    },
    {
      "id": "hungarian",
      "name": "Hungarian algorithm",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Minimum-cost assignment of a square cost matrix.",
      "description": "A terminal algorithm on a dynamic array matrix. Nothing else imports it. The optimal cost must match a slower assignment search on small matrices.",
      "python": "absent",
      "pythonDetail": "No assignment algorithm in the standard library.",
      "baseline": "O(n^3). Compare against minimum-cost flow with unit capacities, or an enumeration of permutations on tiny matrices.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "blossom",
      "name": "Edmonds blossom",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Maximum matching in a general graph, by shrinking blossoms.",
      "description": "A terminal child of the integer graph, and the graph algorithm most often implemented incorrectly. It should be last. The matching must be maximal in cardinality against a slow exponential check on tiny graphs.",
      "python": "absent",
      "pythonDetail": "No general matching algorithm in the standard library.",
      "baseline": "Maximum cardinality on general graphs. Compare against an exponential search on graphs of a dozen vertices, and Hopcroft-Karp when the graph is bipartite.",
      "parents": [
        "integer_graph"
      ]
    },
    {
      "id": "simplex",
      "name": "Simplex",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Linear programming by pivoting on a tableau.",
      "description": "Its own milestone, stored as a dynamic-array tableau. It is not a neighbor of sorting. Tests should use small feasible programs with a known optimum. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No linear-programming solver in the standard library.",
      "baseline": "The objective matches a known optimum on small tableaus. Compare against a brute-force check of the vertices of a tiny polytope.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "miller_rabin",
      "name": "Miller-Rabin",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Probabilistic primality test by random bases and modular exponentiation.",
      "description": "The parent is modular exponentiation. A composite witness must make the test return composite. Deterministic base sets for bounded integers can be part of the tests. This is not a cryptography library.",
      "python": "absent",
      "pythonDetail": "No Miller-Rabin function in the standard library.",
      "baseline": "No composite witness is accepted as prime, and known primes pass the chosen bases. Compare against trial division on integers up to a few million.",
      "parents": [
        "modular_exponentiation"
      ]
    },
    {
      "id": "extended_gcd",
      "name": "Extended Euclid",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Euclid's algorithm plus Bezout coefficients.",
      "description": "A child of the plain GCD. The coefficients satisfy a x + b y = gcd(a, b). Nothing else on this chart imports it.",
      "python": "absent",
      "pythonDetail": "math.gcd does not return coefficients.",
      "baseline": "a x + b y equals math.gcd(a, b). Compare against math.gcd for the divisor, and a direct check of the linear combination.",
      "parents": [
        "gcd"
      ]
    },
    {
      "id": "sa_is",
      "name": "SA-IS",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Induced-sorting suffix array in linear time.",
      "description": "A terminal sibling of prefix doubling. The parent is the dynamic array of characters. The spine suffix array does not import it, and the LCP array stays parented on prefix doubling.",
      "python": "absent",
      "pythonDetail": "No suffix-array construction in vanilla Python.",
      "baseline": "O(n), and the order matches a sort of the explicit suffixes. Compare against the prefix-doubling suffix array.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "ukkonen",
      "name": "Ukkonen's suffix tree",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Online linear-time construction of a suffix tree.",
      "description": "A terminal sibling of the suffix-array construction. The text is a dynamic array. The spine suffix tree is built from the LCP array and does not import this algorithm.",
      "python": "absent",
      "pythonDetail": "No Ukkonen implementation in vanilla Python.",
      "baseline": "O(n), and the set of suffix paths matches the suffix array. Compare against the suffix tree built from the suffix array and the LCP array.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "sieve",
      "name": "Sieve of Eratosthenes",
      "kind": "algorithm",
      "tier": 1,
      "summary": "All primes up to n by striking multiples out of a boolean array.",
      "description": "A dynamic array of flags. The segmented sieve is not a separate node. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No sieve in the standard library.",
      "baseline": "O(n log log n) flag updates. Compare against trial division for each integer up to n, on a moderate bound.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "fisher_yates",
      "name": "Fisher-Yates shuffle",
      "kind": "algorithm",
      "tier": 1,
      "summary": "In-place permutation where each permutation is equally likely.",
      "description": "Swaps inside a dynamic array, from the end toward the start. A biased modular remainder is a failed implementation. The baseline is statistical as well as a comparison with random.shuffle's contract, not with one of its outputs.",
      "python": "stdlib",
      "pythonDetail": "random.shuffle.",
      "baseline": "random.shuffle. O(n) swaps. Each permutation of a small array appears with frequency consistent with 1/n!. Record the constant-factor gap. Pure Python is not required to beat C.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "knapsack_01",
      "name": "0/1 knapsack",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Best subset of items with a weight limit, each item taken at most once.",
      "description": "One-dimensional dynamic programming on a dynamic array, filled item by item. Unbounded knapsack and coin change are siblings with different recurrences. Reconstruction of the chosen items belongs in the tests.",
      "python": "absent",
      "pythonDetail": "No knapsack function in the standard library.",
      "baseline": "O(n W) time and O(W) memory for the rolling array. Compare against an exponential search of subsets on small instances.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "unbounded_knapsack",
      "name": "Unbounded knapsack",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Best multiset of items under a weight limit.",
      "description": "The inner loop runs forward so an item may be reused. The parent is the dynamic array that holds the best value at each capacity. It must disagree with 0/1 knapsack on instances where reuse helps.",
      "python": "absent",
      "pythonDetail": "No knapsack function in the standard library.",
      "baseline": "O(n W). Compare against an exhaustive search with an explicit reuse bound on small instances.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "coin_change",
      "name": "Coin change",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Number of ways to make a total, and one reconstructed combination.",
      "description": "The canonical coin dynamic program on a dynamic array. Count and reconstruction are both part of the node. Greedy coin change for canonical systems is not a substitute.",
      "python": "absent",
      "pythonDetail": "No coin-change function in the standard library.",
      "baseline": "O(n amount). Compare against a recursive reference with memoization written independently.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "lcs",
      "name": "Longest common subsequence",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Longest subsequence, not substring, common to two sequences.",
      "description": "The classic quadratic table on dynamic arrays, with a reconstruction walk. Edit distance is the sibling with a different recurrence. difflib is not this algorithm.",
      "python": "partial",
      "pythonDetail": "difflib.SequenceMatcher uses a different similarity algorithm, not this recurrence.",
      "baseline": "O(n m) time. Compare against a recursive reference on short strings.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "edit_distance",
      "name": "Edit distance",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Levenshtein distance: insertions, deletions, and substitutions.",
      "description": "The quadratic table on dynamic arrays. Weights are unit costs unless the node is later extended. difflib's ratio is not Levenshtein distance.",
      "python": "partial",
      "pythonDetail": "difflib.SequenceMatcher is a different similarity algorithm.",
      "baseline": "O(n m) time. Compare against a recursive reference on short strings.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "lis",
      "name": "Longest increasing subsequence",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Patience sorting: the smallest tail of all increasing subsequences of each length.",
      "description": "A dynamic array of piles, with binary search locating the pile. The O(n log n) length is the required algorithm, not the quadratic table. Reconstruction of one subsequence belongs in the tests.",
      "python": "absent",
      "pythonDetail": "No longest-increasing-subsequence function in the standard library.",
      "baseline": "O(n log n). Compare against the quadratic dynamic program on moderate inputs.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "activity_selection",
      "name": "Activity selection",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Most non-overlapping intervals, by earliest finish time.",
      "description": "Merge sort orders the intervals by finish time, then one scan keeps the next interval that starts after the last chosen finish. Fractional knapsack is the other greedy sibling.",
      "python": "absent",
      "pythonDetail": "No interval-scheduling function in the standard library.",
      "baseline": "O(n log n) from the sort. Compare against a small exponential search over subsets of intervals.",
      "parents": [
        "merge_sort"
      ]
    },
    {
      "id": "fractional_knapsack",
      "name": "Fractional knapsack",
      "kind": "algorithm",
      "tier": 1,
      "summary": "Fill a capacity by value per weight, taking a fraction of the last item.",
      "description": "Merge sort orders items by value/weight. This is the greedy sibling of 0/1 knapsack and must be allowed to split one item. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No fractional knapsack in the standard library.",
      "baseline": "O(n log n) from the sort. Compare against a linear program, or an exhaustive check on a few items.",
      "parents": [
        "merge_sort"
      ]
    },
    {
      "id": "matrix_chain",
      "name": "Matrix-chain ordering",
      "kind": "algorithm",
      "tier": 2,
      "summary": "Parenthesization of a product of matrices that minimizes scalar multiplications.",
      "description": "The quadratic-dimension dynamic program on a dynamic array of dimensions. The result is the optimal cost and one parenthesization. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No matrix-chain function in the standard library.",
      "baseline": "O(n^3). Compare against a recursive reference on short chains.",
      "parents": [
        "dynamic_array"
      ]
    },
    {
      "id": "eulerian_path",
      "name": "Eulerian path",
      "kind": "algorithm",
      "tier": 2,
      "summary": "A walk that uses every edge once, by Hierholzer's stack algorithm.",
      "description": "The integer graph supplies the edges and the stack builds the tour. The degree conditions are part of the node: zero or two odd degrees for an undirected path. Nothing else imports it.",
      "python": "absent",
      "pythonDetail": "No Eulerian-path function in the standard library.",
      "baseline": "O(n + m), and the walk covers each edge once. Compare against a search of walks on small graphs.",
      "parents": [
        "integer_graph",
        "stack"
      ]
    },
    {
      "id": "point_in_polygon",
      "name": "Point in polygon",
      "kind": "algorithm",
      "tier": 3,
      "summary": "Even-odd ray cast against the edges of a simple polygon.",
      "description": "The polygon is a dynamic array of vertices. Boundary points need a documented convention. Nothing else imports it. Bentley-Ottmann is not a parent.",
      "python": "absent",
      "pythonDetail": "No point-in-polygon function in the standard library.",
      "baseline": "O(n) per query. Compare against a second winding-number implementation on the same polygons.",
      "parents": [
        "dynamic_array"
      ]
    }
  ]
};

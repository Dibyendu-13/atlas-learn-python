<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->

# Phase 4: Data Structures and Algorithms

Solve interview-style problems by recognizing patterns and proving costs.

**9 sections · 61 lectures · 11h 08m**

## S31 Big O, Arrays and Window Techniques

**After this section you can:** Estimate cost and solve sequence problems in linear time.  
**Prerequisites:** S20 Phase 2 Projects.  
**Duration:** 1h 38m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S31-L01 | Big O: how work grows | 10 | concept | Classify code by growth rate | S20 |
| S31-L02 | Counting operations in real code | 10 | live-coding | Derive time and space cost from a function | S31-L01 |
| S31-L03 | How Python lists work underneath | 9 | concept | Explain amortized append and costly insert | S31-L02 |
| S31-L04 | String building and other hidden costs | 7 | live-coding | Spot accidental quadratic code | S31-L03 |
| S31-L05 | Two pointers: opposite ends and same direction | 11 | live-coding | Replace a nested loop with two pointers | S31-L04 |
| S31-L06 | Sliding window: fixed size | 9 | live-coding | Reuse work between adjacent windows | S31-L05 |
| S31-L07 | Sliding window: variable size | 11 | live-coding | Grow and shrink a window under a condition | S31-L06 |
| S31-L08 | Challenge walkthrough: arrays and strings | 15 | challenge | Solve challenges CH01, CH04 and CH07 aloud | S31-L07 |
| S31-L09 | Challenge walkthrough: pointers and windows | 16 | challenge | Solve challenges CH11, CH14 and CH16 aloud | S31-L08 |

**Coding challenges**

| ID | Challenge | Pattern | Level |
|---|---|---|---|
| CH01 | Running Step Counter | arrays | easy |
| CH02 | Shelf Gap Finder | arrays | easy |
| CH03 | Rotate the Duty Roster | arrays | easy |
| CH04 | Rainfall Without Today | arrays | medium |
| CH05 | Best Day to Sell One Ticket | arrays | medium |
| CH06 | Merge Two Seat Maps | arrays | medium |
| CH07 | Longest Festival Streak | arrays | medium |
| CH08 | Compress the Sensor Log | arrays | medium |
| CH09 | First Missing Locker Number | arrays | hard |
| CH10 | Mirror Phrase Check | two pointers | easy |
| CH11 | Pair of Boxes Under a Weight Limit | two pointers | medium |
| CH12 | Partition Red and Green Tokens | two pointers | medium |
| CH13 | Three Parcels to an Exact Weight | two pointers | medium |
| CH14 | Busiest Three-Hour Window | sliding window | easy |
| CH15 | Longest Playlist Without Repeats | sliding window | medium |
| CH16 | Shortest Run of Sales to Hit Target | sliding window | medium |
| CH17 | Smallest Page Range Covering All Topics | sliding window | hard |

## S32 Linked Lists, Stacks and Queues

**After this section you can:** Build and use linear structures beyond the list.  
**Prerequisites:** S31 Big O, Arrays and Window Techniques.  
**Duration:** 1h 28m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S32-L01 | Linked lists: nodes and references | 10 | live-coding | Build and traverse a singly linked list | S31 |
| S32-L02 | Inserting, deleting and reversing | 12 | live-coding | Reverse a list while tracking every reference | S32-L01 |
| S32-L03 | Fast and slow pointers | 9 | live-coding | Detect a cycle in constant space | S32-L02 |
| S32-L04 | Stacks: last in, first out | 9 | live-coding | Match brackets with a stack | S32-L03 |
| S32-L05 | Queues and deque | 8 | live-coding | Choose deque over list for a queue | S32-L04 |
| S32-L06 | Monotonic stacks | 10 | live-coding | Find the next greater element in linear time | S32-L05 |
| S32-L07 | M13 Expression Calculator: two stacks | 15 | project | Evaluate arithmetic text without eval | S32-L06 |
| S32-L08 | Challenge walkthrough: linear structures | 15 | challenge | Solve challenges CH19, CH22 and CH26 aloud | S32-L07 |

**Coding challenges**

| ID | Challenge | Pattern | Level |
|---|---|---|---|
| CH18 | Middle Carriage of a Train | linked list | easy |
| CH19 | Reverse the Delivery Route | linked list | medium |
| CH20 | Detect the Looping Playlist | linked list | medium |
| CH21 | Remove the Nth Stop from the End | linked list | medium |
| CH22 | Balanced Recipe Brackets | stacks and queues | easy |
| CH23 | Undo and Redo Editor | stacks and queues | medium |
| CH24 | Days Until a Warmer Morning | stacks and queues | medium |
| CH25 | Ticket Counter with Two Stacks | stacks and queues | medium |
| CH26 | Widest Billboard Under the Skyline | stacks and queues | hard |

## S33 Hash Maps and Recursion

**After this section you can:** Trade memory for speed and solve problems by self-reference.  
**Prerequisites:** S32 Linked Lists, Stacks and Queues.  
**Duration:** 1h 17m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S33-L01 | Hash maps from the inside | 11 | live-coding | Build a small hash map with collision handling | S32 |
| S33-L02 | Hash map patterns: complement, group, count | 10 | live-coding | Replace a search with a lookup | S33-L01 |
| S33-L03 | Recursion: trusting the smaller problem | 10 | live-coding | Write a base case and a recursive case | S33-L02 |
| S33-L04 | The call stack, drawn frame by frame | 9 | concept | Trace recursive calls and their returns | S33-L03 |
| S33-L05 | Recursion or iteration? | 7 | live-coding | Convert between forms and respect the recursion limit | S33-L04 |
| S33-L06 | M14 LRU Cache: dictionary plus linked list | 15 | project | Combine two structures for constant-time operations | S33-L05 |
| S33-L07 | Challenge walkthrough: hashing and recursion | 15 | challenge | Solve challenges CH28, CH31 and CH35 aloud | S33-L06 |

**Coding challenges**

| ID | Challenge | Pattern | Level |
|---|---|---|---|
| CH27 | First Unrepeated Visitor | hash maps | easy |
| CH28 | Two Coupons, One Total | hash maps | easy |
| CH29 | Group Words by Their Letters | hash maps | medium |
| CH30 | Runs of Expenses That Sum to Zero | hash maps | medium |
| CH31 | Shared Friends Report | hash maps | medium |
| CH32 | Longest Chain of Consecutive Seats | hash maps | hard |
| CH33 | Count Files in Nested Folders | recursion | easy |
| CH34 | Flatten the Nested Invoice | recursion | medium |
| CH35 | Power by Halving | recursion | medium |
| CH36 | Tower Moves Log | recursion | medium |

## S34 Searching and Sorting

**After this section you can:** Explain, implement and choose searching and sorting algorithms.  
**Prerequisites:** S33 Hash Maps and Recursion.  
**Duration:** 1h 13m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S34-L01 | Linear and binary search | 10 | live-coding | Implement binary search with correct boundaries | S33 |
| S34-L02 | Binary search on the answer | 10 | live-coding | Search a range of possible answers | S34-L01 |
| S34-L03 | Simple sorts: bubble, selection, insertion | 10 | live-coding | Compare quadratic sorts and their best cases | S34-L02 |
| S34-L04 | Merge sort | 11 | live-coding | Implement divide and conquer | S34-L03 |
| S34-L05 | Quicksort and partitioning | 11 | live-coding | Partition in place and avoid the worst case | S34-L04 |
| S34-L06 | How Python sorts, and why stability matters | 7 | concept | Use stable sorting for multi-key order | S34-L05 |
| S34-L07 | Challenge walkthrough: search and sort | 14 | challenge | Solve challenges CH38, CH41 and CH44 aloud | S34-L06 |

**Coding challenges**

| ID | Challenge | Pattern | Level |
|---|---|---|---|
| CH37 | Find the Price in a Sorted Catalog | searching | easy |
| CH38 | First and Last Visit of a Member | searching | medium |
| CH39 | Search a Rotated Timetable | searching | medium |
| CH40 | Slowest Reading Speed That Finishes in Time | searching | medium |
| CH41 | Split Chapters Between Translators | searching | hard |
| CH42 | Sort Tickets by Priority Then Time | sorting | easy |
| CH43 | Merge the Shift Rosters | sorting | medium |
| CH44 | Kth Largest Donation | sorting | medium |
| CH45 | Count Out-of-Order Pairs | sorting | hard |

## S35 Trees, Heaps and Priority Queues

**After this section you can:** Work with hierarchical data.  
**Prerequisites:** S34 Searching and Sorting.  
**Duration:** 1h 14m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S35-L01 | Binary trees and vocabulary | 8 | concept | Describe a tree by depth, height and balance | S34 |
| S35-L02 | Traversals: preorder, inorder, postorder | 11 | live-coding | Traverse a tree recursively and with a stack | S35-L01 |
| S35-L03 | Level-order traversal | 8 | live-coding | Visit a tree by level with a queue | S35-L02 |
| S35-L04 | Binary search trees | 11 | live-coding | Insert, find and delete in a search tree | S35-L03 |
| S35-L05 | Heaps and heapq | 10 | live-coding | Keep the smallest item ready with a heap | S35-L04 |
| S35-L06 | Priority queues and top-k problems | 10 | live-coding | Solve top-k without full sorting | S35-L05 |
| S35-L07 | Challenge walkthrough: trees and heaps | 16 | challenge | Solve challenges CH47, CH50 and CH54 aloud | S35-L06 |

**Coding challenges**

| ID | Challenge | Pattern | Level |
|---|---|---|---|
| CH46 | Tallest Branch | trees | easy |
| CH47 | Mirror a Family Tree | trees | easy |
| CH48 | Level Averages | trees | medium |
| CH49 | Is This Tree in Search Order? | trees | medium |
| CH50 | Nearest Shared Manager | trees | medium |
| CH51 | Save and Restore a Tree | trees | medium |
| CH52 | Best Path Through a Bonus Tree | trees | hard |
| CH53 | K Closest Cafes | heaps | medium |
| CH54 | Merge Sorted Log Files | heaps | medium |
| CH55 | Live Median of Response Times | heaps | hard |

## S36 Graphs: BFS and DFS

**After this section you can:** Model connections and explore them systematically.  
**Prerequisites:** S35 Trees, Heaps and Priority Queues.  
**Duration:** 1h 21m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S36-L01 | Graphs all around you | 8 | concept | Represent a graph as an adjacency list | S35 |
| S36-L02 | Breadth-first search and shortest paths | 11 | live-coding | Find the fewest steps between nodes | S36-L01 |
| S36-L03 | Depth-first search and connected components | 10 | live-coding | Count regions in a grid or graph | S36-L02 |
| S36-L04 | Topological sort | 10 | live-coding | Order tasks by their dependencies | S36-L03 |
| S36-L05 | Dijkstra's algorithm | 12 | live-coding | Find cheapest paths using a priority queue | S36-L04 |
| S36-L06 | M15 Maze Solver: watch BFS and DFS explore | 15 | project | Compare search strategies visually | S36-L05 |
| S36-L07 | Challenge walkthrough: graphs | 15 | challenge | Solve challenges CH57, CH60 and CH61 aloud | S36-L06 |

**Coding challenges**

| ID | Challenge | Pattern | Level |
|---|---|---|---|
| CH56 | Count the Islands of Light | graphs | medium |
| CH57 | Fewest Bus Changes | graphs | medium |
| CH58 | Spreading Software Update | graphs | medium |
| CH59 | Course Order Planner | graphs | medium |
| CH60 | Word Ladder with Limited Dictionary | graphs | hard |
| CH61 | Cheapest Courier Route | graphs | medium |

## S37 Backtracking and Greedy Algorithms

**After this section you can:** Explore choices systematically and know when local choices suffice.  
**Prerequisites:** S36 Graphs: BFS and DFS.  
**Duration:** 0h 57m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S37-L01 | Backtracking: choose, explore, un-choose | 11 | live-coding | Generate subsets and permutations | S36 |
| S37-L02 | Pruning: skipping hopeless branches | 10 | live-coding | Reduce a search space with constraints | S37-L01 |
| S37-L03 | Greedy choices and when they fail | 10 | live-coding | Find a counterexample to a greedy idea | S37-L02 |
| S37-L04 | Interval problems | 10 | live-coding | Merge and schedule intervals | S37-L03 |
| S37-L05 | Challenge walkthrough: backtracking and greedy | 16 | challenge | Solve challenges CH64, CH67 and CH69 aloud | S37-L04 |

**Coding challenges**

| ID | Challenge | Pattern | Level |
|---|---|---|---|
| CH62 | All Pizza Toppings | backtracking | medium |
| CH63 | Every Seating Order | backtracking | medium |
| CH64 | Phone Keypad Words | backtracking | medium |
| CH65 | Place the Quiet Tables | backtracking | hard |
| CH66 | Mini Sudoku Solver | backtracking | hard |
| CH67 | Fewest Notes for Change, and When It Fails | greedy | easy |
| CH68 | Most Meetings in One Room | greedy | medium |
| CH69 | Fuel Stops Around a Loop | greedy | medium |

## S38 Dynamic Programming

**After this section you can:** Turn exponential recursion into efficient tables.  
**Prerequisites:** S37 Backtracking and Greedy Algorithms.  
**Duration:** 1h 18m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S38-L01 | Overlapping subproblems: seeing the waste | 9 | concept | Spot repeated work in a recursion tree | S37 |
| S38-L02 | Memoization: top-down | 10 | live-coding | Cache a recursive solution | S38-L01 |
| S38-L03 | Tabulation: bottom-up | 10 | live-coding | Rebuild the same solution as a table | S38-L02 |
| S38-L04 | Defining the state and the transition | 10 | live-coding | Derive a recurrence from a problem statement | S38-L03 |
| S38-L05 | Two-dimensional problems | 12 | live-coding | Solve grid and two-string problems | S38-L04 |
| S38-L06 | Knapsack and coin problems | 11 | live-coding | Recognize the take-or-skip pattern | S38-L05 |
| S38-L07 | Challenge walkthrough: dynamic programming | 16 | challenge | Solve challenges CH72, CH75 and CH76 aloud | S38-L06 |

**Coding challenges**

| ID | Challenge | Pattern | Level |
|---|---|---|---|
| CH70 | Staircase Routes | dynamic programming | easy |
| CH71 | Best Non-Adjacent Bookings | dynamic programming | medium |
| CH72 | Fewest Coins | dynamic programming | medium |
| CH73 | Paths Through a Blocked Grid | dynamic programming | medium |
| CH74 | Longest Shared Itinerary | dynamic programming | medium |
| CH75 | Edits Between Two Names | dynamic programming | hard |
| CH76 | Pack the Drone | dynamic programming | hard |
| CH77 | Longest Rising Streak with Gaps | dynamic programming | medium |

## S39 Interview Problem-Solving Strategy

**After this section you can:** Perform calmly under interview conditions.  
**Prerequisites:** S38 Dynamic Programming.  
**Duration:** 0h 42m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S39-L01 | A six-step framework for any problem | 9 | concept | Move from question to tested solution in order | S38 |
| S39-L02 | Recognizing the pattern | 10 | concept | Map problem clues to candidate techniques | S39-L01 |
| S39-L03 | Thinking aloud and handling hints | 7 | concept | Explain reasoning while coding | S39-L02 |
| S39-L04 | Mock interview: an unseen problem from start to finish | 16 | challenge | Apply the framework to challenge CH78 | S39-L03 |

**Coding challenges**

| ID | Challenge | Pattern | Level |
|---|---|---|---|
| CH78 | Design a Meeting Room Finder | mixed | hard |

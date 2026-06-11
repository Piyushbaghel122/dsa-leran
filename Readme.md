## height:-
Given the root of a binary tree, find its height (maximum depth).

Example Tree
        1
       / \
      2   3
     /     \
    4       5
Height Calculation
Node 4 → height = 1
Node 5 → height = 1
Node 2 → max(1,0) + 1 = 2
Node 3 → max(0,1) + 1 = 2
Node 1 → max(2,2) + 1 = 3

Output:

3
What is the logic?
function height(root) {
    if (root === null) {
        return 0;
    }

    let leftHeight = height(root.left);
    let rightHeight = height(root.right);

    return Math.max(leftHeight, rightHeight) + 1;
}

Steps:

Go to left subtree.
Go to right subtree.
Find which side is taller.
Add 1 for the current node.
Interview Question Name
Height of Binary Tree
Maximum Depth of Binary Tree
Time Complexity
O(n)

Every node is visited once.

Space Complexity
O(h)

##
@question:- Given the root of a binary tree, count how many leaf nodes are present ?

@anstion:-
A leaf node is a node that has:

left === null
right === null
Your Function
function countLeafNodes(root) {
    if (root === null) {
        return 0;
    }    if (root.left === null && root.right === null) {
        return 1;
    }
    return countLeafNodes(root.left) + countLeafNodes(root.right);
}
Example
        1
       / \
      2   3
     /   / \
    4   5   6

Leaf nodes:

4, 5, 6

Count:

3
Dry Run

For node 1:

countLeafNodes(2) + countLeafNodes(3)

For node 2:

countLeafNodes(4) + countLeafNodes(null)
= 1 + 0
= 1

For node 3:

countLeafNodes(5) + countLeafNodes(6)
= 1 + 1
= 2

Final:

1 + 2 = 3

Output:

3
Complete Example
class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

function countLeafNodes(root) {
    if (root === null) return 0;

    if (root.left === null && root.right === null) {
        return 1;
    }

    return countLeafNodes(root.left) + countLeafNodes(root.right);
}

let root = new TreeNode(1);

root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.right.left = new TreeNode(5);
root.right.right = new TreeNode(6);

console.log(countLeafNodes(root)); // 3
Complexity
Time Complexity: O(n)
Space Complexity: O(h) (h = tree height)




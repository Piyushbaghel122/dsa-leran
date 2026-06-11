class TreeNode {
    constructor(val) {
        this.val = val;
        this.right = null;
        this.left = null;
    }
}

function inorder(root) {
    if (root === null) return;

    inorder(root.left);
    console.log(root.val);
    inorder(root.right);
}

let root = new TreeNode(10);
root.left = new TreeNode(5);
root.right = new TreeNode(20);

root.left.left = new TreeNode(3);
root.left.right = new TreeNode(7);

inorder(root);
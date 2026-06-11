class TreeNode {
    constructor(val) {
        this.val = val;
        this.right = null;
        this.left = null;
    }
}

function search(root, target) {
    if (root === null) {
        return false;
    }

    if (root.val === target) {
        return true;
    }

    if (target < root.val) {
        return search(root.left, target);
    }

    return search(root.right, target);
}

let root = new TreeNode(10);
root.left = new TreeNode(5);
root.right = new TreeNode(20);

root.left.left = new TreeNode(3);
root.left.right = new TreeNode(30);

console.log(search(root, 30)); // true
console.log(search(root, 100)); // false`
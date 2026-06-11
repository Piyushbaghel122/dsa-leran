class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }

  insertNode(root, val) {
    if (root == null) return new TreeNode(val);

    if (val < root.val) {
      root.left = this.insertNode(root.left, val);
    } else if (val > root.val) {
      root.right = this.insertNode(root.right, val);
    }

    return root;
  }

  search(root, target) {
    if (root == null) return false;

    if (root.val === target) return true;

    if (target < root.val) {
      return this.search(root.left, target);
    }

    return this.search(root.right, target);
  }
}

let bst = new BST();

bst.root = bst.insertNode(bst.root, 10);
bst.root = bst.insertNode(bst.root, 5);
bst.root = bst.insertNode(bst.root, 3);
bst.root = bst.insertNode(bst.root, 20);
bst.root = bst.insertNode(bst.root, 30);

console.log(bst.search(bst.root, 20)); // true
console.log(bst.search(bst.root, 100)); // false
class TreeNode {
    constructor(val) {
        this.val = val;
        this.right = null;
        this.left = null;
    }
}

class BST {
    constructor() {
        this.root = null;
    }

    insertNode(root, val) {
        if (root === null) {
            return new TreeNode(val);
        }

        if (val < root.val) {
            root.left = this.insertNode(root.left, val);
        } else if (val > root.val) {
            root.right = this.insertNode(root.right, val);
        }

        return root;
    }

    LDR(root) {
        if (root === null) {
            return;
        }

        this.LDR(root.left);
        process.stdout.write(root.val + " ");
        this.LDR(root.right);
    }
}

let obj = new BST();

obj.root = obj.insertNode(obj.root, 10);
obj.root = obj.insertNode(obj.root, 5);
obj.root = obj.insertNode(obj.root, 3);
obj.root = obj.insertNode(obj.root, 15);
obj.root = obj.insertNode(obj.root, 20);

obj.LDR(obj.root);

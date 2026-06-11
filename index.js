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
        if (root == null) {
            return new TreeNode(val);
        }
        if (root.val > val) {
            root.left = this.insertNode(root.left, val); // true 
        } else if (root.val < val) {
            root.right = this.insertNode(root.right, val); // false 
        }

        return root;
    }

    LDR(root) {
        if (root == null) return;

        this.LDR(root.left);
        process.stdout.write(root.val + " ");
        this.LDR(root.right);
    }
}


let object = new BST();

object.root = object.insertNode(object.root, 50);
object.root = object.insertNode(object.root, 40);
object.root = object.insertNode(object.root, 30);
object.root = object.insertNode(object.root, 45);
object.root = object.insertNode(object.root, 55);
object.root = object.insertNode(object.root, 60);

object.LDR(object.root);

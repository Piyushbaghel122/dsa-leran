class MinHeap {
    constructor() {
        this.heap = [];
    }

    insertion(val) {
        this.heap.push(val);

        let i = this.heap.length - 1;

        while (i > 0) {
            let parent = Math.floor((i - 1) / 2);

            if (this.heap[parent] > this.heap[i]) {
                [this.heap[parent], this.heap[i]] =
                [this.heap[i], this.heap[parent]];

                i = parent;
            } else {
                return;
            }
        }
    }
}

let obj = new MinHeap();

obj.insertion(50);
obj.insertion(400);
obj.insertion(20);
obj.insertion(30);
obj.insertion(40);

console.log(obj.heap);
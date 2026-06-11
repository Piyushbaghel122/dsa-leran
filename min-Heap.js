class BinaryHeap {
  constructor() {
    this.heap = [];
  }

  insertion(val) {
    this.heap.push(val);

    let i = this.heap.length - 1;
    
    while (i > 0) {  
      let parent = Math.floor((i - 1) / 2); 

      if (this.heap[parent] > this.heap[i]) {
        this.swap(this.heap, parent, i);
        i = parent;
      } else {
        return;
      }
    }
  }

  deletion() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    let deletedValue = this.heap[0];

    this.heap[0] = this.heap[this.heap.length - 1];
    this.heap.pop();

    let i = 0;

    while (true) {
      let leftIndex = 2 * i + 1;
      let rightIndex = 2 * i + 2;
      let smallest = i;

      if (
        leftIndex < this.heap.length &&
        this.heap[leftIndex] < this.heap[smallest]
      ) {
        smallest = leftIndex;
      }

      if (
        rightIndex < this.heap.length &&
        this.heap[rightIndex] < this.heap[smallest]
      ) {
        smallest = rightIndex;
      }

      if (smallest !== i) {
        this.swap(this.heap, i, smallest);
        i = smallest;
      } else {
        break;
      }
    }

    return deletedValue;
  }

  swap(arr, i, j) {
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

let obj = new BinaryHeap();

obj.insertion(50);
obj.insertion(10);
obj.insertion(400);
obj.insertion(60);
obj.insertion(15);
obj.insertion(30);

console.log(obj.heap);

obj.deletion();

console.log(obj.heap);
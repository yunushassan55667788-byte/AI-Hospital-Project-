export interface HeapNode {
  patientId: string;
  id: string;
  fullName: string;
  age: number;
  gender: string;
  weight: number;
  height: number;
  bloodPressure: string;
  heartRate: number;
  bodyTemperature: number;
  oxygenSaturation: number;
  respiratoryRate: number;
  painLevel: number;
  symptoms: string;
  durationOfSymptoms: string;
  medicalHistory: string;
  currentMedicines: string;
  allergies: string;
  arrivalTime: string;
  emergencyContact: string;
  status: "waiting" | "called" | "complete" | "transferred";
  department: string;
  priorityScore: number;
  urgency: "Critical" | "High" | "Medium" | "Low";
}

export class PatientMaxHeap {
  private heap: HeapNode[] = [];

  constructor(initialPatients?: HeapNode[]) {
    if (initialPatients) {
      this.heap = [...initialPatients];
      this.buildHeap();
    }
  }

  // Check if node A has higher priority than node B
  private isHigherPriority(a: HeapNode, b: HeapNode): boolean {
    if (a.priorityScore !== b.priorityScore) {
      return a.priorityScore > b.priorityScore;
    }
    // Tie-breaker: earlier arrival time has higher priority (smaller timestamp first)
    return new Date(a.arrivalTime).getTime() < new Date(b.arrivalTime).getTime();
  }

  private parent(i: number): number {
    return Math.floor((i - 1) / 2);
  }

  private leftChild(i: number): number {
    return 2 * i + 1;
  }

  private rightChild(i: number): number {
    return 2 * i + 2;
  }

  private swap(i: number, j: number): void {
    const temp = this.heap[i];
    this.heap[i] = this.heap[j];
    this.heap[j] = temp;
  }

  private heapifyUp(i: number): void {
    let current = i;
    while (
      current > 0 &&
      this.isHigherPriority(this.heap[current], this.heap[this.parent(current)])
    ) {
      this.swap(current, this.parent(current));
      current = this.parent(current);
    }
  }

  private heapifyDown(i: number): void {
    let maxIndex = i;
    const left = this.leftChild(i);
    const right = this.rightChild(i);

    if (
      left < this.heap.length &&
      this.isHigherPriority(this.heap[left], this.heap[maxIndex])
    ) {
      maxIndex = left;
    }

    if (
      right < this.heap.length &&
      this.isHigherPriority(this.heap[right], this.heap[maxIndex])
    ) {
      maxIndex = right;
    }

    if (i !== maxIndex) {
      this.swap(i, maxIndex);
      this.heapifyDown(maxIndex);
    }
  }

  private buildHeap(): void {
    for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
      this.heapifyDown(i);
    }
  }

  public insert(node: HeapNode): void {
    this.heap.push(node);
    this.heapifyUp(this.heap.length - 1);
  }

  public extractMax(): HeapNode | undefined {
    if (this.heap.length === 0) return undefined;
    if (this.heap.length === 1) return this.heap.pop();

    const max = this.heap[0];
    this.heap[0] = this.heap.pop()!;
    this.heapifyDown(0);
    return max;
  }

  public peekMax(): HeapNode | undefined {
    return this.heap[0];
  }

  public remove(patientId: string): boolean {
    const index = this.heap.findIndex((node) => node.patientId === patientId);
    if (index === -1) return false;

    if (index === this.heap.length - 1) {
      this.heap.pop();
      return true;
    }

    // Swap with the last element and remove last
    this.swap(index, this.heap.length - 1);
    this.heap.pop();

    // Re-heapify at the changed position
    this.heapifyDown(index);
    this.heapifyUp(index);
    return true;
  }

  public size(): number {
    return this.heap.length;
  }

  // Generates sorted priority queue of the heap contents
  public getSortedQueue(): HeapNode[] {
    // Clone heap and extractMax repeatedly
    const clone = new PatientMaxHeap(this.heap);
    const sorted: HeapNode[] = [];
    while (clone.size() > 0) {
      sorted.push(clone.extractMax()!);
    }
    return sorted;
  }
}

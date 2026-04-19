/* Program 05 — Circular Queue (Array based)
   MCA 2052 | CSJMU Kanpur */
#include<stdio.h>
#define MAX 6

int queue[MAX], front = -1, rear = -1;

int isEmpty() { return front == -1; }
int isFull()  { return (rear + 1) % MAX == front; }

void enqueue(int val) {
    if (isFull()) { printf("Queue FULL (OVERFLOW)\n"); return; }
    if (isEmpty()) { front = rear = 0; }
    else rear = (rear + 1) % MAX;
    queue[rear] = val;
    printf("Enqueued %d\n", val);
}

int dequeue() {
    if (isEmpty()) { printf("Queue EMPTY (UNDERFLOW)\n"); return -1; }
    int v = queue[front];
    if (front == rear) { front = rear = -1; }
    else front = (front + 1) % MAX;
    printf("Dequeued %d\n", v);
    return v;
}

void traverse() {
    if (isEmpty()) { printf("Queue empty.\n"); return; }
    printf("Queue (front->rear): ");
    int i = front;
    while (1) {
        printf("[%d] ", queue[i]);
        if (i == rear) break;
        i = (i + 1) % MAX;
    }
    printf("\nFront=%d Rear=%d\n", front, rear);
}

int main() {
    int ch, v;
    do {
        printf("\n--- CIRCULAR QUEUE ---\n1.Enqueue 2.Dequeue 3.Traverse 4.isEmpty 5.isFull 6.Exit\nChoice: ");
        scanf("%d", &ch);
        switch(ch) {
            case 1: printf("Value: "); scanf("%d",&v); enqueue(v); break;
            case 2: dequeue(); break;
            case 3: traverse(); break;
            case 4: printf(isEmpty()?"Empty\n":"Not empty\n"); break;
            case 5: printf(isFull()?"Full\n":"Not full\n"); break;
        }
    } while(ch != 6);
    return 0;
}

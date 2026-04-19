/* Program 06 — Linear Queue (Linked List based)
   MCA 2052 | CSJMU Kanpur */
#include<stdio.h>
#include<stdlib.h>

typedef struct Node {
    int data;
    struct Node* next;
} Node;

Node* front = NULL;
Node* rear  = NULL;

int isEmpty() { return front == NULL; }

void enqueue(int val) {
    Node* n = (Node*)malloc(sizeof(Node));
    n->data = val;
    n->next = NULL;
    if (isEmpty()) { front = rear = n; }
    else { rear->next = n; rear = n; }
    printf("Enqueued %d\n", val);
}

int dequeue() {
    if (isEmpty()) { printf("UNDERFLOW — Queue empty.\n"); return -1; }
    int v = front->data;
    Node* t = front;
    front = front->next;
    if (!front) rear = NULL;
    free(t);
    printf("Dequeued %d\n", v);
    return v;
}

void traverse() {
    if (isEmpty()) { printf("Queue empty.\n"); return; }
    Node* t = front;
    printf("Queue (front->rear): ");
    while (t) { printf("[%d]->", t->data); t = t->next; }
    printf("NULL\n");
}

int main() {
    int ch, v;
    do {
        printf("\n--- LINEAR QUEUE ---\n1.Enqueue 2.Dequeue 3.Traverse 4.isEmpty 5.Exit\nChoice: ");
        scanf("%d", &ch);
        switch(ch) {
            case 1: printf("Value: "); scanf("%d",&v); enqueue(v); break;
            case 2: dequeue(); break;
            case 3: traverse(); break;
            case 4: printf(isEmpty()?"Empty\n":"Not empty\n"); break;
        }
    } while(ch != 5);
    return 0;
}

/* Program 04 — Linked Stack (Linked List based)
   MCA 2052 | CSJMU Kanpur */
#include<stdio.h>
#include<stdlib.h>

typedef struct Node {
    int data;
    struct Node* next;
} Node;

Node* top = NULL;

int isEmpty() { return top == NULL; }

void push(int x) {
    Node* n = (Node*)malloc(sizeof(Node));
    n->data = x;
    n->next = top;
    top = n;
    printf("Pushed %d\n", x);
}

int pop() {
    if (isEmpty()) { printf("UNDERFLOW\n"); return -1; }
    int v = top->data;
    Node* t = top;
    top = top->next;
    free(t);
    printf("Popped %d\n", v);
    return v;
}

int peek() {
    if (isEmpty()) { printf("Stack empty.\n"); return -1; }
    printf("Top: %d\n", top->data);
    return top->data;
}

void traverse() {
    if (isEmpty()) { printf("Stack empty.\n"); return; }
    Node* t = top;
    printf("Stack (top->bottom): ");
    while (t) { printf("[%d]->", t->data); t = t->next; }
    printf("NULL\n");
}

int main() {
    int ch, v;
    do {
        printf("\n--- LINKED STACK ---\n1.Push 2.Pop 3.Peek 4.Traverse 5.isEmpty 6.Exit\nChoice: ");
        scanf("%d", &ch);
        switch(ch) {
            case 1: printf("Value: "); scanf("%d",&v); push(v); break;
            case 2: pop(); break;
            case 3: peek(); break;
            case 4: traverse(); break;
            case 5: printf(isEmpty()?"Empty\n":"Not empty\n"); break;
        }
    } while(ch != 6);
    return 0;
}

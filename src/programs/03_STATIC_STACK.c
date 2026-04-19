/* Program 03 — Static Stack (Array-based)
   MCA 2052 | CSJMU Kanpur */
#include<stdio.h>
#define MAX 10
int stk[MAX], top = -1;
int isEmpty() { return top == -1; }
int isFull()  { return top == MAX - 1; }
void push(int x) {
    if (isFull()) { printf("OVERFLOW\n"); return; }
    stk[++top] = x;
    printf("Pushed %d\n", x);
}
int pop() {
    if (isEmpty()) { printf("UNDERFLOW\n"); return -1; }
    int v = stk[top--];
    printf("Popped %d\n", v);
    return v;
}
int peek() {
    if (isEmpty()) { printf("Stack empty.\n"); return -1; }
    printf("Top: %d\n", stk[top]);
    return stk[top];
}
void traverse() {
    if (isEmpty()) { printf("Stack empty.\n"); return; }
    printf("Stack (top->bottom): ");
    for (int i = top; i >= 0; i--) printf("[%d] ", stk[i]);
    printf("\n");
}
int main() {
    int ch, v;
    do {
        printf("\n--- STATIC STACK ---\n1.Push 2.Pop 3.Peek 4.Traverse 5.isEmpty 6.isFull 7.Exit\nChoice: ");
        scanf("%d", &ch);
        switch(ch) {
            case 1: printf("Value: "); scanf("%d",&v); push(v); break;
            case 2: pop(); break;
            case 3: peek(); break;
            case 4: traverse(); break;
            case 5: printf(isEmpty()?"Empty\n":"Not empty\n"); break;
            case 6: printf(isFull()?"Full\n":"Not full\n"); break;
        }
    } while(ch != 7);
    return 0;
}

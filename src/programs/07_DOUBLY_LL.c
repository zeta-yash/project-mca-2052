/* Program 07 — Doubly Linked List
   MCA 2052 | CSJMU Kanpur */
#include<stdio.h>
#include<stdlib.h>

typedef struct Node {
    int data;
    struct Node* prev;
    struct Node* next;
} Node;

Node* head = NULL;

Node* createNode(int val) {
    Node* n = (Node*)malloc(sizeof(Node));
    n->data = val; n->prev = n->next = NULL;
    return n;
}

void insertBeg(int val) {
    Node* n = createNode(val);
    if (head) { n->next = head; head->prev = n; }
    head = n;
    printf("Inserted %d at beginning.\n", val);
}

void insertEnd(int val) {
    Node* n = createNode(val);
    if (!head) { head = n; return; }
    Node* t = head;
    while (t->next) t = t->next;
    t->next = n; n->prev = t;
    printf("Inserted %d at end.\n", val);
}

void insertAfter(int pos, int val) {
    Node* t = head;
    for (int i = 0; i < pos && t; i++) t = t->next;
    if (!t) { printf("Position not found.\n"); return; }
    Node* n = createNode(val);
    n->next = t->next; n->prev = t;
    if (t->next) t->next->prev = n;
    t->next = n;
    printf("Inserted %d after pos %d.\n", val, pos);
}

void deleteBeg() {
    if (!head) { printf("List empty.\n"); return; }
    Node* t = head;
    head = head->next;
    if (head) head->prev = NULL;
    printf("Deleted %d from beginning.\n", t->data);
    free(t);
}

void deleteEnd() {
    if (!head) { printf("List empty.\n"); return; }
    Node* t = head;
    while (t->next) t = t->next;
    if (t->prev) t->prev->next = NULL;
    else head = NULL;
    printf("Deleted %d from end.\n", t->data);
    free(t);
}

void traverse() {
    Node* t = head;
    printf("NULL<->");
    while (t) { printf("[%d]<->", t->data); t = t->next; }
    printf("NULL\n");
}

int main() {
    int ch, v, p;
    do {
        printf("\n--- DOUBLY LL ---\n1.Ins Beg 2.Ins End 3.Ins After 4.Del Beg 5.Del End 6.Traverse 7.Exit\nChoice: ");
        scanf("%d",&ch);
        switch(ch) {
            case 1: printf("Value: "); scanf("%d",&v); insertBeg(v); break;
            case 2: printf("Value: "); scanf("%d",&v); insertEnd(v); break;
            case 3: printf("After pos: "); scanf("%d",&p); printf("Value: "); scanf("%d",&v); insertAfter(p,v); break;
            case 4: deleteBeg(); break;
            case 5: deleteEnd(); break;
            case 6: traverse(); break;
        }
    } while(ch != 7);
    return 0;
}

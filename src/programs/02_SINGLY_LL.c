/* Program 02 — Singly Linked List
   MCA 2052 Data Structures Lab
   CSJMU Kanpur */

#include<stdio.h>
#include<stdlib.h>

typedef struct Node {
    int data;
    struct Node* next;
} Node;

Node* head = NULL;

Node* createNode(int val) {
    Node* n = (Node*)malloc(sizeof(Node));
    n->data = val;
    n->next = NULL;
    return n;
}

void insertBeg(int val) {
    Node* n = createNode(val);
    n->next = head;
    head = n;
    printf("Inserted %d at beginning.\n", val);
}

void insertEnd(int val) {
    Node* n = createNode(val);
    if (!head) { head = n; }
    else {
        Node* t = head;
        while (t->next) t = t->next;
        t->next = n;
    }
    printf("Inserted %d at end.\n", val);
}

void insertAfter(int pos, int val) {
    Node* t = head;
    for (int i = 0; i < pos && t; i++) t = t->next;
    if (!t) { printf("Position not found.\n"); return; }
    Node* n = createNode(val);
    n->next = t->next;
    t->next = n;
    printf("Inserted %d after position %d.\n", val, pos);
}

void deleteBeg() {
    if (!head) { printf("List empty.\n"); return; }
    Node* t = head;
    head = head->next;
    printf("Deleted %d from beginning.\n", t->data);
    free(t);
}

void deleteEnd() {
    if (!head) { printf("List empty.\n"); return; }
    if (!head->next) { printf("Deleted %d.\n", head->data); free(head); head = NULL; return; }
    Node* t = head;
    while (t->next->next) t = t->next;
    printf("Deleted %d from end.\n", t->next->data);
    free(t->next);
    t->next = NULL;
}

void traverse() {
    if (!head) { printf("List empty.\n"); return; }
    Node* t = head;
    printf("List: ");
    while (t) { printf("[%d]->", t->data); t = t->next; }
    printf("NULL\n");
}

int main() {
    int ch, v, p;
    do {
        printf("\n--- SINGLY LL MENU ---\n");
        printf("1.Insert Beg 2.Insert End 3.Insert After 4.Delete Beg 5.Delete End 6.Traverse 7.Exit\n");
        printf("Choice: "); scanf("%d", &ch);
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

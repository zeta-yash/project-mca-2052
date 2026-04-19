/* Program 08 — Polynomial using Linked List
   MCA 2052 | CSJMU Kanpur */
#include<stdio.h>
#include<stdlib.h>

typedef struct Term {
    int coeff, exp;
    struct Term* next;
} Term;

Term* createTerm(int c, int e) {
    Term* t = (Term*)malloc(sizeof(Term));
    t->coeff = c; t->exp = e; t->next = NULL;
    return t;
}

Term* insertTerm(Term* head, int c, int e) {
    Term* n = createTerm(c, e);
    if (!head || e > head->exp) { n->next = head; return n; }
    Term* t = head;
    while (t->next && t->next->exp >= e) t = t->next;
    n->next = t->next; t->next = n;
    return head;
}

void display(Term* head) {
    if (!head) { printf("0\n"); return; }
    Term* t = head;
    while (t) {
        if (t->coeff > 0 && t != head) printf("+");
        if (t->exp == 0)      printf("%d", t->coeff);
        else if (t->exp == 1) printf("%dx", t->coeff);
        else                  printf("%dx^%d", t->coeff, t->exp);
        t = t->next;
    }
    printf("\n");
}

Term* addPoly(Term* a, Term* b) {
    Term* result = NULL;
    while (a && b) {
        if (a->exp > b->exp)       { result = insertTerm(result, a->coeff, a->exp); a = a->next; }
        else if (a->exp < b->exp)  { result = insertTerm(result, b->coeff, b->exp); b = b->next; }
        else {
            int s = a->coeff + b->coeff;
            if (s != 0) result = insertTerm(result, s, a->exp);
            a = a->next; b = b->next;
        }
    }
    while (a) { result = insertTerm(result, a->coeff, a->exp); a = a->next; }
    while (b) { result = insertTerm(result, b->coeff, b->exp); b = b->next; }
    return result;
}

int main() {
    Term* p1 = NULL; Term* p2 = NULL;
    int ch, c, e;
    do {
        printf("\n--- POLYNOMIAL ---\n1.Add term to P1 2.Add term to P2 3.Display P1 4.Display P2 5.Add P1+P2 6.Exit\nChoice: ");
        scanf("%d",&ch);
        switch(ch) {
            case 1: printf("Coeff Exp: "); scanf("%d %d",&c,&e); p1=insertTerm(p1,c,e); break;
            case 2: printf("Coeff Exp: "); scanf("%d %d",&c,&e); p2=insertTerm(p2,c,e); break;
            case 3: printf("P1 = "); display(p1); break;
            case 4: printf("P2 = "); display(p2); break;
            case 5: printf("P1+P2 = "); display(addPoly(p1,p2)); break;
        }
    } while(ch != 6);
    return 0;
}

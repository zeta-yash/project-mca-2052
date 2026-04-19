/* Program 09 — BST Traversals
   MCA 2052 | CSJMU Kanpur */
#include<stdio.h>
#include<stdlib.h>

typedef struct Node {
    int data;
    struct Node* left;
    struct Node* right;
} Node;

Node* createNode(int val) {
    Node* n = (Node*)malloc(sizeof(Node));
    n->data = val; n->left = n->right = NULL;
    return n;
}

Node* insert(Node* root, int val) {
    if (!root) return createNode(val);
    if (val < root->data) root->left  = insert(root->left,  val);
    else                  root->right = insert(root->right, val);
    return root;
}

void inorder(Node* root) {
    if (!root) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

void preorder(Node* root) {
    if (!root) return;
    printf("%d ", root->data);
    preorder(root->left);
    preorder(root->right);
}

void postorder(Node* root) {
    if (!root) return;
    postorder(root->left);
    postorder(root->right);
    printf("%d ", root->data);
}

int main() {
    Node* root = NULL;
    int ch, v;
    do {
        printf("\n--- BST TRAVERSAL ---\n1.Insert 2.Inorder 3.Preorder 4.Postorder 5.Exit\nChoice: ");
        scanf("%d",&ch);
        switch(ch) {
            case 1: printf("Value: "); scanf("%d",&v); root=insert(root,v); break;
            case 2: printf("Inorder: ");   inorder(root);   printf("\n"); break;
            case 3: printf("Preorder: ");  preorder(root);  printf("\n"); break;
            case 4: printf("Postorder: "); postorder(root); printf("\n"); break;
        }
    } while(ch != 5);
    return 0;
}

/* Program 11 — BST Operations (Insert, Search, Delete)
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
    n->data=val; n->left=n->right=NULL;
    return n;
}

Node* insert(Node* root, int val) {
    if (!root) return createNode(val);
    if (val < root->data) root->left  = insert(root->left,  val);
    else                  root->right = insert(root->right, val);
    return root;
}

Node* search(Node* root, int key) {
    if (!root || root->data == key) return root;
    if (key < root->data) return search(root->left, key);
    return search(root->right, key);
}

Node* minNode(Node* root) {
    while (root->left) root = root->left;
    return root;
}

Node* deleteNode(Node* root, int key) {
    if (!root) return NULL;
    if (key < root->data)      root->left  = deleteNode(root->left,  key);
    else if (key > root->data) root->right = deleteNode(root->right, key);
    else {
        if (!root->left)  { Node* t=root->right; free(root); return t; }
        if (!root->right) { Node* t=root->left;  free(root); return t; }
        Node* s = minNode(root->right);
        root->data = s->data;
        root->right = deleteNode(root->right, s->data);
    }
    return root;
}

void inorder(Node* root) {
    if (!root) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

int main() {
    Node* root = NULL;
    int ch, v;
    do {
        printf("\n--- BST OPS ---\n1.Insert 2.Search 3.Delete 4.Inorder 5.Exit\nChoice: ");
        scanf("%d",&ch);
        switch(ch) {
            case 1: printf("Value: "); scanf("%d",&v); root=insert(root,v); break;
            case 2: printf("Key: "); scanf("%d",&v);
                printf(search(root,v)?"Found %d in BST\n":"Not found\n",v); break;
            case 3: printf("Delete: "); scanf("%d",&v); root=deleteNode(root,v); break;
            case 4: printf("Inorder: "); inorder(root); printf("\n"); break;
        }
    } while(ch != 5);
    return 0;
}

/* Program 01 — Array Operations
   MCA 2052 Data Structures Lab
   CSJMU Kanpur */

#include<stdio.h>

#define MAX 20

int arr[MAX], n = 0;

void display() {
    if (n == 0) { printf("Array is empty.\n"); return; }
    printf("Array: ");
    for (int i = 0; i < n; i++)
        printf("[%d]", arr[i]);
    printf("\n");
}

void insert(int pos, int val) {
    if (n >= MAX) { printf("Array is full.\n"); return; }
    if (pos < 0 || pos > n) { printf("Invalid position.\n"); return; }
    for (int i = n; i > pos; i--)
        arr[i] = arr[i - 1];
    arr[pos] = val;
    n++;
    printf("Inserted %d at position %d.\n", val, pos);
}

void deleteAt(int pos) {
    if (n == 0) { printf("Array is empty.\n"); return; }
    if (pos < 0 || pos >= n) { printf("Invalid position.\n"); return; }
    printf("Deleted %d from position %d.\n", arr[pos], pos);
    for (int i = pos; i < n - 1; i++)
        arr[i] = arr[i + 1];
    n--;
}

int linearSearch(int key) {
    for (int i = 0; i < n; i++)
        if (arr[i] == key) return i;
    return -1;
}

void bubbleSort() {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (arr[j] > arr[j + 1]) {
                int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;
            }
    printf("Array sorted.\n");
}

int main() {
    int choice, pos, val, key;
    do {
        printf("\n--- ARRAY MENU ---\n");
        printf("1. Display\n2. Insert\n3. Delete\n4. Linear Search\n5. Bubble Sort\n6. Exit\n");
        printf("Enter choice: "); scanf("%d", &choice);
        switch (choice) {
            case 1: display(); break;
            case 2:
                printf("Position: "); scanf("%d", &pos);
                printf("Value: ");    scanf("%d", &val);
                insert(pos, val); break;
            case 3:
                printf("Position: "); scanf("%d", &pos);
                deleteAt(pos); break;
            case 4:
                printf("Key: "); scanf("%d", &key);
                pos = linearSearch(key);
                if (pos >= 0) printf("Found at index %d.\n", pos);
                else           printf("Not found.\n");
                break;
            case 5: bubbleSort(); break;
        }
    } while (choice != 6);
    return 0;
}

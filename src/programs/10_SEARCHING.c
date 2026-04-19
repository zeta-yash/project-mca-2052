/* Program 10 — Searching Algorithms
   MCA 2052 | CSJMU Kanpur */
#include<stdio.h>

#define MAX 20
int arr[MAX], n;

void inputArray() {
    printf("Enter size: "); scanf("%d",&n);
    printf("Enter %d elements: ", n);
    for (int i = 0; i < n; i++) scanf("%d",&arr[i]);
}

int linearSearch(int key) {
    for (int i = 0; i < n; i++)
        if (arr[i] == key) return i;
    return -1;
}

void bubbleSortForBS() {
    for (int i = 0; i < n-1; i++)
        for (int j = 0; j < n-i-1; j++)
            if (arr[j] > arr[j+1]) {
                int t=arr[j]; arr[j]=arr[j+1]; arr[j+1]=t;
            }
}

int binarySearch(int key) {
    bubbleSortForBS();
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (arr[mid] == key) return mid;
        else if (arr[mid] < key) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

void display() {
    for (int i = 0; i < n; i++) printf("[%d] ", arr[i]);
    printf("\n");
}

int main() {
    int ch, key, pos;
    inputArray();
    do {
        printf("\n--- SEARCHING ---\n1.Display 2.Linear Search 3.Binary Search 4.Exit\nChoice: ");
        scanf("%d",&ch);
        switch(ch) {
            case 1: display(); break;
            case 2:
                printf("Key: "); scanf("%d",&key);
                pos = linearSearch(key);
                printf(pos>=0?"Found at index %d\n":"Not found\n", pos);
                break;
            case 3:
                printf("Key: "); scanf("%d",&key);
                pos = binarySearch(key);
                printf(pos>=0?"Found at index %d (sorted)\n":"Not found\n", pos);
                break;
        }
    } while(ch != 4);
    return 0;
}

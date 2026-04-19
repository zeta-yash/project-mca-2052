/* Program 12 — Sorting Algorithms
   MCA 2052 | CSJMU Kanpur */
#include<stdio.h>
#define MAX 20
int arr[MAX], n;

void input() {
    printf("Size: "); scanf("%d",&n);
    printf("Enter %d elements: ",n);
    for(int i=0;i<n;i++) scanf("%d",&arr[i]);
}
void display() {
    for(int i=0;i<n;i++) printf("[%d] ",arr[i]);
    printf("\n");
}
void bubbleSort() {
    for(int i=0;i<n-1;i++)
        for(int j=0;j<n-i-1;j++)
            if(arr[j]>arr[j+1]){int t=arr[j];arr[j]=arr[j+1];arr[j+1]=t;}
    printf("Bubble sorted: "); display();
}
void selectionSort() {
    for(int i=0;i<n-1;i++){
        int mi=i;
        for(int j=i+1;j<n;j++) if(arr[j]<arr[mi]) mi=j;
        int t=arr[i];arr[i]=arr[mi];arr[mi]=t;
    }
    printf("Selection sorted: "); display();
}
void insertionSort() {
    for(int i=1;i<n;i++){
        int key=arr[i],j=i-1;
        while(j>=0&&arr[j]>key){arr[j+1]=arr[j];j--;}
        arr[j+1]=key;
    }
    printf("Insertion sorted: "); display();
}
int partition(int lo,int hi){
    int pivot=arr[hi],i=lo-1;
    for(int j=lo;j<hi;j++)
        if(arr[j]<=pivot){i++;int t=arr[i];arr[i]=arr[j];arr[j]=t;}
    int t=arr[i+1];arr[i+1]=arr[hi];arr[hi]=t;
    return i+1;
}
void quickSort(int lo,int hi){
    if(lo<hi){int p=partition(lo,hi);quickSort(lo,p-1);quickSort(p+1,hi);}
}

int main() {
    int ch;
    input();
    do {
        printf("\n--- SORTING ---\n1.Bubble 2.Selection 3.Insertion 4.Quick 5.Display 6.Exit\nChoice: ");
        scanf("%d",&ch);
        switch(ch){
            case 1: bubbleSort(); break;
            case 2: selectionSort(); break;
            case 3: insertionSort(); break;
            case 4: quickSort(0,n-1); printf("Quick sorted: "); display(); break;
            case 5: display(); break;
        }
    } while(ch!=6);
    return 0;
}

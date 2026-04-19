/* Program 13 — Graph Traversal (DFS & BFS)
   MCA 2052 | CSJMU Kanpur */
#include<stdio.h>
#define MAX 10

int adj[MAX][MAX], visited[MAX], n;

void addEdge(int u, int v) {
    adj[u][v] = adj[v][u] = 1;
    printf("Edge added: %d — %d\n", u, v);
}

void dfsUtil(int v) {
    visited[v] = 1;
    printf("%d ", v);
    for (int i = 0; i < n; i++)
        if (adj[v][i] && !visited[i])
            dfsUtil(i);
}

void dfs(int start) {
    for (int i = 0; i < n; i++) visited[i] = 0;
    printf("DFS from %d: ", start);
    dfsUtil(start);
    printf("\n");
}

void bfs(int start) {
    int queue[MAX], front = 0, rear = 0;
    for (int i = 0; i < n; i++) visited[i] = 0;
    visited[start] = 1;
    queue[rear++] = start;
    printf("BFS from %d: ", start);
    while (front < rear) {
        int v = queue[front++];
        printf("%d ", v);
        for (int i = 0; i < n; i++)
            if (adj[v][i] && !visited[i]) {
                visited[i] = 1;
                queue[rear++] = i;
            }
    }
    printf("\n");
}

void displayMatrix() {
    printf("Adjacency Matrix:\n  ");
    for (int i = 0; i < n; i++) printf("%d ", i);
    printf("\n");
    for (int i = 0; i < n; i++) {
        printf("%d ", i);
        for (int j = 0; j < n; j++) printf("%d ", adj[i][j]);
        printf("\n");
    }
}

int main() {
    int ch, u, v, s;
    printf("Number of vertices (max %d): ", MAX);
    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) adj[i][j] = 0;
    do {
        printf("\n--- GRAPH ---\n1.Add Edge 2.DFS 3.BFS 4.Display Matrix 5.Exit\nChoice: ");
        scanf("%d",&ch);
        switch(ch) {
            case 1: printf("Edge (u v): "); scanf("%d %d",&u,&v); addEdge(u,v); break;
            case 2: printf("Start vertex: "); scanf("%d",&s); dfs(s); break;
            case 3: printf("Start vertex: "); scanf("%d",&s); bfs(s); break;
            case 4: displayMatrix(); break;
        }
    } while(ch != 5);
    return 0;
}

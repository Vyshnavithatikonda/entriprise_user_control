import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { NodeEntity } from '../models/node.model';
import { PagedResponse } from '../models/paged-response.model';

@Injectable({
  providedIn: 'root'
})
export class NodesService {

  private readonly API_URL = 'http://localhost:3000/nodes';

  constructor(private http: HttpClient) {}

  getNodes(
    parentGroupId: string,
    page: number,
    pageSize: number
  ): Observable<PagedResponse<NodeEntity>> {

    let params = new HttpParams()
      .set('_page', page)
      .set('_limit', pageSize);

    if (parentGroupId !== 'ALL') {
      params = params.set('parentGroupId', parentGroupId);
    }

    return this.http
      .get<NodeEntity[]>(this.API_URL, {
        params,
        observe: 'response'
      })
      .pipe(
        map((response: HttpResponse<NodeEntity[]>) => {
          const total = Number(response.headers.get('X-Total-Count')) || 0;

          return {
            data: response.body ?? [],
            total,
            page,
            pageSize
          };
        })
      );
  }

  createNode(node: NodeEntity): Observable<NodeEntity> {
    return this.http.post<NodeEntity>(this.API_URL, node);
  }

  updateNode(node: NodeEntity): Observable<NodeEntity> {
    return this.http.put<NodeEntity>(`${this.API_URL}/${node.id}`, node);
  }

  deleteNode(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}

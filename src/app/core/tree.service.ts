import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TreeNode } from '../models/tree-node.model';

@Injectable({
  providedIn: 'root'
})
export class TreeService {

  private readonly API_URL = 'http://localhost:3000/tree';

  constructor(private http: HttpClient) {}

  getTree(): Observable<TreeNode[]> {
    return this.http.get<TreeNode[]>(this.API_URL);
  }
}

import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { ScrollingModule } from '@angular/cdk/scrolling';

import { NodesService } from '../../core/nodes.service';
import { NodeEntity } from '../../models/node.model';

@Component({
  standalone: true,
  selector: 'app-user-grid',
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    ScrollingModule
  ],
  templateUrl: './user-grid.component.html'
})
export class UserGridComponent implements OnChanges {

  @Input() groupId!: string;

  displayedColumns = ['id', 'name', 'type', 'actions'];

  nodes: NodeEntity[] = [];
  total = 0;

  page = 1;
  pageSize = 50; // larger page size for virtual scroll

  editingId?: string;
  newNode: Partial<NodeEntity> = {};

  constructor(private nodesService: NodesService) {}

  ngOnChanges(): void {
    this.page = 1;
    this.loadNodes();
  }
loadNodes(): void {
  if (!this.groupId) {
    this.groupId = 'ALL';
  }

  this.nodesService
    .getNodes(this.groupId, this.page, this.pageSize)
    .subscribe(res => {
      this.nodes = res.data;
      this.total = res.total;
    });
}

 
  

  /* CRUD METHODS (unchanged) */

  createNode(): void {
  if (!this.newNode.name) return;

  const node: NodeEntity = {
    id: `NODE_${Date.now()}`,
    name: this.newNode.name!,
    description: '',
    memo: '',
    nodeType: this.newNode.nodeType ?? 'Generic',
    parentGroupId: this.groupId,
    parentGroupName: this.groupId
  };

  this.nodesService.createNode(node).subscribe(() => {
    this.newNode = {};
    this.page = 1;          // 👈 reset page
    this.loadNodes();       // 👈 reload
  });
}


  edit(node: NodeEntity): void {
    this.editingId = node.id;
  }

  save(node: NodeEntity): void {
    this.nodesService.updateNode(node).subscribe(() => {
      this.editingId = undefined;
      this.loadNodes();
    });
  }

  cancel(): void {
    this.editingId = undefined;
    this.loadNodes();
  }

  delete(id: string): void {
    if (!confirm('Delete this record?')) return;

    this.nodesService.deleteNode(id).subscribe(() => {
      this.loadNodes();
    });
  }

  nextPage(): void {
    if (this.page * this.pageSize < this.total) {
      this.page++;
      this.loadNodes();
    }
  }

  prevPage(): void {
    if (this.page > 1) {
      this.page--;
      this.loadNodes();
    }
  }
}

import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TreeService } from '../../core/tree.service';
import { TreeNode } from '../../models/tree-node.model';

@Component({
  standalone: true,
  selector: 'app-user-tree',
  imports: [CommonModule],
  templateUrl: './user-tree.component.html'
})
export class UserTreeComponent {

  tree: TreeNode[] = [];
  selectedId?: string;

  @Output() select = new EventEmitter<string>();

  constructor(private treeService: TreeService) {
    this.treeService.getTree().subscribe(data => {
      this.tree = data;
    });
  }

  onSelect(node: TreeNode): void {
    this.selectedId = node.id;
    this.select.emit(node.id);
  }
}

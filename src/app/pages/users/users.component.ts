import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserTreeComponent } from '../../users/user-tree/user-tree.component';
import { UserGridComponent } from '../../users/user-grid/user-grid.component';

@Component({
  standalone: true,
  selector: 'app-users',
  imports: [CommonModule, UserTreeComponent, UserGridComponent],
  templateUrl: './users.component.html'
})
export class UsersComponent {
  selectedGroupId = 'ALL'; // 👈 DEFAULT SELECTION

  onTreeSelect(groupId: string): void {
    this.selectedGroupId = groupId;
  }
}

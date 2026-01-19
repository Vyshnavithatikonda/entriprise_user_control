export interface TreeNode {
  id: string;
  name: string;
  type: 'ROOT' | 'GROUP' | 'SUB_GROUP' | 'LEAF';
  parentId?: string;
  hasChildren: boolean;
}

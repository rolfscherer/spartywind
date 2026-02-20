import { Component } from '@angular/core';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmBadge } from '@spartan-ng/helm/badge';
@Component({
  selector: 'app-table-example-status',
  standalone: true,
  imports: [HlmTableImports, HlmBadge],
  template: `
    <div hlmTableContainer class="w-full">
      <table hlmTable>
        <thead hlmTHead>
          <tr hlmTr>
            <th hlmTh>Project</th>
            <th hlmTh>Status</th>
            <th hlmTh>Priority</th>
            <th hlmTh class="text-right">Progress</th>
          </tr>
        </thead>
        <tbody hlmTBody>
          @for (project of projects; track project.name) {
            <tr hlmTr>
              <td hlmTd class="font-medium">{{ project.name }}</td>
              <td hlmTd>
                <span hlmBadge [variant]="project.statusVariant">{{ project.status }}</span>
              </td>
              <td hlmTd>{{ project.priority }}</td>
              <td hlmTd class="text-right">{{ project.progress }}%</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableExampleStatus {
  protected projects = [
    {
      name: 'Spartan UI',
      status: 'Completed',
      statusVariant: 'secondary' as const,
      priority: 'High',
      progress: 100,
    },
    {
      name: 'Analytics Dashboard',
      status: 'In Progress',
      statusVariant: 'default' as const,
      priority: 'Medium',
      progress: 65,
    },
    {
      name: 'Mobile App',
      status: 'Delayed',
      statusVariant: 'destructive' as const,
      priority: 'High',
      progress: 30,
    },
    {
      name: 'Documentation',
      status: 'In Review',
      statusVariant: 'outline' as const,
      priority: 'Low',
      progress: 90,
    },
  ];
}

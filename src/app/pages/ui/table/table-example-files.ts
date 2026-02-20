import { Component } from '@angular/core';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFileText, lucideImage, lucideArchive } from '@ng-icons/lucide';
@Component({
  selector: 'app-table-example-files',
  standalone: true,
  imports: [HlmTableImports, HlmIcon, NgIcon],
  providers: [provideIcons({ lucideFileText, lucideImage, lucideArchive })],
  template: `
    <div hlmTableContainer class="w-full">
      <table hlmTable>
        <thead hlmTHead>
          <tr hlmTr>
            <th hlmTh class="w-10"></th>
            <th hlmTh>Name</th>
            <th hlmTh>Type</th>
            <th hlmTh class="text-right">Size</th>
          </tr>
        </thead>
        <tbody hlmTBody>
          @for (file of files; track file.name) {
            <tr hlmTr>
              <td hlmTd>
                <ng-icon hlm size="sm" [name]="file.icon" class="text-muted-foreground" />
              </td>
              <td hlmTd class="font-medium">{{ file.name }}</td>
              <td hlmTd>{{ file.type }}</td>
              <td hlmTd class="text-right">{{ file.size }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableExampleFiles {
  protected files = [
    { name: 'resume.pdf', type: 'PDF Document', size: '1.2 MB', icon: 'lucideFileText' },
    { name: 'profile-picture.jpg', type: 'JPEG Image', size: '4.5 MB', icon: 'lucideImage' },
    { name: 'backup-2024.zip', type: 'Archive', size: '156 MB', icon: 'lucideArchive' },
    { name: 'index.html', type: 'HTML File', size: '12 KB', icon: 'lucideFileText' },
  ];
}

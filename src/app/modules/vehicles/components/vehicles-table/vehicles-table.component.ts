import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-vehicles-table',
  standalone: false,
  templateUrl: './vehicles-table.component.html',
  styleUrls: ['./vehicles-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VehiclesTableComponent {
  @Input() vehicles: Array<any> = [];
  @Input() brandMap: Record<number, string> = {};
  @Input() localityMap: Record<number, string> = {};
  @Input() deletingIds: Set<number> = new Set<number>();

  @Output() edit = new EventEmitter<any>();
  @Output() remove = new EventEmitter<any>();

  trackById = (_: number, v: any) => v.id;

  isDeleting(id: number): boolean {
    return this.deletingIds?.has(id) ?? false;
  }
}
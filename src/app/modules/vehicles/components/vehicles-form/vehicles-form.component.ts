import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-vehicles-form',
  standalone: false,
  templateUrl: './vehicles-form.component.html',
  styleUrls: ['./vehicles-form.component.scss'],
})
export class VehiclesFormComponent implements OnChanges {
  @Input() brands: Array<{id:number; name:string}> = [];
  @Input() localities: Array<{id:number; name:string}> = [];
  @Input() editing: any | null = null;

  @Output() submitForm = new EventEmitter<{brand_id:number; locality_id:number; applicant_name:string}>();
  @Output() resetForm  = new EventEmitter<void>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      brand_id: ['', Validators.required],
      locality_id: ['', Validators.required],
      applicant_name: ['', [Validators.required, Validators.minLength(2)]],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editing']) {
      if (this.editing) {
        this.form.patchValue({
          brand_id: this.editing.brand_id,
          locality_id: this.editing.locality_id,
          applicant_name: this.editing.applicant_name,
        });
      } else {
        this.form.reset();
      }
    }
  }

  ctrl(name: 'brand_id'|'locality_id'|'applicant_name'): AbstractControl {
    return this.form.get(name)!;
  }

  hasValue(name: 'brand_id'|'locality_id'|'applicant_name'): boolean {
    const v = this.ctrl(name).value;
    return v !== null && v !== undefined && v !== '';
  }

  isValid(name: 'brand_id'|'locality_id'|'applicant_name'): boolean {
    const c = this.ctrl(name);
    return c.valid && (c.dirty || c.touched);
  }

  getIcon(name: 'brand_id'|'locality_id'|'applicant_name', gray: string, color: string): string {
    return this.hasValue(name) ? color : gray;
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.submitForm.emit(this.form.value);
  }

  onReset() {
    this.form.reset();
    this.form.markAsPristine();
    this.form.markAsUntouched();
    this.resetForm.emit();
  }
}

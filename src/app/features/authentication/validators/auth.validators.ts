import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
export const e164PhoneValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => /^\+[1-9]\d{7,14}$/.test(String(control.value ?? '')) ? null : { phone: true };
export const sixDigitPinValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => /^\d{6}$/.test(String(control.value ?? '')) ? null : { pin: true };
export const strongPinValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const pin = String(control.value ?? '');
  if (!/^\d{6}$/.test(pin)) return null;
  if (/^(\d)\1{5}$/.test(pin)) return { weakPin: true };
  if ('0123456789'.includes(pin) || '9876543210'.includes(pin)) return { weakPin: true };
  return null;
};
export const matchingFieldsValidator = (first: string, second: string): ValidatorFn => control => control.get(first)?.value === control.get(second)?.value ? null : { fieldsMismatch: true };

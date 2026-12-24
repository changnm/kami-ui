import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <FieldGroup className="w-full max-w-xs">
      <Field>
        <FieldLabel htmlFor="name">Display name</FieldLabel>
        <Input id="name" defaultValue="Minh Tran" />
        <FieldDescription>Shown on the videos you share.</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="mail">Invoice email</FieldLabel>
        <Input id="mail" aria-invalid defaultValue="minh.tran@company" />
        <FieldError>Add the part after the dot, like .vn or .com.</FieldError>
      </Field>
    </FieldGroup>
  );
}

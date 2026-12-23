import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <FieldGroup className="max-w-xs">
      <Field>
        <FieldLabel htmlFor="name">Project name</FieldLabel>
        <Input id="name" />
        <FieldDescription>Shown on the home page.</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="mail">Email</FieldLabel>
        <Input id="mail" aria-invalid defaultValue="abc" />
        <FieldError>Invalid email address.</FieldError>
      </Field>
    </FieldGroup>
  );
}

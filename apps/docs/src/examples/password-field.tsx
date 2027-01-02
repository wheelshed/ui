import { Field, FieldLabel } from "@wheelshed/ui/field";
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from "@wheelshed/ui/password-field";

export default function PasswordDemo() {
  return (
    <Field className="max-w-72" name="password">
      <FieldLabel>密码</FieldLabel>
      <PasswordField>
        <PasswordFieldGroup>
          <PasswordFieldInput autoComplete="new-password" placeholder="输入示例密码" />
          <PasswordFieldToggle aria-label="显示密码" />
        </PasswordFieldGroup>
      </PasswordField>
    </Field>
  );
}

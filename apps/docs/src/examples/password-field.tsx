import { Field, FieldLabel } from "@wheelshed/ui/field";
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from "@wheelshed/ui/password-field";

export default function PasswordDemo({ zh = false } = {}) {
  return (
    <Field className="max-w-72" name="password">
      <FieldLabel>{zh ? "密码" : "Password"}</FieldLabel>
      <PasswordField>
        <PasswordFieldGroup>
          <PasswordFieldInput
            autoComplete="new-password"
            placeholder={zh ? "输入示例密码" : "Enter a sample password"}
          />
          <PasswordFieldToggle aria-label={zh ? "显示密码" : "Show password"} />
        </PasswordFieldGroup>
      </PasswordField>
    </Field>
  );
}

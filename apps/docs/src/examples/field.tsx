import { Field, FieldDescription, FieldError, FieldLabel } from "@wheelshed/ui/field";
import { Input } from "@wheelshed/ui/input";

export default function FieldDemo({ zh = false } = {}) {
  return (
    <Field name="username" validationMode="onBlur" className="max-w-72">
      <FieldLabel>{zh ? "用户名" : "Username"}</FieldLabel>
      <Input required minLength={3} placeholder="jessie" autoComplete="username" />
      <FieldError match="valueMissing">{zh ? "请填写用户名。" : "Enter a username."}</FieldError>
      <FieldError match="tooShort">
        {zh ? "至少需要 3 个字符。" : "Use at least 3 characters."}
      </FieldError>
      <FieldDescription>
        {zh ? "此名称将显示在个人主页上。" : "This name appears on your profile."}
      </FieldDescription>
    </Field>
  );
}

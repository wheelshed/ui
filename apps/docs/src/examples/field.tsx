import { Field, FieldDescription, FieldError, FieldLabel } from "@wheelshed/ui/field";
import { Input } from "@wheelshed/ui/input";

export default function FieldDemo() {
  return (
    <Field name="username" validationMode="onBlur" className="max-w-72">
      <FieldLabel>用户名</FieldLabel>
      <Input required minLength={3} placeholder="jessie" autoComplete="username" />
      <FieldError match="valueMissing">请填写用户名。</FieldError>
      <FieldError match="tooShort">至少需要 3 个字符。</FieldError>
      <FieldDescription>此名称将显示在个人主页上。</FieldDescription>
    </Field>
  );
}

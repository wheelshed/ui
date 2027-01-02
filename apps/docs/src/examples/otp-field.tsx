import { Field, FieldLabel } from "@wheelshed/ui/field";
import { OTPField, OTPFieldInput, OTPFieldSeparator } from "@wheelshed/ui/otp-field";

export default function VerificationCode() {
  return (
    <Field name="code" className="w-fit max-w-full">
      <FieldLabel>验证码</FieldLabel>
      <OTPField length={6}>
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldSeparator />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
      </OTPField>
    </Field>
  );
}

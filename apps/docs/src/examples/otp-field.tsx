import { Field, FieldLabel } from "@wheelshed/ui/field";
import { OTPField, OTPFieldInput, OTPFieldSeparator } from "@wheelshed/ui/otp-field";

export default function VerificationCode({ zh = false } = {}) {
  return (
    <Field name="code" className="w-fit max-w-full">
      <FieldLabel>{zh ? "验证码" : "Verification code"}</FieldLabel>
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

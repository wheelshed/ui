import { Form as FormPrimitive } from "@base-ui/react/form";
import { cn } from "../lib/cn";

export interface FormProps extends FormPrimitive.Props {}

export function Form({ className, ...props }: FormProps) {
  return (
    <FormPrimitive
      data-slot="form"
      className={cn("flex w-full flex-col gap-4", className)}
      {...props}
    />
  );
}

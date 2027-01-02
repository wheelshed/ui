"use client";

import { Button } from "@wheelshed/ui/button";
import { Field, FieldError, FieldLabel } from "@wheelshed/ui/field";
import { Form } from "@wheelshed/ui/form";
import { Input } from "@wheelshed/ui/input";
import { useState } from "react";

export default function ProjectForm() {
  const [project, setProject] = useState("");
  return (
    <Form<{ project: string }>
      className="max-w-72"
      onFormSubmit={({ project }) => setProject(project.trim())}
    >
      <Field
        name="project"
        validate={(value) => (String(value).trim().length < 3 ? "请至少输入 3 个字符。" : null)}
      >
        <FieldLabel>项目名称</FieldLabel>
        <Input placeholder="Atlas" required onValueChange={() => setProject("")} />
        <FieldError match="valueMissing">项目名称不能为空。</FieldError>
        <FieldError match="customError" />
      </Field>
      <div className="flex items-center justify-between gap-3">
        <output className="truncate text-sm text-ws-success">
          {project && `已提交 ${project}`}
        </output>
        <Button type="submit" variant="solid">
          提交
        </Button>
      </div>
    </Form>
  );
}

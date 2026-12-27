import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  Alert,
  AlertTitle,
  Badge,
  Button,
  Checkbox,
  CheckboxGroup,
  cn,
  Field,
  FieldLabel,
  Form,
  Input,
  Slider,
  SliderControl,
  SliderLabel,
  Spinner,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  Toggle,
} from "../../index";

describe("Button", () => {
  it("preserves the name, ref and disabled behavior while loading", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    const { rerender } = render(
      <Button ref={ref} loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(ref.current).toBe(button);
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toBeDisabled();
    expect(button.querySelector('[data-slot="spinner"]')).toHaveAttribute("aria-hidden", "true");
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
    rerender(
      <Button ref={ref} onClick={onClick}>
        Save
      </Button>,
    );
    expect(button).not.toHaveAttribute("aria-busy");
    await user.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });
  it("keeps link semantics and merges the render element's props", () => {
    render(
      <Button render={<a href="/docs" rel="author" />} variant="link" className="h-12">
        Docs
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Docs" });
    expect(link).toHaveAttribute("href", "/docs");
    expect(link).toHaveAttribute("rel", "author");
    expect(link).toHaveClass("h-12");
    expect(link).not.toHaveClass("h-8");
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("control state", () => {
  it("evaluates class callbacks with current state and merges conflicting utilities", async () => {
    const user = userEvent.setup();
    render(
      <Toggle className={(state) => (state.pressed ? "h-12 bg-blue-600" : "bg-white")}>
        Guides
      </Toggle>,
    );
    const toggle = screen.getByRole("button", { name: "Guides" });
    expect(toggle).toHaveClass("bg-white");
    await user.click(toggle);
    expect(toggle).toHaveClass("bg-blue-600", "h-12");
    expect(toggle).not.toHaveClass("h-8");
    expect(cn("px-2", "px-4", false && "hidden")).toBe("px-4");
  });
  it("associates text fields with their labels and serializes both values", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLTextAreaElement>();
    const change = vi.fn();
    const submit = vi.fn();
    render(
      <Form onFormSubmit={submit}>
        <Field name="name">
          <FieldLabel>Name</FieldLabel>
          <Input />
        </Field>
        <Field name="note">
          <FieldLabel>Note</FieldLabel>
          <Textarea ref={ref} onValueChange={change} rows={4} />
        </Field>
        <Button type="submit">Save</Button>
      </Form>,
    );
    await user.type(screen.getByRole("textbox", { name: "Name" }), "Atlas");
    const note = screen.getByRole("textbox", { name: "Note" });
    expect(ref.current).toBe(note);
    expect(note).toHaveAttribute("rows", "4");
    await user.type(note, "Line one{Enter}Line two");
    expect(change.mock.calls.at(-1)?.[0]).toBe("Line one\nLine two");
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(submit.mock.calls[0]?.[0]).toEqual({ name: "Atlas", note: "Line one\nLine two" });
  });
  it("exposes mixed state and updates all child checkboxes", async () => {
    const user = userEvent.setup();
    render(
      <CheckboxGroup allValues={["one", "two"]} defaultValue={["one"]}>
        <Checkbox parent aria-label="All" />
        <Checkbox value="one" aria-label="One" />
        <Checkbox value="two" aria-label="Two" />
      </CheckboxGroup>,
    );
    const all = screen.getByRole("checkbox", { name: "All" });
    expect(all).toHaveAttribute("aria-checked", "mixed");
    await user.click(all);
    expect(screen.getByRole("checkbox", { name: "Two" })).toBeChecked();
    expect(all).toBeChecked();
  });
  it("renders one labeled thumb per value and caps extreme tick counts", () => {
    const { container } = render(
      <Slider defaultValue={[15, 55]}>
        <SliderLabel>Price</SliderLabel>
        <SliderControl ticks={999999} thumbLabels={["Minimum", "Maximum"]} />
      </Slider>,
    );
    expect(screen.getByRole("slider", { name: "Minimum" })).toHaveValue("15");
    expect(screen.getByRole("slider", { name: "Maximum" })).toHaveValue("55");
    expect(container.querySelector('[data-slot="slider-ticks"]')?.childElementCount).toBe(201);
  });
  it("submits a named checked switch and prevents changes when disabled", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <form>
        <Switch name="notifications" value="yes" aria-label="Notify" defaultChecked disabled />
      </form>,
    );
    const control = screen.getByRole("switch");
    await user.click(control);
    expect(control).toBeChecked();
    expect(new FormData(container.querySelector("form")!).has("notifications")).toBe(false);
  });
});

describe("display components", () => {
  it("uses polite status messages for updates and alerts for errors", () => {
    render(
      <>
        <Alert>
          <AlertTitle>Done</AlertTitle>
        </Alert>
        <Alert variant="danger">
          <AlertTitle>Error</AlertTitle>
        </Alert>
        <Spinner aria-label="Saving" />
      </>,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Done");
    expect(screen.getByRole("alert")).toHaveTextContent("Error");
    expect(screen.getByRole("img", { name: "Saving" })).toBeVisible();
  });
  it("retains semantic table markup and supports composing a badge with a link", () => {
    render(
      <Table aria-label="Files">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              <Badge render={<a href="/icon" />}>Icon</Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    expect(screen.getByRole("table", { name: "Files" }).parentElement).toHaveAttribute(
      "data-slot",
      "table-container",
    );
    expect(screen.getByRole("columnheader")).toHaveAttribute("scope", "col");
    expect(screen.getByRole("link", { name: "Icon" })).toHaveAttribute("href", "/icon");
  });
});

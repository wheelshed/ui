import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Button,
  Checkbox,
  Dialog,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
  DraftingCanvas,
  Field,
  FieldLabel,
  Input,
  Meter,
  MeterTrack,
  NumberField,
  NumberFieldGroup,
  Progress,
  ProgressTrack,
  Radio,
  RadioGroup,
  RulerFrame,
  Separator,
  Slider,
  SliderControl,
  StatusDot,
  Switch,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Toggle,
  ToggleGroup,
} from "../../index";

describe("@wheelshed/ui primitives", () => {
  it("renders Button with StatusDot and Base UI render prop composition", () => {
    render(
      <>
        <Button dot="active">Calibrate</Button>
        <Button render={<a href="#spec" />}>Spec Link</Button>
      </>,
    );
    expect(screen.getByRole("button", { name: "Calibrate" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Spec Link" })).toHaveAttribute("href", "#spec");
  });

  it("toggles hardware Toggle state via click and keeps aria-pressed accurate", () => {
    render(<Toggle>Construct</Toggle>);
    const btn = screen.getByRole("button", { name: "Construct" });
    expect(btn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
  });

  it("handles ToggleGroup, Switch, Checkbox, and RadioGroup interactions", () => {
    render(
      <div>
        <ToggleGroup defaultValue={["mm"]}>
          <Toggle value="mm">MM</Toggle>
          <Toggle value="in">IN</Toggle>
        </ToggleGroup>
        <Switch aria-label="Snap to grid" />
        <Checkbox aria-label="Show arcs" />
        <RadioGroup defaultValue="iso" aria-label="Standard">
          <Radio value="iso" aria-label="ISO" />
          <Radio value="ansi" aria-label="ANSI" />
        </RadioGroup>
      </div>,
    );

    const sw = screen.getByRole("switch", { name: "Snap to grid" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    fireEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "true");

    const cb = screen.getByRole("checkbox", { name: "Show arcs" });
    expect(cb).toHaveAttribute("aria-checked", "false");
    fireEvent.click(cb);
    expect(cb).toHaveAttribute("aria-checked", "true");

    const ansi = screen.getByRole("radio", { name: "ANSI" });
    fireEvent.click(ansi);
    expect(ansi).toHaveAttribute("aria-checked", "true");
  });

  it("renders Input, Field, NumberField, Slider, Meter, Progress, and Separator", () => {
    render(
      <DraftingCanvas>
        <RulerFrame>
          <StatusDot status="active" />
          <Field>
            <FieldLabel>Part ID</FieldLabel>
            <Input defaultValue="WS-01A" />
          </Field>
          <NumberField defaultValue={48} min={10} max={96} step={2}>
            <NumberFieldGroup unit="mm" />
          </NumberField>
          <Slider defaultValue={30} min={0} max={360}>
            <SliderControl ticks={9} />
          </Slider>
          <Meter value={50} min={0} max={100}>
            <MeterTrack />
          </Meter>
          <Progress value={75}>
            <ProgressTrack />
          </Progress>
          <Separator label="SPEC" />
        </RulerFrame>
      </DraftingCanvas>,
    );

    expect(screen.getByDisplayValue("WS-01A")).toBeInTheDocument();
    expect(screen.getByText("SPEC")).toBeInTheDocument();
  });

  it("switches Tabs panels and opens Accordion and Dialog", () => {
    render(
      <div>
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTab value="a">Alpha</TabsTab>
            <TabsTab value="b">Beta</TabsTab>
          </TabsList>
          <TabsPanel value="a">Panel A</TabsPanel>
          <TabsPanel value="b">Panel B</TabsPanel>
        </Tabs>

        <Accordion>
          <AccordionItem value="item-1">
            <AccordionHeader>
              <AccordionTrigger>Details</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Tolerance 0.005mm</AccordionPanel>
          </AccordionItem>
        </Accordion>

        <Dialog>
          <DialogTrigger render={<Button />}>Open Sheet</DialogTrigger>
          <DialogPopup>
            <DialogTitle>Sheet Properties</DialogTitle>
          </DialogPopup>
        </Dialog>
      </div>,
    );

    fireEvent.click(screen.getByRole("tab", { name: "Beta" }));
    expect(screen.getByText("Panel B")).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Open Sheet" }));
    expect(screen.getByText("Sheet Properties")).toBeInTheDocument();
  });
});

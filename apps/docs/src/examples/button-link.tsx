import { Button } from "@wheelshed/ui/button";
import { ArrowUpRight } from "lucide-react";

export default function LinkButton() {
  return (
    <Button render={<a href="https://github.com/wheelshed/ui" target="_blank" rel="noreferrer" />}>
      GitHub <ArrowUpRight />
    </Button>
  );
}

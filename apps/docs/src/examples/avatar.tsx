import { Avatar, AvatarFallback } from "@wheelshed/ui/avatar";

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <AvatarFallback>ED</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>JC</AvatarFallback>
      </Avatar>
      <Avatar size="lg" className="rounded-full">
        <AvatarFallback>AK</AvatarFallback>
      </Avatar>
    </div>
  );
}

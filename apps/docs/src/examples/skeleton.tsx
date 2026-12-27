import { Skeleton } from "@wheelshed/ui/skeleton";

export default function SkeletonDemo({ zh = false } = {}) {
  return (
    <div role="status" className="flex w-full max-w-60 items-center gap-3">
      <span className="sr-only">{zh ? "正在加载个人资料" : "Loading profile"}</span>
      <Skeleton className="size-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-3 w-full" />
      </div>
    </div>
  );
}

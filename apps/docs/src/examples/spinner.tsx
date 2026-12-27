import { Spinner } from "@wheelshed/ui/spinner";

export default function SpinnerDemo({ zh = false } = {}) {
  return (
    <div role="status" className="flex items-center gap-2 text-sm">
      <Spinner aria-hidden="true" />
      {zh ? "正在加载文件…" : "Loading files…"}
    </div>
  );
}

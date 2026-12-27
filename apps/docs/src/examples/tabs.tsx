import { Tabs, TabsList, TabsPanel, TabsTab } from "@wheelshed/ui/tabs";

export default function TabsDemo({ zh = false } = {}) {
  return (
    <Tabs className="max-w-xs" defaultValue="today">
      <TabsList aria-label={zh ? "时间范围" : "Period"}>
        <TabsTab value="today">{zh ? "今天" : "Today"}</TabsTab>
        <TabsTab value="week">{zh ? "本周" : "Week"}</TabsTab>
        <TabsTab value="month">{zh ? "本月" : "Month"}</TabsTab>
      </TabsList>
      <TabsPanel value="today">
        {zh ? "今天完成了 3 项任务。" : "3 tasks completed today."}
      </TabsPanel>
      <TabsPanel value="week">
        {zh ? "本周完成了 14 项任务。" : "14 tasks completed this week."}
      </TabsPanel>
      <TabsPanel value="month">
        {zh ? "本月完成了 56 项任务。" : "56 tasks completed this month."}
      </TabsPanel>
    </Tabs>
  );
}

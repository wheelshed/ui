import { Tabs, TabsList, TabsPanel, TabsTab } from "@wheelshed/ui/tabs";

export default function TabsDemo() {
  return (
    <Tabs className="max-w-xs" defaultValue="today">
      <TabsList aria-label="时间范围">
        <TabsTab value="today">今天</TabsTab>
        <TabsTab value="week">本周</TabsTab>
        <TabsTab value="month">本月</TabsTab>
      </TabsList>
      <TabsPanel value="today">今天完成了 3 项任务。</TabsPanel>
      <TabsPanel value="week">本周完成了 14 项任务。</TabsPanel>
      <TabsPanel value="month">本月完成了 56 项任务。</TabsPanel>
    </Tabs>
  );
}

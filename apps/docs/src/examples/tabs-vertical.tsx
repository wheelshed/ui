import { Tabs, TabsList, TabsPanel, TabsTab } from "@wheelshed/ui/tabs";

export default function VerticalTabs() {
  return (
    <Tabs orientation="vertical" className="max-w-xs" defaultValue="image">
      <TabsList aria-label="文件类型">
        <TabsTab value="image">图像</TabsTab>
        <TabsTab value="video">视频</TabsTab>
        <TabsTab value="audio">音频</TabsTab>
      </TabsList>
      <TabsPanel value="image">PNG, JPEG, WebP</TabsPanel>
      <TabsPanel value="video">MP4, WebM</TabsPanel>
      <TabsPanel value="audio">MP3, WAV</TabsPanel>
    </Tabs>
  );
}

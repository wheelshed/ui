import { Tabs, TabsList, TabsPanel, TabsTab } from "@wheelshed/ui/tabs";

export default function VerticalTabs({ zh = false } = {}) {
  return (
    <Tabs orientation="vertical" className="max-w-xs" defaultValue="image">
      <TabsList aria-label={zh ? "文件类型" : "File type"}>
        <TabsTab value="image">{zh ? "图像" : "Image"}</TabsTab>
        <TabsTab value="video">{zh ? "视频" : "Video"}</TabsTab>
        <TabsTab value="audio">{zh ? "音频" : "Audio"}</TabsTab>
      </TabsList>
      <TabsPanel value="image">PNG, JPEG, WebP</TabsPanel>
      <TabsPanel value="video">MP4, WebM</TabsPanel>
      <TabsPanel value="audio">MP3, WAV</TabsPanel>
    </Tabs>
  );
}

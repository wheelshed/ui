import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@wheelshed/ui/accordion";

export default function FAQ({ zh = false } = {}) {
  const questions = zh
    ? [
        [
          "可以单独安装一个组件吗？",
          "可以。用 shadcn CLI 添加组件时，所需的样式和依赖会一起安装。",
        ],
        ["支持深色模式吗？", "默认跟随系统，也可以在根元素上设置 data-theme。"],
        ["能修改源码吗？", "可以。组件采用 MIT 许可，保留原版权和许可声明即可。"],
      ]
    : [
        [
          "Can I install one component?",
          "Yes. The shadcn CLI includes the styles and dependencies it needs.",
        ],
        [
          "Is there a dark theme?",
          "Colors follow the system by default. Set data-theme on the root element to override it.",
        ],
        [
          "Can I edit the source?",
          "Yes. Keep the original copyright and MIT license notice with your copy.",
        ],
      ];

  return (
    <Accordion className="max-w-sm" defaultValue={[0]}>
      {questions.map(([question, answer], index) => (
        <AccordionItem key={question} value={index}>
          <AccordionHeader>
            <AccordionTrigger>{question}</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            <p className="pb-3">{answer}</p>
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

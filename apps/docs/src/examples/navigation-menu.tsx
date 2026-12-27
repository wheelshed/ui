import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPopup,
  NavigationMenuTrigger,
} from "@wheelshed/ui/navigation-menu";

export default function NavigationDemo({ zh = false } = {}) {
  return (
    <NavigationMenu aria-label={zh ? "资源" : "Resources"}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>{zh ? "文档" : "Docs"}</NavigationMenuTrigger>
          <NavigationMenuContent className="w-48">
            <NavigationMenuLink href="https://wheelshed.github.io/ui/#/docs/installation">
              {zh ? "安装" : "Installation"}
            </NavigationMenuLink>
            <NavigationMenuLink href="https://wheelshed.github.io/ui/#/docs/styling">
              {zh ? "主题" : "Theming"}
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="https://github.com/wheelshed/ui">GitHub</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuPopup />
    </NavigationMenu>
  );
}

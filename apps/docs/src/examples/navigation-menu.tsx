import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPopup,
  NavigationMenuTrigger,
} from "@wheelshed/ui/navigation-menu";

export default function NavigationDemo() {
  return (
    <NavigationMenu aria-label="资源">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>文档</NavigationMenuTrigger>
          <NavigationMenuContent className="w-48">
            <NavigationMenuLink href="https://wheelshed.github.io/ui/#/docs/installation">
              安装
            </NavigationMenuLink>
            <NavigationMenuLink href="https://wheelshed.github.io/ui/#/docs/styling">
              主题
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

import { m } from "@/paraglide/messages";
import { Button, buttonVariants } from "./ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet"
import { IconBrandDiscord, IconBrandGithub, IconMenu2 } from "@tabler/icons-react";
import { headerLinks, socialLinks } from "@/config";

const linkCls = "block rounded-xl px-3 py-2 text-sm font-medium hover:bg-muted";

export const MobileMenu = () => (
  <Sheet>
    <SheetTrigger render={
      <Button variant="ghost" size="icon-lg" aria-label={m.shell_header_mobile_trigger_aria_label()} className="text-muted-foreground" />
    }>
      <IconMenu2 className="size-6" />
    </SheetTrigger>

    <SheetContent side="right">
      <SheetTitle className="sr-only">{m.shell_header_mobile_title()}</SheetTitle>

      <nav className="flex flex-1 flex-col gap-4 p-4">
        {headerLinks().map((item, idx) => {
          if (item.children) {
            return (
              <div key={idx} className="flex flex-col gap-2">
                <p className="px-3 pb-1 text-xs uppercase tracking-wide text-muted-foreground">{item.name}</p>
                {
                  item.children.map((c) => (
                    <a
                      key={c.name}
                      href={c.link} className={linkCls}
                    >
                      <div className="flex flex-col gap-2 text-sm">
                        <div className="leading-none font-medium">{c.name}</div>
                        <div className="line-clamp-2 text-muted-foreground">{c.description}</div>
                      </div>
                    </a>
                  ))
                }
              </div>
            );
          } else {
            return (
              <a key={idx} href={item.link} className={linkCls}>{item.name}</a>
            );
          }
        })}
      </nav>

      <div className="hidden md:flex items-center gap-2 text-muted-foreground">
        <a href={socialLinks.discord} className={buttonVariants({ variant: 'ghost', size: 'icon-lg' })}>
          <IconBrandDiscord className="size-6" />
        </a>
        <a href={socialLinks.github} className={buttonVariants({ variant: 'ghost', size: 'icon-lg' })}>
          <IconBrandGithub className="size-6" />
        </a>
      </div>
    </SheetContent>
  </Sheet>
);

import React from "react";
import {Item, List, Root} from "@radix-ui/react-navigation-menu";
import {Link} from "@radix-ui/themes";


type Tab = {
    href: string,
    label: string,
}

export function TabSelector({tabs}: {tabs: Tab[]}) {
    return (
        <Root orientation={'vertical'}>
            <List>
                {tabs.map((tab, i) =>
                    <SelectorItem key={i} href={tab.href}>{tab.label}</SelectorItem>)
                }
            </List>
        </Root>
    );
}

function SelectorItem({href, children} : {href: string, children: React.ReactNode}) {
    return (
        <Item>
            <Link
                className="NavigationMenuLink"
                href={href}
            >
                {children}
            </Link>
        </Item>
    )
}
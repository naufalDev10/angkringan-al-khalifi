"use client"

import Link from "next/link"
import { 
    NavigationMenu, 
    NavigationMenuItem, 
    NavigationMenuList, 
    NavigationMenuTrigger 
} from "../ui/navigation-menu"
import { Button } from "../ui/button";
import ResponsiveNavbar from "../fragments/ResponsiveNavbar";

const navbarItems: {title: string; href: string}[] = [
    {
        title: "Home",
        href: "#home",
    },
    {
        title: "About",
        href: "#about",
    },
    {
        title: "Menus",
        href: "#menus",
    }, 
    {
        title: "Contact",
        href: "#contact",
    },
]

export default function Navbar() {
    return (
        <nav className="flex justify-center items-center fixed top-0 left-0 w-full xl:py-5 z-50">
            <div className="flex justify-between items-center w-full py-3 xl:max-w-5xl bg-white xl:py-1 px-[5%] xl:rounded-full">
                <Link href="/" className="text-lg font-semibold text-black">Al-khalifi</Link>

                <NavigationMenu className="hidden md:flex">
                    <NavigationMenuList>
                        {navbarItems.map(item => (
                            <NavigationMenuItem key={item.title}>
                                <Button variant="ghost" type="button" name="navigation-item" id="navigation-items" 
                                className="text-black hover:bg-transparent hover:text-amber-500 duration-300 cursor-pointer">
                                    {item.title}
                                </Button>
                            </NavigationMenuItem>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>

                <div className="md:hidden">
                    <ResponsiveNavbar />
                </div>
            </div>
        </nav>
    )
}
"use client"
import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";
import { 
    Sheet, 
    SheetClose, 
    SheetContent, 
    SheetDescription, 
    SheetTitle, 
    SheetTrigger 
} from "../ui/sheet";
import Link from "next/link";
import { useEffect, useState } from "react";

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

export default function ResponsiveNavbar() {
    const [open, onOpenChange] = useState<boolean>(false)

    useEffect(() => {
        const handleResize = () => {
            if(window.innerWidth > 768) {
                onOpenChange(false)
            }
        }

        window.addEventListener("resize", handleResize)

        return () => window.removeEventListener("resize", handleResize)
    }, [])

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetTrigger asChild>
                <Button variant="outline" size="icon" type="button" name="open-responsive-navbar" id="open-responsive-navbar" className="rounded-full cursor-pointer">
                    <Menu />
                </Button>
            </SheetTrigger>
            <SheetContent className="py-4 px-[5%]" >
                <div className="flex justify-between items-center">
                    <SheetTitle asChild>
                        <Link href="/" className="">Al-khalifi</Link>
                    </SheetTitle>
                    <SheetDescription className="sr-only">Responsive navbar mobile</SheetDescription>
                    <SheetClose asChild>
                        <Button variant="outline" size="icon" type="button" name="close-responsive-navbar" id="close-responsive-navbar" className="rounded-full cursor-pointer">
                            <X />
                        </Button>
                    </SheetClose>
                </div>
                <ul className="">
                    {navbarItems.map(item => (
                        <li key={item.title} className="">
                            <Button variant="ghost" type="button" name="navigation-item" id="navigation-items" className="cursor-pointer">
                                {item.title}
                            </Button>
                        </li>
                    ))}
                </ul>
            </SheetContent>
        </Sheet>
    )
}
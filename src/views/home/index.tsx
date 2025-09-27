import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HomeView() {
    return (
        <>
            <header className="flex justify-center items-center w-full h-screen bg-[url('/hero-1.jpg')] bg-cover bg-center bg-no-repeat overflow-hidden before:absolute before:inset-0 before:bg-black/60">
                <div className="relative flex justify-center items-center w-full">
                    <div className="flex flex-col items-center">
                        <div className="flex flex-col items-center md:gap-2 xl:gap-3">
                            <h1 className="text-center text-white text-xl md:text-4xl lg:text-5xl xl:text-5xl font-medium">
                                Hangatnya <span className="text-amber-500">Kebersamaan</span> di
                            </h1>
                            <h2 className="text-center text-white text-xl md:text-4xl lg:text-5xl xl:text-5xl font-medium">
                                Angkringan <span className="text-amber-500">Al-khalifi</span>
                            </h2>
                        </div>
                        <div className="flex justify-center max-w-[85%] md:max-w-1/2 mt-3 lg:mt-4 xl:max-w-3/4 xl:mt-5">
                            <p className="text-center text-white text-sm md:text-base lg:text-lg font-light">Nikmati sajian sederhana penuh rasa, ditemani canda, obrolan, dan kehangatan khas angkringan kami.</p>
                        </div>
                        <div className="mt-6">
                            <Button type="button" name="hero-cta-button" id="hero-cta-button" className="bg-amber-500 hover:bg-amber-400 cursor-pointer" >
                                Pesan Sekarang <ArrowRight />
                            </Button>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}
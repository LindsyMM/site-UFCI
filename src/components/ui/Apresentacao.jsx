import { useRef } from "react"
import { useScroll } from "motion/react"
import Cena from "./Cena"
import Portal from "./Portal"
import { Mensagem } from "./Mensagem"
import { cenas, mensagens } from "@/data"
import Abertura from "./Abertura"

export default function Apresentacao() {
    const ref = useRef(null)
    const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] })

    return (
        <section ref={ref} id="inicio" className="relative h-[540h] bg-[#010e22]">
            <div className="sticky top-0 isolate h-screen overflow-hidden">
                {cenas.map((cena) => (
                    <Cena key={cena.src} cena={cena} p={p} />
                ))}
                <Portal p={p} />
                <Abertura p={p} />
                {mensagens.map((m) => (
                    <Mensagem key={m.titulo} p={p} {...m} />
                ))}
            </div>
        </section>
    )
} 
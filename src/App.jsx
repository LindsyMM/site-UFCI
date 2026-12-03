import Navbar from "@/components/ui/Navbar"
import Apresentacao from "@/components/ui/Apresentacao"
import Sobre from "@/components/ui/Sobre"
import Parceiros from "@/components/ui/Parceiros"
import Campi from "@/components/ui/Campi"
import Footer from "@/components/ui/Footer"

export default function App() {
  return (
    <>
    <Navbar />
    <main>
      <Apresentacao />
      <Sobre />
      <Parceiros />
      <Campi />
    </main>
    <Footer />
    </>
  )
}
import { useState } from 'preact/hooks'
import preactLogo from './assets/preact.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './app.css'
import PricingCard from './Compunent/PricingCard'
import PricingSection from './Compunent/PricingSection'
import Header from './Compunent/Header'
import Footer from './Compunent/Footer'

export function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>

    <PricingSection>

     <PricingCard name={"Laptop"} price={340} features={["2025","Speed Up","Hight quality"]} populer={true}/>
     <PricingCard name={"Mobile"} price={340} features={["Best Camera","Best Display","6.1 inches"]}/>
     <PricingCard name={"Smart Watch"} price={340} features={["Best Timing","Best Resoulotion","Small Size"]} populer={true}/>

    </PricingSection>
    <Footer/>

    </>
  )
}

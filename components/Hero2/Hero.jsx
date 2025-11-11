import Link from 'next/link'
import './Hero.css'

import InlineInfiniteScroll from '@/components/InlineScroll/InlineInfiniteScroll'

const Hero = () => {
  return (
    <section className="hero relative min-h-screen w-full flex items-center max-sm:justify-center">
      <div className="background-overlay absolute inset-0 overflow-hidden"></div>

      <div className="hero-wrapper w-full max-w-5xl px-4 sm:px-10 md:px-15 lg:px-25 relative mt-30 lg:mt-40">
        <div className='hero-title text-[#fafafa]'>
          <p className='text-[#fafafa] text-lg mb-2 font-bold'>Welcome to</p>
          <h1 className='text-[10vw]/13.5 font-semibold sm:text-6xl lg:text-[65px] tracking-[-1px]'>H-100 Lounge <br/> and Bar.</h1>
          <p className="text-base/6 sm:text-lg/6.5 lg:w-[70%] text-left mt-4">Savor moments of bliss with every sip, as our expertly crafted drinks and delectable sides embrace your senses.</p>
        </div>

        <Link 
          className="hero-link flex items-center justify-between gap-2 p-1.5 bg-[#fafafa] hover:bg-amber-400 text-[#0a0a0a] rounded-full mt-8 max-w-[190px] transition-all"
          href='/contact'
        >
          <p className='font-semibold text-base flex-1 ml-3'>Reserve a table</p>
          <div className='size-8.5 bg-[#0a0a0a] text-[#fafafa] rounded-full flex items-center justify-center'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" focusable="false" className='fill-amber-400 size-4'><g weight="bold"><path d="M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z"></path></g></svg>
          </div>
        </Link>

        <div className="hero-itemScroll mt-20 w-[90%] md:w-[75%]">
          <p className='text-[15px] sm:text-base text-left text-[#fafafa]'>Experience the art of hospitality.</p>
          <InlineInfiniteScroll />
        </div>
      </div>

      {/* <!-- Scroll Indicator --> */}
      <div className="absolute bottom-15 right-[20px] md:right-[40px] transform -translate-x-1/2 animate-bounce z-5 bg-amber-700/20 p-2 rounded-full">
          <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
          </svg>
      </div>
    </section>
  )
}

export default Hero
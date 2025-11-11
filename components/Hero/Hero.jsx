import Image from 'next/image'
import './Hero.css'

// import image1 from '../../public/image/Char-Grilled Kebabs on Rustic Plate.png'
// import image2 from '../../public/image/Colorful Cocktail Trio on Marble Bar.png'
import image3 from '../../public/image/image1.png'
import image4 from '../../public/image/image2.png'

const Hero = () => {
  return (
    <section className='relative min-h-screen overflow-hidden bg-background top-0 pt-30 sm:pt-40 lg:pt-45 px-4 lg:px-12 '>
        {/* hero-bg primary */}
        <div className='bg-showcase absolute z-0 top-50 sm:top-40 right-2 lg:top-1/2 lg:left-1/2 xl:left-[53%] lg:transform lg:-translate-x-1/2 lg:-translate-y-1/2  w-[280px] sm:w-[43vw] lg:w-[300px] xl:w-[360px] h-[305px] lg:h-[60%]'>
            <Image 
                src={image3}
                alt="Hero Image"
                className='size-full object-cover object-center'
            />
        </div>
        <div className='flex flex-col lg:flex-row lg:justify-between w-full relative'>
            <div className="hero-desktop-stroke hidden xl:inline-flex flex-1 w-[5%] h-[2px] mt-10 bg-[var(--color-neutral-500)]"></div>

            <div className="hero-heading text-left w-full lg:w-[62%] lg:pl-5 lg:pt-6">
                <p className="font-display text-color text-xl sm:text-2xl md:text-2xl"><i className='font-display'>Welcome to</i></p>
                <h1 className="text-[20vw]/25 sm:text-[20vw]/32 md:text-[15vw]/33 lg:text-[14vw]/38 xl:text-[12vw]/38 text-color2 font-display pt-0">Lounge <br/> H100</h1>
            </div>

            {/* <!-- Scroll Indicator --> */}
            <div className="hidden lg:block absolute -bottom-20 left-1/6 transform -translate-x-1/2 animate-bounce z-10 bg-amber-600/20 p-2 rounded-full">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
                </svg>
            </div>

            <div className="flex max-sm:items-start max-sm:flex-col flex-row lg:flex-col lg:w-[30%] gap-8 sm:gap-1 mt-10">
                {/* hero-bg secondary */}
                <div className='hero-showcase w-[280px] sm:w-[50%] lg:w-full h-[160px] lg:h-[200px]'>
                    <Image 
                        src={image4}
                        alt="Hero Image"
                        className='size-full object-cover object-center'
                    />
                </div>

                <div className="hero-desc flex flex-col items-start gap-4 w-full sm:w-[50%] sm:px-[4%] lg:px-0 lg:w-full lg:pt-4 lg:mt-6 lg:border-t border-foreground/10">
                    <p className="text-[17px] sm:text-lg/6 lg:text-xl/8 text-color text-left">Savor moments of bliss with every sip, as our expertly crafted coffees and delectable pastries embrace your senses.</p>
                    <div className="social-links flex items-center justify-baseline gap-4">
                        <a href="#" className='transform hover:rotate-360 transition-transform'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" focusable="false" className='select-none inline-block fill-muted-foreground hover:fill-amber-500 size-6'><g color="#fff" weight="fill"><path d="M176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24ZM128,176a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm60-96a12,12,0,1,1,12-12A12,12,0,0,1,188,80Zm-28,48a32,32,0,1,1-32-32A32,32,0,0,1,160,128Z"></path></g></svg>
                        </a>
                        <a href="#" className='transform hover:rotate-360 transition-transform'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" focusable="false" className='select-none inline-block fill-muted-foreground hover:fill-amber-500 size-6'><g weight="fill"><path d="M232,128a104.16,104.16,0,0,1-91.55,103.26,4,4,0,0,1-4.45-4V152h24a8,8,0,0,0,8-8.53,8.17,8.17,0,0,0-8.25-7.47H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,8-8.53A8.17,8.17,0,0,0,167.73,80H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0-8,8.53A8.17,8.17,0,0,0,96.27,152H120v75.28a4,4,0,0,1-4.44,4A104.15,104.15,0,0,1,24.07,124.09c2-54,45.74-97.9,99.78-100A104.12,104.12,0,0,1,232,128Z"></path></g></svg>
                        </a>
                        <a href="#" className='transform hover:rotate-360 transition-transform'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="X-Twitter--Streamline-Font-Awesome" height="16" width="16" className='select-none inline-block fill-muted-foreground hover:fill-amber-500 size-5'>
                                <path d="M12.50774375 0.91299375h2.40549375L9.6593125 6.91650625l6.1806875 8.1705H11.00175625L7.209525 10.132915625 2.87555 15.08700625H0.46665L6.085146875 8.66440625 0.16 0.91299375h4.960903125l3.42425 4.5281875 3.962590625 -4.5281875Zm-0.8449875 12.73616875h1.33221875L4.39516875 2.27588125h-1.43103125l8.69861875 11.37328125Z" fill="inherit" stroke-width="0.0313"></path>
                            </svg>
                        </a>
                        <a href="#" className='transform hover:rotate-360 transition-transform'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="Tiktok--Streamline-Font-Awesome" height="16" width="16" className='select-none inline-block fill-muted-foreground hover:fill-amber-500 size-5'>
                                <path d="M14.85967857142857 6.590028571428571c-1.3485964285714285 0.003225 -2.6641214285714283 -0.41735 -3.760728571428571 -1.2023178571428572v5.474607142857142c-0.0014107142857142855 3.8330535714285716 -4.151689285714285 6.227189285714285 -7.470507142857143 4.309442857142857 -3.3188178571428573 -1.9177464285714285 -3.3170607142857143 -6.709064285714286 0.003164285714285714 -8.624371428571429 0.9590357142857143 -0.5532285714285714 2.0750964285714284 -0.7710428571428571 3.1717714285714287 -0.6190178571428571v2.753539285714286c-1.678517857142857 -0.527975 -3.2991392857142854 0.9590928571428572 -2.917117857142857 2.6767178571428567 0.38202142857142857 1.7176285714285715 2.480167857142857 2.3775928571428566 3.7766642857142854 1.1879392857142859 0.47181428571428574 -0.4329285714285714 0.7403928571428572 -1.0439107142857142 0.7403785714285713 -1.6842499999999998V0.16h2.6956464285714286c-0.001875 0.2276392857142857 0.017199999999999997 0.4549714285714286 0.056975 0.6791178571428571 0.18931071428571428 1.0112714285714286 0.7865714285714286 1.9000142857142857 1.6513892857142856 2.4573249999999995 0.6087857142857143 0.4025392857142857 1.3225285714285713 0.6170892857142857 2.0523642857142854 0.6169357142857143Z" fill="inherit" stroke-width="0.0357"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero
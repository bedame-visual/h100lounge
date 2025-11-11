import Link from "next/link"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#1c1917] text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">h100</h3>
            <p className="text-stone-400 mb-4 max-w-md">
              Contemporary dining experience featuring fresh seafood, innovative cuisine, and craft cocktails in a
              sophisticated atmosphere.
            </p>
            <div className="social-links flex items-center justify-baseline gap-4">
              <a href="#" className='transform hover:rotate-360 transition-transform'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" focusable="false" className='select-none inline-block fill-muted-foreground hover:fill-amber-500 size-6'><g color="#fff"><path d="M176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24ZM128,176a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm60-96a12,12,0,1,1,12-12A12,12,0,0,1,188,80Zm-28,48a32,32,0,1,1-32-32A32,32,0,0,1,160,128Z"></path></g></svg>
              </a>
              <a href="#" className='transform hover:rotate-360 transition-transform'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" focusable="false" className='select-none inline-block fill-muted-foreground hover:fill-amber-500 size-6'><g><path d="M232,128a104.16,104.16,0,0,1-91.55,103.26,4,4,0,0,1-4.45-4V152h24a8,8,0,0,0,8-8.53,8.17,8.17,0,0,0-8.25-7.47H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,8-8.53A8.17,8.17,0,0,0,167.73,80H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0-8,8.53A8.17,8.17,0,0,0,96.27,152H120v75.28a4,4,0,0,1-4.44,4A104.15,104.15,0,0,1,24.07,124.09c2-54,45.74-97.9,99.78-100A104.12,104.12,0,0,1,232,128Z"></path></g></svg>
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

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-amber-500" />
                <span className="text-sm">123 Restaurant St, City, State 12345</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-amber-500" />
                <span className="text-sm">(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-amber-500" />
                <span className="text-sm">info@h100restaurant.com</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Hours</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-amber-500" />
                <div className="text-sm">
                  <div>Mon-Thu: 5:00 PM - 10:00 PM</div>
                  <div>Fri-Sat: 5:00 PM - 11:00 PM</div>
                  <div>Sun: 4:00 PM - 9:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-stone-400 text-sm">© {new Date().getFullYear()} h100 Restaurant. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/menu" className="text-stone-400 hover:text-white text-sm transition-colors">
              Menu
            </Link>
            <Link href="/contact" className="text-stone-400 hover:text-white text-sm transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

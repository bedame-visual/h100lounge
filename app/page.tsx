import { DesktopNav } from "@/components/navigation"
import Navigation from '@/components/Hero/navigation'
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import Link from "next/link"
// import { ChefHat, Fish, Wine, Utensils } from "lucide-react"
import Custombtn from '@/components/CustomButton/Custombtn'

import Hero from '@/components/Hero2/Hero'
// import Hero from '@/components/Hero/Hero'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 overflow-x-hidden">
      <DesktopNav />
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen bg-background flex items-center justify-center">
        {/* <Hero /> */}
        <Hero />
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Experience <span className="font-display">Excellence</span></h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our carefully curated menu featuring the finest ingredients and innovative culinary techniques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border-border hover:shadow-lg transition-shadow bg-card">
              <CardContent className="p-6">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" id="Fish--Streamline-Majesticons" className="h-14 w-14 fill-amber-600 mx-auto mb-4">
                  <path fill="inherit" fill-rule="evenodd" d="M9.564 4.003333333333333A8.786666666666665 8.786666666666665 0 0 0 9.333333333333332 4c-2.4219999999999997 0 -4.687333333333333 1.5293333333333332 -6.306666666666667 3.0493333333333332a13.998666666666667 13.998666666666667 0 0 1 -1.144 -1.4266666666666667 0.6666666666666666 0.6666666666666666 0 1 0 -1.0986666666666665 0.7553333333333333A15.419333333333334 15.419333333333334 0 0 0 2.0886666666666667 8c-0.5419999999999999 0.5933333333333333 -0.9866666666666666 1.16 -1.3046666666666666 1.6226666666666667a0.6666666666666666 0.6666666666666666 0 1 0 1.0986666666666665 0.7553333333333333c0.2733333333333333 -0.3973333333333333 0.6626666666666666 -0.8966666666666666 1.144 -1.4273333333333333C4.6466666666666665 10.470666666666666 6.911333333333333 12 9.333333333333332 12c0.08199999999999999 0 0.16333333333333333 -0.0013333333333333333 0.24333333333333332 -0.003333333333333333a7.17 7.17 0 0 1 -0.3946666666666666 -1.1546666666666665 12.749333333333333 12.749333333333333 0 0 1 -0.36333333333333334 -2.221333333333333c-0.11133333333333334 -1.4786666666666666 0.014666666666666665 -3.216666666666667 0.7453333333333334 -4.617333333333333zm1.4146666666666665 7.828c0.06 -0.013333333333333332 0.12 -0.026666666666666665 0.17933333333333334 -0.04133333333333333 1.3446666666666665 -0.32799999999999996 2.3726666666666665 -1.2286666666666666 3.041333333333333 -1.9899999999999998a9.108666666666666 9.108666666666666 0 0 0 0.98 -1.3526666666666665c0.023999999999999997 -0.039999999999999994 0.041999999999999996 -0.07266666666666666 0.05466666666666667 -0.09533333333333333l0.015333333333333332 -0.028 0.004666666666666666 -0.008666666666666666 0.0013333333333333333 -0.0026666666666666666v-0.0006666666666666666l0.0006666666666666666 -0.0006666666666666666 -0.5246666666666666 -0.2773333333333333 0.5246666666666666 0.2766666666666666 0.16466666666666666 -0.31066666666666665 -0.16466666666666666 -0.31066666666666665 -0.5246666666666666 0.2766666666666666 0.5246666666666666 -0.2773333333333333 -0.0006666666666666666 -0.0013333333333333333 -0.0013333333333333333 -0.003333333333333333 -0.004666666666666666 -0.008 -0.015333333333333332 -0.028a7.624 7.624 0 0 0 -0.258 -0.42466666666666664A9.106666666666666 9.106666666666666 0 0 0 14.2 6.2c-0.6686666666666665 -0.7613333333333332 -1.6973333333333331 -1.662 -3.041333333333333 -1.9899999999999998a6.8773333333333335 6.8773333333333335 0 0 0 -0.18 -0.04133333333333333 0.6653333333333333 0.6653333333333333 0 0 1 -0.07999999999999999 0.18533333333333335c-0.6886666666666665 1.0986666666666665 -0.8626666666666667 2.67 -0.75 4.166666666666666a11.44 11.44 0 0 0 0.32399999999999995 1.9853333333333334c0.15066666666666667 0.578 0.3133333333333333 0.9646666666666667 0.42133333333333334 1.132 0.03933333333333333 0.06133333333333333 0.06733333333333333 0.12666666666666665 0.08533333333333333 0.1933333333333333zm-3.5066666666666664 -4.693333333333333a0.6666666666666666 0.6666666666666666 0 0 0 -0.9433333333333334 -0.9426666666666665c-0.18133333333333335 0.18066666666666667 -0.3133333333333333 0.44133333333333336 -0.40399999999999997 0.6766666666666665a3.591333333333333 3.591333333333333 0 0 0 -0.212 0.88c-0.06933333333333333 0.6186666666666667 0.010666666666666666 1.448 0.616 2.0533333333333332a0.6666666666666666 0.6666666666666666 0 0 0 0.9426666666666665 -0.9433333333333334c-0.19466666666666665 -0.1953333333333333 -0.2813333333333333 -0.5333333333333333 -0.2333333333333333 -0.9633333333333334 0.022 -0.204 0.07333333333333333 -0.39599999999999996 0.13133333333333333 -0.5479999999999999 0.048666666666666664 -0.12666666666666665 0.08933333333333333 -0.19066666666666665 0.10133333333333333 -0.20866666666666667 0.004 -0.006666666666666666 0.004666666666666666 -0.007333333333333332 0.0006666666666666666 -0.004zM11.333333333333332 7.333333333333333a0.6666666666666666 0.6666666666666666 0 0 1 0.6666666666666666 -0.6666666666666666h0.0006666666666666666a0.6666666666666666 0.6666666666666666 0 1 1 0 1.3333333333333333H12a0.6666666666666666 0.6666666666666666 0 0 1 -0.6666666666666666 -0.6666666666666666z" clip-rule="evenodd" stroke-width="0.6667"></path>
                </svg>
                {/* <Fish className="h-12 w-12 text-amber-600 dark:text-amber-400 mx-auto mb-4" /> */}
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Fresh Seafood</h3>
                <p className="text-muted-foreground">
                  Daily selection of the finest fish and seafood, prepared with expertise.
                </p>
                <Custombtn 
                  text="Explore Fish Menu"
                  styles='mt-4 bg-amber-600 text-background text-sm mx-auto'
                  type='link'
                  href='/fish'
                >
                  <svg fill="currentColor" viewBox="0 0 24 24" className="icon">
                    <path
                    clip-rule="evenodd"
                    d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z"
                    fill-rule="evenodd"
                    ></path>
                  </svg>
                </Custombtn>
              </CardContent>
            </Card>

            <Card className="text-center border-border hover:shadow-lg transition-shadow bg-card">
              <CardContent className="p-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14" id="Cocktail--Streamline-Core-Remix" className="h-11 w-11 fill-amber-600 mx-auto mb-4">
                  <path id="Union" fill="inherit" fill-rule="evenodd" d="M2.24302 0C1.48748 0 0.875 0.612483 0.875 1.36802c0 0.30652 0.102944 0.60417 0.29232 0.84519L6.375 8.84117V12.75H4c-0.34518 0 -0.625 0.2798 -0.625 0.625S3.65482 14 4 14h6c0.3452 0 0.625 -0.2798 0.625 -0.625s-0.2798 -0.625 -0.625 -0.625H7.625V8.84116l5.2077 -6.62795c0.1894 -0.24103 0.2923 -0.53867 0.2923 -0.84519C13.125 0.612482 12.5125 0 11.757 0H2.24302ZM2.125 1.36802c0 -0.06518 0.05284 -0.11802 0.11802 -0.11802H11.757c0.0652 0 0.118 0.05284 0.118 0.11802 0 0.02644 -0.0089 0.05212 -0.0252 0.07291L10.1337 3.625H3.86627L2.15022 1.44093c-0.01634 -0.02079 -0.02522 -0.04647 -0.02522 -0.07291Z" clip-rule="evenodd" stroke-width="1"></path>
                </svg>
                {/* <Wine className="h-12 w-12 text-amber-600 dark:text-amber-400 mx-auto mb-4" /> */}
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Craft Cocktails</h3>
                <p className="text-muted-foreground">
                  Expertly crafted cocktails and curated wine selection to complement your meal.
                </p>
                <Custombtn 
                  text="View Drinks"
                  styles='mt-4 bg-amber-600 text-background text-sm mx-auto'
                  type='link'
                  href='/fish'
                >
                  <svg fill="currentColor" viewBox="0 0 24 24" className="icon">
                    <path
                    clip-rule="evenodd"
                    d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z"
                    fill-rule="evenodd"
                    ></path>
                  </svg>
                </Custombtn>
              </CardContent>
            </Card>

            <Card className="text-center border-border hover:shadow-lg transition-shadow bg-card">
              <CardContent className="p-6">
                {/* <ChefHat className="h-12 w-12 text-amber-600 dark:text-amber-400 mx-auto mb-4" /> */}
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" id="Chef-Hat-Heart--Streamline-Solar" className="h-13 w-13 fill-amber-600 mx-auto mb-4">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M2 10c0 -2.76142 2.23858 -5 5 -5 0.25052 0 0.49673 0.01842 0.73736 0.05399C8.33961 3.27806 10.0206 2 12 2s3.6604 1.27806 4.2626 3.05399C16.5033 5.01842 16.7495 5 17 5c2.7614 0 5 2.23858 5 5 0 2.0503 -1.2341 3.8124 -3 4.584l0 2.666H5v-2.666C3.2341 13.8124 2 12.0503 2 10Zm9.0429 3.6693C10.1649 13.0251 9 11.9849 9 11.0004c0 -1.67319 1.65 -2.2979 3 -1.00534 1.35 -1.29256 3 -0.66785 3 1.00534 0 0.9845 -1.1648 2.0247 -2.0429 2.6689 -0.4197 0.308 -0.6296 0.462 -0.9571 0.462 -0.3275 0 -0.5374 -0.154 -0.9571 -0.462Z" fill="inherit" stroke-width="1"></path>
                  <path d="M5.58579 21.4142c-0.50236 -0.5023 -0.57391 -1.2673 -0.5841 -2.6642H18.9983c-0.0102 1.3969 -0.0817 2.1619 -0.5841 2.6642C17.8284 22 16.8856 22 15 22H9c-1.88562 0 -2.82843 0 -3.41421 -0.5858Z" fill="inherit" stroke-width="1"></path>
                </svg>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Expert Culinary Artists</h3>
                <p className="text-muted-foreground">
                  Our talented team brings years of experience and passion to every culinary delight.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-border hover:shadow-lg transition-shadow bg-card">
              <CardContent className="p-6">
                {/* <Utensils className="h-12 w-12 text-amber-600 dark:text-amber-400 mx-auto mb-4" /> */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="Brunch-Dining-Fill--Streamline-Outlined-Fill-Material" className="h-13 w-13 fill-amber-600 mx-auto mb-4">
                  <path fill="inherit" d="M2.75 22c-0.25 0 -0.4375 -0.0625 -0.5625 -0.1875S2 21.5 2 21.25V20h14.25v1.25c0 0.25 -0.0625 0.4375 -0.1875 0.5625S15.75 22 15.5 22H2.75ZM2 18.4v-1.25c0 -0.25 0.0625 -0.4375 0.1875 -0.5625S2.5 16.4 2.75 16.4h4.55v-1.825h3.65v1.825H15.5c0.25 0 0.4375 0.0625 0.5625 0.1875s0.1875 0.3125 0.1875 0.5625v1.25H2ZM18.6 22V15.4c-0.51665 -0.43335 -0.9625 -1.00835 -1.3375 -1.725 -0.375 -0.71665 -0.5625 -1.525 -0.5625 -2.425V2H22v9.25c0 0.9 -0.1875 1.70835 -0.5625 2.425 -0.375 0.71665 -0.82085 1.29165 -1.3375 1.725V20.5H22v1.5h-3.4Zm-0.4 -14.025H20.5V3.5h-2.3v4.475Z" stroke-width="0.5"></path>
                </svg>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Fine Dining</h3>
                <p className="text-muted-foreground">
                  Sophisticated atmosphere perfect for special occasions and memorable evenings.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-background">
          <div className="flex flex-col md:flex-row">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Cozy Atmosphere</h2>
              <p className="text-base/tight md:text-lg text-color max-md:mt-2">Experience the perfect blend of comfort and style in our lounge.</p>
            </div>

            <Custombtn 
              text="Make a Reservation"
              styles='bg-amber-600 text-background text-sm max-w-52 !py-2.5 rounded-full'
              type='link'
              href='/contact'
            >
              <svg fill="currentColor" viewBox="0 0 24 24" className="icon">
                <path
                clip-rule="evenodd"
                d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z"
                fill-rule="evenodd"
                ></path>
              </svg>
            </Custombtn>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-background lg:pt-18 lg:pb-12">
        <div className="bg-muted max-w-6xl mx-auto text-center py-16  px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Experience the Art of <span className="">Hospitality.</span></h2>
          <p className="text-lg text-muted-foreground mb-8">
            Experience the perfect blend of exceptional cuisine and sophisticated ambiance. Reserve your table today.
          </p>
          <Custombtn 
            text="Make a Reservation"
            styles='bg-amber-600 text-background text-sm mx-auto max-w-52 !py-3 rounded-lg'
            type='link'
            href='/contact'
          >
            <svg fill="currentColor" viewBox="0 0 24 24" className="icon">
              <path
              clip-rule="evenodd"
              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z"
              fill-rule="evenodd"
              ></path>
            </svg>
          </Custombtn>
          
        </div>
      </section>

      <Footer />
    </div>
  )
}

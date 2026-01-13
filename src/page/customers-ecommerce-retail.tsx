import { Link } from "react-router-dom";
import Navabar from "../components/navabar";
import {  listFour, listOne, listThree, listTwo } from "../lib/constant"

function EcommerceRetail() {
  return (
    <div className="bg-neutral-900 h-screen">
      <div>
        <Navabar />
      </div>
      <div className="bg-neutral-600/70 relative overflow-hidden pb-12">
        <div className="relative pt-6 pb-16 sm:pb-24 mt-16 mx-auto max-w-7xl px-4 sm:mt-24 sm:px-4 lg:mt-32 lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="px-4 flex  sm:px-6 sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left lg:flex lg:items-center">
            <div>
              <p className="text-lg text-gray-100 font-semibold">
                Our customers
              </p>
              <h1 className="mt-4 text-4xl tracking-tight font-extrabold text-white sm:mt-5 sm:leading-none lg:mt-6 lg:text-5xl xl:text-6xl">
                <span className="md:block text-white">
                  Leverage your social proof
                </span>
              </h1>
              <p className="mt-3 text-base text-gray-100 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
                Testimonial makes collecting text and video testimonials fast
                and easy for any business who needs social proof.
              </p>
            </div>
          </div>
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md ring-1 ring-black ring-opacity-5 overflow-hidden">
              <div className="relative grid gap-6 bg-white dark:bg-gray-800 px-5 py-6 sm:gap-8 sm:p-8">
                <p className="text-base text-purple-600 font-semibold">
                  Businesses
                </p>
                <Link
                  to="https://testimonial.to/customers#b2b-companies"
                  className="-m-3 p-3 flex items-start rounded-lg dark:hover:bg-gray-900 transition ease-in-out duration-150 hover:bg-purple-50"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className=" h-6 w-6 text-purple-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    ></path>
                  </svg>
                  <div className="ml-4">
                    <p className="text-base font-semibold text-gray-900 dark:text-gray-200">
                      B2B companies
                    </p>
                  </div>
                </Link>
                <Link
                  to="https://testimonial.to/customers#ecommerce-retail"
                  className="-m-3 p-3 flex items-start rounded-lg dark:hover:bg-gray-900 transition ease-in-out duration-150 hover:bg-purple-50"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className=" h-6 w-6 text-purple-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    ></path>
                  </svg>
                  <div className="ml-4">
                    <p className="text-base font-semibold text-gray-900 dark:text-gray-200">
                      eCommerce &amp; retails
                    </p>
                  </div>
                </Link>
                <Link
                  to="https://testimonial.to/customers#agency-freelancer"
                  className="-m-3 p-3 flex items-start rounded-lg dark:hover:bg-gray-900 transition ease-in-out duration-150 hover:bg-purple-50"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className=" h-6 w-6 text-purple-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    ></path>
                  </svg>
                  <div className="ml-4">
                    <p className="text-base font-semibold text-gray-900 dark:text-gray-200">
                      Agencies &amp; freelancers
                    </p>
                  </div>
                </Link>
                <Link
                  to="https://testimonial.to/customers#course-creators"
                  className="-m-3 p-3 flex items-start rounded-lg dark:hover:bg-gray-900 transition ease-in-out duration-150 hover:bg-purple-50"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    className=" h-6 w-6 text-purple-600"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                    ></path>
                  </svg>
                  <div className="ml-4">
                    <p className="text-base font-semibold text-gray-900 dark:text-gray-200">
                      Course creators
                    </p>
                  </div>
                </Link>
                <Link
                  to="https://testimonial.to/customers#consumer-apps"
                  className="-m-3 p-3 flex items-start rounded-lg dark:hover:bg-gray-900 transition ease-in-out duration-150 hover:bg-purple-50"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className=" h-6 w-6 text-purple-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                    ></path>
                  </svg>
                  <div className="ml-4">
                    <p className="text-base font-semibold text-gray-900 dark:text-gray-200">
                      Consumer apps
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div></div>
        </div>
      </div>
      <div className="relative overflow-hidden bg-gray-900">
        <div
          id="b2b-companies"
          className="realtive bg-white dark:bg-gray-900 lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24"
        >
          <div className="px-4 max-w-4xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
            <div>
              <div className="pt-6">
                <div className="font-semibold text-xl text-purple-600 mb-2">
                  B2B companies
                </div>
                <h3 className="text-white text-4xl font-semibold mb-3">
                  Make your marketing easy
                </h3>
                <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                  Testimonials provide potential customers with a positive view
                  of your product or service. Putting a customer success story
                  in a video testimonial will help your business stand out in
                  competitive markets, boost sales, and strengthen customer
                  relationships.
                </p>
                <div className="bg-purple-50 dark:bg-gray-700 p-5 rounded-lg mt-6">
                  <p className="text-base text-purple-600 font-semibold mb-2">
                    Our happy customer Rewardful
                  </p>
                  <p className="text-base text-gray-700 dark:text-gray-200 font-semibold">
                    Rewardful is a simple way for SaaS companies to setup
                    affiliate and referral programs with Stripe. It uses
                    Testimonial as the engine of word of mouth.
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    to="https://www.rewardful.com/testimonials"
                    target="_blank"
                    className="inline-flex px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700"
                  >
                    Take a look
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="my-auto">
            <div className="p-4">
              <img
                loading="lazy"
                className="mt-15 mx-auto relative lg:mt-0 rounded-lg shadow-lg"
                src="https://testimonial.to/static/assets/rewardful-case.be7f253a.png"
                alt="Rewardful"
              ></img>
            </div>
          </div>
        </div>
        <div id="agency-freelancer" className="bg-gray-50 dark:bg-gray-900">
          <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div className="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div className="pt-6">
                  <div className="font-semibold text-xl text-purple-600 mb-2">
                    Agencies &amp; freelancers
                  </div>
                  <h3 className="text-neutral-300 font-semibold text-4xl mb-3">
                    Let clients speak for you
                  </h3>
                  <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                    If you are trying to close a deal with a lead, or trying to
                    get more leads. Some testimonials from your previous clients
                    would be the catalyst to make everything happen. Your leads
                    will know if they work with you, they would be in a good
                    team, and get a happy result as well.
                  </p>
                  <div className="bg-purple-50 dark:bg-gray-700 p-5 rounded-lg mt-6">
                    <p className="text-base text-purple-600 font-semibold mb-2">
                      Our happy customer Levels.fyi
                    </p>
                    <p className="text-base text-gray-700 dark:text-gray-200 font-semibold">
                      Levels.fyi helps job hunters evaluate &amp; negotiate
                      higher job offers. It's an easy 10x ROI from their 1-on-1
                      sessions. Testimonials, especially video testimonials help
                      convince more potential clients, and show its
                      authenticity.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      to="https://www.levels.fyi/services/reviews.html?from=hear_from_them"
                      target="_blank"
                      className="inline-flex px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700"
                    >
                      Take a look
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="my-auto lg:col-start-1">
              <div className="p-4">
                <img
                  loading="lazy"
                  className="mt-10 mx-auto relative lg:mt-0 rounded-lg shadow-lg"
                  src="https://testimonial.to/static/assets/levels-case.31975230.png"
                  alt="Levels.fyi"
                ></img>
              </div>
            </div>
          </div>
        </div>
        <div
          id="ecommerce-retail"
          className="relative bg-white dark:bg-gray-900"
        >
          <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div className="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div className="pt-6">
                  <div className="font-semibold text-xl text-purple-600 mb-2">
                    eCommerce &amp; retails
                  </div>
                  <h3 className="text-neutral-300 text-4xl font-semibold mb-3">
                    People buy from people
                  </h3>
                  <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                    Who doesn't read reviews / testimonials before making any
                    purchase? Social proof is so critical, especially in the
                    eCommerce industry. People buy from people. Add some human
                    touch to your products. It will drive more conversion, and
                    boost your revenue.
                  </p>
                  <div className="bg-purple-50 dark:bg-gray-700 p-5 rounded-lg mt-6">
                    <p className="text-base text-purple-600 font-semibold mb-2">
                      Our happy customer LashFridays
                    </p>
                    <p className="text-base text-gray-700 dark:text-gray-200 font-semibold">
                      LashFridays is a Shopify merchant who sells lash brush. It
                      uses our product to remotely collect and display
                      testimonials, and display them to drive more sales.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="my-auto">
              <div className="p-4">
                <img
                  loading="lazy"
                  className="mt-10 mx-auto relative lg:mt-0 rounded-lg shadow-lg"
                  src="https://testimonial.to/static/assets/lashfridays-case.1f3e05b7.png"
                  alt="Lashfridays"
                ></img>
              </div>
            </div>
          </div>
        </div>
        <div id="consumer-apps" className="bg-gray-50 dark:bg-gray-900">
          <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div className="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
              <div>
                <div className="pt-6">
                  <div className="font-semibold text-xl text-purple-600 mb-2">
                    Consumer apps
                  </div>
                  <h3 className="text-neutral-300 text-4xl font-semibold mb-3">Drive more conversions</h3>
                  <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                    What makes your app stand out among competitors? It's the
                    testimonial! Testimonial has some contagious power. It
                    convinces other people to give it a try. It's the word of
                    mouth.
                  </p>
                  <div className="bg-purple-50 dark:bg-gray-700 p-5 rounded-lg mt-6">
                    <p className="text-base text-purple-600 font-semibold mb-2">
                      Our happy customer Yotta
                    </p>
                    <p className="text-base text-gray-700 dark:text-gray-200 font-semibold">
                      Yotta makes saving instantly fun while also offering
                      better rate than most savings accounts. Yotta uses our
                      product to collect testimonials so that others would know
                      how awesome its product is. A customer even won a Tesla by
                      using Yotta, and he gave Yotta a big shoutout in a video.
                    </p>
                  </div>
                  <div className="mt-6">
                    <a
                      href="https://www.withyotta.com/real-testimonials"
                      target="_blank"
                      className="inline-flex px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700"
                    >
                      Take a look
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="my-auto lg:col-start-1">
              <div className="p-4">
                <img
                  loading="lazy"
                  className="mt-10 mx-auto relative lg:mt-0 rounded-lg shadow-lg"
                  src="https://testimonial.to/static/assets/yotta-case.0fa9fb20.png"
                  alt="Yotta"
                ></img>
              </div>
            </div>
          </div>
        </div>
        <div
          id="course-creators"
          className="relative bg-white dark:bg-gray-900"
        >
          <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
            <div className="px-4 max-w-xl mx-auto sm:px-6 lg:py-16 lg:max-w-none lg:mx-0 lg:px-0">
              <div>
                <div className="pt-6">
                  <div className="font-semibold text-xl text-purple-600 mb-2">
                    Course creators
                  </div>
                  <h3 className="text-neutral-300 text-4xl font-semibold mb-3">Skyrocket course sales</h3>
                  <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                    Tired of collecting testimonials? Sometimes you may forget,
                    right? Now you can easily streamline the testimonial
                    collecting process to build your social proof.
                  </p>
                  <div className="bg-purple-50 dark:bg-gray-700 p-5 rounded-lg mt-6">
                    <p className="text-base text-purple-600 font-semibold mb-2">
                      Our happy customer Justin Welsh
                    </p>
                    <p className="text-base text-gray-700 dark:text-gray-200 font-semibold">
                      "Justin walked away from my executive job at a high-growth
                      startup to build his own portfolio of one-person
                      businesses. He has made millions of dollars by selling his
                      online courses, and he uses Testimonial to build his
                      social trust and created such a flywheel to further
                      promote his courses.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      to="https://www.justinwelsh.me/the-operating-system-grow-monetize-your-linkedin?ref=testimonial.to"
                      target="_blank"
                      className="inline-flex px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700"
                    >
                      Take a look
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="my-auto">
              <div className="p-4">
                <img
                  loading="lazy"
                  className="mt-10 mx-auto relative lg:mt-0 rounded-lg shadow-lg"
                  src="https://firebasestorage.googleapis.com/v0/b/testimonialto.appspot.com/o/marketing%2Fcourse-creators%2Flinkedin-os.png?alt=media&amp;token=99a4ab96-efe2-4d9e-a80c-6ea2f0e18ef4"
                  alt="linkedinos"
                ></img>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-neutral-800">
          <div className="mx-w-6xl mx-auto px-4 sm:px-6">
            <div className="pt-20">
              <div className="max-w-3xl mx-auto text-center pb-12  md:pb-16">
                <h1 className="h2 mb-4 text-4xl font-bold text-gray-200">
                  Ready to collect textimonails?
                </h1>
                <p className="text-xl text-gray-400  mb-8">
                  We are loved by Fortune 500 companies, early-stage startups,
                  marketing agencies, real estate agents, freelancers, and many
                  more. Your customers' testimonials are the best social proof
                  you can get! Get started now 👇
                </p>
                <ul
                  role="list"
                  className=" my-8 space-y-5 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:gap-y-5"
                >
                  <li className="flex justify-center  lg:justify-end lg:col-span-1">
                    <div className="">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        className="h-5 w-5 text-green-500"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                          clip-rule="evenodd"
                        ></path>
                      </svg>
                    </div>
                    <p className="ml-3 text-sm text-gray-200">
                      No coding skill required.
                    </p>
                  </li>
                  <li className="flex justify-center lg:justify-start lg:col-span-1">
                    <div className="">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        className="h-5 w-5 text-green-500"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                          clip-rule="evenodd"
                        ></path>
                      </svg>
                    </div>
                    <p className="ml-3 text-sm text-gray-200">
                      Start in under 2 minutes. \
                    </p>
                  </li>
                </ul>
                <div>
                  <div>
                    <div className="sm:flex sm:gap-4 ml-40">
                      <a
                        className="btn text-white bg-purple-600 hover:bg-purple-700 rounded-md transform hover:scale-105 px-4 py-5"
                        href="/pricing"
                      >
                        Get started with FREE credits
                      </a>
                      <button className="btn px-4 py-5   text-gray-800 dark:text-gray-100 border-2 border-purple-600 transform hover:scale-105 w-full mb-4 sm:w-auto flex sm:mb-0 rounded-md">
                        Talk to us{" "}
                        <div className="flex -space-x-1 ml-2">
                          <img
                            className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-gray-800"
                            src="https://static.intercomassets.com/avatars/4996770/square_128/damonchen-1682480142.png"
                            alt="Damon"
                          />
                          <img
                            className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-gray-800"
                            src="https://static.intercomassets.com/avatars/6509827/square_128/341944231_244267294764026_7612519450811596779_n-1682481732.jpg"
                            alt="Rachel"
                          />
                          <img
                            className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-black"
                            src="https://static.intercomassets.com/assets/default-avatars/fin/128-c20968b22ed168a498a4bf28ebadc7e883bd4b8c2dba719cb4c661a2c15147f5.png"
                            alt="END"
                          />
                          <img
                            className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-black"
                            src="https://static.intercomassets.com/avatars/7208079/square_128/photo-1710430300.jpg"
                            alt="Daniel"
                          />
                        </div>
                      </button>
                    </div>
                    <a
                      href="/pricing"
                      className="font-semibold text-white mt-5 underline decoration-2 underline-offset-4 decoration-gray-500 "
                    >
                      See our pricing →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </div>
      <div className="bg-neutral-900">
                <div className="py-12 md:py-16">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="grid md:grid-cols-12 gap-8 lg:gap-20">
                      <div className="md:col-span-3 lg:col-span-4">
                        <div className="mb-2">
                          <a className="inline-block" href="/" aria-label="Cruip">
                            <img
                              loading="lazy"
                              className="h-10 fill-current text-purple-600"
                              src="/logo.svg"
                              alt="Logo"
                            />
                          </a>
                        </div>
                        <div className="text-gray-400">
                          The easiest solution to getting text and video testimonials
                          from your customers
                        </div>
                      </div>
                      <div className="md:col-span-6 lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
                        <div className="text-sm">
                          <h6 className="text-gray-200 font-semibold uppercase mb-1">
                            products
                          </h6>
                          <ul>
                            {listOne.map((one , ind) =>(
                              <li key={ind} className="mb-1">
                              <Link
                                className=" text-gray-400 hover:text-gray-100  transition duration-150 ease-in-out"
                                to={one.to}
                              >
                                {one.title}
                              </Link>
                            </li>
                            ))}
                          </ul>
                        </div>
                        <div className="text-sm">
                          <h6 className="text-gray-200 font-semibold uppercase mb-1">
                            resources
                          </h6>
                          <ul>
                            {listTwo.map((two, ind) =>(
                             <li key={ind} className="mb-1">
                              <Link
                                to={two.to}
                                target="_blank"
                                className="text-gray-400 hover:text-gray-100  transition duration-150 ease-in-out cursor-pointer"
                              >
                                {two.title}
                              </Link>
                            </li>
                            ))}
                            
                          </ul>
                        </div>
                        <div className="text-sm">
                          <h6 className="text-gray-200 font-semibold uppercase mb-1">
                            customers
                          </h6>
                          <ul>
                            {listThree.map((three, ind) =>(
                              <li key={ind} className="mb-1">
                              <Link
                                className=" text-gray-400 hover:text-gray-100  transition duration-150 ease-in-out"
                                to={three.to}
                              >
                                {three.title}
                              </Link>
                            </li>
                            ))}
                            
                          </ul>
                        </div>
                        <div className="text-sm">
                          <h6 className="text-gray-200 font-semibold uppercase mb-1">
                            free tools
                          </h6>
                          <ul>
                            {listFour.map((four, ind) =>(
                              <li key={ind} className="mb-1">
                              <Link
                                className=" text-gray-400 hover:text-gray-100  transition duration-150 ease-in-out"
                                to={four.to}
                              >
                                {four.title}
                              </Link>
                            </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
      </div>
    </div>
  );
}

export default EcommerceRetail;

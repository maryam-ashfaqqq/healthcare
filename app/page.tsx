// React import not needed for React 17+ JSX runtime

import { Heart } from "lucide-react"

export default function MainPage() {
  return (
    // <div>
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center gap-2 mb-6">
          {/* <div className="grid grid-cols-2 grid-rows-2 gap-0.5">
            <div className="w-2.5 h-2.5 bg-[#00AEEF] rounded-sm"></div>
            <div className="w-2.5 h-2.5 bg-[#00AEEF] rounded-sm"></div>
            <div className="w-2.5 h-2.5 bg-[#00AEEF] rounded-sm"></div>
            <div className="w-2.5 h-2.5 bg-[#00AEEF] rounded-sm"></div>
          </div> */}
          <Heart className="w-8 h-8 text-[#00AEEF] fill-[#00AEEF]" />
          <p className="text-gray-600 text-lg font-bold">Azina Health</p>
        </div>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-gray-800 mb-4">
          AZINA HEALTH
        </h1>

        {/* Sub Heading */}
        <p className="text-xl md:text-2xl text-gray-500 mb-16">
          Landing Page Design
        </p>

        {/* Link */}
        <a
          href="https://www.myvtezi.com"
          target="_blank"
          className="text-gray-400 text-lg hover:text-[#00AEEF] transition-colors"
          rel="noopener"
        >
          https://www.myvtezi.com
        </a>
      </div>
    </main>
  )
}

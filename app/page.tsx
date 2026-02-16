import Image from "next/image"

export default function Home() {
  return (
    <main>
      <div className="flex flex-col items-center justify-center h-screen">
        <Image src="/bts-car.png" width={200} height={200} alt="BTS"/>

        <div className="max-w-md w-full relative h-64 mb-4 mt-4">
          <Image 
          src="https://s.isanook.com/jo/0/ud/490/2451493/bts.jpg?ip/crop/w1200h700/q80/jpg" 
          fill 
          sizes="(max-width: 700px) 100vw, 50vw" 
          className="object-cover rounded-lg"
          alt="linkimg"/>
        </div>

        <h1 style={{ color: 'red', fontSize: '24px' }}>Hello Next.js</h1>
        <p className="content">Welcome to my website</p>
        <h2 className="text-4xl text-blue-500 animate-spin">My Project</h2>
      </div>
    </main>
  )
}

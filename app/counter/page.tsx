//rfc
"use client"

import { useState } from "react"

export default function CounterPage() {

    const [counter, setCounter] = useState(0)

    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-6xl my-4">Counter</h1>
            <br />
            <button onClick={() => setCounter(counter + 1)} className="border p-3 cursor-pointer rounded-full h-16 w-16 bg-green-500">Up</button>
            <h2 className="text-8xl my-4 border rounded-full w-36 h-36 flex items-center justify-center">{counter}</h2>
            <button onClick={() => setCounter(counter > 0 ? counter - 1 : 0)} className="border p-3 cursor-pointer rounded-full h-16 w-16 bg-red-800">Down</button>
        </div>
    )
}

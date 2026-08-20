"use client"
import { useState } from "react"

const initialMessages = [
  {
    id: 1,
    sender: "doctor",
    name: "Dr. Emily Carter",
    time: "10:25 AM",
    message:
      "Hello Sarah, how are you feeling today? Please let me know if you have any concerns.",
  },
  {
    id: 2,
    sender: "patient",
    name: "You",
    time: "10:28 AM",
    message:
      "Hello Doctor. I am feeling better, but I still have some discomfort.",
  },
  {
    id: 3,
    sender: "doctor",
    name: "Dr. Emily Carter",
    time: "10:30 AM",
    message:
      "Thank you for letting me know. Please continue taking your prescribed medication and get enough rest.",
  },
  {
    id: 4,
    sender: "patient",
    name: "You",
    time: "10:32 AM",
    message: "Okay Doctor, thank you. I will follow your instructions.",
  },
]

export default function ChatsPage() {
  const [messages, setMessages] = useState(initialMessages)
  const [newMessage, setNewMessage] = useState("")

  const sendMessage = () => {
    if (!newMessage.trim()) return

    const message = {
      id: Date.now(),
      sender: "patient",
      name: "You",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      message: newMessage,
    }

    setMessages([...messages, message])
    setNewMessage("")
  }

  return (
    <main className="min-h-screen bg-gray-50 px-3 py-5 sm:px-4 lg:px-5">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Chats</h1>

            <p className="mt-1 text-sm text-gray-500">
              Chat with your doctor and manage your conversations.
            </p>
          </div>

          <a
            href="/patient-dashboard"
            className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
          >
            Back to Dashboard
          </a>
        </div>

        {/* Chat Card */}
        <div className="flex flex-col  overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm h-[calc(100vh-180vh)]">
          {/* Doctor Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
            <div className="flex items-center gap-3">
              <h2 className="font-semibold text-gray-800">Dr. Emily Carter</h2>

              <p className="text-sm text-green-500">Online</p>
            </div>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
              Active
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-5">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "patient" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`flex flex-col max-w-[80%]`}
                  //   `max-w-[75%] ${
                  //   message.sender === "patient" ? "items-end" : "items-start"
                  // }`}
                >
                  {/* Name + Time */}
                  <div
                    className={`mb-1 flex items-center gap-2 text-xs text-gray-400 ${
                      message.sender === "patient"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <span>{message.name}</span>
                    <span>{message.time}</span>
                  </div>

                  {/* Message */}
                  <div
                    className={`rounded-xl px-4 py-3 text-sm leading-6 ${
                      message.sender === "patient"
                        ? "rounded-br-sm bg-cyan-500 text-white"
                        : "rounded-bl-sm bg-white text-gray-700 shadow-sm"
                    }`}
                  >
                    {message.message}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="border-t border-gray-200 bg-white p-4">
            <div className="flex items-center gap-3">
              <input
                id="text"
                name="text"
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage()
                  }
                }}
                placeholder="Type your message..."
                className="flex-1 rounded-lg border border-gray-200 px-4 py-4 text-base text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              />

              <button
                type="button"
                onClick={sendMessage}
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-500 text-white transition hover:bg-cyan-600"
                aria-label="Send message"
              >
                ➤
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

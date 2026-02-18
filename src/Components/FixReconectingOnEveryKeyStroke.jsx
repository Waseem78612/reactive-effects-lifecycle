import { useState, useEffect } from "react";

const serverUrl = "https://localhost:1234";

function ChatRoom({ roomId }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]);

  return (
    <div
      className="
      min-h-fit h-auto max-h-full
      w-full max-w-2xl mx-auto
      mt-6 sm:mt-8 md:mt-10
      p-4 sm:p-5 md:p-6
      bg-white dark:bg-gray-800
      rounded-xl
      border border-gray-200 dark:border-gray-700
      shadow-lg
    "
    >
      <h2
        className="
        text-[clamp(1.25rem,3vw,2rem)]
        font-bold
        text-gray-800 dark:text-white
        mb-4
        flex items-center gap-2
      "
      >
        <span className="text-blue-500 dark:text-blue-400">💬</span>
        Welcome to the{" "}
        <span className="text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-lg">
          {roomId}
        </span>{" "}
        room!
      </h2>

      <div className="space-y-2">
        <label
          className="
          block
          text-sm sm:text-base
          font-medium
          text-gray-700 dark:text-gray-300
        "
        >
          Type your message:
        </label>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Start typing..."
          className="
            w-full
            px-4 py-3 sm:px-5 sm:py-4
            text-sm sm:text-base
            bg-gray-50 dark:bg-gray-900
            text-gray-900 dark:text-gray-100
            placeholder-gray-400 dark:placeholder-gray-500
            border border-gray-300 dark:border-gray-600
            rounded-lg
            focus:outline-none focus:ring-2
            focus:ring-blue-500 dark:focus:ring-blue-400
            focus:border-transparent
            transition-all duration-200
          "
        />

        {/* Character count */}
        <div
          className="
          text-right
          text-xs sm:text-sm
          text-gray-500 dark:text-gray-400
        "
        >
          {message.length} character{message.length !== 1 ? "s" : ""}
        </div>
      </div>

      {/* Connection Status */}
      <div
        className="
        mt-4
        flex items-center gap-2
        text-xs sm:text-sm
        text-gray-500 dark:text-gray-400
        p-2
        bg-gray-50 dark:bg-gray-900/50
        rounded-lg
      "
      >
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
        Connected to {roomId} room • Type without reconnecting
      </div>
    </div>
  );
}

export default function FixReconectingOnEveryKeyStroke() {
  const [roomId, setRoomId] = useState("general");

  return (
    <div
      className="
      min-h-fit h-auto max-h-full
      w-full max-w-4xl mx-auto
      p-5
      bg-gradient-to-br from-gray-50 to-gray-100
      dark:from-gray-900 dark:to-gray-800
      text-gray-900 dark:text-gray-100
      rounded-2xl shadow-xl dark:shadow-gray-900/50
      transition-all duration-300
      my-6 md:my-8 lg:my-10
    "
    >
      {/* Header Section */}
      <div
        className="
        text-center mb-8 md:mb-10 lg:mb-12
        pb-4 md:pb-5 lg:pb-6
        border-b-2 border-gray-300 dark:border-gray-700
      "
      >
        <h1
          className="
          text-[clamp(1.5rem,5vw,3.5rem)]
          font-bold
          text-gray-800 dark:text-white
          mb-3
          flex flex-wrap items-center justify-center gap-x-2 gap-y-1
        "
        >
          <span className="text-blue-500 dark:text-blue-400">🔄</span>
          <span>Fix</span>
          <span>Reconnecting</span>
          <span>on</span>
          <span>Every</span>
          <span>Key</span>
          <span>Stroke</span>
        </h1>
        <p
          className="
          text-[clamp(0.75rem,2.5vw,1.125rem)]
          text-gray-600 dark:text-gray-400
        "
        >
          useEffect dependency array • Only reconnect when room changes
        </p>
      </div>

      {/* Stats Cards */}
      <div
        className="
        grid grid-cols-2 sm:grid-cols-4
        gap-2 sm:gap-4
        mb-8 md:mb-10 lg:mb-12
      "
      >
        <StatCard icon="🔄" label="Reconnects" value="Room Only" color="blue" />
        <StatCard icon="📦" label="useEffect" value="[roomId]" color="green" />
        <StatCard
          icon="⚡"
          label="Current Room"
          value={roomId}
          color="purple"
        />
        <StatCard
          icon="🎯"
          label="Key Stroke"
          value="No Reconnect"
          color="yellow"
        />
      </div>

      {/* Room Selector */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full max-w-md mx-auto
        mb-8 md:mb-10 lg:mb-12
        p-4 sm:p-6
        bg-white dark:bg-gray-800
        rounded-xl
        border border-gray-200 dark:border-gray-700
        shadow-lg
      "
      >
        <label
          className="
          block
          text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
          font-medium
          text-gray-700 dark:text-gray-300
          mb-3
          flex items-center gap-2
        "
        >
          <span className="text-blue-500 dark:text-blue-400">🎯</span>
          Choose your chat room:
        </label>
        <select
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          className="
            w-full
            px-4 py-3 sm:px-5 sm:py-4
            text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
            bg-gray-50 dark:bg-gray-900
            text-gray-900 dark:text-gray-100
            border border-gray-300 dark:border-gray-600
            rounded-lg
            focus:outline-none focus:ring-2
            focus:ring-blue-500 dark:focus:ring-blue-400
            focus:border-transparent
            transition-all duration-200
            cursor-pointer
          "
        >
          <option value="general">🌐 General Chat</option>
          <option value="travel">✈️ Travel Talk</option>
          <option value="music">🎵 Music Lovers</option>
        </select>

        {/* Room Info */}
        <div
          className="
          mt-3
          flex items-center gap-2
          text-xs sm:text-sm
          text-gray-500 dark:text-gray-400
        "
        >
          <span
            className={`
            w-2 h-2 rounded-full
            ${
              roomId === "general"
                ? "bg-blue-500"
                : roomId === "travel"
                  ? "bg-green-500"
                  : "bg-purple-500"
            }
            animate-pulse
          `}
          ></span>
          Active room: {roomId}
        </div>
      </div>

      {/* Chat Room Component */}
      <ChatRoom roomId={roomId} />

      {/* How It Works Section */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full
        mt-8 md:mt-10 lg:mt-12
        p-4 sm:p-6
        bg-white dark:bg-gray-800
        rounded-xl
        border border-gray-200 dark:border-gray-700
        shadow-lg
      "
      >
        <h3
          className="
          text-[clamp(1rem,3vw,1.5rem)]
          font-semibold
          text-gray-800 dark:text-white
          mb-4
          flex items-center gap-2
        "
        >
          <span className="text-blue-500 dark:text-blue-400">📚</span>
          Why This Works
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Before - Wrong */}
          <div
            className="
            p-4
            bg-red-50 dark:bg-red-900/20
            rounded-xl
            border border-red-200 dark:border-red-800
          "
          >
            <h4
              className="
              font-semibold text-red-700 dark:text-red-400
              mb-3
              text-[clamp(0.875rem,2vw,1rem)]
              flex items-center gap-2
            "
            >
              <span>❌</span>
              Before (Wrong)
            </h4>
            <code
              className="
              block
              p-3
              bg-gray-900 dark:bg-gray-950
              rounded-lg
              text-red-400
              font-mono text-[clamp(0.625rem,1.5vw,0.75rem)]
              overflow-x-auto
            "
            >
              useEffect(() ={">"} {"{"}
              {"\n"} // ...
              {"\n}"}); // No dependency array!
            </code>
            <p
              className="
              mt-2
              text-[clamp(0.75rem,1.5vw,0.875rem)]
              text-red-600 dark:text-red-300
            "
            >
              ⚠️ Reconnects on EVERY render (including key strokes!)
            </p>
          </div>

          {/* After - Correct */}
          <div
            className="
            p-4
            bg-green-50 dark:bg-green-900/20
            rounded-xl
            border border-green-200 dark:border-green-800
          "
          >
            <h4
              className="
              font-semibold text-green-700 dark:text-green-400
              mb-3
              text-[clamp(0.875rem,2vw,1rem)]
              flex items-center gap-2
            "
            >
              <span>✅</span>
              After (Correct)
            </h4>
            <code
              className="
              block
              p-3
              bg-gray-900 dark:bg-gray-950
              rounded-lg
              text-green-400
              font-mono text-[clamp(0.625rem,1.5vw,0.75rem)]
              overflow-x-auto
            "
            >
              useEffect(() ={">"} {"{"}
              {"\n"} // ...
              {"\n}"}, [roomId]); // ✅ Only when roomId changes
            </code>
            <p
              className="
              mt-2
              text-[clamp(0.75rem,1.5vw,0.875rem)]
              text-green-600 dark:text-green-300
            "
            >
              ✅ Reconnects ONLY when room changes
            </p>
          </div>
        </div>

        {/* Benefits */}
        <div
          className="
          mt-4
          grid grid-cols-1 sm:grid-cols-3
          gap-3
        "
        >
          <BenefitItem
            icon="🎯"
            title="Targeted"
            description="Effect only runs when roomId changes"
          />
          <BenefitItem
            icon="⚡"
            title="Efficient"
            description="No reconnections while typing"
          />
          <BenefitItem
            icon="🛡️"
            title="Stable"
            description="Connection persists during typing"
          />
        </div>

        {/* Console Preview */}
        <div
          className="
          mt-4
          p-3
          bg-gray-900 dark:bg-gray-950
          rounded-lg
          font-mono text-xs sm:text-sm
          text-green-400
        "
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span>Console Output (check the console!):</span>
          </div>
          <div>
            ✅ Connecting to "general" room at https://localhost:1234...
          </div>
          <div className="text-gray-500">(typing... no new connections)</div>
          <div>❌ Disconnected from "general" room</div>
          <div>✅ Connecting to "travel" room at https://localhost:1234...</div>
        </div>
      </div>

      {/* Footer */}
      <div
        className="
        mt-8 md:mt-10 lg:mt-12
        pt-4 md:pt-5 lg:pt-6
        border-t-2 border-gray-300 dark:border-gray-700
        text-center
        text-[clamp(0.75rem,1.5vw,0.875rem)]
        text-gray-500 dark:text-gray-400
      "
      >
        ✨ Fixed: Only reconnects when room changes • Check the console!
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({ icon, label, value, color }) {
  const colorClasses = {
    blue: "text-blue-600 dark:text-blue-400",
    green: "text-green-600 dark:text-green-400",
    purple: "text-purple-600 dark:text-purple-400",
    yellow: "text-yellow-600 dark:text-yellow-400",
    red: "text-red-600 dark:text-red-400",
  };

  return (
    <div
      className="
      p-3 sm:p-5
      bg-white dark:bg-gray-800
      rounded-xl
      border border-gray-200 dark:border-gray-700
      shadow-md
      text-center
      hover:shadow-xl
      transition-all duration-300
      group
    "
    >
      <div
        className="
        text-2xl sm:text-3xl mb-2
        group-hover:scale-110
        transition-transform duration-200
      "
      >
        {icon}
      </div>
      <div
        className="
        text-[clamp(0.625rem,1.5vw,0.75rem)] sm:text-[clamp(0.75rem,2vw,0.875rem)]
        uppercase tracking-wider
        text-gray-500 dark:text-gray-400
      "
      >
        {label}
      </div>
      <div
        className={`
        text-lg sm:text-xl md:text-2xl
        font-bold
        ${colorClasses[color]}
        group-hover:scale-110
        transition-transform duration-200
      `}
      >
        {value}
      </div>
    </div>
  );
}

// Benefit Item Component
function BenefitItem({ icon, title, description }) {
  return (
    <div
      className="
      p-3
      bg-gray-50 dark:bg-gray-900/50
      rounded-lg
      border border-gray-200 dark:border-gray-700
      text-center
      hover:border-blue-300 dark:hover:border-blue-700
      transition-all duration-200
    "
    >
      <div className="text-2xl mb-2">{icon}</div>
      <h4
        className="
        font-semibold
        text-gray-800 dark:text-white
        text-[clamp(0.875rem,2vw,1rem)]
        mb-1
      "
      >
        {title}
      </h4>
      <p
        className="
        text-[clamp(0.75rem,1.5vw,0.875rem)]
        text-gray-600 dark:text-gray-400
      "
      >
        {description}
      </p>
    </div>
  );
}

function createConnection(serverUrl, roomId) {
  return {
    connect() {
      console.log(
        '✅ Connecting to "' + roomId + '" room at ' + serverUrl + "...",
      );
    },
    disconnect() {
      console.log('❌ Disconnected from "' + roomId + '" room at ' + serverUrl);
    },
  };
}

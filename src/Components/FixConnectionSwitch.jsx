import { useState, useEffect } from "react";

export default function FixConnectionSwitch() {
  const [roomId, setRoomId] = useState("general");
  const [isEncrypted, setIsEncrypted] = useState(false);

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
          <span className="text-blue-500 dark:text-blue-400">🔌</span>
          <span>Fix</span>
          <span>Connection</span>
          <span>Switch</span>
        </h1>
        <p
          className="
          text-[clamp(0.75rem,2.5vw,1.125rem)]
          text-gray-600 dark:text-gray-400
        "
        >
          Effect must depend on createConnection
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
        <StatCard icon="🚪" label="Room" value={roomId} color="blue" />
        <StatCard
          icon="🔐"
          label="Encryption"
          value={isEncrypted ? "ON" : "OFF"}
          color={isEncrypted ? "green" : "red"}
        />
        <StatCard
          icon="🔄"
          label="Connection"
          value={isEncrypted ? "Encrypted" : "Unencrypted"}
          color={isEncrypted ? "purple" : "yellow"}
        />
        <StatCard
          icon="📦"
          label="Fixed"
          value="[roomId, createConnection]"
          color="green"
        />
      </div>

      {/* Controls */}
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
        {/* Room Selector */}
        <div className="mb-6">
          <label
            className="
            block
            text-sm sm:text-base
            font-medium
            text-gray-700 dark:text-gray-300
            mb-2
          "
          >
            Choose your chat room:
          </label>
          <select
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="
              w-full
              px-4 py-3
              text-sm sm:text-base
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
        </div>

        {/* Encryption Toggle */}
        <div>
          <label
            className="
            flex items-center gap-4
            p-3
            bg-gray-50 dark:bg-gray-900/50
            rounded-lg
            border border-gray-200 dark:border-gray-700
            cursor-pointer
            group
          "
          >
            <div className="relative">
              <input
                type="checkbox"
                checked={isEncrypted}
                onChange={(e) => setIsEncrypted(e.target.checked)}
                className="
                  w-5 h-5
                  text-blue-600 dark:text-blue-400
                  bg-white dark:bg-gray-900
                  border-2 border-gray-300 dark:border-gray-600
                  rounded-md
                  focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400
                  focus:ring-offset-2 dark:focus:ring-offset-gray-800
                  cursor-pointer
                  transition-all duration-200
                  group-hover:scale-110
                "
              />
            </div>
            <span
              className="
              text-sm sm:text-base
              font-medium
              text-gray-700 dark:text-gray-300
              group-hover:text-blue-600 dark:group-hover:text-blue-400
              transition-colors duration-200
              flex items-center gap-2
            "
            >
              <span
                className={`
                w-2 h-2 rounded-full
                ${isEncrypted ? "bg-green-500 animate-pulse" : "bg-yellow-500"}
              `}
              ></span>
              Enable encryption
            </span>
          </label>
        </div>
      </div>

      {/* Chat Room Component */}
      <ChatRoom
        roomId={roomId}
        createConnection={
          isEncrypted ? createEncryptedConnection : createUnencryptedConnection
        }
      />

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
          The Fix: Add createConnection to Dependencies
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Before - Bug */}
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
              <span>🐛</span>
              Before (Bug)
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
              {"\n"} const connection = createConnection(roomId);
              {"\n"} connection.connect();
              {"\n"} return () ={">"} connection.disconnect();
              {"\n}"}, [roomId]); // ❌ Missing createConnection!
            </code>
            <p
              className="
              mt-2
              text-[clamp(0.75rem,1.5vw,0.875rem)]
              text-red-600 dark:text-red-300
            "
            >
              Toggling encryption doesn't reconnect
            </p>
          </div>

          {/* After - Fixed */}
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
              After (Fixed)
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
              {"\n"} const connection = createConnection(roomId);
              {"\n"} connection.connect();
              {"\n"} return () ={">"} connection.disconnect();
              {"\n}"}, [roomId, createConnection]); // ✅ Fixed!
            </code>
            <p
              className="
              mt-2
              text-[clamp(0.75rem,1.5vw,0.875rem)]
              text-green-600 dark:text-green-300
            "
            >
              Toggling encryption reconnects immediately
            </p>
          </div>
        </div>

        {/* Visual Timeline */}
        <div
          className="
          mt-4
          p-4
          bg-blue-50 dark:bg-blue-900/20
          rounded-xl
          border border-blue-200 dark:border-blue-800
        "
        >
          <h4
            className="
            font-semibold text-blue-700 dark:text-blue-400
            mb-3
            text-[clamp(0.875rem,2vw,1rem)]
          "
          >
            🔄 What Should Happen:
          </h4>
          <div className="space-y-3">
            <Step
              number="1"
              title="Initial"
              description="Connect to 'general' (unencrypted)"
              status="✅ Connecting to general... (unencrypted)"
            />
            <Step
              number="2"
              title="Toggle encryption ON"
              description="Should reconnect with encryption"
              status="❌ Disconnected from general (unencrypted) → ✅ Connecting to general... (encrypted)"
              isSuccess
            />
            <Step
              number="3"
              title="Change room"
              description="Reconnects with current encryption setting"
              status="❌ Disconnected from general (encrypted) → ✅ Connecting to travel... (encrypted)"
              isSuccess
            />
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
            title="Immediate"
            description="Encryption toggles reconnect immediately"
          />
          <BenefitItem
            icon="🔄"
            title="Correct"
            description="Connection always matches encryption setting"
          />
          <BenefitItem
            icon="📦"
            title="Complete"
            description="All dependencies are in the array"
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
          <div>✅ Connecting to "general"... (unencrypted)</div>
          <div className="text-yellow-400">[Toggle encryption ON]</div>
          <div>❌ Disconnected from "general" (unencrypted)</div>
          <div>✅ 🔐 Connecting to "general"... (encrypted)</div>
          <div className="text-yellow-400">[Change room to travel]</div>
          <div>❌ 🔐 Disconnected from "general" (encrypted)</div>
          <div>✅ 🔐 Connecting to "travel"... (encrypted)</div>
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
        ✨ Fixed: Effect now depends on both roomId and createConnection
      </div>
    </div>
  );
}

function ChatRoom({ roomId, createConnection }) {
  // ✅ Fixed: Added createConnection to dependencies
  useEffect(() => {
    const connection = createConnection(roomId);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId, createConnection]);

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
      text-center
    "
    >
      <h2
        className="
        text-[clamp(1.25rem,3vw,2rem)]
        font-bold
        text-gray-800 dark:text-white
        flex items-center justify-center gap-2
      "
      >
        <span
          className={`
          ${
            createConnection === createEncryptedConnection
              ? "text-purple-500 dark:text-purple-400"
              : "text-blue-500 dark:text-blue-400"
          }
        `}
        >
          {createConnection === createEncryptedConnection ? "🔐" : "🌐"}
        </span>
        Welcome to the {roomId} room!
      </h2>
      <p
        className="
        mt-2
        text-xs sm:text-sm
        text-gray-500 dark:text-gray-400
      "
      >
        {createConnection === createEncryptedConnection
          ? "🔒 End-to-end encrypted"
          : "📡 Standard connection"}
      </p>
    </div>
  );
}

// Stat Card Component
function StatCard({ icon, label, value, color }) {
  const colorClasses = {
    blue: "text-blue-600 dark:text-blue-400",
    green: "text-green-600 dark:text-green-400",
    red: "text-red-600 dark:text-red-400",
    purple: "text-purple-600 dark:text-purple-400",
    yellow: "text-yellow-600 dark:text-yellow-400",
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

// Step Component
function Step({ number, title, description, status, isSuccess }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className={`
        w-6 h-6 rounded-full
        ${isSuccess ? "bg-green-100 dark:bg-green-900/30" : "bg-blue-100 dark:bg-blue-900/30"}
        flex items-center justify-center
        flex-shrink-0
        ${isSuccess ? "text-green-700 dark:text-green-300" : "text-blue-700 dark:text-blue-300"}
        font-bold text-sm
      `}
      >
        {number}
      </div>
      <div className="flex-1">
        <div>
          <span className="font-semibold text-gray-800 dark:text-white">
            {title}:
          </span>
          <span className="ml-2 text-gray-600 dark:text-gray-400">
            {description}
          </span>
        </div>
        {status && (
          <div
            className="
            mt-1
            text-xs
            font-mono
            ${isSuccess ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-500'}
          "
          >
            {status}
          </div>
        )}
      </div>
    </div>
  );
}

function createEncryptedConnection(roomId) {
  return {
    connect() {
      console.log('✅ 🔐 Connecting to "' + roomId + '"... (encrypted)');
    },
    disconnect() {
      console.log('❌ 🔐 Disconnected from "' + roomId + '" room (encrypted)');
    },
  };
}

function createUnencryptedConnection(roomId) {
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '"... (unencrypted)');
    },
    disconnect() {
      console.log('❌ Disconnected from "' + roomId + '" room (unencrypted)');
    },
  };
}

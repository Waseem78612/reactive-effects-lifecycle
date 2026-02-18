import { useState, useEffect } from "react";

export default function SwitchSyncronizationOnAndOf() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [canMove, setCanMove] = useState(true);

  useEffect(() => {
    function handleMove(e) {
      setPosition({ x: e.clientX, y: e.clientY });
    }

    // ✅ Only add listener if canMove is true
    if (canMove) {
      window.addEventListener("pointermove", handleMove);
    } else {
      window.removeEventListener("pointermove", handleMove);
    }

    // ✅ Cleanup function removes listener
    return () => {
      window.removeEventListener("pointermove", handleMove);
    };
  }, [canMove]); // ✅ Re-run when canMove changes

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
      relative
      min-h-[400px]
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
          <span className="text-pink-500 dark:text-pink-400">🎯</span>
          <span>Switch</span>
          <span>Synchronization</span>
          <span>On/Off</span>
        </h1>
        <p
          className="
          text-[clamp(0.75rem,2.5vw,1.125rem)]
          text-gray-600 dark:text-gray-400
        "
        >
          Toggle event listener with useEffect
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
        <StatCard
          icon="🎯"
          label="Position X"
          value={position.x}
          color="blue"
        />
        <StatCard
          icon="🎯"
          label="Position Y"
          value={position.y}
          color="green"
        />
        <StatCard
          icon="🔄"
          label="Status"
          value={canMove ? "Moving" : "Stopped"}
          color={canMove ? "green" : "red"}
        />
        <StatCard
          icon="📦"
          label="useEffect"
          value="[canMove]"
          color="purple"
        />
      </div>

      {/* Control Panel */}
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
        relative z-10
      "
      >
        <label
          className="
          flex items-center gap-4
          p-3 sm:p-4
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
              checked={canMove}
              onChange={(e) => setCanMove(e.target.checked)}
              className="
                w-5 h-5 sm:w-6 sm:h-6
                text-pink-600 dark:text-pink-400
                bg-white dark:bg-gray-900
                border-2 border-gray-300 dark:border-gray-600
                rounded-md
                focus:ring-2 focus:ring-pink-500 dark:focus:ring-pink-400
                focus:ring-offset-2 dark:focus:ring-offset-gray-800
                cursor-pointer
                transition-all duration-200
                group-hover:scale-110
              "
            />
          </div>
          <span
            className="
            text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
            font-medium
            text-gray-700 dark:text-gray-300
            group-hover:text-pink-600 dark:group-hover:text-pink-400
            transition-colors duration-200
            flex items-center gap-2
          "
          >
            <span
              className={`
              w-2 h-2 rounded-full
              ${canMove ? "bg-green-500 animate-pulse" : "bg-red-500"}
            `}
            ></span>
            The dot is {canMove ? "allowed" : "not allowed"} to move
          </span>
        </label>

        {/* Instruction */}
        <div
          className="
          mt-4
          p-3
          bg-blue-50 dark:bg-blue-900/20
          rounded-lg
          border border-blue-200 dark:border-blue-800
          text-xs sm:text-sm
          text-blue-700 dark:text-blue-300
          flex items-start gap-2
        "
        >
          <span className="text-lg">💡</span>
          <div>
            <strong>Try it:</strong> Uncheck the box to stop the dot. Check it
            to let it move again.
          </div>
        </div>
      </div>

      {/* Preview Area Label */}
      <div
        className="
        text-center mb-2
        text-xs sm:text-sm
        text-gray-500 dark:text-gray-400
      "
      >
        Move your mouse here → (dot follows {canMove ? "✓" : "✗"})
      </div>

      {/* Pink Dot */}
      <div
        style={{
          position: "absolute",
          backgroundColor: canMove ? "#ec4899" : "#9ca3af",
          borderRadius: "50%",
          opacity: canMove ? 0.8 : 0.4,
          transform: `translate(${position.x}px, ${position.y}px)`,
          pointerEvents: "none",
          left: -20,
          top: -20,
          width: 40,
          height: 40,
          transition: canMove ? "none" : "all 0.3s ease",
          boxShadow: canMove ? "0 0 20px #ec4899" : "none",
          zIndex: 20,
        }}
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
          <span className="text-pink-500 dark:text-pink-400">📚</span>
          How It Works
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Code Explanation */}
          <div
            className="
            p-4
            bg-pink-50 dark:bg-pink-900/20
            rounded-xl
            border border-pink-200 dark:border-pink-800
          "
          >
            <h4
              className="
              font-semibold text-pink-700 dark:text-pink-400
              mb-3
              text-[clamp(0.875rem,2vw,1rem)]
              flex items-center gap-2
            "
            >
              <span>🎯</span>
              The Effect
            </h4>
            <code
              className="
              block
              p-3
              bg-gray-900 dark:bg-gray-950
              rounded-lg
              text-pink-400
              font-mono text-[clamp(0.625rem,1.5vw,0.75rem)]
              overflow-x-auto
            "
            >
              useEffect(() ={">"} {"{"}
              {"\n"} function handleMove(e) {"{"}
              {"\n"} setPosition({"{"}x: e.clientX, y: e.clientY{"}"});
              {"\n"} {"}"}
              {"\n"}
              {"\n"} if (canMove) {"{"}
              {"\n"} window.addEventListener('pointermove', handleMove);
              {"\n"} {"}"} else {"{"}
              {"\n"} window.removeEventListener('pointermove', handleMove);
              {"\n"} {"}"}
              {"\n"}
              {"\n"} return () ={">"} window.removeEventListener('pointermove',
              handleMove);
              {"\n}"}, [canMove]);
            </code>
          </div>

          {/* Behavior Explanation */}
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
              <span>🔄</span>
              Behavior
            </h4>
            <ul
              className="
              space-y-2
              text-[clamp(0.75rem,1.5vw,0.875rem)]
              text-gray-600 dark:text-gray-300
            "
            >
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>
                  <strong>Checked (true):</strong> Listener active, dot follows
                  mouse
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500">✗</span>
                <span>
                  <strong>Unchecked (false):</strong> Listener removed, dot
                  stops
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">↻</span>
                <span>Effect re-runs when canMove changes</span>
              </li>
            </ul>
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
            title="Synchronized"
            description="Dot movement matches checkbox state"
          />
          <BenefitItem
            icon="⚡"
            title="Cleanup"
            description="Listener removed when canMove is false"
          />
          <BenefitItem
            icon="🛡️"
            title="Efficient"
            description="No memory leaks, proper cleanup"
          />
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
        ✨ Toggle synchronization • Event listener controlled by canMove state
      </div>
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
    pink: "text-pink-600 dark:text-pink-400",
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
        {typeof value === "number" ? value : value}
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
      hover:border-pink-300 dark:hover:border-pink-700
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

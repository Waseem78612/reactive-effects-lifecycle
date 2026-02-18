import { useState, useEffect } from "react";

export default function PapulateChainOfSelectBoxes() {
  const [planetList, setPlanetList] = useState([]);
  const [planetId, setPlanetId] = useState("");
  const [placeList, setPlaceList] = useState([]);
  const [placeId, setPlaceId] = useState("");

  // Fetch planets on mount
  useEffect(() => {
    let ignore = false;
    fetchData("/planets").then((result) => {
      if (!ignore) {
        console.log("Fetched a list of planets.");
        setPlanetList(result);
        setPlanetId(result[0]?.id || ""); // Select the first planet
      }
    });
    return () => {
      ignore = true;
    };
  }, []);

  // ✅ Fetch places whenever planetId changes
  useEffect(() => {
    if (!planetId) return; // Don't fetch if no planet selected

    let ignore = false;
    setPlaceId(""); // Reset place selection when planet changes

    fetchData(`/planets/${planetId}/places`).then((result) => {
      if (!ignore) {
        console.log(`Fetched places for planet ${planetId}`);
        setPlaceList(result);
        setPlaceId(result[0]?.id || ""); // Select the first place
      }
    });

    return () => {
      ignore = true;
    };
  }, [planetId]); // ✅ Re-run when planetId changes

  return (
    <div
      className="
      min-h-fit h-auto max-h-full
      w-full max-w-2xl mx-auto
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
          <span className="text-blue-500 dark:text-blue-400">🌍</span>
          <span>Planet</span>
          <span>Explorer</span>
        </h1>
        <p
          className="
          text-[clamp(0.75rem,2.5vw,1.125rem)]
          text-gray-600 dark:text-gray-400
        "
        >
          Chain of select boxes • Places update when planet changes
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
          icon="🪐"
          label="Planets"
          value={planetList.length}
          color="blue"
        />
        <StatCard
          icon="📍"
          label="Places"
          value={placeList.length}
          color="green"
        />
        <StatCard
          icon="🎯"
          label="Selected Planet"
          value={planetId || "None"}
          color="purple"
        />
        <StatCard
          icon="📌"
          label="Selected Place"
          value={placeId || "None"}
          color="yellow"
        />
      </div>

      {/* Selection Controls */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full
        mb-8 md:mb-10 lg:mb-12
        p-4 sm:p-6
        bg-white dark:bg-gray-800
        rounded-xl
        border border-gray-200 dark:border-gray-700
        shadow-lg
      "
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Planet Selector */}
          <div className="space-y-3">
            <label
              className="
              block
              text-sm sm:text-base
              font-medium
              text-gray-700 dark:text-gray-300
              flex items-center gap-2
            "
            >
              <span className="text-2xl">🪐</span>
              Pick a planet:
            </label>
            <select
              value={planetId}
              onChange={(e) => setPlanetId(e.target.value)}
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
              {planetList.map((planet) => (
                <option key={planet.id} value={planet.id}>
                  {planet.name}
                </option>
              ))}
            </select>

            {/* Planet Status */}
            {planetId && (
              <div
                className="
                flex items-center gap-2
                text-xs sm:text-sm
                text-gray-500 dark:text-gray-400
              "
              >
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Selected: {planetList.find((p) => p.id === planetId)?.name}
              </div>
            )}
          </div>

          {/* Place Selector */}
          <div className="space-y-3">
            <label
              className="
              block
              text-sm sm:text-base
              font-medium
              text-gray-700 dark:text-gray-300
              flex items-center gap-2
            "
            >
              <span className="text-2xl">📍</span>
              Pick a place:
            </label>
            <select
              value={placeId}
              onChange={(e) => setPlaceId(e.target.value)}
              disabled={!planetId || placeList.length === 0}
              className={`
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
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
            >
              {placeList.map((place) => (
                <option key={place.id} value={place.id}>
                  {place.name}
                </option>
              ))}
            </select>

            {/* Place Status */}
            {placeId && (
              <div
                className="
                flex items-center gap-2
                text-xs sm:text-sm
                text-gray-500 dark:text-gray-400
              "
              >
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Selected: {placeList.find((p) => p.id === placeId)?.name}
              </div>
            )}
          </div>
        </div>

        {/* Loading/Empty States */}
        {planetId && placeList.length === 0 && (
          <div
            className="
            mt-4
            p-3
            bg-yellow-50 dark:bg-yellow-900/20
            rounded-lg
            border border-yellow-200 dark:border-yellow-800
            text-xs sm:text-sm
            text-yellow-700 dark:text-yellow-300
            flex items-center gap-2
          "
          >
            <span className="text-lg">⏳</span>
            Loading places for {planetList.find((p) => p.id === planetId)?.name}
            ...
          </div>
        )}
      </div>

      {/* Destination Summary */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full
        mb-8 md:mb-10 lg:mb-12
        p-4 sm:p-6
        bg-gradient-to-r from-blue-50 to-purple-50
        dark:from-gray-800 dark:to-gray-900
        rounded-xl
        border border-blue-200 dark:border-blue-800
        shadow-lg
      "
      >
        <h3
          className="
          text-[clamp(1rem,2.5vw,1.5rem)]
          font-semibold
          text-gray-800 dark:text-white
          mb-4
          flex items-center gap-2
        "
        >
          <span className="text-blue-500 dark:text-blue-400">🎯</span>
          Your Destination
        </h3>

        <div
          className="
          grid grid-cols-1 sm:grid-cols-2
          gap-4
        "
        >
          <div
            className="
            p-3
            bg-white dark:bg-gray-800
            rounded-lg
            border border-gray-200 dark:border-gray-700
          "
          >
            <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
              Planet
            </div>
            <div
              className="
              text-lg sm:text-xl font-bold
              text-blue-600 dark:text-blue-400
            "
            >
              {planetId
                ? planetList.find((p) => p.id === planetId)?.name
                : "Not selected"}
            </div>
          </div>

          <div
            className="
            p-3
            bg-white dark:bg-gray-800
            rounded-lg
            border border-gray-200 dark:border-gray-700
          "
          >
            <div className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
              Place
            </div>
            <div
              className="
              text-lg sm:text-xl font-bold
              text-purple-600 dark:text-purple-400
            "
            >
              {placeId
                ? placeList.find((p) => p.id === placeId)?.name
                : "Not selected"}
            </div>
          </div>
        </div>

        <hr className="my-4 border-gray-200 dark:border-gray-700" />

        <p
          className="
          text-[clamp(0.875rem,2vw,1rem)]
          text-gray-700 dark:text-gray-300
          text-center
        "
        >
          You are going to:{" "}
          <span className="font-bold text-purple-600 dark:text-purple-400">
            {placeId ? placeList.find((p) => p.id === placeId)?.name : "???"}
          </span>{" "}
          on{" "}
          <span className="font-bold text-blue-600 dark:text-blue-400">
            {planetId ? planetList.find((p) => p.id === planetId)?.name : "???"}
          </span>
        </p>
      </div>

      {/* How It Works Section */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full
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
          How It Works
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Effect - Fetch Planets */}
          <div
            className="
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
              flex items-center gap-2
            "
            >
              <span>1️⃣</span>
              Fetch Planets (on mount)
            </h4>
            <code
              className="
              block
              p-3
              bg-gray-900 dark:bg-gray-950
              rounded-lg
              text-blue-400
              font-mono text-[clamp(0.625rem,1.5vw,0.75rem)]
              overflow-x-auto
            "
            >
              useEffect(() ={">"} {"{"}
              {"\n"} fetchData('/planets').then(setPlanetList);
              {"\n}"}, []);
            </code>
          </div>

          {/* Second Effect - Fetch Places */}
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
              <span>2️⃣</span>
              Fetch Places (when planet changes)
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
              {"\n"} fetchData(`/planets/${"{"}planetId{"}"}/places`)
              {"\n"} .then(setPlaceList);
              {"\n}"}, [planetId]);
            </code>
          </div>
        </div>

        {/* Flow Diagram */}
        <div
          className="
          mt-4
          p-4
          bg-purple-50 dark:bg-purple-900/20
          rounded-xl
          border border-purple-200 dark:border-purple-800
        "
        >
          <h4
            className="
            font-semibold text-purple-700 dark:text-purple-400
            mb-3
            text-[clamp(0.875rem,2vw,1rem)]
          "
          >
            🔄 Data Flow:
          </h4>
          <div className="space-y-2 text-[clamp(0.75rem,1.5vw,0.875rem)]">
            <FlowStep
              number="1"
              description="Component mounts → fetch planets"
            />
            <FlowStep
              number="2"
              description="Planets loaded → setPlanetList, select first planet"
            />
            <FlowStep
              number="3"
              description="planetId changes → fetch places for that planet"
            />
            <FlowStep
              number="4"
              description="Places loaded → setPlaceList, select first place"
            />
          </div>
        </div>

        {/* Key Points */}
        <div
          className="
          mt-4
          grid grid-cols-1 sm:grid-cols-2
          gap-3
        "
        >
          <div
            className="
            p-3
            bg-green-50 dark:bg-green-900/20
            rounded-lg
            border border-green-200 dark:border-green-800
          "
          >
            <h5
              className="
              font-semibold text-green-700 dark:text-green-400
              mb-2
              text-[clamp(0.75rem,1.5vw,0.875rem)]
            "
            >
              ✅ Working Features
            </h5>
            <ul className="space-y-1 text-[clamp(0.625rem,1.2vw,0.75rem)] text-gray-600 dark:text-gray-400">
              <li>• Planets load on mount</li>
              <li>• Places load when planet changes</li>
              <li>• Place selection resets on planet change</li>
              <li>• Cleanup prevents memory leaks</li>
            </ul>
          </div>
          <div
            className="
            p-3
            bg-yellow-50 dark:bg-yellow-900/20
            rounded-lg
            border border-yellow-200 dark:border-yellow-800
          "
          >
            <h5
              className="
              font-semibold text-yellow-700 dark:text-yellow-400
              mb-2
              text-[clamp(0.75rem,1.5vw,0.875rem)]
            "
            >
              ⚠️ Edge Cases Handled
            </h5>
            <ul className="space-y-1 text-[clamp(0.625rem,1.2vw,0.75rem)] text-gray-600 dark:text-gray-400">
              <li>• No planet selected → disable places</li>
              <li>• Race conditions with ignore flag</li>
              <li>• Reset place selection on planet change</li>
            </ul>
          </div>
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
        ✨ Chain of select boxes • Places update when planet changes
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

// Flow Step Component
function FlowStep({ number, description }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="
        w-5 h-5
        bg-purple-100 dark:bg-purple-900/30
        rounded-full
        flex items-center justify-center
        flex-shrink-0
        text-purple-600 dark:text-purple-400
        font-bold text-xs
      "
      >
        {number}
      </div>
      <span className="text-gray-600 dark:text-gray-400">{description}</span>
    </div>
  );
}

function fetchData(url) {
  if (url === "/planets") {
    return fetchPlanets();
  } else if (url.startsWith("/planets/")) {
    const match = url.match(/^\/planets\/([\w-]+)\/places(\/)?$/);
    if (!match || !match[1] || !match[1].length) {
      throw Error(
        'Expected URL like "/planets/earth/places". Received: "' + url + '".',
      );
    }
    return fetchPlaces(match[1]);
  } else
    throw Error(
      'Expected URL like "/planets" or "/planets/earth/places". Received: "' +
        url +
        '".',
    );
}

async function fetchPlanets() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "earth",
          name: "Earth",
        },
        {
          id: "venus",
          name: "Venus",
        },
        {
          id: "mars",
          name: "Mars",
        },
      ]);
    }, 1000);
  });
}

async function fetchPlaces(planetId) {
  if (typeof planetId !== "string") {
    throw Error(
      "fetchPlaces(planetId) expects a string argument. " +
        "Instead received: " +
        planetId +
        ".",
    );
  }
  return new Promise((resolve) => {
    setTimeout(() => {
      if (planetId === "earth") {
        resolve([
          {
            id: "laos",
            name: "Laos",
          },
          {
            id: "spain",
            name: "Spain",
          },
          {
            id: "vietnam",
            name: "Vietnam",
          },
        ]);
      } else if (planetId === "venus") {
        resolve([
          {
            id: "aurelia",
            name: "Aurelia",
          },
          {
            id: "diana-chasma",
            name: "Diana Chasma",
          },
          {
            id: "kumsong-vallis",
            name: "Kŭmsŏng Vallis",
          },
        ]);
      } else if (planetId === "mars") {
        resolve([
          {
            id: "aluminum-city",
            name: "Aluminum City",
          },
          {
            id: "new-new-york",
            name: "New New York",
          },
          {
            id: "vishniac",
            name: "Vishniac",
          },
        ]);
      } else throw Error("Unknown planet ID: " + planetId);
    }, 1000);
  });
}

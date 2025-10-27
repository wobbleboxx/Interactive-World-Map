
import React, { useState, useEffect, useMemo, useRef } from 'react';

// Declare global variables from CDN scripts for TypeScript
// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare const d3: any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare const topojson: any;

const TOPOJSON_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

interface TooltipState {
  name: string;
  x: number;
  y: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type GeoJsonFeature = any;

const WorldMap: React.FC = () => {
  const [geographies, setGeographies] = useState<GeoJsonFeature[]>([]);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [clickedCountries, setClickedCountries] = useState<Set<string>>(new Set());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    d3.json(TOPOJSON_URL).then((worldAtlas: any) => {
      if (worldAtlas) {
        const countries = topojson.feature(worldAtlas, worldAtlas.objects.countries);
        setGeographies(countries.features);
      }
    }).catch((err: Error) => console.error("Error loading or parsing data:", err));
  }, []);

  const { pathGenerator, graticule, sphere } = useMemo(() => {
    const width = 1000;
    const height = 600;
    const projection = d3.geoMercator()
      .scale(150)
      .center([0, 20])
      .translate([width / 2, height / 2]);

    const pathGen = d3.geoPath().projection(projection);
    const grat = d3.geoGraticule10();
    const sph = { type: 'Sphere' };

    return { pathGenerator: pathGen, graticule: grat, sphere: sph };
  }, []);

  const handleMouseEnter = (event: React.MouseEvent<SVGPathElement>, geo: GeoJsonFeature) => {
    if (!containerRef.current) return;
    const { left, top } = containerRef.current.getBoundingClientRect();
    setTooltip({
      name: geo.properties.name,
      x: event.clientX - left,
      y: event.clientY - top
    });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  const handleClick = (geo: GeoJsonFeature) => {
    const countryId = geo.id;
    setClickedCountries(prev => {
      const newSet = new Set(prev);
      if (newSet.has(countryId)) {
        newSet.delete(countryId);
      } else {
        newSet.add(countryId);
      }
      return newSet;
    });
  };

  return (
    <div ref={containerRef} className="relative w-full h-full bg-gray-800">
      <svg viewBox="0 0 1000 600" className="w-full h-full cursor-pointer">
        <g className="map-g">
          <path
            d={pathGenerator(sphere) || ''}
            className="fill-blue-900/30 stroke-blue-300/50 stroke-1"
          />
          <path
            d={pathGenerator(graticule) || ''}
            className="fill-none stroke-white/10 stroke-[0.5px]"
          />
          {geographies.map((geo) => {
            const isClicked = clickedCountries.has(geo.id);
            return (
              <path
                key={geo.id}
                d={pathGenerator(geo) || ''}
                className={`
                  transition-all duration-200 ease-in-out
                  stroke-gray-900 stroke-[0.5]
                  ${isClicked
                    ? 'fill-teal-400'
                    : 'fill-gray-600 hover:fill-indigo-500'
                  }
                `}
                onMouseEnter={(e) => handleMouseEnter(e, geo)}
                onMouseLeave={handleMouseLeave}
                onClick={() => handleClick(geo)}
              />
            );
          })}
        </g>
      </svg>
      {tooltip && (
        <div
          className="absolute bg-gray-900/80 backdrop-blur-sm text-white text-sm px-3 py-1.5 rounded-md shadow-lg pointer-events-none transform -translate-y-full -translate-x-1/2"
          style={{ left: tooltip.x, top: tooltip.y - 10 }}
        >
          {tooltip.name}
        </div>
      )}
    </div>
  );
};

export default WorldMap;

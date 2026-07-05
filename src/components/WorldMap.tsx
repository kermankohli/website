import { useState, useMemo } from 'react'
import { geoMercator, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import topology from 'world-atlas/countries-50m.json'
import { PLACES, VISITED_COUNTRIES, LIVED_COUNTRIES, COUNTRY_STATS, continentOf } from '../constants'
import StatBox from './StatBox'

export default function WorldMap() {
  const [hoveredPlace, setHoveredPlace] = useState<string | null>(null)
  const [hoveredCountry, setHoveredCountry] = useState<{ name: string; status: string | null } | null>(null)

  const { paths, project } = useMemo(() => {
    const width = 960
    const height = 500
    const scale = width / (2 * Math.PI)
    const projection = geoMercator()
      .scale(scale)
      .translate([width / 2, height / 2])
    const path = geoPath(projection)

    const collection = feature(
      topology as any,
      (topology as any).objects.countries,
    ) as any

    const visitedSet = new Set(VISITED_COUNTRIES)
    const livedSet = new Set(LIVED_COUNTRIES)

    const countryPaths = collection.features
      .filter((f: any) => f.id != null && f.properties?.name)
      .map((f: any) => {
        const name = f.properties.name
        let status: 'lived' | 'visited' | null = null
        if (livedSet.has(name)) status = 'lived'
        else if (visitedSet.has(name)) status = 'visited'
        return {
          id: String(parseInt(String(f.id), 10)),
          name,
          d: path(f) ?? '',
          status,
        }
      })

    return { paths: countryPaths, project: projection }
  }, [])

  const width = 960
  const height = 500

  const statusLabel = hoveredCountry
    ? hoveredCountry.status
      ? `${hoveredCountry.name} | ${continentOf(hoveredCountry.name)} | ${hoveredCountry.status.toUpperCase()}`
      : `${hoveredCountry.name} | ${continentOf(hoveredCountry.name)} | UNVISITED`
    : 'READY | HOVER A REGION OR CITY'

  return (
    <section id="map">
      <h2>Country Stats</h2>
      <div className="map-stats-grid">
        <StatBox num={COUNTRY_STATS.lived} label="LIVED" sub={`${COUNTRY_STATS.livedPct}% of 193`} color="#3a7bc8" borderColor="#1a3a5c" />
        <StatBox num={COUNTRY_STATS.visited} label="VISITED" sub={`${COUNTRY_STATS.visitedPct}% of 193`} color="#3a9d5a" borderColor="#1a4d2e" />
        <StatBox num={`${COUNTRY_STATS.totalPct}%`} label="COVERAGE" sub="of 193 countries" />
        <StatBox num={`${COUNTRY_STATS.totalContinents}/7`} label="CONTINENTS" sub={`${COUNTRY_STATS.continentsPct}% coverage`} />
        <StatBox num={COUNTRY_STATS.cities} label="CITIES" sub="across all trips" />
      </div>
      <div className="map-panel">
        <div className="map-toolbar">
          <span className={`map-toolbar-status ${hoveredCountry?.status ?? (hoveredCountry ? 'unvisited' : 'ready')}`}>
            {statusLabel}
          </span>
        </div>
        <div className="map-wrapper">
          <div className="map-container">
            <svg viewBox={`0 0 ${width} ${height}`} className="world-map">
              <g>
                {paths.map((p: any) => (
                  <path
                    key={p.id}
                    d={p.d}
                    className={`map-country${p.status ? ` map-country-${p.status}` : ''}`}
                    onMouseEnter={() => setHoveredCountry({ name: p.name, status: p.status })}
                    onMouseLeave={() => setHoveredCountry(null)}
                  />
                ))}
              </g>
              {PLACES.map((place) => {
                const point = project(place.coordinates)
                if (!point) return null
                const [x, y] = point
                const isHovered = hoveredPlace === place.city
                return (
                  <g
                    key={place.city}
                    className="map-marker"
                    onMouseEnter={() => setHoveredPlace(place.city)}
                    onMouseLeave={() => setHoveredPlace(null)}
                  >
                    <circle cx={x} cy={y} r={isHovered ? 3.5 : 2} className={`map-dot map-dot-${place.type}`} />
                    <circle cx={x} cy={y} r={6} className={`map-dot-pulse map-dot-${place.type}`}>
                      <animate attributeName="r" from="2" to="9" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
                    </circle>
                    {isHovered && (() => {
                      const label = `${place.city} — ${place.type}`
                      const w = label.length * 3.8 + 10
                      const flip = x + 6 + w > width
                      const rx = flip ? x - w - 6 : x + 6
                      return (
                        <g>
                          <rect
                            x={rx}
                            y={y - 8}
                            width={w}
                            height={11}
                            rx={1}
                            className="map-tooltip-bg"
                          />
                          <text x={rx + 3} y={y} className="map-tooltip-text">
                            {label}
                          </text>
                        </g>
                      )
                    })()}
                  </g>
                )
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

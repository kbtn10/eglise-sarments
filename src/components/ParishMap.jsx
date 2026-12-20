"use client"

import { useEffect, useEffectEvent, useRef, useState } from "react"
import { Maximize } from "lucide-react"
import "leaflet/dist/leaflet.css"
import "./parish-map.css"

export default function ParishMap({ churches, selected, onSelect }) {
  const container = useRef(null)
  const [map, setMap] = useState(null)
  const [failed, setFailed] = useState(false)
  const choose = useEffectEvent(index => onSelect(index))

  useEffect(() => {
    const element = container.current
    let cancelled = false
    let view
    let resize

    async function init() {
      const L = await import("leaflet")
      if (cancelled) return

      view = L.map(element, { scrollWheelZoom: false, dragging: !L.Browser.mobile, zoomSnap: 0.25 })
      const bounds = churches.map(church => church.coordinates)
      function fit() {
        view.invalidateSize()
        view.fitBounds(bounds, { padding: [40, 40], animate: false })
      }
      fit()
      resize = new ResizeObserver(fit)
      resize.observe(element)

      const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      })
      let loaded = false
      tiles.on("tileload", () => { loaded = true })
      tiles.on("load", () => { if (!loaded && !cancelled) setFailed(true) })
      tiles.addTo(view)

      const markers = churches.map(({ name, coordinates }, index) => {
        const icon = L.divIcon({ className: "parish-marker", html: String(index + 1), iconSize: [40, 40] })
        const marker = L.marker(coordinates, { icon, title: name }).addTo(view)
        marker.getElement().setAttribute("aria-label", name)
        marker.on("click", () => choose(index))
        marker.on("keydown", event => {
          if (["Enter", " "].includes(event.originalEvent.key)) {
            event.originalEvent.preventDefault()
            choose(index)
          }
        })
        return marker
      })
      setMap({ view, markers, fit })
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      init().catch(() => { if (!cancelled) setFailed(true) })
    }, { rootMargin: "300px" })
    observer.observe(element)

    return () => {
      cancelled = true
      observer.disconnect()
      resize?.disconnect()
      view?.remove()
    }
  }, [churches])

  useEffect(() => {
    if (!map) return
    map.markers.forEach((marker, index) => {
      marker.getElement().setAttribute("aria-pressed", String(index === selected))
      marker.setZIndexOffset(index === selected ? 1000 : 0)
    })
    map.view.panInside(map.markers[selected].getLatLng(), { padding: [35, 35] })
  }, [map, selected])

  return (
    <div className={failed ? "relative isolate" : "relative isolate min-h-72 flex-1 bg-church-100"}>
      <div ref={container} inert={failed} className="absolute inset-0" role="region" aria-label="Carte des paroisses de Forest" />
      {failed ? (
        <p role="status" className="relative z-[1001] bg-church-50 p-6 text-center">
          Carte indisponible. Choisissez une paroisse dans la liste pour accéder à son itinéraire.
        </p>
      ) : map && (
        <button type="button" onClick={map.fit}
          className="absolute right-3 top-3 z-[1001] cursor-pointer rounded-full bg-white px-4 py-3 text-sm font-bold text-church-800 shadow-md">
          <Maximize aria-hidden="true" size={18} className="sm:hidden" />
          <span className="sr-only sm:not-sr-only">Vue d’ensemble</span>
        </button>
      )}
    </div>
  )
}

export function parishDirections(coordinates) {
  return `https://www.google.com/maps/dir/?api=1&destination=${coordinates.join(",")}`
}

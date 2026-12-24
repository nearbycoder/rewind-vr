// Two vanishing points share a horizon at the viewer's eye level.
// Size and height are in native pixels at the closest corner of a plane.
export const horizon = 235
export const corner = 755
export const facade = 750
export const distance = (side = false) => side ? 396 : 966
export const scale = (x, side = false, apex = corner) => 1 - Math.abs(x - apex) / distance(side)
export const heightAt = (x, y, apex = corner) => horizon + (y - horizon) * scale(x, x >= apex, apex)

export function project(picture, surface, origin, side, apex = corner) {
  const direction = side ? 1 : -1
  const width = side ? picture.w - apex : apex + 1
  for (let dx = 0; dx < width; dx++) {
    const x = apex + dx * direction
    const k = scale(x, side, apex)
    if (k <= 0) break
    const u = Math.round(origin + direction * dx / k)
    if (u < 0 || u >= surface.w) break
    const top = Math.max(0, Math.round(horizon * (1 - k)))
    const bottom = Math.min(picture.h, Math.round(horizon + (surface.h - horizon) * k))
    for (let y = top; y < bottom; y++) {
      const v = Math.round(horizon + (y - horizon) / k)
      const color = surface.data[v * surface.w + u]
      if (color >= 0) picture.data[y * picture.w + x] = color
    }
  }
}

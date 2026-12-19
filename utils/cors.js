const getAllowedOrigins = () => new Set([
  process.env.USER_URL,
  process.env.ORGANIZER_URL,
  process.env.ADMIN_URL,
  process.env.CLIENT_URL,
]
  .filter(Boolean)
  .flatMap((value) => value.split(','))
  .map((value) => value.trim().replace(/\/$/, ''))
  .filter(Boolean))

export const isAllowedOrigin = (origin) => {
  if (!origin) return true
  return getAllowedOrigins().has(origin.replace(/\/$/, ''))
}

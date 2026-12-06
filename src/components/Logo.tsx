type LogoProps = {
  /** Size of the wordmark in px; the mark and spacing scale from it. */
  size?: number
  href?: string
}

/** Precedent mark + wordmark. Colour follows `currentColor`. */
export function Logo({ size = 28, href }: LogoProps) {
  const scale = size / 28
  const content = (
    <>
      <svg
        viewBox="0 0 38.16 29.6"
        width={24.5 * scale}
        height={19 * scale}
        aria-hidden="true"
        style={{ marginTop: 8.1 * scale }}
      >
        <path
          fill="currentColor"
          d="M2.00 0.00 L36.16 0.00 L32.58 6.20 L5.58 6.20Z M2.00 0.00 L9.00 0.00 L22.39 23.20 L19.08 29.60Z M0.00 23.20 L14.29 23.20 L14.29 27.40 L0.00 27.40Z M23.49 23.20 L38.16 23.20 L38.16 27.40 L23.49 27.40Z"
        />
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M12.23 5.60 L32.93 5.60 L26.35 17.00 L18.81 17.00Z M12.58 6.20 L26.38 6.20 L22.57 12.80 L16.39 12.80Z"
        />
      </svg>
      <span className="logo__word" style={{ fontSize: size }}>
        precedent
      </span>
    </>
  )

  const style = { gap: 9.6 * scale }
  return href ? (
    <a href={href} className="logo" style={style} aria-label="Precedent home">
      {content}
    </a>
  ) : (
    <span className="logo" style={style}>
      {content}
    </span>
  )
}

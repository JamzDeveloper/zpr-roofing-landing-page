interface BBBBadgeProps {
  size?: "small" | "medium" | "large"
  className?: string
  priority?: boolean
}

const dimensions = {
  small: { width: 200, height: 42, key: "200-42" },
  medium: { width: 250, height: 52, key: "250-52" },
  large: { width: 293, height: 61, key: "293-61" },
}

export function BBBBadge({ size = "medium", className = "", priority = false }: BBBBadgeProps) {
  const { width, height, key } = dimensions[size]
  const imageSrc = `https://seal-chicago.bbb.org/seals/blue-seal-${key}-bbb-1000129430.png`

  return (
    <a
      href="https://www.bbb.org/us/il/rockford/profile/roofing-contractors/zpr-roofing-0654-1000129430/#sealclick"
      target="_blank"
      rel="nofollow noopener noreferrer"
      className={`inline-block hover:opacity-80 transition-opacity ${className}`}
    >
      <img
        src={imageSrc}
        alt="ZPR Roofing BBB Business Review"
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        style={{ border: 0 }}
        className="h-auto"
      />
    </a>
  )
}

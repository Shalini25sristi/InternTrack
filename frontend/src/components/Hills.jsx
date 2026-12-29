const tones = {
  day: { peaks: '#a9c6b9', snow: '#ffffff', middle: '#6f9f8b', front: '#2f7059', trees: '#1f5f4b' },
  night: { peaks: '#2b705a', snow: '#a9c6b9', middle: '#174c3c', front: '#0f382c', trees: '#0a2a21' },
}

const trees = [40, 78, 110, 236, 262, 470, 500, 538, 716, 748, 965, 990, 1024, 1190, 1222, 1330, 1368, 1404]

// The mountain landscape used on the home, login and page headers. Decoration only.
// "isLow" leaves out the tall peaks, for smaller spaces.
function Hills({ tone = 'day', isLow = false, className = '' }) {
  const colours = tones[tone]

  return (
    <svg
      aria-hidden="true"
      viewBox={isLow ? '0 235 1440 165' : '0 0 1440 400'}
      preserveAspectRatio="xMidYMax slice"
      className={`absolute inset-x-0 bottom-0 h-auto w-full ${className}`}
    >
      {!isLow && (
        <>
          <path
            fill={colours.peaks}
            d="M0 260 120 180l80 42L330 88l94 86 96-62 122 120 118-112L880 38l122 116 98-66 130 112 100-58 110 70v188H0Z"
          />
          <path
            fill={colours.snow}
            d="m330 88-44 46 24-6 18 14 20-16 28 10ZM880 38l-54 38 28-4 20 20 26-18 34 16ZM1100 88l-38 26 22-2 16 14 18-12 26 12ZM520 112l-34 22 20 0 16 12 14-10 18 9Z"
          />
        </>
      )}
      <path fill={colours.middle} d="M0 296c160-76 260-46 400-8s260-62 400-20 280-62 420-10 160 10 220-18v160H0Z" />
      <path fill={colours.front} d="M0 344c200-46 380-6 560-14s340-34 540 0 260-6 340-30v100H0Z" />
      <g fill={colours.trees}>
        {trees.map((x, index) => {
          const size = 34 + (index % 3) * 9
          return <path key={x} d={`M${x} ${362 - size}l${size / 4} ${size}h-${size / 2}Z`} />
        })}
      </g>
    </svg>
  )
}

export default Hills

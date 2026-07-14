import { useState } from 'react'

/**
 * Placeholder-friendly image. Owner can swap the `src` for their own photo.
 * If the remote image fails to load, it degrades to a neutral gradient tile
 * so the layout never shows a broken-image icon.
 */
const FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
       <defs>
         <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
           <stop offset="0" stop-color="#eef1f6"/>
           <stop offset="1" stop-color="#dfe3ea"/>
         </linearGradient>
       </defs>
       <rect width="800" height="600" fill="url(#g)"/>
       <text x="50%" y="50%" fill="#9195a0" font-family="sans-serif"
         font-size="26" text-anchor="middle" dominant-baseline="middle">
         Image slot
       </text>
     </svg>`
  )

type Props = React.ImgHTMLAttributes<HTMLImageElement> & { src: string }

export default function Img({ src, alt = '', ...rest }: Props) {
  const [current, setCurrent] = useState(src)
  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      onError={() => current !== FALLBACK && setCurrent(FALLBACK)}
      {...rest}
    />
  )
}

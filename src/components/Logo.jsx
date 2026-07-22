import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="group block w-[9.5rem] sm:w-[12rem]" aria-label="Deca Microns home">
      <img
        src="/deca-microns-logo.jpeg"
        alt="Deca Microns logo"
        className={`h-auto w-full object-contain mix-blend-multiply ${light ? 'brightness-0 invert' : ''}`}
      />
    </Link>
  )
}

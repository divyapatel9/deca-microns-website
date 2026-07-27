import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="group block w-[10.5rem] sm:w-[13rem]" aria-label="Deca Microns home">
      <img
        src="/deca-microns-logo.png"
        alt="Deca Microns logo"
        className={`h-auto w-full object-contain ${light ? 'brightness-0 invert' : ''}`}
      />
    </Link>
  )
}

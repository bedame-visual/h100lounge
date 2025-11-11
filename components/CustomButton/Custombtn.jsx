import Link from 'next/link'
import './Custombtn.css'

const Custombtn = ({text, styles, type, href, children}) => {
  return (
    type === 'link' ? (
        // <!-- From Uiverse.io by adeladel522 --> 
      <Link href={href} className={`button max-w-50 font-semibold flex items-center justify-center rounded-full ${styles}`}>
        {text}
        <span>
          {children}
        </span>
      </Link>
    ) : 
    // <!-- From Uiverse.io by adeladel522 --> 
    <button className={`button font-semibold flex items-center justify-center rounded-full ${styles}`}>
    {text}
    <span>
        {children}
    </span>
    </button>
  )
}

export default Custombtn
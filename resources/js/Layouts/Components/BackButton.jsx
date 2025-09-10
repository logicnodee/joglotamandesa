import { Link } from "@inertiajs/react"

const BackButton = ({link}) => {
  return (
    <Link href={route(link)} className="text-xs font-regular hover:text-redbrown py-1.5 px-4 hover:bg-redbrown/20 bg-redbrown text-white transition rounded-xl">
        Kembali
    </Link>
  )
}

export default BackButton
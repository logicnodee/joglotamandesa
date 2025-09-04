import { Link } from "@inertiajs/react"

const BackButton = ({link}) => {
  return (
    <Link href={route(link)} className="text-xs font-normal text-blue-700 py-1.5 underline rounded-3xl">
        Kembali
    </Link>
  )
}

export default BackButton
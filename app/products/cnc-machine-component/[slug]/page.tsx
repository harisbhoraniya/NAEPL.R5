import ClientPage from "./ClientPage"
import { cncProductsDetails } from "@/data/cncProductsData"

export function generateStaticParams() {
  return Object.keys(cncProductsDetails).map((slug) => ({ slug }))
}

export default function Page() {
  return <ClientPage />
}

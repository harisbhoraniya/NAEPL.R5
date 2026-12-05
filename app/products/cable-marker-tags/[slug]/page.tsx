import ClientPage from "./ClientPage"
import { nlocProductsDetails } from "@/data/nlocProductsData"

export function generateStaticParams() {
  return Object.keys(nlocProductsDetails).map((slug) => ({ slug }))
}

export default function Page() {
  return <ClientPage />
}

import ClientPage from "./ClientPage"
import { cableCleatsProductsDetails } from "@/data/cableCleatsData"

export function generateStaticParams() {
  return Object.keys(cableCleatsProductsDetails).map((slug) => ({ slug }))
}

export default function Page() {
  return <ClientPage />
}

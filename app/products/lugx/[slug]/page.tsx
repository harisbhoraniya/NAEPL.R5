import ClientPage from "./ClientPage"
import { lugsProductsDetails } from "@/data/lugsProductsData"

export function generateStaticParams() {
  return Object.keys(lugsProductsDetails).map((slug) => ({ slug }))
}

export default function Page() {
  return <ClientPage />
}

import ClientPage from "./ClientPage"
import { sheetMetalProductsDetails } from "@/data/sheetMetalProductsData"

export function generateStaticParams() {
  return Object.keys(sheetMetalProductsDetails).map((slug) => ({ slug }))
}

export default function Page() {
  return <ClientPage />
}

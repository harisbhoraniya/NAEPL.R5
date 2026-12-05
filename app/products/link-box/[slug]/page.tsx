import ClientPage from "./ClientPage"
import { linkBoxProductsDetails } from "@/data/linkBoxProductsData"

export function generateStaticParams() {
  return Object.keys(linkBoxProductsDetails).map((slug) => ({ slug }))
}

export default function Page() {
  return <ClientPage />
}

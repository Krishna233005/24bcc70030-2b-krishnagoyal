import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type ProductCardProps = {
  name: string
  price: number
  category: "electronics" | "clothing" | string
}

export default function ProductCard({
  name,
  price,
  category,
}: ProductCardProps) {
  return (
    <Card className="bg-white border border-gray-200">
      <CardHeader>
        <CardTitle className="text-3xl">{name}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2">
        <p className="text-xl font-semibold">${price.toFixed(2)}</p>

        <Badge variant={category === "clothing" ? "secondary" : "default"}>
          {category}
        </Badge>
      </CardContent>
    </Card>
  )
}

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/registry/new-york/ui/card'
import { Text } from '@/registry/new-york/ui/text'
import { Badge } from '@/registry/new-york/ui/badge'
import { Button } from '@/registry/new-york/ui/button'
import { Media } from '@/registry/new-york/ui/media'
import { Heading } from '@/registry/new-york/ui/heading'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/registry/new-york/ui/select'
import { Input } from '@/registry/new-york/ui/input'
import {
  HeartIcon,
  MagnifyingGlassIcon,
  ShoppingCartIcon,
  StarIcon,
} from '@heroicons/react/24/outline'

export function ProductGrid() {
  return (
    <div className="container mx-auto space-y-8 p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <Heading level={2} />
          <Text width="lg" color="muted" size="sm" />
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1 md:w-64">
            <Input
              aria-label="Search products"
              variant="wireframe"
              skeletonIcon={
                <MagnifyingGlassIcon aria-hidden="true" className="text-muted-foreground size-4" />
              }
            />
          </div>
          <Select defaultValue="popular">
            <SelectTrigger aria-label="Sort products" className="w-[140px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">
                <Text width="sm" />
              </SelectItem>
              <SelectItem value="newest">
                <Text width="sm" />
              </SelectItem>
              <SelectItem value="price">
                <Text width="sm" />
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <Card key={i} className="group overflow-hidden">
            <div className="relative">
              <Media type="image" className="aspect-square w-full" />
              <div className="absolute top-2 right-2 flex gap-2">
                <Button
                  size="icon"
                  variant="secondary"
                  aria-label="Add to wishlist"
                  className="h-8 w-8 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 focus-visible:opacity-100"
                >
                  <HeartIcon aria-hidden="true" className="text-muted-foreground size-4" />
                </Button>
              </div>
              {i % 3 === 0 && (
                <Badge className="absolute top-2 left-2">
                  <Text width="xs" />
                </Badge>
              )}
            </div>
            <CardHeader className="space-y-2 p-4">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="line-clamp-2">
                  <Text width="md" truncate />
                </CardTitle>
              </div>
              <CardDescription>
                <Text width="sm" color="muted" size="sm" truncate />
              </CardDescription>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon
                    key={star}
                    aria-hidden="true"
                    className={
                      star <= 4
                        ? 'size-3.5 fill-yellow-400 text-yellow-400'
                        : 'text-muted-foreground size-3.5'
                    }
                  />
                ))}
                <Text width="xs" color="muted" size="xs" className="ml-1" />
              </div>
            </CardHeader>
            <CardContent className="flex items-center justify-between p-4 pt-0">
              <Text width="sm" emphasis="primary" size="lg" />
              <Button size="sm" aria-label="Add to cart">
                <ShoppingCartIcon aria-hidden="true" className="text-muted-foreground size-4" />
                <Text width="xs" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@nmeowt/kami-ui/carousel';

const SHOTS = [['Opening on the street', '0:00 – 0:04'], ['Product close-up', '0:04 – 0:09'], ['Logo and tagline', '0:09 – 0:12']];

export default function Demo() {
  return (
    <Carousel className="mx-auto w-64">
      <CarouselContent>
        {SHOTS.map(([title, length]) => (
          <CarouselItem key={title}>
            <div className="flex h-36 flex-col justify-end rounded-2xl bg-primary-soft p-4">
              <p className="font-semibold">{title}</p>
              <p className="text-xs text-muted-foreground">{length}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

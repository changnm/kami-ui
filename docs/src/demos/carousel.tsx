import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@nmeowt/kami-ui/carousel';

export default function Demo() {
  return (
    <Carousel className="mx-auto w-56">
      <CarouselContent>
        {[1, 2, 3].map((n) => <CarouselItem key={n}><div className="grid h-32 place-items-center rounded-2xl bg-muted text-2xl">{n}</div></CarouselItem>)}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

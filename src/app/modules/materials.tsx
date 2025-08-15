import { Button } from "@/components/ui/button";
import { MoveRightIcon } from "lucide-react";

export const Materials = () => {
  return (
    <section className="flex flex-col items-center gap-10 px-12 py-16 md:flex-row lg:pr-0 lg:pl-16">
      <div className="flex-1">
        <h5 className="mb-4 text-xl font-semibold tracking-[2px] text-orange-500 uppercase">
          Materials
        </h5>
        <h1 className="mb-4 text-3xl leading-tight font-bold md:text-4xl">
          Very Serious <br /> Materials For Making <br /> Furniture
        </h1>
        <p className="max-w-lg text-lg text-gray-500">
          Because panto was very serious about designing furniture for our
          environment, using a very expensive and famous capital but at a
          relatively low price.
        </p>
        <div className="flex items-center gap-3 text-[#e58311]">
          <Button variant="link" className="p-0 text-sm font-medium">
            More Info
          </Button>
          <MoveRightIcon />
        </div>
      </div>

      <div className="flex flex-1 items-baseline justify-end gap-15">
        <div>
          <img
            src="/materials/3.jpg"
            alt="chairs"
            height={229}
            width={223}
            className="mb-15 rounded-xl object-cover shadow-lg"
          />
          <img
            src="/materials/2.jpg"
            alt="dining table"
            height={317}
            width={223}
            className="col-span-2 rounded-xl object-cover shadow-lg"
          />
        </div>

        <img
          src="/materials/1.jpg"
          alt="living room"
          height={445}
          width={445}
          className="rounded-xl object-cover shadow-lg"
        />
      </div>
    </section>
  );
};

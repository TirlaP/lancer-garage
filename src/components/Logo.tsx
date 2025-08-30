import Image from "next/image";
import Link from "next/link";
import { forwardRef, type LegacyRef } from "react";

const Logo = forwardRef((props, ref: LegacyRef<HTMLDivElement> | undefined) => (
   <div
      className="h-[40px] w-[175px] md:h-[55px] md:w-[240px]"
      {...props}
      ref={ref}
   >
      <Link href="/" className="h-full w-full">
         <Image
            src="/images/logo-main.png"
            alt="The Lancer Garage"
            width={240}
            height={55}
            loading="lazy"
            className="ld:w-[220px] h-auto w-[195px] md:w-[210px] xl:w-[235px]"
            quality={100}
         />
      </Link>
   </div>
));
Logo.displayName = "Logo";

export { Logo };


import { Roboto, Arsenal } from "next/font/google";


const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});


const arsenal = Arsenal({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export { roboto, arsenal };


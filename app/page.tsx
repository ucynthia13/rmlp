import MaroonFintechLanding from "@/components/sections";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Page() {
  const currentYear = await getCurrentYear();
  return <MaroonFintechLanding currentYear={currentYear} />
}
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="">
      <h1>Relations Tree Page in Progress!</h1>
      <Link href="/relations-map">
      
      <Button>
        Go to Geni relations mapping
      </Button>
      </Link>
    </div>
  );
}

import Image from "next/image";
import Recently from "./Componets/RecentlySection";
import Description from "./Componets/Description";
import descriptionData from "./Componets/DescriptionData";

export default function Home() {
  return (
    <>
      <main>
        <Description {...descriptionData}/>
        <Recently/>
      </main>
    </>
  );
}

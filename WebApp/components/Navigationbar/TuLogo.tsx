'use client'; 
import Image from 'next/image'; 
import Link from 'next/link';

export default function TuLogo(){
  return (
   <Link href= "/" style ={{display: 'flex'}} > 
    <Image
      src = "tuda_logo_RGB.svg"
      alt= "TU Darmstadt"
      width ={180}
      height={60}
      style = {{objectFit: 'contain'}}
    />
    </Link>
  );
}


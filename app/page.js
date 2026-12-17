// import Image from "next/image";

// export default function Home() {
//   return (
//     <div>
//       <h1 className="text-3xl font-bold underline">Hello world!</h1>
//     </div>
//   );
// }


import { redirect } from "next/navigation";

export default function Home() {
  redirect("/dashboard");
}
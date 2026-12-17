// import React, { Suspense } from "react";
// import AddCategoryForm from "@/components/admin/AddCategoryForm";

// export const metadata = {
//   title: "Add Category | Admin",
//   description: "Add a new product category.",
// };

// export default function AddCategoryPage() {
//   return (
//     <Suspense
//       fallback={
//         <div className="space-y-4">
//           <div className="h-8 w-44 animate-pulse rounded-lg bg-slate-200" />
//           <div className="h-72 animate-pulse rounded-2xl bg-slate-200" />
//         </div>
//       }
//     >
//       <AddCategoryForm />
//     </Suspense>
//   );
// }










import React, { Suspense } from "react";
import AddCategoryForm from "@/components/admin/AddCategoryForm";

export const metadata = {
  title: "Add Category | Admin",
  description: "Add a new product category.",
};

export default function AddCategoryPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-8 w-44 animate-pulse rounded-lg bg-slate-200" />
          <div className="h-72 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      {/* ✅ mode="create" স্পষ্টভাবে পাঠানো হলো */}
      <AddCategoryForm mode="create" initialCategory={null} />
    </Suspense>
  );
}
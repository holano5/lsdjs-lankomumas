import { getCategories } from "@/lib/actions/categories";
import AddCategoryForm from "./AddCategoryForm";
import CategoryRow from "./CategoryRow";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-neutral-900">Kategorijos</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Sukurkite savo įvykių kategorijas, pvz., „Treniruotė“, „Susirinkimas“, „Šventė“.
        </p>
      </div>

      <div className="rounded-lg border border-neutral-200 p-4">
        <AddCategoryForm />
      </div>

      <div className="rounded-lg border border-neutral-200">
        {categories.length === 0 ? (
          <p className="p-4 text-sm text-neutral-500">Kategorijų dar nėra. Pridėkite pirmąją aukščiau.</p>
        ) : (
          <div className="divide-y divide-neutral-100 px-4">
            {categories.map((category) => (
              <CategoryRow key={category.id} category={category} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

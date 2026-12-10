import { notFound } from "next/navigation";
import { adminFetch } from "@/lib/supabase-admin";
import PropertyForm, { type EditableProperty } from "../PropertyForm";
import DeleteButton from "../DeleteButton";

export default async function EditProperty({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const rows: EditableProperty[] = await adminFetch(`properties?id=eq.${id}&select=*`);
  const property = rows[0];
  if (!property) notFound();

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-xl font-bold">تعديل: {property.title}</h1>
        <DeleteButton id={id} />
      </div>
      <PropertyForm property={property} />
    </>
  );
}

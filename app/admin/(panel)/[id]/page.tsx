import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import PropertyForm, { type EditableProperty } from "../PropertyForm";
import DeleteButton from "../DeleteButton";

export default async function EditProperty({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const supabase = await requireAdmin();
  const { data: property } = await supabase.from("properties").select("*").eq("id", id).maybeSingle<EditableProperty>();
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

"use client";

import { deleteProperty } from "../actions";

export default function DeleteButton({ id }: { id: number }) {
  return (
    <form
      action={deleteProperty}
      onSubmit={(e) => {
        if (!confirm("متأكد تبي تحذف العقار نهائياً؟")) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button className="rounded-full border border-red-200 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
        حذف العقار
      </button>
    </form>
  );
}

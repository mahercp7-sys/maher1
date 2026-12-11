"use client";

import { useEffect, useRef, useState } from "react";
import { signUpload } from "../actions";

// يصغّر الصورة في المتصفح قبل الرفع (صور الجوال كبيرة جداً)
async function shrink(file: File, maxSide = 2400): Promise<Blob> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file; // مثل صور HEIC اللي المتصفح ما يقدر يقراها: Cloudinary يتعامل معها
  }
}

const thumb = (url: string, contain?: boolean) =>
  url.replace("/upload/", `/upload/f_auto,q_auto,${contain ? "c_fit" : "c_fill"},w_300,h_300/`);

const fileName = (url: string) => decodeURIComponent(url.split("/").pop() ?? "");

export default function ImageUploader({
  initial,
  name = "images",
  max = 30,
  hint = "تقدر تختار أكثر من صورة مرة وحدة. أول صورة هي اللي تظهر في البطاقة.",
  contain,
  dark,
  folder = "properties",
  kind = "image",
  onChange,
  onUploaded,
}: {
  initial: string[];
  name?: string;
  max?: number;
  hint?: string;
  contain?: boolean; // يعرض الصورة كاملة بدون قص (للوقو)
  dark?: boolean; // خلفية غامقة للمعاينة (للشعارات البيضاء)
  folder?: "properties" | "brand";
  kind?: "image" | "font";
  onChange?: (images: string[]) => void; // للمعاينة المباشرة
  onUploaded?: (url: string) => void; // لو موجود: كل صورة ترتفع تنرسل له بدل ما تنحفظ هنا
}) {
  const [images, setImages] = useState<string[]>(initial);
  const [uploading, setUploading] = useState(0);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => onChange?.(images), [images]); // eslint-disable-line react-hooks/exhaustive-deps

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    setUploading(files.length);
    try {
      const sig = await signUpload(folder);
      await Promise.all(
        Array.from(files).map(async (file) => {
          const body = new FormData();
          body.append("file", kind === "image" ? await shrink(file) : file);
          body.append("api_key", sig.apiKey);
          body.append("timestamp", String(sig.timestamp));
          body.append("signature", sig.signature);
          body.append("folder", sig.folder);
          const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/${kind === "font" ? "raw" : "image"}/upload`, {
            method: "POST",
            body,
          });
          const json = await res.json();
          if (!res.ok) throw new Error(json.error?.message ?? "فشل الرفع");
          // لو الحد صورة وحدة (مثل الخلفية) الجديدة تستبدل القديمة
          if (onUploaded) onUploaded(json.secure_url);
          else setImages((prev) => (max === 1 ? [json.secure_url] : [...prev, json.secure_url].slice(0, max)));
          setUploading((n) => n - 1);
        }),
      );
    } catch (e) {
      setError(`صار خطأ في الرفع: ${(e as Error).message}`);
    } finally {
      setUploading(0);
      if (input.current) input.current.value = "";
    }
  }

  const remove = (url: string) => setImages((prev) => prev.filter((u) => u !== url));
  const makeCover = (url: string) => setImages((prev) => [url, ...prev.filter((u) => u !== url)]);

  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(images)} />

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {images.map((url, i) => (
          <div
            key={url}
            className={`group relative aspect-square overflow-hidden rounded-xl border border-line ${dark ? "bg-ink" : "bg-white"}`}
          >
            {kind === "font" ? (
              <div className="grid size-full place-items-center p-2 text-center text-xs" dir="ltr">
                <span>
                  <span className="block text-2xl">Aa</span>
                  {fileName(url)}
                </span>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumb(url, contain)} alt="" className={`size-full ${contain ? "object-contain p-3" : "object-cover"}`} />
            )}
            {i === 0 && max > 1 && (
              <span className="absolute right-1 top-1 rounded-full bg-sand px-2 py-0.5 text-xs font-bold">الرئيسية</span>
            )}
            <div className="absolute inset-x-0 bottom-0 flex justify-between gap-1 bg-black/60 p-1 text-xs text-white">
              {i !== 0 ? (
                <button type="button" onClick={() => makeCover(url)} className="px-1 hover:text-sand">
                  اجعلها رئيسية
                </button>
              ) : (
                <span />
              )}
              <button type="button" onClick={() => remove(url)} className="px-1 hover:text-red-300">
                حذف
              </button>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => input.current?.click()}
          disabled={uploading > 0}
          className="grid aspect-square place-items-center rounded-xl border-2 border-dashed border-line text-sm text-ink-soft hover:border-sand disabled:opacity-60"
        >
          {uploading > 0 ? `جاري رفع ${uploading}...` : max === 1 ? (images.length ? "تغيير الصورة" : "+ اختر صورة") : "+ إضافة صور"}
        </button>
      </div>

      <input
        ref={input}
        type="file"
        accept={kind === "font" ? ".ttf,.otf,.woff,.woff2" : "image/*"}
        multiple={max > 1}
        hidden
        onChange={(e) => upload(e.target.files)}
      />
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <p className="mt-2 text-xs text-ink-soft">{hint}</p>
    </div>
  );
}

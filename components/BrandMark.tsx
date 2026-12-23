// صورة Cloudinary بمقاس معيّن (منسوخة هنا عشان المكون يشتغل في المتصفح بعد)
const cld = (url: string, t: string) => url.replace("/upload/", `/upload/${t}/`);

// هوية سُقُف فوق صور العقارات: شريط سفلي بتدرج ناعم + الشعار + خط بلون التمييز
// small = بطاقة العقار، وبدونها = الصورة الكبيرة في صفحة العقار
export default function BrandMark({
  logo,
  name,
  small,
}: {
  logo: string | null;
  name: string;
  small?: boolean;
}) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0">
      <div
        className={`flex items-end justify-between bg-gradient-to-t from-ink/80 via-ink/25 to-transparent ${
          small ? "px-3 pb-2.5 pt-10" : "px-5 pb-4 pt-24 md:px-7 md:pb-5"
        }`}
      >
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cld(logo, "f_auto,q_auto,h_120")}
            alt=""
            className={`w-auto drop-shadow ${small ? "h-5 opacity-90" : "h-8 md:h-10"}`}
          />
        ) : (
          <span className={`font-bold text-white ${small ? "text-xs" : "text-lg"}`}>{name}</span>
        )}
        {!small && <span className="hidden text-xs font-bold tracking-wide text-white/75 sm:block">{name}</span>}
      </div>
      {/* خط الهوية */}
      <div className={`bg-gradient-to-l from-sand via-sand/60 to-transparent ${small ? "h-0.5" : "h-1"}`} />
    </div>
  );
}

// إطار سُقُف على صور العقارات: يتطبّق من Cloudinary نفسه (الصورة تطلع بالإطار حتى لو أحد حفظها أو شاركها)
// الإعدادات (اللون والشعار) من لوحة التحكم، وهنا بس نضيف علامة على الرابط واللودر يفهمها

export type Brand = { logo: string | null; name: string; color: string; frameLogo: string | null } | null;

const MARK = "#sf=";

// رابط Cloudinary ← معرّف الصورة للاستخدام كطبقة (brand/logo-white ← brand:logo-white)
function layerId(url: string) {
  const m = url.match(/\/upload\/(?:.*?\/)?(?:v\d+\/)(.+?)(?:\.[a-z0-9]+)?$/i) ?? url.match(/\/upload\/(.+?)(?:\.[a-z0-9]+)?$/i);
  return m ? m[1].replace(/\//g, ":") : "";
}

// ar: نسبة القص (مثل 4:3) عشان الإطار يطابق مقاس المكان، وبدونها الصورة كاملة
export function framed(src: string, brand: Brand, ar?: string) {
  if (!brand || !src.includes("res.cloudinary.com")) return src;
  const color = brand.color.replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(color)) return src;
  return `${src}${MARK}${color}~${brand.frameLogo ? layerId(brand.frameLogo) : ""}~${ar ?? ""}`;
}

// يستخدمه اللودر: يرجع سلسلة تحويلات Cloudinary للإطار
export function frameChain(src: string, width: number): { src: string; chain: string } | null {
  const i = src.indexOf(MARK);
  if (i < 0) return null;
  const [color, logo, ar] = src.slice(i + MARK.length).split("~");
  const w = Math.min(width, 1600);
  const border = Math.max(4, Math.round(w * 0.014));
  const line = Math.max(1, Math.round(w * 0.0025));
  const logoH = Math.max(26, Math.round(w * 0.085));
  const pad = Math.round(logoH * 0.24);
  const steps = [
    ar ? `c_fill,g_auto,ar_${ar},w_${w}` : `c_limit,w_${w}`,
    `bo_${line}px_solid_rgb:ffffff`,
    logo && `l_${logo}/c_scale,h_${logoH}/bo_${pad}px_solid_rgb:${color}/fl_layer_apply,g_south_west,x_${Math.round(w * 0.04)},y_0`,
    `bo_${border}px_solid_rgb:${color}`,
  ].filter(Boolean);
  return { src: src.slice(0, i), chain: steps.join("/") };
}

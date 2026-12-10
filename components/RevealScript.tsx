// سكربت صغير جداً (أقل من 1KB) يشتغل بس في المتصفحات اللي ما تدعم الحركة مع التمرير
// يراقب العناصر اللي عليها class="reveal" ويظهرها لما توصل للشاشة
const code = `(function(){
if(CSS.supports('animation-timeline: view()')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.documentElement.classList.add('js-reveal');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
function scan(){document.querySelectorAll('.reveal:not(.in)').forEach(function(el){io.observe(el)})}
document.addEventListener('DOMContentLoaded',function(){scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})});
})()`;

export default function RevealScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

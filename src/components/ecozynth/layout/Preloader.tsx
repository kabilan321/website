import Image from 'next/image'

/**
 * Runs while the HTML is parsed, before React loads. Shows the loader on every
 * full page load or refresh (not on clicks between pages, which don't reload),
 * hides it once the page has loaded (at least 900 ms so it doesn't flash), and
 * never longer than 4 s. Test scripts set sessionStorage 'ecozynth-skip-preloader'
 * to skip it. A CSS fail-safe in demo.css
 * also hides it after 5 s if this script can't run.
 */
const script = `(function(){var el=document.getElementById('eco-preloader');if(!el)return;var done=function(){el.setAttribute('data-state','done');setTimeout(function(){el.hidden=true},500)};try{if(sessionStorage.getItem('ecozynth-skip-preloader')){el.hidden=true;return}}catch(e){}var start=Date.now();var finish=function(){setTimeout(done,Math.max(0,900-(Date.now()-start)))};if(document.readyState==='complete'){finish()}else{window.addEventListener('load',finish,{once:true})}setTimeout(done,4000)})();`

/** Full-screen brand loader shown on the first page load of a visit. */
export const Preloader = () => (
  <>
    <div aria-hidden id="eco-preloader" suppressHydrationWarning>
      <div className="eco-pre-mark">
        <span className="eco-pre-ring" />
        <Image alt="" height={134} priority src="/brand/logo-mark.png" width={106} />
      </div>
      <p className="eco-pre-word">Ecozynth</p>
      <span className="eco-pre-bar">
        <span />
      </span>
      <p className="eco-pre-text">Clean water · Clean power</p>
    </div>
    <noscript>
      <style>{'#eco-preloader{display:none}'}</style>
    </noscript>
    <script dangerouslySetInnerHTML={{ __html: script }} />
  </>
)

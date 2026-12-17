import * as THREE from 'three'
import gsap from 'gsap';
import SplitText from 'gsap/src/SplitText';

const MIN_LOAD_MS = 7000;
const startTime = performance.now();

const loadI = document.querySelector('.loader .parent')
const loadL = document.querySelector('.load-label')
const loadLaSpli = SplitText.create(loadL.querySelector('p'), { autoSplit: true, type: 'chars'})
const loadNum = document.querySelector('.loder-info') 
const lineBar = document.querySelector('.linebar')
const loadNumSpli = SplitText.create(loadNum.querySelector('p'), { type: 'chars' })


export default class LoadingManager{
    constructor(overlay, goHash){
        this.hash = goHash;
        this.overlay = overlay
        this.overlayMaterial = this.overlay.material

        let hasStarted = false;
        this.loTimelines()

        this.loadingManager =  new THREE.LoadingManager(
            () =>{
                // onComplete 
                const elapsed = performance.now() - startTime;
                const remaining = Math.max(0, MIN_LOAD_MS - elapsed);

                setTimeout(() => {
                    this.onComplete(); 
                }, remaining);

              
            },
            (itemUrl, itemLoaded, itemTotal) => {
                // onProgress
                const raw = (itemLoaded / itemTotal);

            }
        );

        // onStart 
        this.loadingManager.onStart = (url, itemsLoaded, itemsTotal) => {
            console.log('Loading has started!');
            gsap.set(loadL, { x: 127.2475, y: -50 });
            gsap.set(loadNum, { x: 39, y: 2, opacity: 1 });
               gsap.set(loadLaSpli.chars, { x: -100});
  
            gsap.to(loadI.querySelectorAll('.down-push'), { y: '38px', x: '20px', })
            gsap.to(loadI, { keyframes: [{ scale: .82, y: -17.6, duration: .4 }, { x: -139.058, ease: 'power3.out', duration: .7, delay: 4. }] })
            gsap.to(lineBar.querySelector('.line'), { scaleY: 1, delay: 5.1, duration: .4 });
            gsap.to(loadLaSpli.chars, { x: 0, stagger: .03, opacity:1,  delay: 5.1, ease: 'power4', duration: .7, onStart: ()=>{ gsap.set(loadL, {opacity: 1})} });
            gsap.from(loadNumSpli.chars, { yPercent: 100, opacity: 0, stagger: .1, delay: 5.5 });

        }
    }

    
    loTimelines() {
        const loEl = gsap.utils.toArray(loadI.querySelectorAll('.path'));

        this.loTimeL = gsap.timeline({ id: "loader", paused: true, repeat: -1, defaults: { duration: 2, stagger: .13 } })
        this.loTimeL.to(loEl, { drawSVG: "100% 100%", delay: 1. });
        this.loTimeL.to(loEl, { drawSVG: "50% 50%" });
        this.loTimeL.to(loEl, { drawSVG: true }, `-=.8`);

        this.loOutroTl = gsap.timeline({ paused: true, onComplete: ()=>{
            this.overlay.destroy();  gsap.to('canvas', { zIndex: 2 }); if (this.hash) { gsap.to(window, { duration: 1., scrollTo: { autoKill: true, y: `${this.hash}` } })}
        } })
        this.loOutroTl.to(loadLaSpli.chars, { x: -100, stagger: .032, opacity:0,  ease: 'power4', duration: .4});
        this.loOutroTl.to(lineBar.querySelector('.line'), { scaleY: 0, duration: .4 });
        this.loOutroTl.to(loadI.querySelectorAll('.path'), { drawSVG: true, duration: .5 })
        this.loOutroTl.to(loadI.querySelectorAll('.path'), { drawSVG: '0 0', duration: .8 })
        this.loOutroTl.to(loadNumSpli.chars, { yPercent: 100, opacity: 0, stagger: .1, });

        this.loOutroTl.to(loadI, { opacity: 0, display: `none` })
        this.loOutroTl.to('.loader-cont', {display: 'none'})
        this.loOutroTl.to(this.overlayMaterial.uniforms.uAlpha, { duration: 3, value: .0, delay: 1, ease: 'expo.out' });
     }

    onComplete() {
        this.loTimeL.pause()
        this.loOutroTl.play();
        //this.loOutroTl.to( loadSvg, { opacity: 0, display: `none` })
        //this.loOutroTl.to( loadInfo, { clipPath: `polygon(100% 0, 100% 0, 100% 100%, 100% 100%)`, display: `none` }) 
        //this.loOutroTl.to( '.loader-cont', { display: `none`, duration: .01 })                 


        this.isReady = true;
    }


}

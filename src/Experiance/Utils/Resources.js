import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader} from 'three/examples/jsm/loaders/DRACOLoader.js';
import EventEmitter from "./EventEmitter";

export default class Resources extends EventEmitter{

    constructor(sources, loadingManager){
        super()
        this.sources = sources
        this.loadingManager = loadingManager
        this.tempArr = []

        //set up
        this.item = {}
        this.toLoad = this.sources.length
        this.loaded = 0

        this.setLoaders()
        this.startLoading()
    }

    setLoaders(){
        this.loaders = {}
        this.loaders.gltfLoader = new GLTFLoader(this.loadingManager)
        this.loaders.dracoLoader = new DRACOLoader(this.loadingManager)
        this.loaders.dracoLoader.setDecoderPath('/draco/')
        this.loaders.textureLoader = new THREE.TextureLoader(this.loadingManager)
    
        this.loaders.gltfLoader.setDRACOLoader( this.loaders.dracoLoader )
        
    }

    startLoading(){
        // const source = this.sources[0];
        // this.loaders.gltfLoader.load(
        //     source.path,
        //         (file) => {
        //             console.log("some thing")
        //             this.sourceLoaded( source, file)
        //     })
        

        this.sources.forEach( source => {
            if( source.type === 'gltfModel'){
                this.loaders.gltfLoader.load(
                    source.path,
                    (file) => {
                        this.sourceLoaded( source, file)
                    }
                )
            } 
            else if( source.type === 'texture'){
                this.loaders.textureLoader.load(
                    source.path,
                    (file) =>{
                        // file.repeat.set(8, 8)
                        // file.wrapS = THREE.RepeatWrapping
                        // file.wrapT= THREE.RepeatWrapping
                        this.sourceLoaded(source, file)
                    }
                )
            }

            else if (source.type === 'image') {
                this.loadingManager.itemStart(source.path); 
                if( source.pathK){
                    console.log(`sccop`, typeof(source.pathK) === Object ? 'urrrrr':'furrrr')

                }

                const img = new Image();
                img.crossOrigin = 'anonymous';
                img.src = source.path;
                
                img.onload = () => {
                    this.sourceLoaded(source, img);
                    this.loadingManager.itemEnd(source.path); 
                };
                img.onerror = () => {
                    this.loadingManager.itemError(source.path);
                };
            }
            

        else if (source.type === 'video') {
            this.loadingManager.itemStart(source.path);

            const video = document.createElement('video');
            video.crossOrigin = 'anonymous';   // remove if same-origin
            video.muted = true;
            video.defaultMuted = true;
            video.loop = true;
            video.playsInline = true;
            video.preload = 'auto';
            video.setAttribute('muted', '');
            video.setAttribute('playsinline', '');
            video.setAttribute('webkit-playsinline', '');

            // Keep it in the DOM (iOS is happier), but out of layout
            Object.assign(video.style, {
                position: 'fixed', top: '0', left: '0',
                width: '1px', height: '1px',
                opacity: '0', pointerEvents: 'none', zIndex: '-1'
            });
            document.body.appendChild(video);

            let isFinished = false;
            const finishLoading = () => {
                if (isFinished) return;
                isFinished = true;
                this.sourceLoaded(source, video);
                this.loadingManager.itemEnd(source.path);
            };

            // Resolve as soon as there's real data (HAVE_CURRENT_DATA = 2)
            const onReady = () => { if (video.readyState >= 2) finishLoading(); };
            video.addEventListener('loadeddata', onReady);
            video.addEventListener('canplay', onReady);

            video.addEventListener('error', () => {
                console.warn('Video error:', source.path, video.error);
                finishLoading(); // or skip the texture instead
            });

            video.src = source.path;
            video.load();

            // iOS only starts fetching once play() is called
            const tryPlay = () => {
                const p = video.play();
                if (p && p.catch) p.catch(err => console.warn('Autoplay blocked:', err));
            };
            tryPlay();

            // Low Power Mode / blocked autoplay: start on first touch
            const unlock = () => {
                tryPlay();
                window.removeEventListener('touchend', unlock);
                window.removeEventListener('click', unlock);
            };
            window.addEventListener('touchend', unlock, { once: true, passive: true });
            window.addEventListener('click', unlock, { once: true });

            // Fallback so the loader never hangs
            setTimeout(finishLoading, 6000);
        }
        else if (source.type === 'font') {
            this.loadingManager.itemStart(source.path);

            const fontUrl = `url("${encodeURI(source.path)}")`;
            
            // Pass font-weight, font-style, and display properties as descriptors
            const fontOptions = {
                weight: source.weight || 'normal',
                style: source.style || 'normal',
                display: source.display || 'swap'
            };

            const font = new FontFace(source.name, fontUrl, fontOptions);

            font.load()
                .then((loadedFont) => {
                    document.fonts.add(loadedFont);
                    this.sourceLoaded(source, loadedFont);
                    this.loadingManager.itemEnd(source.path);
                })
                .catch((error) => {
                    console.warn(`Failed to load font (${source.path}):`, error);
                    this.sourceLoaded(source, null);
                    this.loadingManager.itemEnd(source.path);
                });
        }


        });
    }

    sourceLoaded(source, file){
        this.item[source.name] = file
        this.loaded++ 

        if (this.loaded === this.toLoad ){
            console.log( 'ready' )
            
            this.trigger('ready')
        } 
    }
    
}
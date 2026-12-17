import gsap from 'gsap';
import navIcon from "../../assets/navIcon";
import theme from '../../assets/config.json' with { type: 'json' };
import '../Styles/Nav.css'


export default class Nav{
    constructor(root, ui){
        this.container = root
        this.setInstance();

        if(ui){
            this.debug = ui.addFolder('nav')
                    .close();
            this.setDebug()
        }
    }

    setInstance(){
        let element = document.createElement('div');
        element.id = 'nav';
        element.classList.add('stick');
        element.innerHTML = `
            <div class="main-icon"> 
                    <div class="icon-mask">
                        <svg width="211" height="74" viewBox="0 0 211 74" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M207 70.5368L143 8.5C141.079 6.57913 138.474 5.5 135.757 5.5H120V66.5" stroke="white" stroke-width="9"/>
                            <path d="M88 66.5V4.50002H69.9031C68.9948 4.50002 68.1136 4.80914 67.4043 5.37654L63.5 8.50002L6.225 66.5H4.5V0" stroke="white" stroke-width="9"/>
                        </svg>

                    </div>
            </div>

            <div class="util"> 
                <div class="theme">
                    <div class="icons icons-t">
                        <svg class="light" width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M55.5 52H3.5V0M3.5 52L40.2714 15.2286M3.5 52L40.2714 39M3.5 52L17.2429 15.2286" stroke-width="7" stroke="url(#paint0_linear_341_196)"/>
                            <defs>
                                <linearGradient id="paint0_linear_341_196" x1="2.75714" y1="53.4857" x2="46.5857" y2="10.7714" gradientUnits="userSpaceOnUse">
                                    <stop stop-color="#EBEBEB"/>
                                    <stop offset="0.474186" stop-color="#C0C0C0"/>
                                    <stop offset="1" stop-color="#777777"/>
                                </linearGradient>
                            </defs>
                        </svg>
                        <svg  class="dark" width="56" height="57" viewBox="0 0 56 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3.50119 0.564819C3.5004 0.682347 3.5 0.799968 3.5 0.917681C3.5 29.4416 26.7812 52.5648 55.5 52.5648M19.1008 0.917696C19.1003 0.999407 19.1 1.08118 19.1 1.16302C19.1 20.9943 35.3968 37.0707 55.5 37.0707M34.7005 0.917696C34.7002 0.964388 34.7 1.01112 34.7 1.05788C34.7 12.39 44.0125 21.5766 55.5 21.5766M50.3001 0.917696L50.3 0.947736C50.3 3.37605 52.6281 5.34459 55.5 5.34459M55.5 3.50005H52.1571" stroke-width="7" stroke="url(#paint0_linear_341_197)"/>
                            <defs>
                                <linearGradient id="paint0_linear_341_197" x1="52.1571" y1="2.39332" x2="14.931" y2="45.0691" gradientUnits="userSpaceOnUse">
                                    <stop/>
                                    <stop offset="0.567308" stop-color="#878080"/>
                                    <stop offset="1" stop-color="#848282"/>
                                </linearGradient>
                            </defs>
                        </svg>


                    </div>
                </div>

            </div>

            <div class="nav">
                <div class="nav-item">
            
                </div>
            </div>
        `;
        this.container.appendChild(element);

        let navI = document.querySelector('.nav-item')
        let navInject = navIcon.map( d =>`
            <div class="nav-mask ${d.text}-nav-to">
                <div class="svg-cont"> 
                    ${d.icon}
                 </div>
                <div class="title-cont">
                     <p>${d.text}</p>
                </div>
            </div>
            `).join('')
        navI.innerHTML = navInject;

    }
    setD(){

    }

    setDebug() {
        let mainI = document.querySelector('#nav .main-icon')

        this.debug.add(theme, 'mainIcPosX').name('main-pos-x').min(-10).max(20).step(.1).onChange( ()=>{ gsap.set(mainI, {x: theme.mainIcPosX}) })
        this.debug.add(theme, 'mainIcPosY').name('main-pos-y').min(-30).max(30).step(.1).onChange( ()=>{ gsap.set(mainI, {y: theme.mainIcPosY}) })
        this.debug.add(theme, 'mainScale').name('main-pos-y').min(0).max(10).step(.01).onChange( ()=>{ gsap.set(mainI, {scale: theme.mainScale}) })


        const navU = document.querySelector('#nav .util')

        this.debug.add(theme, 'utilPosX').name('util-pos-x').min(-10).max(20).step(.1).onChange( ()=>{ gsap.set(navU, {x: theme.utilPosX}) })
        this.debug.add(theme, 'utilPosY').name('util-pos-y').min(-30).max(30).step(.1).onChange( ()=>{ gsap.set(navU, {y: theme.utilPosY}) })

        const navN = document.querySelector('#nav .nav')
     
        this.debug.add(theme, 'navPosX').name('nav-pos-x').min(-30).max(20).step(.1).onChange( ()=>{ gsap.set(navN, {x: theme.navPosX}) })
        this.debug.add(theme, 'navPosY').name('nav-pos-y').min(-40).max(40).step(.1).onChange( ()=>{ gsap.set(navN, {y: theme.navPosY}) })
        this.debug.add(theme, 'navFade').name('nav-fade').min(0).max(80).step(.01).onChange( ()=>{ gsap.set(navN, {'--fade': theme.navFade}) })

        const navI = navN.querySelector('.nav-item')

        this.debug.add(theme, 'navIcPosX').name('n-Item-pos-x').min(-30).max(20).step(.1).onChange( ()=>{ gsap.set(navI, {x: theme.navIcPosX}) })
        this.debug.add(theme, 'navIcPosY').name('n-Item-pos-y').min(-40).max(40).step(.1).onChange( ()=>{ gsap.set(navI, {y: theme.navIcPosY}) })
        
        const navS = navN.querySelectorAll('svg')
        
        this.debug.add(theme, 'navSvgPosX').name('n-svg-pos-x').min(-30).max(30).step(.1).onChange( ()=>{ gsap.set(navS, {x: theme.navSvgPosX}) })
        this.debug.add(theme, 'navSvgPosY').name('n-svg-pos-y').min(-40).max(40).step(.01).onChange( ()=>{ gsap.set(navS, {y: theme.navSvgPosY}) })


    }
}
import gsap from "gsap";
import App from "../App";
import Event from "../Utils/Event";

import Nav from "./Nav";
import Home from "./Home";
import Project from "./Project";
import Labs from "./Labs";
import Contact from "./Contact";
import Models from "./Models";
import Underlay from "./Underlay";
import theme from '../../assets/config.json' with { type: 'json' };
import { updateConfig, setInstanceH } from "../Utils/Helper";


export default class Ui{
    constructor(){
        this.app = new App()
        
        this.resouces = this.app.resources
        this.ui = null
        this.device = this.app.sizes.device
        this.themeObj = {}

        this.container = document.querySelector("div.section-container-div");
        this.underlay = document.querySelector("div.underlay-container-div")

        if(this.app.debug.active){
            this.ui = this.app.debug.ui.addFolder("Ui")
        }

        this.nav = new Nav(this.container, this.ui)
        this.home = new Home(this.container, this.ui);
        this.project = new Project(this.container, this.ui, this.device, this.resouces);        
        this.models = new Models(this.container, this.ui, this.device, this.resouces)
        this.labs = new Labs(this.container, this.ui, this.device, this.resouces);
        this.contact = new Contact(this.container, this.ui)

        let k = this.device.mobile ? 0 : 2;

        this.cCout = {
            p: this.project.cardCount(), 
            l: this.labs.cardCount().slice(0, -k),
            m: this.models.cardCount().slice(0, -k),
        }

        this.homeUnderlay = new Underlay(this.underlay, this.ui, this.cCout);

        if (this.app.debug.active) {
            this.setDebug()
            let act = {
                saveConf: () => {
                    updateConfig({ ...theme });
                }
            }

            this.ui.add(act, 'saveConf').name(`download-config`)
        }

        this.event = new Event();
        this.setReqEvent();

    }


    setDef(){
    }



    setDebug(){

       //pref_logs
        const pf = this.ui.addFolder("pref-Pos")
                                     .close(); 
 
        const lg = document.querySelector('.lil-gui')
        const sg = document.querySelector('.stat-dom-k')     
        pf.add(theme, 'lilGuiX').name('lil-gui-x').min(-300).max(40).step(.1).onChange( () =>{gsap.set(lg, {x: theme.lilGuiX})});
        pf.add(theme, 'lilGuiY').name('lil-gui-y').min(-500).max(500).step(.1).onChange( () =>{gsap.set(lg, {y: theme.lilGuiY})});
        pf.add(theme, 'scaleGui').name('lil-gui-scale').min(0).max(5).step(.01).onChange( () =>{gsap.set(lg, {scale: theme.scaleGui})});

        pf.add(theme, 'statX').name('stats-x').min(-300).max(40).step(.1).onChange( () =>{gsap.set(sg, {x: theme.statX})});
        pf.add(theme, 'statY').name('stats-y').min(-500).max(500).step(.1).onChange( () =>{gsap.set(sg, {y: theme.statY})});


        //loadering_conf
        const lc = this.ui.addFolder("loading-config")
                                    //.close(); 
 
        const loadI = document.querySelector('.loader .parent')
        const loadL = document.querySelector('.load-label')   
        const loadNum = document.querySelector('.loder-info') 

        lc.add(theme, 'loadIconPosX').name('icon-x').min(-200).max(40).step(.001).onChange( () =>{gsap.set(loadI, {x: theme.loadIconPosX})});
        lc.add(theme, 'loadIconPosY').name('icon-y').min(-100).max(40).step(.001).onChange( () =>{gsap.set(loadI, {y: theme.loadIconPosY})});
        lc.add(theme, 'loadIconScale').name('icon-scale').min(0).max(5).step(.001).onChange( () =>{gsap.set(loadI, {scale: theme.loadIconScale})});

        lc.add(theme, 'loadParaPosX').name('label-x').min(-10).max(200).step(.0001).onChange( () =>{gsap.set(loadL, {x: theme.loadParaPosX})});
        lc.add(theme, 'loadParaPosY').name('label-y').min(-50).max(50).step(.001).onChange( () =>{gsap.set(loadL, {y: theme.loadParaPosY})});

        lc.add(theme, 'loadNumPosX').name('number-x').min(-300).max(40).step(.001).onChange( () =>{gsap.set(loadNum, {x: theme.loadNumPosX})});
        lc.add(theme, 'loadNumPosY').name('number-y').min(-500).max(500).step(.001).onChange( () =>{gsap.set(loadNum, {y: theme.loadNumPosY})});


           
    }


    async setReqEvent(){
        const baseUrl = import.meta.env.VITE_API_URL 
        document.getElementById('mscForm').addEventListener('submit', async function (e) {
            e.preventDefault();

            const submitBtn = document.querySelector('.submit-button');
            //const responseMsg = document.getElementById('responseMessage');

            const payload = {
                name: document.getElementById('name').value.trim(),
                sender: document.getElementById('email').value.trim(),
                content: document.getElementById('subject').value.trim()
            };

            try {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
                //responseMsg.textContent = '';

                // 3. Send POST request to your Express endpoint
                const response = await fetch(`${baseUrl}api/msc`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
                });

                const result = await response.json();

                if (response.ok) {
                    
                // Success feedback
                //responseMsg.style.color = 'green';
                //responseMsg.textContent = 'Post submitted and notification email sent successfully!';
                
                // Clear form inputs
                document.getElementById('mscForm').reset();
                } else {
                // Error feedback from server validation
                //responseMsg.style.color = 'red';
                //responseMsg.textContent = result.error || 'Failed to submit post.';
                }

            } catch (error) {
                console.error('Submission Error:', error);
                //responseMsg.style.color = 'red';
                //responseMsg.textContent = 'Network error. Please check if server is running.';
            } finally {
                // Re-enable button
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Post';
            }
        });
      
    }

}


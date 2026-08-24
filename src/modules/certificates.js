import ciscoCert from "../../assets/images/cisco-cert.png";
import tcmCert from "../../assets/images/tcm-cert.png";
import cs50xCert from "../../assets/images/cs50x-cert.png";
import cs50gCert from "../../assets/images/cs50g-cert.png";

export class Certificates {

    static #certObjs = [
        {
            name: "cisco",
            imgSrc: ciscoCert,
            imgAlt: "Cisco Junior Cybersecurity Analyst Certificate"
        },
        {
            name: "tcm",
            imgSrc: tcmCert,
            imgAlt: "TCM Security Practical Help Desk Certificate"
        },
        {
            name: "cs50x",
            imgSrc: cs50xCert,
            imgAlt: "Harvard University CS50X Certificate"
        },
        {
            name: "cs50g",
            imgSrc: cs50gCert,
            imgAlt: "Harvard University CS50G Certificate"
        }
    ];
    
    static #certsList = document.querySelector("#certs-list");
    static #certs = this.#certsList.querySelectorAll(".list-item-card");

    static init() {
        for (let i = 0; i < this.#certs.length; i++) {
            const element = this.#certs[i];
            
            const button = element.querySelector(".list-item-button");
            button.addEventListener("click", () => {
                this.#handleClickEvent(element, button);
            });
        }
    }

    static #handleClickEvent(cert, button) {
        const img = cert.querySelector(".img-container > img");

        if (img) {
            this.#hideCertificate(img, button);
        } else {
            this.#showCertificate(cert, button);
        }
    }

    static #showCertificate(cert, button) {
        const img = document.createElement("img");

        const name = button.id.split("-")[0];
        const certObj = this.#certObjs.find(obj => obj.name === name);
        
        img.src = certObj.imgSrc;
        img.alt = certObj.imgAlt;

        img.addEventListener("load", () => {
            cert.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });

        const imgContainer = cert.querySelector(".img-container");
        imgContainer.appendChild(img);

        for (let i = 0; i < this.#certs.length; i++) {
            const element = this.#certs[i];

            if (element !== cert) {
                element.classList.add("hidden");
            }
        }

        button.textContent = "[ Hide Certificate ]";
    }

    static #hideCertificate(img, button) {
        img.remove();

        for (let i = 0; i < this.#certs.length; i++) {
            const element = this.#certs[i];

            element.classList.remove("hidden");
        }

        button.textContent = "[ View Certificate ]";
    }
    
}
/*
    Find the certificates container
    Listen for certificate-related clicks
    Determine which certificate was clicked
    Show certificate content
    Hide other certificates
    Handle resetting certificates
*/

export class Certificates {

    static #certsList = document.querySelector("#certs-list");
    static #certs = this.#certsList.querySelectorAll(".list-item");

    static init() {
        console.log("Hello from Certificates!");

        for (let i = 0; i < this.#certs.length; i++) {
            const element = this.#certs[i];
            
            const button = element.querySelector(".list-item-button");
            button.addEventListener("click", () => {
                this.#showCertificate(element);
            })
        }
    }

    static #showCertificate(cert) {
        const name = cert.querySelector(".list-item-name");
        console.log(name.textContent);
    }
    
}
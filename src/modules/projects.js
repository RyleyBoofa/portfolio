export class Projects {

    static #projectObjs = [
        {
            name: "proxmox",
            tech: ["Proxmox VE", "pfSense", "Docker", "VLANs", "Nginx Proxy Manager", "Tailscale"],
            feat: [
                "Segmented Management, DMZ and Media VLANs",
                "pfSense inter-VLAN routing and firewalling",
                "Docker-hosted services managed by Docker Compose",
                "HTTPS reverse proxy and secure remote administration"
            ],
            repo: "https://github.com/ryleyboofa/proxmox-homelab"
        },
        {
            name: "directory",
            tech: ["Windows Server", "Active Directory Domain Controller", "Windows 11 Domain Clients", "Group Policy"],
            feat: [
                "Domain User and Group management",
                "Group Policy Objects (GPOs)",
                "New user creation Powershell scripting",
                "Domain account security configurations"
            ],
            repo: "https://github.com/ryleyboofa" /* Update once AD repo exists */
        }
    ];

    static #projectsList = document.querySelector("#projects-list");
    static #projects = this.#projectsList.querySelectorAll(".list-item-card");

    static init() {
        for (let i = 0; i < this.#projects.length; i++) {
            const element = this.#projects[i];
            
            const button = element.querySelector(".list-item-button");
            button.addEventListener("click", ()=> {
                this.#handleClickEvent(element, button);
            });
        }
    }

    static #handleClickEvent(proj, button) {
        const content = proj.querySelector(".project-container > .project-content");

        if (content) {
            this.#hideProject(proj, button);
        } else {
            this.#showProject(proj, button);
        }
    }

    static #showProject(proj, button) {
        const content = document.createElement("div");
        content.classList.add("project-content");

        const name = button.id.split("-")[0];
        const projObj = this.#projectObjs.find(obj => obj.name === name);

        this.#createTechList(content, projObj);
        this.#createFeatsList(content, projObj);
        
        const container = proj.querySelector(".project-container");
        container.appendChild(content);

        this.#createGitLink(proj, projObj);

        for (let i = 0; i < this.#projects.length; i++) {
            const element = this.#projects[i];
            
            if (element !== proj) {
                element.classList.add("hidden");
            }
        }
        
        button.textContent = "[ Hide Details ]";
    }

    static #createTechList(content, projObj) {
        const techs = document.createElement("p");
        techs.classList.add("list-item-name");
        techs.textContent = "Technologies:";

        const techsList = document.createElement("ul");
        techsList.classList.add("sub-list");

        for (let i = 0; i < projObj.tech.length; i++) {
            const tech = projObj.tech[i];
            
            const li = document.createElement("li");
            li.textContent = tech;

            techsList.appendChild(li);
        }

        content.appendChild(techs);
        content.appendChild(techsList);
    }

    static #createFeatsList(content, projObj) {
        const feats = document.createElement("p");
        feats.classList.add("list-item-name");
        feats.textContent = "Key Features:";

        const featsList = document.createElement("ul");
        featsList.classList.add("sub-list");

        for (let i = 0; i < projObj.feat.length; i++) {
            const feat = projObj.feat[i];
            
            const li = document.createElement("li");
            li.textContent = feat;

            featsList.appendChild(li);
        }

        content.appendChild(feats);
        content.appendChild(featsList);
    }

    static #createGitLink(proj, obj) {
        const link = document.createElement("a");
        link.classList.add("list-item-button");
        link.classList.add("github-button");

        link.id = `${obj.name}-github-button`;
        link.href = obj.repo;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "[ Github Repository ]";

        proj.insertBefore(link, proj.lastElementChild);
    }

    static #hideProject(proj, button) {
        const content = proj.querySelector(".project-container > .project-content");
        content.remove();

        const gitButton = proj.querySelector(".github-button");
        gitButton.remove();

        for (let i = 0; i < this.#projects.length; i++) {
            const element = this.#projects[i];

            element.classList.remove("hidden");
        }

        button.textContent = "[ View Details ]";
    }
    
}
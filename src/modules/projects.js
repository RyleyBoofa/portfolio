import proxmoxImg from "../../assets/images/dashboard.png";
import directoryImg from "../../assets/images/active-directory.png"

export class Projects {

    static #projectObjs = [
        {
            name: "proxmox",
            tech: [
                "Proxmox VE", 
                "pfSense", 
                "Docker", 
                "VLANs", 
                "Nginx Proxy Manager", 
                "Tailscale"
            ],
            feat: [
                "Segmented Management, DMZ and Media VLANs",
                "pfSense inter-VLAN routing and firewalling",
                "Docker-hosted services managed by Docker Compose",
                "HTTPS reverse proxy and secure remote administration"
            ],
            imgSrc: proxmoxImg,
            imgAlt: "Proxmox homelab dashboard screenshot",
            repo: "https://github.com/ryleyboofa/proxmox-homelab"
        },
        {
            name: "directory",
            tech: [
                "Windows Server 2022", 
                "Windows 11", 
                "Active Directory", 
                "Group Policy", 
                "PowerShell",
                "RSAT"
            ],
            feat: [
                "Multi-workstation domain environment",
                "Organisational Unit (OU) structure",
                "Departmental users, groups & permissions",
                "Group Policy configuration & enforcement",
                "Delegated administrative control",
                "PowerShell automation scripting"
            ],
            imgSrc: directoryImg,
            imgAlt: "Active Directory Users and Computers screenshot",
            repo: "https://github.com/ryleyboofa/active-directory-lab"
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

        const details = document.createElement("div");
        details.classList.add("project-details");

        this.#createTechList(details, projObj);
        this.#createFeatsList(details, projObj);
        content.appendChild(details);
        
        const container = proj.querySelector(".project-container");
        container.appendChild(content);

        this.#createImage(content, projObj);
        this.#createGitLink(proj, projObj);

        for (let i = 0; i < this.#projects.length; i++) {
            const element = this.#projects[i];
            
            if (element !== proj) {
                element.classList.add("hidden");
            }
        }
        
        button.textContent = "[ Hide Details ]";

        requestAnimationFrame(() => {
            proj.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    }

    static #createTechList(content, projObj) {
        const techs = document.createElement("p");
        techs.classList.add("sub-list-item-name");
        techs.textContent = "TECHNOLOGIES";

        const techsList = document.createElement("ul");
        techsList.classList.add("sub-list");
        techsList.classList.add("techs-list");

        for (let i = 0; i < projObj.tech.length; i++) {
            const tech = projObj.tech[i];
            
            const li = document.createElement("li");
            li.classList.add("sub-list-item");
            li.textContent = tech;

            techsList.appendChild(li);
        }

        content.appendChild(techs);
        content.appendChild(techsList);
    }

    static #createFeatsList(content, projObj) {
        const feats = document.createElement("p");
        feats.classList.add("sub-list-item-name");
        feats.textContent = "KEY FEATURES";

        const featsList = document.createElement("ul");
        featsList.classList.add("sub-list");
        featsList.classList.add("feats-list");

        for (let i = 0; i < projObj.feat.length; i++) {
            const feat = projObj.feat[i];
            
            const li = document.createElement("li");
            li.classList.add("sub-list-item");
            li.textContent = feat;

            featsList.appendChild(li);
        }

        content.appendChild(feats);
        content.appendChild(featsList);
    }

    static #createImage(content, projObj) {
        const imgContainer = document.createElement("div");
        imgContainer.classList.add("img-container");

        const img = document.createElement("img");
        img.src = projObj.imgSrc;
        img.alt = projObj.imgAlt;

        imgContainer.appendChild(img);
        content.appendChild(imgContainer);
    }

    static #createGitLink(proj, obj) {
        const link = document.createElement("a");
        link.classList.add("list-item-button");
        link.classList.add("github-button");

        link.id = `${obj.name}-github-button`;
        link.href = obj.repo;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "[ GitHub Repository ]";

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
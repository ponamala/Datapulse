/* =========================================================
   DATAPULSE JAVASCRIPT
   ========================================================= */


/* =========================================================
   MOBILE MENU
   ========================================================= */

const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

menuButton.addEventListener("click", () => {

    mobileMenu.classList.toggle("open");

});


/* Close mobile menu when a link is clicked */

const mobileLinks = document.querySelectorAll(
    ".mobile-menu a"
);

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("open");

    });

});


/* =========================================================
   SCROLL REVEAL
   ========================================================= */

const revealElements = document.querySelectorAll(
    ".reveal"
);


const revealObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(
                    entry.target
                );

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   CTA TOAST
   ========================================================= */

const startButton =
    document.getElementById("startButton");

const toast =
    document.getElementById("toast");


startButton.addEventListener("click", () => {

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 4000);

});


/* =========================================================
   CHART TABS
   ========================================================= */

const chartTabs =
    document.querySelectorAll(".chart-tabs button");


chartTabs.forEach(button => {

    button.addEventListener("click", () => {

        chartTabs.forEach(tab => {

            tab.classList.remove("active");

        });

        button.classList.add("active");

    });

});


/* =========================================================
   EXPORT BUTTON
   ========================================================= */

const exportButton =
    document.querySelector(".export-button");


if (exportButton) {

    exportButton.addEventListener("click", () => {

        toast.classList.add("show");

        setTimeout(() => {

            toast.classList.remove("show");

        }, 4000);

    });

}


/* =========================================================
   NAVBAR SCROLL EFFECT
   ========================================================= */

const navbar =
    document.querySelector(".navbar");


window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        navbar.style.background =
            "rgba(8, 9, 11, 0.94)";

    } else {

        navbar.style.background =
            "rgba(8, 9, 11, 0.78)";

    }

});


/* =========================================================
   SMOOTH SCROLL
   ========================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(event) {

            const targetId =
                this.getAttribute("href");

            if (
                targetId === "#" ||
                !targetId
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }
    );

});


/* =========================================================
   DASHBOARD HOVER PARALLAX
   ========================================================= */

const dashboard =
    document.querySelector(".dashboard-window");


if (
    dashboard &&
    window.matchMedia("(min-width: 721px)").matches
) {

    dashboard.addEventListener(
        "mousemove",
        event => {

            const rect =
                dashboard.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const rotateY =
                ((x / rect.width) - 0.5) * 5;

            const rotateX =
                ((y / rect.height) - 0.5) * -3;

            dashboard.style.transform =
                `rotateY(${rotateY}deg)
                 rotateX(${rotateX}deg)
                 translateY(-5px)`;

        }
    );


    dashboard.addEventListener(
        "mouseleave",
        () => {

            dashboard.style.transform =
                "rotateY(-5deg) rotateX(2deg)";

        }
    );

}


/* =========================================================
   INITIALIZATION
   ========================================================= */

console.log(
    "DataPulse initialized successfully."
);
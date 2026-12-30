document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    const hamburger = document.getElementById("hamburger");
    const menu = document.getElementById("menu");
    const navLinks = document.querySelectorAll("#menu a");
    const sections = document.querySelectorAll("section[id]");

    // Menu mobile
    hamburger.addEventListener("click", () => menu.classList.toggle("active"));
    navLinks.forEach(link =>
        link.addEventListener("click", () => menu.classList.remove("active"))
    );

    // Scroll halus
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", e => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute("href"));
            if (target) {
                window.scrollTo({ top: target.offsetTop - 70, behavior: "smooth" });
            }
        });
    });

    // Efek header, garis progres, dan menu aktif
    const onScroll = () => {
        header.classList.toggle("scrolled", window.scrollY > 50);

        const max = document.documentElement.scrollHeight - window.innerHeight;
        header.style.setProperty("--p", max > 0 ? window.scrollY / max : 0);

        let current = "";
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 150) current = section.id;
        });
        navLinks.forEach(link =>
            link.classList.toggle("current", link.getAttribute("href") === "#" + current)
        );
    };
    window.addEventListener("scroll", onScroll);
    onScroll();

    // Animasi muncul saat di-scroll
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add("show");
        });
    }, { threshold: 0.15 });

    document.querySelectorAll(".card, .stat-box, .section-title, .register form").forEach(el => {
        el.classList.add("fade");
        observer.observe(el);
    });

    // Angka statistik berjalan
    const runCounter = counter => {
        const target = parseInt(counter.textContent, 10);
        const suffix = counter.textContent.includes("%") ? "%" : "+";
        let count = 0;

        const update = () => {
            count = Math.min(count + target / 100, target);
            counter.textContent = Math.floor(count) + suffix;
            if (count < target) requestAnimationFrame(update);
        };
        update();
    };

    const statsObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            document.querySelectorAll(".stat-box h2").forEach(runCounter);
            statsObserver.disconnect();
        }
    }, { threshold: 0.5 });
    statsObserver.observe(document.querySelector(".stats"));

    // Kirim form ke WhatsApp
    document.getElementById("waForm").addEventListener("submit", e => {
        e.preventDefault();
        const value = id => document.getElementById(id).value;

        const text = `Halo Signature English,

Saya ingin berkonsultasi dan mendaftar.

Nama : ${value("nama")}
No HP : ${value("phone")}
Program : ${value("program")}

Pesan :
${value("message")}`;

        window.open(`https://wa.me/6281908088584?text=${encodeURIComponent(text)}`, "_blank");
    });
});
